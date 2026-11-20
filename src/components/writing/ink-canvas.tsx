"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { Point, Stroke } from "@/lib/types";
import { KanaGuide } from "../kana-guide";

type InkCanvasProps = {
  character: string;
  label: string;
  strokes: Stroke[];
  trace: boolean;
  selectedStroke?: number;
  disabled?: boolean;
  columns?: number;
  onStart: () => void;
  onChange: (strokes: Stroke[]) => void;
};

export function InkCanvas({ character, label, strokes, trace, selectedStroke, disabled, columns = 1, onStart, onChange }: InkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<number | null>(null);
  const inkRef = useRef<Stroke>([]);
  const strokesRef = useRef(strokes);
  const selectedRef = useRef(selectedStroke);
  strokesRef.current = strokes;
  selectedRef.current = selectedStroke;

  function render(allStrokes: Stroke[]) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const scale = canvas.height;
    allStrokes.forEach((stroke, index) => {
      context.strokeStyle = selectedRef.current === index ? "#ba442d" : "#202e48";
      context.fillStyle = context.strokeStyle;
      context.lineCap = "round";
      context.lineJoin = "round";
      if (stroke.length === 1) {
        context.beginPath();
        context.arc(stroke[0].x * canvas.width, stroke[0].y * scale, scale * 0.009, 0, Math.PI * 2);
        context.fill();
      }
      for (let pointIndex = 1; pointIndex < stroke.length; pointIndex++) {
        const previous = stroke[pointIndex - 1];
        const point = stroke[pointIndex];
        const pressure = point.pressure > 0 ? point.pressure : 0.5;
        context.lineWidth = scale * (0.009 + pressure * 0.014);
        context.beginPath();
        context.moveTo(previous.x * canvas.width, previous.y * scale);
        context.lineTo(point.x * canvas.width, point.y * scale);
        context.stroke();
      }
    });
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      const resolution = Math.round(canvas.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2));
      canvas.width = resolution;
      canvas.height = Math.round(resolution / columns);
      render([...strokesRef.current, ...(pointerRef.current === null ? [] : [inkRef.current])]);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [columns]);

  useEffect(() => { render(strokes); }, [strokes, selectedStroke]);

  function pointFromEvent(event: PointerEvent<HTMLCanvasElement> | globalThis.PointerEvent): Point {
    const rectangle = canvasRef.current!.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (event.clientX - rectangle.left) / rectangle.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rectangle.top) / rectangle.height)),
      pressure: event.pressure,
      time: event.timeStamp,
    };
  }

  function finishStroke() {
    if (pointerRef.current === null) return;
    pointerRef.current = null;
    const next = [...strokesRef.current, inkRef.current];
    inkRef.current = [];
    strokesRef.current = next;
    render(next);
    onChange(next);
  }

  return (
    <div className="writing-canvas-wrap" style={{ aspectRatio: columns }}>
      <div className="canvas-cross" aria-hidden="true" />
      {trace && <div className="trace-underlay" aria-hidden="true"><KanaGuide character={character} muted showNumbers={false} /></div>}
      <canvas
        ref={canvasRef}
        className="writing-canvas"
        aria-label={label}
        onPointerDown={event => {
          if (disabled || pointerRef.current !== null || (event.pointerType === "mouse" && event.button !== 0)) return;
          event.preventDefault();
          onStart();
          event.currentTarget.setPointerCapture(event.pointerId);
          pointerRef.current = event.pointerId;
          inkRef.current = [pointFromEvent(event)];
          render([...strokesRef.current, inkRef.current]);
        }}
        onPointerMove={event => {
          if (pointerRef.current !== event.pointerId) return;
          const events = event.nativeEvent.getCoalescedEvents?.() ?? [];
          inkRef.current.push(...(events.length ? events : [event]).map(pointFromEvent));
          render([...strokesRef.current, inkRef.current]);
        }}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        onLostPointerCapture={finishStroke}
      />
      <span className="canvas-label">{strokes.length} goresan</span>
    </div>
  );
}

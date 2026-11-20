"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KanaAsset } from "@/lib/types";

const assetCache = new Map<string, KanaAsset>();

export function useKanaAsset(character: string) {
  const [asset, setAsset] = useState<KanaAsset | null>(assetCache.get(character) ?? null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    setAsset(assetCache.get(character) ?? null);
    if (/[。、！？]/u.test(character)) { setError(true); return; }
    if (!assetCache.has(character)) {
      const collection = /[\u3040-\u30ff]/u.test(character) ? "kana" : "kanji";
      fetch(`/data/${collection}/${character.codePointAt(0)}.json`, { signal: controller.signal })
        .then(response => {
          if (!response.ok) throw new Error("Panduan belum tersedia.");
          return response.json();
        })
        .then((data: KanaAsset) => {
          assetCache.set(character, data);
          setAsset(data);
        })
        .catch(error => { if (error.name !== "AbortError") setError(true); });
    }
    return () => controller.abort();
  }, [character]);

  return { asset: asset?.character === character ? asset : null, error };
}

type GuideProps = {
  character: string;
  animate?: boolean;
  showNumbers?: boolean;
  showArrows?: boolean;
  muted?: boolean;
};

export function KanaGuide({ character, animate = false, showNumbers = true, showArrows = false, muted = false }: GuideProps) {
  const { asset, error } = useKanaAsset(character);
  const identifier = useId().replace(/:/g, "");
  if (!asset) {
    return <div className="kana-fallback" lang="ja" aria-label={error ? "Panduan belum tersedia" : "Memuat panduan"}>{character}</div>;
  }
  const extent = Number(asset.viewBox.split(" ")[2]);
  const unit = extent / 1024;
  const centerline = asset.format === "centerline";

  return (
    <svg viewBox={asset.viewBox} className={`kana-guide ${muted ? "muted-guide" : ""}`} role="img" aria-label={`Panduan ${character}, ${asset.strokes.length} goresan`}>
      <defs>
        {!centerline && asset.strokes.map((stroke, index) => (
          <clipPath key={index} id={`${identifier}-${index}`}>
            {stroke.outlines.map((outline, outlineIndex) => <path key={outlineIndex} d={outline} />)}
          </clipPath>
        ))}
        <marker id={`${identifier}-arrow`} markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
          <path d="M0 0 7 3.5 0 7" fill="var(--guide-arrow)" stroke="none" />
        </marker>
      </defs>
      {asset.outlines.map((definition, index) => <path key={`base-${index}`} d={definition} fill={animate ? "var(--line)" : "currentColor"} />)}
      {centerline && animate && asset.strokes.map((stroke, index) => (
        <path key={`base-${index}`} d={stroke.guide} fill="none" stroke="var(--line)" strokeWidth={3.5} strokeLinecap="round" />
      ))}
      {(centerline || animate) && asset.strokes.map((stroke, index) => (
        <path key={`stroke-${index}`} d={stroke.guide} fill="none" stroke="currentColor"
          strokeWidth={centerline ? 3.5 : 160} strokeLinecap="round" strokeLinejoin="round"
          clipPath={centerline ? undefined : `url(#${identifier}-${index})`} pathLength="1"
          className={animate ? "animated-stroke" : undefined} style={{ animationDelay: `${index * 1.05}s` }} />
      ))}
      {showNumbers && asset.strokes.map((stroke, index) => (
        <StrokeLabel key={index} definition={stroke.guide} index={index} unit={unit} arrows={showArrows} marker={`${identifier}-arrow`} />
      ))}
    </svg>
  );
}

function StrokeLabel({ definition, index, unit, arrows, marker }: {
  definition: string;
  index: number;
  unit: number;
  arrows: boolean;
  marker: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [tangent, setTangent] = useState<{ start: DOMPoint; end: DOMPoint }>();
  useEffect(() => {
    if (!arrows || !pathRef.current) return;
    const path = pathRef.current;
    setTangent({ start: path.getPointAtLength(0), end: path.getPointAtLength(Math.min(path.getTotalLength() * 0.18, 110 * unit)) });
  }, [definition, arrows, unit, pathRef]);
  const coordinates = definition.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const startX = Math.max(38, Math.min(980, coordinates[0] / unit - 30));
  const startY = Math.max(60, Math.min(970, coordinates[1] / unit - 34));

  return (
    <g className="stroke-label">
      <path ref={element => { pathRef.current = element; }} d={definition} fill="none" stroke="none" />
      <g transform={`scale(${unit})`}>
        <circle cx={startX} cy={startY - 15} r="31" fill="var(--paper)" />
        <text x={startX} y={startY} textAnchor="middle" fill="var(--brand)" fontSize="46" fontFamily="sans-serif" fontWeight="600">{index + 1}</text>
      </g>
      {arrows && tangent && <line x1={tangent.start.x} y1={tangent.start.y} x2={tangent.end.x} y2={tangent.end.y}
        stroke="var(--guide-arrow)" strokeWidth={8 * unit} markerEnd={`url(#${marker})`} />}
    </g>
  );
}

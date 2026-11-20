"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { createId } from "@/lib/id";
import { lineCells, LINE_COLUMNS } from "@/lib/writing-lines";
import { downloadWriting } from "@/lib/writing-export";
import { writingCharacters } from "@/lib/writing-prompts";
import type { Stroke, WritingAttempt } from "@/lib/types";
import { InkCanvas } from "./ink-canvas";
import { InkReading } from "./ink-reading";

export function LineNotebook({ text, romaji, initial, onSave, onDirtyChange, openBoxes }: {
  text: string; romaji: string; initial?: WritingAttempt;
  onSave: (attempt: WritingAttempt) => Promise<boolean>;
  onDirtyChange: (dirty: boolean) => void; openBoxes: () => void;
}) {
  const chars = useMemo(() => writingCharacters(text), [text]);
  const [lines, setLines] = useState<Stroke[][]>(() => initial?.lines ?? Array.from({ length: Math.ceil(chars.length / LINE_COLUMNS) }, () => []));
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(!!initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [redo, setRedo] = useState<Stroke[]>([]);
  const ink = lines.some(line => line.length > 0);
  const cells = useMemo(() => lineCells(chars, lines), [chars, lines]);

  useEffect(() => {
    onDirtyChange(ink && !saved);
    return () => onDirtyChange(false);
  }, [ink, saved, onDirtyChange]);

  function change(index: number, strokes: Stroke[]) {
    setLines(previous => previous.map((line, i) => i === index ? strokes : line));
    setSaved(false);
    setError("");
  }

  async function save() {
    setSaving(true);
    try {
      if (await onSave({ id: createId(), character: text, romaji, strokes: [], lines, mode: "copy", createdAt: new Date().toISOString() })) setSaved(true);
      else setError("Tulisan belum tersimpan. Coba simpan lagi.");
    } catch { setError("Tulisan belum tersimpan. Coba simpan lagi."); }
    finally { setSaving(false); }
  }

  return <section className="writing-workspace">
    <div className="writing-instructions"><h3>Tulis di kertas bergaris</h3>
      <p>Salin teks dari kiri ke kanan. Letakkan satu huruf di setiap posisi bertanda. Pena bisa bergerak di sepanjang baris.</p>
      <p className="notebook-target" lang="ja">{text}</p>
      {!initial && <button className="text-button" disabled={ink || saving} onClick={openBoxes}>Gunakan kotak huruf</button>}
    </div>
    <div className="line-paper">{lines.map((strokes, row) => {
      const letters = chars.slice(row * LINE_COLUMNS, (row + 1) * LINE_COLUMNS);
      return <div key={row} className="paper-row" style={{ "--columns": letters.length } as CSSProperties}>
        <div className="paper-row-key" aria-hidden="true">{letters.map((letter, i) => <span key={i} lang="ja">{letter}</span>)}</div>
        <InkCanvas character="" label={`Area menulis baris ${row + 1}`} strokes={strokes} columns={letters.length} trace={false} disabled={saving}
          onStart={() => { setActive(row); setRedo([]); }} onChange={next => change(row, next)} />
      </div>;
    })}</div>
    <div className="canvas-toolbar"><div className="tool-group">
      <label className="strictness-label">Baris aktif<select value={active} onChange={e => { setActive(Number(e.target.value)); setRedo([]); }}>
        {lines.map((_, row) => <option key={row} value={row}>{row + 1}</option>)}</select></label>
      <button className="text-button" disabled={!lines[active].length || saving} onClick={() => {
        setRedo([...redo, lines[active].at(-1)!]); change(active, lines[active].slice(0, -1));
      }}>Urungkan goresan</button>
      <button className="text-button" disabled={!redo.length || saving} onClick={() => {
        change(active, [...lines[active], redo.at(-1)!]); setRedo(redo.slice(0, -1));
      }}>Ulangi goresan</button>
    </div></div>
    <InkReading cells={cells}/>
    <div className="writing-footer">
      <button className="secondary-button" disabled={!ink || saving} onClick={() => { try { downloadWriting(cells, LINE_COLUMNS); setError(""); } catch { setError("Gambar gagal dibuat. Coba unduh lagi."); } }}>Unduh tulisan PNG</button>
      <button className="primary-button" disabled={!ink || saved || saving} onClick={save}>{saving ? "Menyimpan…" : saved ? "Tersimpan" : "Simpan latihan"}</button>
    </div>
    {error && <p role="alert">{error}</p>}
  </section>;
}

"use client";

import { useEffect, useState } from "react";
import { createId } from "@/lib/id";
import { assessHandwriting, type Coordinate, type Strictness, type HandwritingAssessment } from "@/lib/handwriting";
import { writingCharacters } from "@/lib/writing-prompts";
import { downloadWriting } from "@/lib/writing-export";
import type { KanaAsset, Stroke, WritingAttempt, WritingCell } from "@/lib/types";
import { KanaGuide, useKanaAsset } from "./kana-guide";
import { Icon } from "./icon";
import { InkCanvas } from "./writing/ink-canvas";
import { StrokeAssessment } from "./writing/stroke-assessment";
import { LineNotebook } from "./writing/line-notebook";
import { InkReading } from "./writing/ink-reading";

function templatePoints(asset: KanaAsset): Coordinate[][] {
  const [originX, originY, width, height] = asset.viewBox.split(" ").map(Number);
  return asset.strokes.map(stroke => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", stroke.guide);
    const length = path.getTotalLength();
    return Array.from({ length: 48 }, (_, index) => {
      const point = path.getPointAtLength(length * index / 47);
      return { x: (point.x - originX) / width, y: (point.y - originY) / height };
    });
  });
}

type WritingPadProps = {
  kana: { character: string; romaji: string; script: string };
  initial?: WritingAttempt;
  onSave: (attempt: WritingAttempt) => Promise<boolean>;
  onDirtyChange: (dirty: boolean) => void;
};

export function WritingPad(props: WritingPadProps) {
  const [lined, setLined] = useState(props.initial ? !!props.initial.lines : writingCharacters(props.kana.character).length > 20);
  if (lined) return <LineNotebook text={props.kana.character} romaji={props.kana.romaji} initial={props.initial} onSave={props.onSave} onDirtyChange={props.onDirtyChange} openBoxes={() => setLined(false)}/>;
  return <BoxNotebook {...props} openLines={() => setLined(true)}/>;
}

function BoxNotebook({ kana, initial, onSave, onDirtyChange, openLines }: WritingPadProps & { openLines: () => void }) {
  const [cells, setCells] = useState<WritingCell[]>(() => initial?.cells ?? writingCharacters(kana.character).map((character, index) => ({
    character,
    strokes: index === 0 ? initial?.strokes ?? [] : [],
  })));
  const [active, setActive] = useState(0);
  const [redo, setRedo] = useState<Stroke[]>([]);
  const [mode, setMode] = useState<WritingAttempt["mode"]>(initial?.mode ?? "trace");
  const [strictness, setStrictness] = useState<Strictness>("standard");
  const [assessment, setAssessment] = useState<HandwritingAssessment | null>(null);
  const [selectedStroke, setSelectedStroke] = useState<number>();
  const [saved, setSaved] = useState(Boolean(initial));
  const [saving, setSaving] = useState(false);
  const [exportError, setExportError] = useState("");
  const [animation, setAnimation] = useState(0);
  const cell = cells[active];
  const { asset, error } = useKanaAsset(cell.character);
  const totalStrokes = cells.reduce((total, item) => total + item.strokes.length, 0);
  const multiple = cells.length > 1;

  useEffect(() => {
    onDirtyChange(totalStrokes > 0 && !saved);
    return () => onDirtyChange(false);
  }, [totalStrokes, saved, onDirtyChange]);

  function changeStrokes(index: number, strokes: Stroke[], resetRedo = true) {
    setCells(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, strokes } : item));
    setSaved(false);
    setAssessment(null);
    setSelectedStroke(undefined);
    if (resetRedo) setRedo([]);
  }

  function selectCell(index: number) {
    if (active === index) return;
    setActive(index);
    setRedo([]);
    setAssessment(null);
    setSelectedStroke(undefined);
    setAnimation(0);
  }

  async function handleSave() {
    if (!totalStrokes || saving || saved) return;
    setSaving(true);
    try {
      const successful = await onSave({
        id: createId(), character: kana.character, romaji: kana.romaji,
        strokes: cells[0].strokes, ...(multiple ? { cells } : {}),
        createdAt: new Date().toISOString(), mode,
      });
      if (successful) setSaved(true);
    } finally { setSaving(false); }
  }

  return (
    <div className="writing-workspace">
      <div className="writing-instructions">
        <span className="eyebrow">{multiple ? "Buku tulis kata & kalimat" : "Latihan menulis"}</span>
        <h3>{multiple ? (cells.length > 30 ? "Tulis paragraf" : "Tulis kata atau kalimat") : <>Tulis <em>{kana.romaji || kana.character}</em> dengan {kana.script}.</>}</h3>
        {multiple && mode !== "recall" && <p className="notebook-target" lang="ja">{kana.character}</p>}
        <p>{mode === "trace" ? "Ikuti bentuk samar. Angkat pena setiap berganti goresan." : mode === "copy" ? "Lihat contoh, lalu tulis pada kotak kosong." : "Ingat bentuknya tanpa bantuan. Ubah ke Salin bila ingin membandingkan."}</p>
      </div>
      <div className="writing-options">
        {multiple && !initial && <button className="secondary-button" disabled={!!totalStrokes || saving} onClick={openLines}>Tulis di kertas bergaris</button>}
        <div className="segmented" aria-label="Mode latihan">
          {([["trace", "Jiplak"], ["copy", "Salin"], ["recall", "Dari ingatan"]] as const).map(([value, label]) => (
            <button key={value} disabled={saving} aria-pressed={mode === value} onClick={() => { setMode(value); setSaved(false); setAssessment(null); }}>{label}</button>
          ))}
        </div>
        <label className="strictness-label">Toleransi goresan
          <select value={strictness} onChange={event => { setStrictness(event.target.value as Strictness); setAssessment(null); }}>
            <option value="relaxed">Longgar</option><option value="standard">Sedang</option><option value="strict">Ketat</option>
          </select>
        </label>
      </div>
      <div className={`writing-grid ${multiple ? "sentence-workspace" : ""}`}>
        <div className={multiple ? "notebook-grid" : "single-writing-cell"}>
          {cells.map((item, index) => (
            <div key={index} className={`notebook-cell ${active === index ? "active-cell" : ""}`}>
              {multiple && <button className="notebook-cell-label" aria-label={`Pilih kotak ${index + 1}`} aria-pressed={active === index} onClick={() => selectCell(index)}>
                <span>{String(index + 1).padStart(2, "0")}</span><span lang="ja">{mode === "recall" ? "?" : item.character}</span>
              </button>}
              <InkCanvas character={item.character} label={multiple ? `Area menulis kotak ${index + 1}` : `Area menulis ${kana.romaji || kana.character}`}
                strokes={item.strokes} trace={mode === "trace"} disabled={saving} selectedStroke={active === index ? selectedStroke : undefined}
                onStart={() => selectCell(index)} onChange={strokes => changeStrokes(index, strokes)} />
            </div>
          ))}
        </div>
        <aside className="writing-reference">
          <span className="eyebrow">{multiple ? `Kotak ${active + 1} dari ${cells.length}` : "Contoh"}</span>
          {mode !== "recall" ? <>
            <KanaGuide key={`${cell.character}-${animation}`} character={cell.character} animate={animation > 0} showArrows />
            <p>{asset ? `${asset.strokes.length} goresan pada panduan` : error ? "Belum ada panduan untuk karakter ini. Tinta tetap bisa disimpan." : "Memuat panduan…"}</p>
            {asset && <button className="text-button" onClick={() => setAnimation(current => current + 1)}><Icon name="play" size={16} />Putar urutan</button>}
          </> : <div className="recall-note"><Icon name="eye" size={28} /><p>Bantuan disembunyikan.</p></div>}

        </aside>
      </div>
      <div className="canvas-toolbar">
        <div className="tool-group">
          <button className="icon-button" aria-label="Urungkan goresan" disabled={!cell.strokes.length || saving} onClick={() => {
            setRedo(current => [...current, cell.strokes[cell.strokes.length - 1]]);
            changeStrokes(active, cell.strokes.slice(0, -1), false);
          }}><Icon name="undo" /></button>
          <button className="icon-button" aria-label="Ulangi goresan" disabled={!redo.length || saving} onClick={() => {
            changeStrokes(active, [...cell.strokes, redo[redo.length - 1]], false);
            setRedo(current => current.slice(0, -1));
          }}><Icon name="redo" /></button>
          <button className="text-button" disabled={!cell.strokes.length || saving} onClick={() => {
            setRedo(cell.strokes.slice().reverse()); changeStrokes(active, [], false);
          }}><Icon name="trash" size={17} />{multiple ? `Bersihkan kotak ${active + 1}` : "Bersihkan"}</button>
        </div>
        <button className="secondary-button" disabled={!cell.strokes.length || !asset || mode === "recall"} onClick={() => {
          if (!asset) return;
          setSelectedStroke(undefined);
          setAssessment(assessHandwriting(cell.strokes, templatePoints(asset), strictness));
        }}>{multiple ? `Cek kotak ${active + 1}` : "Cek goresan"}</button>
      </div>
      {mode === "recall" && <p className="small-print">Beralih ke Salin untuk memeriksa goresan tanpa membocorkan contoh saat latihan ingatan.</p>}
      {assessment && <StrokeAssessment assessment={assessment} selected={selectedStroke} onSelect={setSelectedStroke} />}
      <InkReading cells={cells}/>
      <div className="writing-footer">
        <button className="secondary-button" disabled={!totalStrokes || saving} onClick={() => { try { downloadWriting(cells); setExportError(""); } catch { setExportError("Gambar gagal dibuat. Simpan latihan lalu coba lagi."); } }}>Unduh tulisan PNG</button>
        <p><Icon name="pen" size={16} />{multiple ? `${cells.filter(item => item.strokes.length).length}/${cells.length} kotak terisi. Bisa dilanjutkan nanti.` : "Mendukung pena, sentuhan, dan mouse."}</p>
        <button className="primary-button" disabled={!totalStrokes || saved || saving} onClick={handleSave}>
          {saved ? <><Icon name="check" size={18} />Tersimpan</> : saving ? "Menyimpan…" : "Simpan latihan"}
        </button>
      </div>
      {exportError && <p role="alert">{exportError}</p>}
    </div>
  );
}

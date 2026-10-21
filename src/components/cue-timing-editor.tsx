"use client";
import { useState } from "react";
import { validateCueTiming, type Cue } from "@/lib/subtitles";

export function CueTimingEditor({ cue, previous, next, offset, getPosition, duration, onApply }: { cue: Cue; previous?: Cue; next?: Cue; offset: number; getPosition: () => number; duration: () => number; onApply: (start: number, end: number) => void }) {
  const [start, setStart] = useState(cue.start.toFixed(3)), [end, setEnd] = useState(cue.end.toFixed(3)), [error, setError] = useState("");
  function capture(set: (value: string) => void) { set(Math.max(0, getPosition() - offset).toFixed(3)); setError(""); }
  return <form className="cue-timing-editor" onSubmit={event => {
    event.preventDefault();
    const message = validateCueTiming(start, end, { previous, next, duration: duration(), offset });
    if (message) { setError(message); return; }
    onApply(Number(start), Number(end)); setError("");
  }}>
    <p>Waktu dasar subtitle, sebelum offset {offset >= 0 ? "+" : ""}{offset} detik.</p>
    <div className="cue-time-fields"><label>Mulai (detik)<input aria-label="Waktu mulai subtitle" type="number" min="0" step=".001" required value={start} onChange={event => setStart(event.target.value)}/><button type="button" className="text-button" onClick={() => capture(setStart)}>Ambil posisi sebagai mulai</button></label><label>Selesai (detik)<input aria-label="Waktu selesai subtitle" type="number" min="0" step=".001" required value={end} onChange={event => setEnd(event.target.value)}/><button type="button" className="text-button" onClick={() => capture(setEnd)}>Ambil posisi sebagai selesai</button></label></div>
    {error && <p role="alert">{error}</p>}
    <button className="secondary-button" type="submit">Terapkan waktu</button>
  </form>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { WritingCell } from "@/lib/types";

type Reading = { state: "empty" | "unclear" } | { state: "read"; character: string };
type Report = { readings: Reading[]; supported: string };

export function InkReading({ cells }: { cells: WritingCell[] }) {
  const worker = useRef<Worker | null>(null);
  const [result, setResult] = useState<{ cells: WritingCell[]; report: Report }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setBusy(false);
    setError(false);
    return () => { worker.current?.terminate(); worker.current = null; };
  }, [cells]);

  function read() {
    setError(false);
    setBusy(true);
    const failed = () => {
      setError(true);
      setBusy(false);
      worker.current?.terminate();
      worker.current = null;
    };
    try {
      worker.current ??= new Worker("/workers/read-writing.js");
      worker.current.onerror = failed;
      worker.current.onmessageerror = failed;
      worker.current.onmessage = (event: MessageEvent<Report>) => {
        setResult({ cells, report: event.data });
        setBusy(false);
      };
      worker.current.postMessage(cells.map(cell => cell.strokes.map(stroke => stroke.map(({ x, y }) => ({ x, y })))));
    } catch { failed(); }
  }

  const report = result?.cells === cells ? result.report : undefined;
  const notes: string[] = [];
  let matched = 0, attempted = 0, blank = 0;
  const transcript = report?.readings.map((reading, index) => {
    const target = cells[index].character;
    if (reading.state === "empty") { blank++; return "□"; }
    if (!report.supported.includes(target)) {
      notes.push(`Posisi ${index + 1} (${target}) belum didukung.`);
      return "·";
    }
    attempted++;
    if (reading.state === "read" && reading.character === target) matched++;
    else notes.push(reading.state === "read"
      ? `Posisi ${index + 1} terbaca ${reading.character}. Contohnya ${target}.`
      : `Posisi ${index + 1} belum terbaca jelas.`);
    return reading.state === "read" ? reading.character : "？";
  }).join("").replace(/□{4,}$/, "…");

  return <section className="ink-reading" aria-label="Keterbacaan tulisan">
    <button className="secondary-button" disabled={busy || !cells.some(cell => cell.strokes.length)} onClick={read}>Baca tulisan saya</button>
    <div role="status">
      {busy && <p>Sedang membaca tinta di perangkat ini…</p>}
      {error && <p>Pengenal tulisan gagal dimuat. Tinta masih ada. Tekan Baca tulisan saya untuk mencoba lagi.</p>}
      {report && <><h4>Hasil bacaan</h4><p className="ink-transcript" lang="ja">{transcript}</p>
        <p>{attempted ? `${matched} dari ${attempted} karakter yang diperiksa terbaca sesuai contoh.` : "Belum ada karakter yang dapat dinilai."} {blank > 0 && `${blank} posisi masih kosong (□).`}</p>
        {notes.length > 0 && <details><summary>Lihat per posisi ({notes.length})</summary><ul>{notes.map(note => <li key={note}>{note}</li>)}</ul></details>}
        <p className="field-hint">Perkiraan mesin dari tinta. Bentuk yang mirip bisa tertukar.</p>
      </>}
    </div>
  </section>;
}

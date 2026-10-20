"use client";

import { useState, type ChangeEvent } from "react";
import { MAX_BACKUP_BYTES, parseLearningBackup } from "@/lib/backup";
import type { LearningState } from "@/lib/types";
import { useLearning } from "./learning-store";

export function BackupRestore() {
  const { update, notify } = useLearning();
  const [preview, setPreview] = useState<LearningState | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function readFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    setPreview(null);
    setMessage("");
    if (!file) return;
    setBusy(true);
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new Error("Cadangan melebihi batas 8 MB.");
      setPreview(parseLearningBackup(await file.text()));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Cadangan tidak dapat dibaca.");
    } finally { setBusy(false); }
  }

  async function restore() {
    if (!preview || busy || !window.confirm("Ganti seluruh progres lokal dengan cadangan ini? Unduh cadangan progres saat ini terlebih dahulu. Data tidak digabung otomatis.")) return;
    setBusy(true);
    const saved = await update(() => preview);
    setBusy(false);
    if (saved) { setPreview(null); setMessage("Cadangan berhasil dipulihkan."); notify("Progres dari cadangan sudah disimpan di browser ini."); }
  }

  return <div className="backup-restore">
    <label>Pilih cadangan JSON<input type="file" accept="application/json,.json" disabled={busy} onChange={readFile} /></label>
    <p>Untuk memindahkan progres dari localhost ke Vercel atau browser lain. Maksimal 8 MB. Pemulihan mengganti data lokal, bukan menggabungkannya.</p>
    {preview && <div className="backup-preview"><p>{preview.activities.length} aktivitas · {preview.writing.length} latihan tulisan · {preview.savedWordIds.length} kata</p>
      <button className="secondary-button" onClick={restore} disabled={busy}>{busy ? "Memulihkan…" : "Pulihkan cadangan JSON"}</button></div>}
    {message && <p role="status">{message}</p>}
  </div>;
}

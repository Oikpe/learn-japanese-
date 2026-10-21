"use client";

import dynamic from "next/dynamic";
import { useState, type FormEvent } from "react";
import { useLearning } from "./learning-store";
import { localDateKey } from "@/lib/learning";
import { BackupRestore } from "./backup-restore";
import { Icon } from "./icon";

const CloudBackup = dynamic(() => import("./cloud-backup").then(module => module.CloudBackup), { ssr: false, loading: () => <p className="small-print">Memuat pengaturan akun…</p> });

export function SettingsDialog({ openCredits }: { openCredits: () => void }) {
  const { state, update, notify, openAudioSettings } = useLearning();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const preferences = {
      name: String(form.get("name") ?? "").trim(),
      minutes: Number(form.get("minutes")),
      showRomaji: form.get("romaji") === "on",
      dailyWords: state.preferences.dailyWords,
    };
    const result = await update(current => ({ ...current, preferences }));
    setBusy(false);
    setSaved(result);
    if (result) notify("Preferensi belajar tersimpan.");
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), application: "LearnJapanese", state }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `learn-japanese-${localDateKey()}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("Cadangan data disiapkan untuk diunduh.");
  }

  return <div className="settings-content">
    <form key={JSON.stringify(state.preferences)} onSubmit={save} onChange={() => setSaved(false)}>
      <p className="section-description">Atur ruang belajar agar terasa lebih cocok untukmu.</p>
      <label>Nama panggilan<input name="name" maxLength={32} defaultValue={state.preferences.name} placeholder="Kamu ingin dipanggil apa?" /></label>
      <label>Rencana waktu belajar<select name="minutes" defaultValue={state.preferences.minutes}>{[10, 15, 20, 30, 45, 60].map(minutes => <option value={minutes} key={minutes}>{minutes} menit / hari</option>)}</select><span className="field-hint">Preferensi rencana sesi. Durasi belajar aktual belum dicatat.</span></label>
      <label className="checkbox-label"><input name="romaji" type="checkbox" defaultChecked={state.preferences.showRomaji} /><span>Tampilkan bantuan romaji</span></label>
      <button type="submit" className="primary-button" disabled={busy}>{saved ? <><Icon name="check" size={18} />Preferensi tersimpan</> : busy ? "Menyimpan…" : "Simpan preferensi"}</button>
    </form>
    <section className="settings-section"><h3>Data belajarmu</h3><p>Progres otomatis tersimpan di browser ini. Domain localhost, Vercel, dan browser iPad memiliki penyimpanan berbeda. Ekspor/pulihkan JSON atau gunakan cadangan akun untuk memindahkannya.</p>
      <button className="secondary-button" onClick={exportData}><Icon name="download" size={17} />Unduh cadangan JSON</button>
      <BackupRestore />
    </section>
    <section className="settings-section"><h3>Audio pembelajaran</h3><p>Pilih suara Jepang perangkat atau siapkan model suara lokal untuk semua tombol speaker.</p><button className="secondary-button" onClick={openAudioSettings}><Icon name="sound" size={17}/>Atur suara Jepang</button></section>
    <CloudBackup />
    <section className="settings-section"><h3>Tutor AI</h3><p>Belum diaktifkan. Template key tersedia di proyek; aplikasi belum mengirim data ke layanan AI. Jangan memakai awalan NEXT_PUBLIC untuk OpenAI key.</p></section>
    <button className="text-button" onClick={openCredits}>Sumber materi dan panduan huruf</button>
  </div>;
}

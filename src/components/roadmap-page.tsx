"use client";
import { useState } from "react";
import { ROADMAP, ROADMAP_SOURCES, checkpointId, roadmapEvidence, studyMinutes, type StageId } from "@/lib/roadmap";
import type { Page, Subject } from "@/lib/types";
import { useLearning } from "./learning-store";
import { Icon } from "./icon";
import { PhraseLibrary } from "./phrase-library";

export function RoadmapPage({ navigate }: { navigate: (page: Page) => void }) {
  const { state, update } = useLearning();
  const [tab, setTab] = useState<"path" | "phrases">("path");
  const [busy, setBusy] = useState(false);
  const selected = state.roadmap?.stage ?? "foundation";
  const stage = ROADMAP.find(item => item.id === selected) ?? ROADMAP[0];
  const completed = state.roadmap?.checkpoints ?? [];
  const plan = studyMinutes(state.preferences.minutes);
  function openStudy(subject: Subject) {
    try {
      window.sessionStorage.setItem("learn-japanese-level", selected === "foundation" ? "N5" : selected);
      window.sessionStorage.setItem("learn-japanese-subject", subject);
    } catch {}
    navigate("learn");
  }
  async function selectStage(id: StageId) {
    setBusy(true);
    await update(current => ({ ...current, roadmap: { stage: id, checkpoints: current.roadmap?.checkpoints ?? [] } }));
    setBusy(false);
  }
  async function toggle(id: string) {
    setBusy(true);
    await update(current => {
      const previous = current.roadmap?.checkpoints ?? [];
      return { ...current, roadmap: { stage: current.roadmap?.stage ?? selected, checkpoints: previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id] } };
    });
    setBusy(false);
  }
  return <>
    <div className="page-heading"><div><p className="eyebrow">学習の道筋 · arah belajar</p><h1>Satu tahap, satu kemampuan.</h1><p>Pilih titik mulai, latih dalam konteks, lalu periksa apa yang sudah bisa kamu lakukan.</p></div></div>
    <div className="subject-tabs"><button className={tab === "path" ? "active" : ""} aria-pressed={tab === "path"} onClick={() => setTab("path")}>Jalur belajar</button><button className={tab === "phrases" ? "active" : ""} aria-pressed={tab === "phrases"} onClick={() => setTab("phrases")}>Ungkapan & tips</button></div>
    {tab === "phrases" ? <PhraseLibrary/> : <>
      <div className="roadmap-layout">
        <nav className="roadmap-stages" aria-label="Tahapan roadmap">{ROADMAP.map((item, index) => <button key={item.id} disabled={busy} aria-current={selected === item.id ? "step" : undefined} onClick={() => selectStage(item.id)}><span className="stage-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{item.id === "foundation" ? "Fondasi" : item.id}</strong><small>{item.title}</small></span><span className="stage-count">{item.checkpoints.filter((_, i) => completed.includes(checkpointId(item.id, i))).length}/3</span></button>)}</nav>
        <section className="roadmap-detail" aria-label="Rencana tahap terpilih">
          <p className="eyebrow">{stage.id === "foundation" ? "SEBELUM N5" : stage.id} / TARGET KEMAMPUAN</p>
          <h2>{stage.title}</h2><p className="roadmap-aim">{stage.aim}</p>
          <p className="roadmap-focus"><strong>Fokus materi</strong>{stage.focus}</p>
          <button className="primary-button" onClick={() => openStudy(stage.subject)}>Buka materi tahap ini<Icon name="arrow" size={17}/></button>
          <div className="roadmap-checklist"><h3>Cek kemampuanmu</h3><p>Centang setelah kamu mencobanya sendiri. Ini refleksi pribadi, bukan hasil tes atau sertifikasi level.</p>{stage.checkpoints.map((text, index) => <label key={text}><input type="checkbox" disabled={busy} checked={completed.includes(checkpointId(stage.id, index))} onChange={() => toggle(checkpointId(stage.id, index))}/><span>{text}</span></label>)}</div>
          <p className="roadmap-evidence"><Icon name="book" size={16}/>{roadmapEvidence(state, selected)}<span>Catatan aktivitas aplikasi</span></p>
        </section>
      </div>
      <section className="roadmap-session"><div className="section-heading"><div><p className="eyebrow">RUTINITAS YANG BISA DIULANG</p><h2>Rencana {plan.total} menit hari ini.</h2></div><label>Durasi<select aria-label="Durasi rencana belajar" value={state.preferences.minutes} disabled={busy} onChange={async event => { const minutes = Number(event.target.value); setBusy(true); await update(current => ({ ...current, preferences: { ...current.preferences, minutes } })); setBusy(false); }}>{[...new Set([10, 20, 30, 45, 60, state.preferences.minutes])].sort((a,b) => a-b).map(minutes => <option key={minutes} value={minutes}>{minutes} menit</option>)}</select></label></div>
        <ol className="session-steps">
          <li><span>{plan.review}′</span><div><h3>Ingat kembali</h3><p>Buka kata yang jatuh tempo. Coba sebutkan arti sebelum membalik kartu.</p></div><button className="text-button" onClick={() => navigate("review")}>Review<Icon name="arrow" size={16}/></button></li>
          <li><span>{plan.input}′</span><div><h3>Baca atau dengarkan</h3><p>{selected === "foundation" ? "Pilih satu baris kana, dengarkan, lalu cocokkan bunyi dan bentuk." : "Buka satu materi sesuai tahapmu. Cari ide utama sebelum membuka arti kata."}</p></div><button className="text-button" onClick={() => openStudy(selected === "foundation" ? "kana" : "dokkai")}>Materi<Icon name="arrow" size={16}/></button></li>
          <li><span>{plan.output}′</span><div><h3>Gunakan lagi</h3><p>Pilih satu ungkapan, ucapkan, lalu ganti satu bagiannya dengan informasi tentang dirimu.</p></div><button className="text-button" onClick={() => setTab("phrases")}>Ungkapan<Icon name="arrow" size={16}/></button></li>
        </ol>
      </section>
      <details className="roadmap-notes"><summary>Cara mengevaluasi minggu ini</summary><ol><li>Pilih dua atau tiga target yang masih belum nyaman digunakan.</li><li>Ulangi satu teks tanpa bantuan romaji, lalu cek bagian yang terlewat.</li><li>Kerjakan latihan sesuai tahapmu dan tulis alasan jawaban yang salah.</li><li>Sesuaikan tahap atau durasi. Tidak perlu menunggu seluruh daftar kata hafal untuk mulai membaca.</li></ol><button className="text-button" onClick={() => { try { window.sessionStorage.setItem("learn-japanese-test-level", selected === "foundation" ? "N5" : selected); } catch {} navigate("tests"); }}>Buka bank latihan tahap ini<Icon name="arrow" size={16}/></button></details>
      <p className="source-caption">Roadmap disusun untuk aplikasi dengan rujukan berikut. Urutan kegiatan dan durasi adalah saran belajar; level JF/CEFR tidak disamakan langsung dengan JLPT.</p>
      <div className="roadmap-sources">{ROADMAP_SOURCES.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.name} ↗</a>)}</div>
    </>}
  </>;
}

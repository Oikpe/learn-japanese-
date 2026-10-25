"use client";
import { useState } from "react";
import { ROADMAP, roadmapEvidence, studyMinutes, type StageId } from "@/lib/roadmap";
import { COURSE_CHAPTERS, COURSE_MODULES, COURSE_SOURCES, chaptersForStage } from "@/lib/course";
import { completedSteps, openCourseStep, resumeStep } from "@/lib/course-progress";
import type { CourseChapter } from "@/lib/course-types";
import { useLearning } from "./learning-store";
import { PhraseLibrary } from "./phrase-library";
import { CourseReader } from "./course-reader";
import { useCourseSave } from "./use-course-save";

export function RoadmapPage({ openWriting, onDirtyChange }: { openWriting: (text: string) => void; onDirtyChange: (dirty: boolean) => void }) {
  const { state } = useLearning();
  const [tab, setTab] = useState<"path" | "phrases">("path");
  const [showIndex, setShowIndex] = useState(false);
  const { save, blocked, status, retry } = useCourseSave(onDirtyChange);
  const selected = state.roadmap?.stage ?? "foundation";
  const stage = ROADMAP.find(item => item.id === selected) ?? ROADMAP[0];
  const chapters = chaptersForStage(selected);
  const chapter = !showIndex ? chapters.find(item => item.id === state.course?.active?.chapterId) : undefined;
  const step = chapter ? resumeStep(state, chapter) : undefined;
  const recommended = chapters.find(item => completedSteps(state, item) < item.steps.length) ?? chapters[0];
  const checkpoints = state.roadmap?.checkpoints ?? [];
  const plan = studyMinutes(state.preferences.minutes);
  const enriched = COURSE_CHAPTERS.filter(item => item.practiceBank?.length);
  const practiceCount = enriched.reduce((sum, item) => sum + item.practiceBank!.length, 0);
  async function openChapter(item: CourseChapter) {
    if (await save(current => openCourseStep(current, item, resumeStep(current, item).id))) {
      setShowIndex(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
  async function selectStage(id: StageId) {
    if (await save(current => ({ ...current, roadmap: { stage: id, checkpoints: current.roadmap?.checkpoints ?? [] } }))) setShowIndex(true);
  }
  return <>
    <div className="page-heading"><div><p className="eyebrow">学習の道筋 · RUANG KURIKULUM</p><h1>Belajar, satu bab setiap kali.</h1><p>Kenali materi, coba latihan, lalu gunakan sendiri. Semua langkah ada di sini.</p></div></div>
    <div className="subject-tabs"><button disabled={blocked} className={tab === "path" ? "active" : ""} aria-pressed={tab === "path"} onClick={() => setTab("path")}>Jalur belajar</button><button disabled={blocked} className={tab === "phrases" ? "active" : ""} aria-pressed={tab === "phrases"} onClick={() => setTab("phrases")}>Ungkapan & tips</button></div>
    <div className="course-save-status" role={status === "error" ? "alert" : "status"}>{status === "saving" ? "Menyimpan progres…" : status === "saved" ? "Progres tersimpan di perangkat ini." : status === "error" ? "Perubahan belum tersimpan. Coba simpan lagi sebelum berpindah." : "Posisi, jawaban, dan catatan disimpan otomatis."}{status === "error" && <button className="text-button" onClick={retry}>Coba simpan lagi</button>}</div>
    {tab === "phrases" ? <PhraseLibrary/> : <>
      <nav className="course-levels" aria-label="Tahapan roadmap">{ROADMAP.map(item => {
        const items = chaptersForStage(item.id), done = items.filter(value => completedSteps(state, value) === value.steps.length).length;
        return <button key={item.id} disabled={blocked} aria-current={selected === item.id ? "step" : undefined} onClick={() => selectStage(item.id)}><strong>{item.id === "foundation" ? "Fondasi" : item.id}</strong><small>{done}/{items.length} bab</small></button>;
      })}</nav>
      {chapter && step ? <>
        <div className="course-reader-toolbar"><button className="text-button" disabled={blocked} onClick={() => setShowIndex(true)}>← Daftar modul & bab</button><span>{COURSE_MODULES.find(item => item.id === chapter.moduleId)?.title}</span></div>
        <CourseReader chapter={chapter} step={step} nextChapter={COURSE_CHAPTERS[COURSE_CHAPTERS.findIndex(item => item.id === chapter.id) + 1]} save={save} blocked={blocked} openChapter={openChapter} openWriting={openWriting}/>
      </> : <>
        <section className="course-overview" aria-label="Kurikulum tahap terpilih"><div><p className="eyebrow">{selected === "foundation" ? "SEBELUM N5" : selected} / {COURSE_MODULES.filter(item => item.stage === selected).length} MODUL · {chapters.length} BAB · {chapters.reduce((sum, item) => sum + item.steps.length, 0)} LANGKAH</p><h2>{stage.title}</h2><p>{stage.aim}</p><p className="course-scope">{selected === "foundation" ? "Paket kana bertahap: bentuk, bacaan, bunyi, dan praktik. Pilih bab pertama jika baru mulai." : selected === "N5" ? "Kalimat pertama, bentuk て・ない・た, dan lima bab konteks sehari-hari. Bab perkenalan, kegiatan harian, serta ketiga bentuk kata kerja dilengkapi masing-masing 30 soal tambahan. Ini jalur pengantar, belum mencakup seluruh materi ujian N5." : "Lima bab latihan konteks terpilih. Jalur ini belum merupakan silabus lengkap; gunakan prasyarat modul untuk memilih titik mulai."}</p></div><aside><p className="eyebrow">LANGKAH YANG DISARANKAN</p><h3>{recommended.title}</h3><p>{recommended.goal}</p><button className="primary-button" disabled={blocked} onClick={() => openChapter(recommended)}>{completedSteps(state, recommended) ? "Lanjutkan bab" : "Mulai bab"} →</button></aside></section>
        <p className="course-placement">Sudah pernah belajar? Semua bab dapat dibuka. Urutan ini saran belajar; progres mencatat kegiatan, bukan sertifikasi kemampuan.</p>
        <div className="course-module-list">{COURSE_MODULES.filter(item => item.stage === selected).map(module => <section className="course-module" key={module.id}><header><h3>{module.title}</h3><p>{module.description}</p><p><strong>Bekal yang disarankan:</strong> {module.prerequisite}</p></header><ol>{module.chapterIds.map(id => {
          const item = chapters.find(candidate => candidate.id === id)!;
          const count = completedSteps(state, item);
          return <li key={id}><button disabled={blocked} onClick={() => openChapter(item)} aria-label={`Buka bab: ${item.title}`}><span className="course-chapter-number">{String(chapters.indexOf(item) + 1).padStart(2, "0")}</span><span className="course-chapter-copy"><strong>{item.title}</strong><small>{item.goal}</small></span><span className="course-chapter-meta">{count === item.steps.length ? "Selesai ✓" : `${count}/${item.steps.length} langkah`}<small>±{item.minutes} menit</small>{!!item.practiceBank?.length && <small>+{item.practiceBank.length} soal opsional</small>}</span><span aria-hidden="true">→</span></button></li>;
        })}</ol></section>)}</div>
        <details className="roadmap-checklist course-reflection"><summary>Refleksi kemampuan · {stage.id === "foundation" ? "Fondasi" : stage.id}</summary><p>Checklist pribadimu dari roadmap sebelumnya tetap tersimpan. Centang ini terpisah dari penyelesaian bab.</p>{stage.checkpoints.map(checkpoint => <label key={checkpoint.id}><input type="checkbox" disabled={blocked} checked={checkpoints.includes(checkpoint.id)} onChange={() => save(current => {
          const previous = current.roadmap?.checkpoints ?? [];
          return { ...current, roadmap: { stage: selected, checkpoints: previous.includes(checkpoint.id) ? previous.filter(value => value !== checkpoint.id) : [...previous, checkpoint.id] } };
        })}/><span>{checkpoint.text}</span></label>)}<p className="roadmap-evidence">{roadmapEvidence(state, selected)}<span>Catatan aktivitas aplikasi</span></p></details>
        <section className="roadmap-session"><div className="section-heading"><div><p className="eyebrow">RUTINITAS YANG BISA DIULANG</p><h2>Rencana {plan.total} menit hari ini.</h2></div><label>Durasi<select aria-label="Durasi rencana belajar" value={state.preferences.minutes} disabled={blocked} onChange={event => { const minutes = Number(event.target.value); void save(current => ({ ...current, preferences: { ...current.preferences, minutes } })); }}>{[...new Set([10, 20, 30, 45, 60, state.preferences.minutes])].sort((a,b) => a-b).map(minutes => <option key={minutes} value={minutes}>{minutes} menit</option>)}</select></label></div><ol className="session-steps"><li><span>{plan.review}′</span><div><h3>Ingat kembali</h3><p>Buka catatan bab sebelumnya. Ucapkan kata atau jelaskan polanya tanpa contoh.</p></div></li><li><span>{plan.input}′</span><div><h3>Pelajari satu bagian</h3><p>Kerjakan materi, lalu periksa pemahaman lewat kuis di dalam bab.</p></div><button className="text-button" disabled={blocked} onClick={() => openChapter(recommended)}>Buka bab →</button></li><li><span>{plan.output}′</span><div><h3>Gunakan sendiri</h3><p>Selesaikan tugas penggunaan dan tulis hal yang ingin kamu ulangi.</p></div></li></ol></section>
      </>}
      <details className="roadmap-notes course-sources"><summary>Cakupan dan rujukan kurikulum</summary><p>{COURSE_MODULES.length} modul, {COURSE_CHAPTERS.length} bab orisinal: {chaptersForStage("foundation").length} Fondasi, {chaptersForStage("N5").length} N5, dan masing-masing 5 N4–N1. Fondasi–N5 adalah pengantar; N4–N1 latihan konteks terpilih, bukan kursus lengkap atau jaminan kelulusan JLPT. Bentuk て・ない・た dasar tersedia; adjektiva, fungsi konjugasi lanjutan, dan cakupan tata bahasa yang lebih luas masih perlu ditambah. Materi belum ditinjau pengajar.</p><p>{enriched.length} bab diperkaya dengan {practiceCount} soal opsional, contoh terbimbing, dan sumber per materi. Soal memakai pilihan ganda, termasuk isian terarah dan koreksi kalimat; jawaban tulisan bebas belum dinilai otomatis. Level JF/CEFR tidak disamakan langsung dengan JLPT.</p><div className="roadmap-sources">{COURSE_SOURCES.map(source => <div key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a><p>{source.use}</p></div>)}</div></details>
    </>}
  </>;
}

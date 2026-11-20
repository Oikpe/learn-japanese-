"use client";
import { useState } from "react";
import { ROADMAP, roadmapEvidence, type StageId } from "@/lib/roadmap";
import { COURSE_CHAPTERS, COURSE_MODULES, COURSE_SOURCES, chaptersForStage } from "@/lib/course";
import { completedSteps, openCourseStep, resumePage, resumeStep, suggestedChapter } from "@/lib/course-progress";
import type { CourseChapter } from "@/lib/course-types";
import { useLearning } from "./learning-store";
import { PhraseLibrary } from "./phrase-library";
import { CourseReader } from "./course-reader";
import { Dialog } from "./dialog";
import { CoursePlanPanel } from "./course-plan";
import { useCourseSave } from "./use-course-save";

const stageSequence: Record<StageId, string> = {
  "foundation": "Pelajari bunyi per baris, gabungkan kana menjadi kata, lalu baca dan dengarkan kata itu sebelum beralih ke katakana.",
  "N5": "Mulai dari kalimat tentang diri sendiri. Pelajari perubahan kata kerja sebelum memakai bentuknya dalam jadwal, belanja, dan percakapan.",
  "N4": "Ikuti petunjuk dan tenggat terlebih dahulu. Lalu gunakan sebab dan permintaan bantuan untuk menjelaskan perubahan rencana.",
  "N3": "Temukan aturan dan pengecualian dalam pengumuman. Lalu bedakan informasi yang dilaporkan dari keputusan penuturnya.",
  "N2": "Baca dua sisi sebuah kebijakan, telusuri angka ke kelompok asalnya, lalu nilai siapa yang terdampak oleh keputusan.",
  "N1": "Temukan tesis dan batas kesimpulan penulis. Lalu uji apakah sebuah contoh mendukung definisi, asumsi, atau keberatannya."
};

export function RoadmapPage({ openWriting, onDirtyChange }: { openWriting: (text: string) => void; onDirtyChange: (dirty: boolean) => void }) {
  const { state } = useLearning();
  const [tab, setTab] = useState<"path" | "phrases">("path");
  const showIndex = state.course?.view === "index";
  const [resumePrompt, setResumePrompt] = useState<CourseChapter | undefined>(() => {
    const active = COURSE_CHAPTERS.find(item => item.id === state.course?.active?.chapterId);
    return state.course?.view !== "index" && active?.stage === (state.roadmap?.stage ?? "foundation") && (resumeStep(state, active).id !== active.steps[0].id || resumePage(state, active, resumeStep(state, active)) > 0) ? active : undefined;
  });
  const { save, blocked, status, retry } = useCourseSave(onDirtyChange);
  const selected = state.roadmap?.stage ?? "foundation";
  const stage = ROADMAP.find(item => item.id === selected) ?? ROADMAP[0];
  const chapters = chaptersForStage(selected);
  const chapter = !showIndex ? chapters.find(item => item.id === state.course?.active?.chapterId) : undefined;
  const step = chapter ? resumeStep(state, chapter) : undefined;
  const recommended = suggestedChapter(state, chapters)!;
  const checkpoints = state.roadmap?.checkpoints ?? [];
  const enriched = COURSE_CHAPTERS.filter(item => item.practiceBank?.length);
  const practiceCount = enriched.reduce((sum, item) => sum + item.practiceBank!.length, 0);
  async function openChapter(item: CourseChapter, restart = false) {
    if (await save(current => openCourseStep(current, item, restart ? item.steps[0].id : resumeStep(current, item).id, restart ? 0 : resumePage(current, item, resumeStep(current, item))))) {
      setResumePrompt(undefined);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
  function chooseChapter(item: CourseChapter) {
    const step = resumeStep(state, item);
    if (step.id !== item.steps[0].id || resumePage(state, item, step) > 0) setResumePrompt(item);
    else void openChapter(item);
  }
  async function retrySave() {
    if (await retry() && resumePrompt) {
      setResumePrompt(undefined);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
  async function selectStage(id: StageId) {
    await save(current => ({ ...current, roadmap: { stage: id, checkpoints: current.roadmap?.checkpoints ?? [] }, course: { ...current.course, chapters: current.course?.chapters ?? {}, view: "index" } }));
  }
  return <>
    {resumePrompt && <Dialog title="Ingin membaca materi dari awal?" onClose={() => setResumePrompt(undefined)}>
      <div className="course-resume"><p><strong>{resumePrompt.title}</strong></p><p>Terakhir dibuka: {resumeStep(state, resumePrompt).title}, bagian {resumePage(state, resumePrompt, resumeStep(state, resumePrompt)) + 1}.</p><p>Membaca ulang tidak menghapus jawaban, catatan, atau progresmu.</p><div><button className="primary-button" disabled={blocked} onClick={() => void openChapter(resumePrompt)}>Lanjutkan posisi terakhir</button><button className="secondary-button" disabled={blocked} onClick={() => void openChapter(resumePrompt, true)}>Baca dari awal bab</button></div>{status === "error" && <p role="alert">Posisi belum tersimpan. <button className="text-button" onClick={retrySave}>Coba simpan lagi</button></p>}</div>
    </Dialog>}
    <div className={`page-heading ${chapter ? "reader-heading" : ""}`}><div><h1>Jalur belajar</h1></div></div>
    <div className="subject-tabs"><button disabled={blocked} className={tab === "path" ? "active" : ""} aria-pressed={tab === "path"} onClick={() => setTab("path")}>Jalur belajar</button><button disabled={blocked} className={tab === "phrases" ? "active" : ""} aria-pressed={tab === "phrases"} onClick={() => setTab("phrases")}>Ungkapan & tips</button></div>
    <div className="course-save-status" role={status === "error" ? "alert" : "status"}>{status === "saving" ? "Menyimpan progres…" : status === "saved" ? "Progres tersimpan di perangkat ini." : status === "error" ? "Perubahan belum tersimpan. Coba simpan lagi sebelum berpindah." : ""}{status === "error" && <button className="text-button" onClick={retrySave}>Coba simpan lagi</button>}</div>
    {tab === "phrases" ? <PhraseLibrary/> : <>
      {(!chapter || !step) && <nav className="course-levels" aria-label="Tahapan roadmap">{ROADMAP.map(item => {
        const items = chaptersForStage(item.id), done = items.filter(value => completedSteps(state, value) === value.steps.length).length;
        return <button key={item.id} disabled={blocked} aria-current={selected === item.id ? "step" : undefined} onClick={() => selectStage(item.id)}><strong>{item.id === "foundation" ? "Fondasi" : item.id}</strong><small>{done}/{items.length} bab</small></button>;
      })}</nav>}
      {chapter && step ? <>
        <div className="course-reader-toolbar"><button className="text-button" disabled={blocked} onClick={() => save(current => ({ ...current, course: { ...current.course, chapters: current.course?.chapters ?? {}, view: "index" } }))}>← Daftar modul & bab</button><span>{COURSE_MODULES.find(item => item.id === chapter.moduleId)?.title}</span></div>
        <CourseReader chapter={chapter} step={step} nextChapter={COURSE_CHAPTERS[COURSE_CHAPTERS.findIndex(item => item.id === chapter.id) + 1]} save={save} blocked={blocked} openChapter={chooseChapter} openWriting={openWriting}/>
      </> : <>
        <section className="course-overview" aria-label="Kurikulum tahap terpilih"><div><p className="eyebrow">{selected === "foundation" ? "SEBELUM N5" : selected} / {COURSE_MODULES.filter(item => item.stage === selected).length} MODUL · {chapters.length} BAB · {chapters.reduce((sum, item) => sum + item.steps.length, 0)} LANGKAH</p><h2>{stage.title}</h2><p className="course-scope">{stageSequence[selected]}</p></div><aside><p className="eyebrow">LANGKAH YANG DISARANKAN</p><h3>{recommended.title}</h3><button className="primary-button" disabled={blocked} onClick={() => chooseChapter(recommended)}>{completedSteps(state, recommended) ? "Lanjutkan bab" : "Mulai bab"} →</button></aside></section>

        <CoursePlanPanel key={selected} stage={selected} chapters={chapters} save={save} blocked={blocked}/>
        <div className="course-module-list">{COURSE_MODULES.filter(item => item.stage === selected).map(module => <section className="course-module" key={module.id}><header><h3>{module.title}</h3><details><summary>Bekal modul</summary><p>{module.prerequisite}</p></details></header><ol>{module.chapterIds.map(id => {
          const item = chapters.find(candidate => candidate.id === id)!;
          const count = completedSteps(state, item);
          return <li key={id}><button disabled={blocked} onClick={() => chooseChapter(item)} aria-label={`Buka bab: ${item.title}`}><span className="course-chapter-number">{String(chapters.indexOf(item) + 1).padStart(2, "0")}</span><span className="course-chapter-copy"><strong>{item.title}</strong>{item.steps.find(step => step.id === "transfer-v1") && <small>{item.goal}</small>}</span><span className="course-chapter-meta">{count === item.steps.length ? "Selesai ✓" : `${count}/${item.steps.length} langkah`}<small>±{item.minutes} menit</small>{!!item.practiceBank?.length && <small>+{item.practiceBank.length} soal opsional</small>}</span><span aria-hidden="true">→</span></button></li>;
        })}</ol></section>)}</div>
        <details className="roadmap-checklist course-reflection"><summary>Refleksi kemampuan · {stage.id === "foundation" ? "Fondasi" : stage.id}</summary><p>Checklist pribadimu dari roadmap sebelumnya tetap tersimpan. Centang ini terpisah dari penyelesaian bab.</p>{stage.checkpoints.map(checkpoint => <label key={checkpoint.id}><input type="checkbox" disabled={blocked} checked={checkpoints.includes(checkpoint.id)} onChange={() => save(current => {
          const previous = current.roadmap?.checkpoints ?? [];
          return { ...current, roadmap: { stage: selected, checkpoints: previous.includes(checkpoint.id) ? previous.filter(value => value !== checkpoint.id) : [...previous, checkpoint.id] } };
        })}/><span>{checkpoint.text}</span></label>)}<p className="roadmap-evidence">{roadmapEvidence(state, selected)}<span>Catatan aktivitas aplikasi</span></p></details>

      </>}
      <details className="roadmap-notes course-sources"><summary>Cakupan dan rujukan kurikulum</summary><p>{COURSE_MODULES.length} modul, {COURSE_CHAPTERS.length} bab orisinal: {chaptersForStage("foundation").length} Fondasi, {chaptersForStage("N5").length} N5, dan masing-masing 5 N4–N1. Fondasi–N5 adalah pengantar; N4–N1 latihan konteks terpilih, bukan kursus lengkap atau jaminan kelulusan JLPT. Bentuk て・ない・た dasar tersedia; adjektiva, fungsi konjugasi lanjutan, dan cakupan tata bahasa yang lebih luas masih perlu ditambah. Materi belum ditinjau pengajar.</p><p>{enriched.length} bab diperkaya dengan {practiceCount} soal opsional, contoh terbimbing, dan sumber per materi. Soal memakai pilihan ganda, termasuk isian terarah dan koreksi kalimat; jawaban tulisan bebas belum dinilai otomatis. Level JF/CEFR tidak disamakan langsung dengan JLPT.</p><div className="roadmap-sources">{COURSE_SOURCES.map(source => <div key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a><p>{source.use}</p></div>)}</div></details>
    </>}
  </>;
}

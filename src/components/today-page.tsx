"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { KANA, LESSONS, WORD_OF_DAY } from "@/lib/content";
import { getDueReviews } from "@/lib/learning";
import { chaptersForStage, COURSE_MODULES } from "@/lib/course";
import { completedSteps, openCourseStep, resumeStep, suggestedChapter } from "@/lib/course-progress";
import type { Page, Subject } from "@/lib/types";
import { Icon } from "./icon";
import { useLearning } from "./learning-store";
import { AudioButton } from "./audio-button";

const LearningScene = dynamic(() => import("./learning-scene").then(module => module.LearningScene), { loading: () => <p role="status">Memuat latihan gambar…</p> });
const JapaneseText = dynamic(() => import("./japanese-text").then(module => module.JapaneseText), { loading: () => <p role="status">Memuat contoh kalimat…</p> });

type TodayPageProps = {
  navigate: (page: Page) => void;
  openKana: (character: string) => void;
  openLesson: (id: string) => void;
  openProgress: () => void;
  saveWord: (id: string) => Promise<void>;
};

const subjects = [
  { id: "kana", glyph: "あ", title: "Kana", detail: "Hiragana & katakana" },
  { id: "kanji", glyph: "漢", title: "Kanji", detail: "Bacaan & goresan" },
  { id: "goi", glyph: "言", title: "Kosakata", detail: "Arti & contoh kalimat" },
  { id: "bunpou", glyph: "文", title: "Tata bahasa", detail: "Pola & penggunaan" },
] as const;

export function TodayPage({ navigate, openKana, openLesson, openProgress, saveWord }: TodayPageProps) {
  const { state, update } = useLearning();
  const [opening, setOpening] = useState(false);
  const [sceneOpen, setSceneOpen] = useState(false);
  const [wordOpen, setWordOpen] = useState(false);
  const due = getDueReviews(state).length;
  const chapter = suggestedChapter(state, chaptersForStage(state.roadmap?.stage ?? "foundation"))!;
  const module = COURSE_MODULES.find(item => item.id === chapter.moduleId)!;
  const currentStep = resumeStep(state, chapter);
  const count = completedSteps(state, chapter);
  const complete = count === chapter.steps.length;
  const started = state.course?.active?.chapterId === chapter.id || count > 0;
  const study = chapter.steps.find(item => item.kind === "study");
  const previewCharacters = Array.from(study?.kana ?? study?.kanji ?? "").slice(0, 5);
  const nextLesson = LESSONS.find(lesson => lesson.subject === "dokkai" && !state.completedLessons.includes(lesson.id)) ?? LESSONS[0];
  const kana = KANA.find(item => item.character === state.lastCharacter) ?? KANA[0];
  const savedWord = state.savedWordIds.includes(WORD_OF_DAY.id);
  const date = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Jakarta" }).format(new Date());

  function openSubject(subject: Subject) {
    try { window.sessionStorage.setItem("learn-japanese-subject", subject); } catch {}
    navigate("learn");
  }

  async function continueChapter() {
    if (opening) return;
    setOpening(true);
    const saved = await update(current => openCourseStep(current, chapter, resumeStep(current, chapter).id));
    setOpening(false);
    if (saved) navigate("roadmap");
  }

  return <div className="today-dashboard">
    <header className="home-heading"><h1>{state.preferences.name ? `Hari ini, ${state.preferences.name}` : "Belajar hari ini"}</h1><p>{date}</p></header>
    <section className="continue-card" aria-labelledby="next-chapter-title">
      <div className="continue-copy">
        <p className="continue-context">{chapter.stage === "foundation" ? "Fondasi" : chapter.stage}<span>·</span>{module.title.replace(/^\d+\s*\/\s*/, "")}<span>·</span>± {chapter.minutes} menit</p>
        <h2 id="next-chapter-title">{chapter.title}</h2>
        <p className="continue-goal">{chapter.goal}</p>
        <div className="continue-progress"><progress max={chapter.steps.length} value={count} aria-label="Progres bab"/><span>{count} dari {chapter.steps.length} langkah selesai</span></div>
        <p className="continue-current">{complete ? "Untuk mengulang" : "Berikutnya"}: <strong>{currentStep.title}</strong></p>
        <div className="continue-actions"><button className="primary-button" disabled={opening} onClick={continueChapter}>{opening ? "Membuka…" : complete ? "Ulangi bab" : started ? "Lanjutkan bab" : "Mulai bab"}<Icon name="arrow" size={18}/></button><a href="#roadmap" className="text-button">Lihat semua bab</a></div>
      </div>
      <div className="lesson-preview"><span>Di bab ini</span>
        {previewCharacters.length ? <div className="lesson-preview-kana">{previewCharacters.map(character => <div key={character}><span lang="ja">{character}</span>{state.preferences.showRomaji && <small>{KANA.find(item => item.character === character)?.romaji}</small>}</div>)}</div> : <p lang="ja" className="lesson-preview-example">{study?.words?.[0]?.japanese ?? study?.example ?? chapter.steps.find(item => item.kind === "practice")?.example}</p>}
        <p>{previewCharacters.length ? "Bentuk dan bunyi huruf" : study?.words?.[0]?.meaning ?? study?.translation}</p>
      </div>
    </section>
    <div className="home-tools">
      <section aria-labelledby="home-materials"><div className="section-heading"><h2 id="home-materials">Cari materi</h2><a className="text-button" href="#learn">Semua materi</a></div>
        <div className="subject-launchers">{subjects.map(item => <button className="subject-launcher" key={item.id} onClick={() => openSubject(item.id)}><span className="subject-glyph" lang="ja" aria-hidden="true">{item.glyph}</span><span><strong>{item.title}</strong><small>{item.detail}</small></span></button>)}</div>
      </section>
      <section aria-labelledby="home-practice"><div className="section-heading"><h2 id="home-practice">Latihan singkat</h2><button className="text-button" onClick={openProgress}>Catatan progres</button></div>
        <div className="routine-list">
          <button className="routine-row" onClick={() => navigate(due ? "review" : "library")}><Icon name="repeat" size={23}/><span><strong>{due ? `Ulangi ${due} kata` : "Kumpulkan kata untuk review"}</strong><small>{due ? "Kata yang sudah masuk jadwal pengulangan" : "Pilih kata dari kamus atau tambahkan sendiri"}</small></span></button>
          <button className="routine-row" onClick={() => openKana(kana.character)}><Icon name="pen" size={23}/><span><strong>Latihan menulis <span lang="ja">{kana.character}</span></strong><small>{kana.romaji} · lihat goresan, lalu coba menulis</small></span></button>
          <button className="routine-row" onClick={() => openLesson(nextLesson.id)}><Icon name="book" size={23}/><span><strong>{nextLesson.title}</strong><small>Membaca · {nextLesson.level ?? "N5"} · ± {nextLesson.minutes} menit</small></span></button>
        </div>
      </section>
    </div>
    <details className="home-word" onToggle={event => setWordOpen(event.currentTarget.open)}><summary><span>Kata pilihan</span><ruby lang="ja">{WORD_OF_DAY.japanese}<rt>{WORD_OF_DAY.reading}</rt></ruby><span>{WORD_OF_DAY.meaning}</span></summary>
      {wordOpen && <div className="home-word-content"><AudioButton text={WORD_OF_DAY.reading} label="Dengarkan kata teman"/><JapaneseText text={WORD_OF_DAY.example!} compact/><button className="secondary-button" disabled={savedWord} onClick={() => saveWord(WORD_OF_DAY.id)}>{savedWord ? "Sudah di koleksi" : "Simpan kata ini"}</button></div>}
    </details>
    <details className="scene-disclosure" onToggle={event => setSceneOpen(event.currentTarget.open)}><summary>Latihan gambar: kosakata di kedai Jepang</summary>{sceneOpen && <LearningScene saveWord={saveWord}/>}</details>
  </div>;
}

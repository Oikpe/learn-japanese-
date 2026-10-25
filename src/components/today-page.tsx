"use client";
import { KANA, LESSONS, WORD_OF_DAY } from "@/lib/content";
import { getDueReviews, localDateKey } from "@/lib/learning";
import type { Page } from "@/lib/types";
import { Icon } from "./icon";
import { KanaGuide } from "./kana-guide";
import { LearningScene } from "./learning-scene";
import { useLearning } from "./learning-store";
import { JapaneseText } from "./japanese-text";
import { AudioButton } from "./audio-button";
import { COUNTS, LEVELS } from "@/lib/curriculum";

type TodayPageProps = { navigate: (page: Page) => void; openKana: (character: string) => void; openLesson: (id: string) => void; openProgress: () => void; saveWord: (id: string) => Promise<void> };
export function TodayPage({ navigate, openKana, openLesson, openProgress, saveWord }: TodayPageProps) {
  const { state } = useLearning();
  const today = localDateKey();
  const activities = state.activities.filter(item => localDateKey(item.createdAt) === today);
  const due = getDueReviews(state).length;
  const nextLesson = LESSONS.find(lesson => lesson.subject === "dokkai" && !state.completedLessons.includes(lesson.id)) ?? LESSONS[0];
  const kana = KANA.find(item => item.character === state.lastCharacter) ?? KANA[0];
  const practiced = new Set(state.writing.flatMap(attempt => attempt.cells ? attempt.cells.filter(cell => cell.strokes.length).map(cell => cell.character) : [attempt.character]));
  const date = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Jakarta" }).format(new Date());
  return <>
    <div className="page-heading"><div><p className="eyebrow">CATATAN BELAJAR / {date}</p><h1>Selamat belajar{state.preferences.name ? ", " + state.preferences.name : ""}.</h1><p>Materi, latihan, dan kata yang ingin kamu ingat.</p></div><button className="quiet-button" onClick={openProgress}>Catatan progres<Icon name="arrow" size={16}/></button></div>
    <div className="journal-grid">
      <section className="journal-main">
        <div className="section-heading"><span className="eyebrow">01 / LANJUTKAN BELAJAR</span><span>{nextLesson.level ?? "N5"} · membaca · {nextLesson.minutes} menit</span></div>
        <h2 className="journal-title">{nextLesson.title}</h2>
        <JapaneseText text={nextLesson.japanese}/>
        <div className="journal-lesson-footer"><button className="primary-button" onClick={() => openLesson(nextLesson.id)}>Buka pelajaran<Icon name="arrow" size={17}/></button><button className="text-button" onClick={() => navigate("learn")}>Pilih materi lain</button></div>
        <div className="journal-practice"><div className="journal-kana"><KanaGuide character={kana.character} showNumbers={false}/></div><div><h3>Latihan tulisan</h3><p>{kana.script} · {kana.romaji} · {practiced.size} karakter pernah dicoba</p></div><button className="text-button" onClick={() => openKana(kana.character)}>{practiced.size ? "Lanjutkan latihan huruf" : "Mulai belajar hiragana"}<Icon name="arrow" size={16}/></button></div>
      </section>
      <aside className="journal-side">
        <div className="section-heading"><span className="eyebrow">HARI INI</span><span>{state.preferences.minutes} menit direncanakan</span></div>
        <button className="review-due" onClick={() => navigate(due ? "review" : "library")}><strong>{due.toString().padStart(2, "0")}</strong><span>kata menunggu review<small>{due ? "Mulai sesi review →" : "Kumpulkan kata dari materi →"}</small></span></button>
        <div className="journal-stats"><div><strong>{activities.length}</strong><span>aktivitas hari ini</span></div><div><strong>{state.completedLessons.length}</strong><span>materi selesai</span></div></div>
        <div className="journal-word"><div className="section-heading"><span className="eyebrow">SATU KATA</span><AudioButton text={WORD_OF_DAY.reading} label="Dengarkan kata teman"/></div><ruby lang="ja">{WORD_OF_DAY.japanese}<rt>{WORD_OF_DAY.reading}</rt></ruby><h3>{WORD_OF_DAY.meaning}</h3><JapaneseText text={WORD_OF_DAY.example!} compact/><button className="text-button" onClick={() => saveWord(WORD_OF_DAY.id)}><Icon name={state.savedWordIds.includes(WORD_OF_DAY.id) ? "check" : "plus"} size={15}/>{state.savedWordIds.includes(WORD_OF_DAY.id) ? "Sudah di koleksi" : "Simpan kata ini"}</button></div>
      </aside>
    </div>
    <section className="level-index"><div className="section-heading"><div><span className="eyebrow">02 / INDEKS MATERI</span><h2>Dari dasar sampai tingkat lanjut.</h2></div><button className="text-button" onClick={() => navigate("learn")}>Buka ruang belajar<Icon name="arrow" size={16}/></button></div><div className="level-index-table"><div className="level-index-header"><span>Tingkat</span><span>Kosakata</span><span>Kanji</span><span>Pola bahasa</span></div>{LEVELS.map(level => <button key={level} onClick={() => { window.sessionStorage.setItem("learn-japanese-level", level); navigate("learn"); }}><strong>{level}</strong><span>{COUNTS[level].vocab.toLocaleString("id-ID")}</span><span>{COUNTS[level].kanji.toLocaleString("id-ID")}</span><span>{COUNTS[level].grammar}<Icon name="arrow" size={16}/></span></button>)}</div><p className="source-caption">Indeks komunitas OpenJLPT / JMdict / KANJIDIC2. Definisi impor dalam bahasa Inggris; latihan konteks dengan pembahasan Indonesia.</p></section>
    <section className="journal-tools"><button onClick={() => navigate("video")}><Icon name="video" size={25}/><span><strong>Belajar dari videomu</strong><small>Unggah klip, ikuti transkrip, ulangi percakapan.</small></span><Icon name="arrow" size={18}/></button><button onClick={() => navigate("tests")}><Icon name="test" size={25}/><span><strong>Bank latihan & workbook</strong><small>JLPT 2012/2018, J.TEST, JFT-Basic, dan Irodori.</small></span><Icon name="arrow" size={18}/></button></section>
    <a className="roadmap-home-link" href="#roadmap"><Icon name="roadmap" size={23}/><span><strong>{state.course?.active ? "Lanjutkan bab di Roadmap" : "Mulai jalur belajar di Roadmap"}</strong><small>Modul berurutan · materi, kuis, dan catatan dalam satu bab</small></span><Icon name="arrow" size={18}/></a>
    <details className="scene-disclosure"><summary>Latihan tambahan: kosakata di kedai Jepang<span>4 benda · kata & partikel</span></summary><LearningScene saveWord={saveWord}/></details>
  </>;
}

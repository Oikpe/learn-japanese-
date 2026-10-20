"use client";

import { KANA, LESSONS, SUBJECTS, WORD_OF_DAY } from "@/lib/content";
import { getDueReviews, localDateKey, subjectStats } from "@/lib/learning";
import type { Page } from "@/lib/types";
import { Icon } from "./icon";
import { KanaGuide } from "./kana-guide";
import { LearningScene } from "./learning-scene";
import { useLearning } from "./learning-store";

type TodayPageProps = {
  navigate: (page: Page) => void;
  openKana: (character: string) => void;
  openLesson: (id: string) => void;
  openProgress: () => void;
  saveWord: (id: string) => Promise<void>;
};

export function TodayPage({ navigate, openKana, openLesson, openProgress, saveWord }: TodayPageProps) {
  const { state, speak } = useLearning();
  const today = localDateKey();
  const activities = state.activities.filter(activity => localDateKey(activity.createdAt) === today);
  const writing = state.writing.filter(attempt => localDateKey(attempt.createdAt) === today);
  const due = getDueReviews(state).length;
  const nextLesson = LESSONS.find(lesson => !state.completedLessons.includes(lesson.id)) ?? LESSONS[0];
  const selectedKana = KANA.find(kana => kana.character === state.lastCharacter) ?? KANA[0];
  const practiced = new Set(state.writing.flatMap(attempt => attempt.cells ? attempt.cells.filter(cell => cell.strokes.length).map(cell => cell.character) : [attempt.character]));
  const dayLabel = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Jakarta" }).format(new Date());
  const dailyTasks = [
    { title: "Gerakkan tanganmu", detail: "Tulis huruf, kata, atau satu kalimat", complete: writing.length > 0, action: () => navigate("practice") },
    { title: "Pahami satu pola", detail: nextLesson.title, complete: activities.some(activity => activity.correct === true && activity.subject !== "kana"), action: () => openLesson(nextLesson.id) },
    { title: "Panggil kembali ingatan", detail: due ? `${due} kata siap diulang` : "Pilih kata dari pustakamu", complete: activities.some(activity => activity.title.startsWith("Review:")), action: () => navigate(due ? "review" : "library") },
  ];

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">{dayLabel}</p><h1>Selamat belajar{state.preferences.name ? `, ${state.preferences.name}` : ""}.</h1><p>Hari ini, bawa bahasa Jepang ke keseharianmu.</p></div><button className="quiet-button" onClick={openProgress}><Icon name="grid" size={17} />Lihat progres</button></div>
      <LearningScene saveWord={saveWord} />
      <section className="kana-quick-practice" aria-label="Latihan huruf berikutnya">
        <div className="quick-kana-visual"><KanaGuide character={selectedKana.character} showNumbers={false} /></div>
        <div><span className="eyebrow">Bentuk kecil, fondasi penting</span><h2>Giliran tanganmu mengingat.</h2><p>{selectedKana.script} / {selectedKana.romaji} · rencana {state.preferences.minutes} menit sehari</p></div>
        <button className="secondary-button" onClick={() => openKana(selectedKana.character)}>{practiced.size ? "Lanjutkan latihan huruf" : "Mulai belajar hiragana"}<Icon name="pen" size={17} /></button>
      </section>
      <div className="today-layout">
        <div className="today-primary">
          <section className="section-block">
            <div className="section-heading"><h2>Rencana hari ini</h2><span>{dailyTasks.filter(task => task.complete).length} / 3 dicoba</span></div>
            <div className="daily-plan">{dailyTasks.map((task, index) => (
              <button className="daily-task" key={task.title} onClick={task.action}>
                <span className={`task-number ${task.complete ? "task-complete" : ""}`}>{task.complete ? <Icon name="check" size={18} /> : `0${index + 1}`}</span>
                <span className="task-copy"><strong>{task.title}</strong><span>{task.detail}</span></span><Icon name="chevron" size={17} />
              </button>
            ))}</div>
          </section>
          <section className="section-block">
            <div className="section-heading"><h2>Bukan cuma hafalan huruf</h2><button className="text-button" onClick={() => navigate("learn")}>Semua materi</button></div>
            <div className="subject-overview">{SUBJECTS.map(subject => {
              const lesson = LESSONS.find(lesson => lesson.subject === subject.id)!;
              const stats = subjectStats(state, subject.id);
              return <button key={subject.id} className="subject-row" onClick={() => openLesson(lesson.id)}>
                <span className="subject-glyph" lang="ja">{subject.glyph}</span><span className="subject-row-name"><strong>{subject.title}</strong><span>{subject.japanese}</span></span>
                <span className="subject-row-status">{stats.attempts ? `${stats.attempts} aktivitas` : "Materi pengantar"}</span><Icon name="chevron" size={16} />
              </button>;
            })}</div>
          </section>
        </div>
        <aside className="today-secondary">
          <section className="progress-card">
            <div className="section-heading"><h2>Tujuh hari terakhirmu</h2></div>
            <div className="progress-big"><strong>{activities.length}</strong><span>aktivitas hari ini</span></div>
            <div className="week-chart" aria-label="Aktivitas tujuh hari terakhir">{Array.from({ length: 7 }, (_, index) => {
              const date = new Date(Date.now() - (6 - index) * 86400000);
              const key = localDateKey(date);
              const count = state.activities.filter(activity => localDateKey(activity.createdAt) === key).length;
              return <div className={`week-day ${key === today ? "current-day" : ""}`} key={key} title={`${key}: ${count} aktivitas`}>
                <span className="day-count">{count || ""}</span><div className="day-track"><span style={{ height: count ? `${Math.min(100, 14 + count * 18)}%` : "3px" }} /></div>
                <span>{new Intl.DateTimeFormat("id-ID", { weekday: "narrow", timeZone: "Asia/Jakarta" }).format(date)}</span>
              </div>;
            })}</div>
            <div className="progress-totals"><div><strong>{practiced.size}</strong><span>karakter dicoba</span></div><div><strong>{state.savedWordIds.length}</strong><span>kata disimpan</span></div></div>
            <button className="text-button" onClick={openProgress}>Buka catatan aktivitas</button>
          </section>
          <section className="word-card">
            <div className="section-heading"><span className="eyebrow">Tambahkan satu kata</span><button className="icon-button" aria-label="Dengarkan kata teman" onClick={() => speak(WORD_OF_DAY.reading)}><Icon name="sound" size={18} /></button></div>
            <ruby lang="ja">{WORD_OF_DAY.japanese}<rt>{WORD_OF_DAY.reading}</rt></ruby><p className="word-meaning">{WORD_OF_DAY.meaning}</p><p className="word-example" lang="ja">{WORD_OF_DAY.example}</p>
            <button className="text-button" onClick={() => saveWord(WORD_OF_DAY.id)}><Icon name={state.savedWordIds.includes(WORD_OF_DAY.id) ? "check" : "plus"} size={16} />{state.savedWordIds.includes(WORD_OF_DAY.id) ? "Sudah di koleksi" : "Simpan kata ini"}</button>
          </section>
        </aside>
      </div>
    </>
  );
}

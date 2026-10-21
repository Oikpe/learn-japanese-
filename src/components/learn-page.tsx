"use client";

import { useEffect, useMemo, useState } from "react";
import { KANA, KANA_ROWS, LESSONS, SUBJECTS } from "@/lib/content";
import type { Kana, Script, Subject } from "@/lib/types";
import { Icon } from "./icon";
import { useLearning } from "./learning-store";
import { CurriculumBrowser } from "./curriculum-browser";
import { LEVELS, type Level } from "@/lib/curriculum";

export function LearnPage({ openKana, openLesson }: { openKana: (character: string) => void; openLesson: (id: string) => void }) {
  const { state } = useLearning();
  const [subject, setSubject] = useState<Subject>("kana");
  const [script, setScript] = useState<Script>("hiragana");
  const [category, setCategory] = useState<Kana["category"]>("basic");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Level>("N5");
  useEffect(() => {
    try {
      const selected = window.sessionStorage.getItem("learn-japanese-level");
      const selectedSubject = window.sessionStorage.getItem("learn-japanese-subject");
      if (LEVELS.includes(selected as Level)) { setLevel(selected as Level); setSubject("goi"); }
      if (["kana", "goi", "bunpou", "kanji", "dokkai", "choukai"].includes(selectedSubject ?? "")) setSubject(selectedSubject as Subject);
      window.sessionStorage.removeItem("learn-japanese-level");
      window.sessionStorage.removeItem("learn-japanese-subject");
    } catch {}
  }, []);
  const practiced = useMemo(() => new Set(state.writing.flatMap(attempt => attempt.cells ? attempt.cells.filter(cell => cell.strokes.length).map(cell => cell.character) : [attempt.character])), [state.writing]);
  const visibleKana = KANA.filter(kana => kana.script === script && kana.category === category && (!query || kana.character.includes(query) || kana.romaji.toLowerCase().includes(query.toLowerCase())));
  const activeSubject = SUBJECTS.find(candidate => candidate.id === subject);

  return <>
    <div className="page-heading"><div><p className="eyebrow">Bangun fondasi, perluas pemahaman</p><h1>Ruang belajar.</h1><p>Mulai dari huruf, lalu rangkai menjadi hal yang bermakna.</p></div></div>
    <div className="subject-tabs" aria-label="Bidang pembelajaran"><button className={subject === "kana" ? "active" : ""} aria-pressed={subject === "kana"} onClick={() => setSubject("kana")}><span lang="ja">あ</span>Huruf kana</button>{SUBJECTS.map(item => <button key={item.id} className={subject === item.id ? "active" : ""} aria-pressed={subject === item.id} onClick={() => setSubject(item.id)}><span lang="ja">{item.glyph}</span>{item.title}</button>)}</div>
    {subject === "kana" ? <>
      <div className="learning-intro"><div><h2>Kenali huruf, satu per satu.</h2><p>Ketuk karakter untuk melihat panduan dan mencoba menulis.</p></div><div className="segmented" aria-label="Jenis kana"><button aria-pressed={script === "hiragana"} onClick={() => setScript("hiragana")}>Hiragana <span lang="ja">あ</span></button><button aria-pressed={script === "katakana"} onClick={() => setScript("katakana")}>Katakana <span lang="ja">ア</span></button></div></div>
      <div className="kana-content"><section className="kana-board"><div className="kana-board-toolbar"><div className="small-tabs" aria-label="Kelompok kana">{([ ["basic", "Dasar"], ["voiced", "Dakuten & handakuten"], ["small", "Kana kecil"] ] as const).map(([value, label]) => <button key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>)}</div><label className="search-field"><Icon name="search" size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Cari kana atau romaji" aria-label="Cari kana atau romaji"/></label></div>
        {!query && <div className="kana-column-labels" aria-hidden="true">{(category === "small" ? ["", "", "", "", ""] : ["a", "i", "u", "e", "o"]).map((label, index) => <span key={index}>{label}</span>)}</div>}
        <div className="kana-grid">{query ? visibleKana.map(kana => <KanaButton key={kana.character} kana={kana} practiced={practiced.has(kana.character)} showRomaji={state.preferences.showRomaji} onClick={() => openKana(kana.character)}/>) : KANA_ROWS.filter(row => row[4] === category).flatMap(([group, hiragana, katakana]) => Array.from(script === "hiragana" ? hiragana : katakana).map((character, index) => {
          const kana = visibleKana.find(candidate => candidate.character === character);
          return kana ? <KanaButton key={kana.character} kana={kana} practiced={practiced.has(character)} showRomaji={state.preferences.showRomaji} onClick={() => openKana(character)}/> : <div className="kana-empty-cell" key={`${group}-${index}`} aria-hidden="true"/>;
        }))}</div>{!visibleKana.length && <div className="empty-state"><Icon name="search" size={30}/><h3>Kana belum ditemukan</h3><p>Coba cari bunyi seperti “shi”, atau ubah kelompok huruf.</p></div>}
        <div className="kana-board-footer"><span><span className="small-dot"/>{visibleKana.filter(kana => practiced.has(kana.character)).length} dari {visibleKana.length} huruf pada tampilan ini pernah ditulis</span><span>Panduan: AnimCJK</span></div>
      </section><aside className="learning-aside"><div className="paper-note"><span className="eyebrow">Cara belajar</span><h3>Lihat.<br/>Dengar.<br/>Tulis.</h3><ol><li>Perhatikan bentuk dan urutan goresan.</li><li>Dengarkan bunyinya jika suara Jepang tersedia.</li><li>Jiplak, lalu coba tulis dari ingatan.</li></ol></div><p className="aside-footnote">Tanda centang berarti huruf pernah kamu latih. Coba lagi di hari berikutnya untuk menguatkan ingatan.</p></aside></div>
    </> : <section className="subject-lesson-section">
      <div className="level-selector" aria-label="Tingkat materi">{LEVELS.map(item => <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>{item}</button>)}<span>{activeSubject?.japanese}</span></div>
      <div className="section-heading"><h2>Pelajaran & latihan konteks</h2><span>{level} · pembahasan Indonesia</span></div>
      {LESSONS.filter(lesson => lesson.subject === subject && (lesson.level ?? "N5") === level).map(lesson => <button className="lesson-list-item" key={lesson.id} onClick={() => openLesson(lesson.id)}><span className={`lesson-status ${state.completedLessons.includes(lesson.id) ? "completed" : ""}`}>{state.completedLessons.includes(lesson.id) ? <Icon name="check"/> : <Icon name="book"/>}</span><span><strong>{lesson.title}</strong><span>{lesson.description}</span></span><span className="lesson-time">± {lesson.minutes} menit</span><Icon name="chevron" size={18}/></button>)}
      {(subject === "goi" || subject === "kanji" || subject === "bunpou") && <CurriculumBrowser key={subject + level} kind={subject === "goi" ? "vocab" : subject === "kanji" ? "kanji" : "grammar"} level={level}/>}
      {(subject === "dokkai" || subject === "choukai") && <p className="source-caption">Teks konteks ditulis untuk aplikasi; bukan salinan soal resmi. Materi membaca dan menyimak melatih teks yang sama. Audio contoh menggunakan suara sintetis Jepang perangkat. Rekaman penutur asli tersedia melalui bank sumber resmi.</p>}
    </section>}
  </>;
}

function KanaButton({ kana, practiced, showRomaji, onClick }: { kana: Kana; practiced: boolean; showRomaji: boolean; onClick: () => void }) {
  return <button className={`kana-cell ${practiced ? "practiced" : ""}`} onClick={onClick} aria-label={`Pelajari ${kana.character}, ${kana.romaji}`}>{practiced && <span className="kana-practiced"><Icon name="check" size={12}/></span>}<span lang="ja">{kana.character}</span>{showRomaji && <span className="kana-reading">{kana.romaji}</span>}</button>;
}

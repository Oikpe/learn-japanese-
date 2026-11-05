"use client";

import { useState } from "react";
import { useLearning } from "./learning-store";
import { LESSONS, SUBJECTS } from "@/lib/content";
import { addActivity } from "@/lib/learning";
import { Icon } from "./icon";
import { createId } from "@/lib/id";
import { JapaneseText } from "./japanese-text";

export function LessonDialog({ lessonId, onClose }: { lessonId: string; onClose: () => void }) {
  const lesson = LESSONS.find(candidate => candidate.id === lessonId)!;
  const subject = SUBJECTS.find(candidate => candidate.id === lesson.subject)!;
  const { state, update, notify, speak } = useLearning();
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showText, setShowText] = useState(lesson.subject !== "choukai");
  const [listened, setListened] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const canAnswer = lesson.subject !== "choukai" || listened || assisted;
  const correct = selected === lesson.answer;

  const check = async () => {
    if (selected === null || busy || !canAnswer) return;
    setBusy(true);
    const saved = await update(current => addActivity(current, { id: createId(), title: `Latihan: ${lesson.title}`, subject: lesson.subject, createdAt: new Date().toISOString(), correct, assisted: lesson.subject === "choukai" && assisted }));
    setBusy(false);
    if (saved) setChecked(true);
  };
  const complete = async () => {
    setBusy(true);
    const saved = await update(current => ({ ...current, completedLessons: [...new Set([...current.completedLessons, lesson.id])] }));
    setBusy(false);
    if (saved) { notify("Materi selesai dicoba. Ulangi lagi nanti agar lebih melekat."); onClose(); }
  };

  return <div className="lesson-content"><div className="lesson-meta"><span className={`mini-glyph ${subject.color}`} lang="ja">{subject.glyph}</span><span>{subject.japanese}</span><span>± {lesson.minutes} menit</span>{state.completedLessons.includes(lesson.id) && <span className="completed-label"><Icon name="check" size={14}/>Pernah diselesaikan</span>}</div>
    <div className="lesson-example">{showText ? <><JapaneseText text={lesson.japanese}/>{state.preferences.showRomaji && lesson.reading && <p className="reading-example">{lesson.reading}</p>}<p className="translation-example">{lesson.translation}</p></> : <div className="listen-first"><Icon name="sound" size={38}/><h3>Dengarkan dahulu.</h3><p>Dengarkan isi percakapan atau teks, lalu jawab pertanyaannya.</p></div>}<div className="example-actions"><button className="secondary-button" onClick={async () => { if (await speak(lesson.japanese)) setListened(true); }}><Icon name="sound" size={17}/>Dengarkan contoh</button><button className="text-button" onClick={async () => { if (await speak(lesson.japanese, .6)) setListened(true); }}>Putar perlahan</button>{lesson.subject === "choukai" && <button className="text-button" onClick={() => { setShowText(!showText); if (!showText) setAssisted(true); }}>{showText ? "Sembunyikan teks" : "Buka bantuan teks"}</button>}</div><p className="field-hint">Suara sintetis Jepang · ketuk kata untuk arti, audio, dan simpan ke review.</p>{assisted && <p className="course-assisted" role="status">Latihan ini memakai bantuan teks, termasuk jika teks disembunyikan kembali.</p>}</div>
    {showText && <div className="lesson-explanation"><h3>Mari pahami</h3><p>{lesson.explanation}</p></div>}
    <div className="quiz"><span className="eyebrow">Giliranmu</span><h3>{lesson.question}</h3>{!canAnswer && <p className="small-print">Putar audio sebelum menjawab. Jika suara belum tersedia, buka bantuan teks untuk melanjutkan.</p>}<div className="quiz-options" aria-label="Pilihan jawaban">{lesson.options.map((option, index) => <button key={option} className={`quiz-option ${selected === index ? "selected" : ""} ${checked && index === lesson.answer ? "correct" : ""} ${checked && selected === index && !correct ? "incorrect" : ""}`} aria-pressed={selected === index} disabled={checked || busy || !canAnswer} onClick={() => setSelected(index)}><span>{String.fromCharCode(65 + index)}</span><span>{option}</span>{checked && index === lesson.answer && <Icon name="check" size={17}/>}</button>)}</div>{checked && <div className={`answer-feedback ${correct ? "answer-correct" : ""}`} role="status"><strong>{correct ? "Ya, tepat." : "Mari coba sekali lagi."}</strong><p>{lesson.feedback}</p>{lesson.subject === "choukai" && assisted && <p>Kamu memakai bantuan teks pada latihan ini. Coba ulang tanpa teks untuk melatih pendengaran.</p>}</div>}<div className="lesson-footer">{!checked ? <button className="primary-button" onClick={check} disabled={selected === null || busy || !canAnswer}>{busy ? "Menyimpan…" : "Periksa jawaban"}</button> : correct ? <button className="primary-button" onClick={complete} disabled={busy}>Selesaikan materi<Icon name="check" size={18}/></button> : <button className="primary-button" onClick={() => { setSelected(null); setChecked(false); }}>Coba lagi</button>}</div></div>
  </div>;
}

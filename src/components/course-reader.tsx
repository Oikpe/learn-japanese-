"use client";
import { useEffect, useRef, useState } from "react";
import { chapterRecord, changeChapter, completedSteps, finishCourseStep, openCourseStep, resumePage, saveResponse, stepCompleted } from "@/lib/course-progress";
import { stepPhase, studyPages } from "@/lib/course-delivery";
import type { CourseChapter, CourseStep, PracticeStep, QuizStep, StudyStep } from "@/lib/course-types";
import { KANA } from "@/lib/content";
import { COURSE_REFERENCES } from "@/lib/course-references";
import { COURSE_MODULES } from "@/lib/course";
import { AudioButton } from "./audio-button";
import { JapaneseText } from "./japanese-text";
import { KanaGuide } from "./kana-guide";
import { useLearning } from "./learning-store";
import type { CourseSave } from "./use-course-save";

type ReaderProps = { chapter: CourseChapter; step: CourseStep; nextChapter?: CourseChapter; save: CourseSave; blocked: boolean; openChapter: (chapter: CourseChapter) => void; openWriting: (text: string) => void };

export function CourseReader({ chapter, step, nextChapter, save, blocked, openChapter, openWriting }: ReaderProps) {
  const { state } = useLearning();
  const heading = useRef<HTMLHeadingElement>(null);
  const position = chapter.steps.findIndex(item => item.id === step.id);
  const bankPosition = chapter.practiceBank?.findIndex(item => item.id === step.id) ?? -1;
  const isBank = bankPosition >= 0;
  const count = completedSteps(state, chapter);
  const done = stepCompleted(state, chapter, step);
  const record = chapterRecord(state, chapter.id);
  const module = COURSE_MODULES.find(item => item.id === chapter.moduleId)!;
  const pages = studyPages(step);
  const page = resumePage(state, chapter, step);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    return () => { window.dispatchEvent(new Event("learn-japanese-stop-audio")); };
  }, [chapter.id, step.id, page]);
  async function advance() {
    if (page < pages.length - 1) {
      await save(current => openCourseStep(current, chapter, step.id, page + 1));
      return;
    }
    const next = chapter.steps[position + 1];
    await save(current => {
      const finished = finishCourseStep(current, chapter, step);
      return next ? openCourseStep(finished, chapter, next.id) : finished;
    });
  }
  return <section className="course-reader" aria-label="Ruang pelajaran">
    <header className="course-chapter-heading"><p className="eyebrow">{chapter.stage === "foundation" ? "Fondasi" : chapter.stage} · Bab {module.chapterIds.indexOf(chapter.id) + 1} dari {module.chapterIds.length} dalam modul · ± {chapter.minutes} menit</p><h2>{chapter.title}</h2><span>{count} dari {chapter.steps.length} langkah inti selesai</span><details className="course-preparation"><summary>Tujuan & bekal bab</summary><p>{chapter.goal}</p><p>{module.prerequisite}</p><p>{chapter.stage === "foundation" || chapter.stage === "N5" ? "Bab ini bagian dari jalur pengantar." : "Bab ini latihan konteks terpilih; belum mencakup seluruh materi tingkat ini."} Contoh dan latihan disusun untuk aplikasi, belum ditinjau pengajar.</p></details></header>
    <aside className="course-navigation"><nav className="course-steps" aria-label="Langkah bab">{chapter.steps.map((item, index) => <button key={item.id} disabled={blocked} aria-current={step.id === item.id ? "step" : undefined} onClick={() => save(current => openCourseStep(current, chapter, item.id))}><span>{stepCompleted(state, chapter, item) ? "✓" : String(index + 1).padStart(2, "0")}</span>{item.title}<small>{stepCompleted(state, chapter, item) ? "Selesai" : item.kind === "study" ? "Materi" : item.kind === "quiz" ? "Latihan" : "Praktik"}</small></button>)}</nav>
      {!!chapter.practiceBank?.length && <PracticeBankNavigation key={chapter.id} chapter={chapter} step={step} save={save} blocked={blocked}/>}
    </aside>
    <article className="course-step" key={`${chapter.id}/${step.id}`}>
      <p className="eyebrow">{isBank ? `Latihan tambahan ${bankPosition + 1} / ${chapter.practiceBank!.length} · Opsional` : `${stepPhase(step)} · Langkah ${position + 1} / ${chapter.steps.length}`}</p><h3 ref={heading} tabIndex={-1}>{step.title}</h3>
      {pages.length > 1 && <nav className="course-pages" aria-label="Bagian materi"><label>Bagian<select disabled={blocked} value={page} onChange={event => { const index = Number(event.target.value); void save(current => openCourseStep(current, chapter, step.id, index)); }}>{pages.map((item, index) => <option key={index} value={index}>{index + 1}. {item.title}</option>)}</select></label><span>{page + 1} / {pages.length}</span></nav>}
      {step.sourceLessonId && state.completedLessons.includes(step.sourceLessonId) && !record.completedSteps.includes(step.id) && <p className="course-feedback">Latihan ini sudah selesai di Belajar dan diakui di bab ini. Kamu tetap bisa mengulangnya.</p>}
      {step.kind === "study" && <StudyContent key={`${step.id}/${page}`} step={pages[page]} openWriting={openWriting}/>}
      {step.kind === "quiz" && <QuizContent chapter={chapter} step={step} save={save} blocked={blocked}/>}
      {step.kind === "practice" && <PracticeContent chapter={chapter} step={step} save={save} blocked={blocked} openWriting={openWriting}/>}
      {isBank ? <div className="course-step-footer">
        <button className="text-button" disabled={blocked} onClick={() => save(current => openCourseStep(current, chapter, chapter.steps[0].id))}>Kembali ke materi bab</button>
        <button className="primary-button" disabled={blocked || bankPosition === chapter.practiceBank!.length - 1} onClick={() => save(current => openCourseStep(current, chapter, chapter.practiceBank![bankPosition + 1].id))}>Soal berikutnya →</button>
      </div> : <div className="course-step-footer">
        <button className="text-button" disabled={blocked || (position === 0 && page === 0)} onClick={() => save(current => page > 0 ? openCourseStep(current, chapter, step.id, page - 1) : openCourseStep(current, chapter, chapter.steps[position - 1].id, studyPages(chapter.steps[position - 1]).length - 1))}>{page > 0 ? "Bagian sebelumnya" : "Langkah sebelumnya"}</button>
        {step.kind === "quiz" ? <button className="primary-button" disabled={blocked || !done || position === chapter.steps.length - 1} onClick={advance}>Langkah berikutnya →</button> : <button className="primary-button" disabled={blocked || (step.kind === "practice" && !record.notes[step.id]?.trim())} onClick={advance}>{page < pages.length - 1 ? "Bagian berikutnya" : position < chapter.steps.length - 1 ? "Selesai & lanjut →" : done ? "Praktik sudah dicatat" : "Catat praktik selesai"}</button>}
      </div>}
      {step.kind === "quiz" && !done && <p className="field-hint">{isBank ? "Kerjakan sedikit demi sedikit. Latihan tambahan tidak menjadi syarat bab selesai." : "Periksa jawaban yang benar untuk menyelesaikan langkah ini. Kamu juga boleh memilih langkah lain di atas."}</p>}
      {!!step.sourceIds?.length && <StepReferences step={step} chapter={chapter}/>}
    </article>
    {count === chapter.steps.length && <div className="course-complete" role="status"><h3>Bab selesai dikerjakan.</h3><p>Ini catatan kegiatanmu. Ulangi bagian yang masih terasa sulit.</p>{nextChapter ? <button className="primary-button" disabled={blocked} onClick={() => openChapter(nextChapter)}>Bab berikutnya: {nextChapter.title} →</button> : <p>Kamu sudah sampai bab terakhir yang tersedia. Pilih bab lain dari daftar untuk mengulang.</p>}</div>}
  </section>;
}

function PracticeBankNavigation({ chapter, step, save, blocked }: { chapter: CourseChapter; step: CourseStep; save: CourseSave; blocked: boolean }) {
  const { state } = useLearning();
  const [topic, setTopic] = useState("all");
  const [filter, setFilter] = useState("all");
  const bank = chapter.practiceBank!;
  const responses = chapterRecord(state, chapter.id).responses;
  const visible = bank.filter(item => (topic === "all" || item.topic === topic) && (filter === "all" || (filter === "unanswered" ? !responses[item.id]?.checked : responses[item.id]?.checked && responses[item.id]?.choice !== item.answer)));
  const answered = bank.filter(item => responses[item.id]?.checked).length;
  const correct = bank.filter(item => responses[item.id]?.checked && responses[item.id]?.choice === item.answer).length;
  return <details className="course-bank-nav" open={bank.some(item => item.id === step.id)}>
    <summary>Latihan tambahan · {bank.length} soal</summary><p>Opsional. Coba 5–6 soal per sesi.</p><p>{answered} diperiksa · {correct} benar pada jawaban terakhir</p>
    <label>Topik latihan<select aria-label="Topik latihan" value={topic} disabled={blocked} onChange={event => setTopic(event.target.value)}><option value="all">Semua topik</option>{[...new Set(bank.map(item => item.topic))].map(value => <option key={value}>{value}</option>)}</select></label>
    <label>Tampilkan soal<select aria-label="Tampilkan soal" value={filter} disabled={blocked} onChange={event => setFilter(event.target.value)}><option value="all">Semua soal</option><option value="unanswered">Belum diperiksa</option><option value="wrong">Perlu diulang</option></select></label>
    <nav className="course-bank-numbers" aria-label="Pilih soal tambahan">{visible.map(item => <button key={item.id} disabled={blocked} aria-current={step.id === item.id ? "step" : undefined} aria-label={`Soal ${bank.indexOf(item) + 1}: ${item.topic}`} title={item.question} onClick={() => save(current => openCourseStep(current, chapter, item.id))}>{String(bank.indexOf(item) + 1).padStart(2, "0")}{responses[item.id]?.checked && <small>{responses[item.id].choice === item.answer ? "✓" : "↺"}</small>}</button>)}</nav>
    {!visible.length && <p>Tidak ada soal untuk pilihan ini. Pilih semua soal atau topik lain.</p>}
  </details>;
}

function StepReferences({ step, chapter }: { step: CourseStep; chapter: CourseChapter }) {
  const sources = COURSE_REFERENCES.filter(source => step.sourceIds?.includes(source.id));
  return <details className="course-step-sources"><summary>Asal materi & bacaan lanjutan</summary>{chapter.edition && <p>{chapter.edition.author} · Revisi {chapter.edition.revision}. {chapter.edition.note}</p>}{sources.map(source => <div key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a><p>{source.creator} · {source.licenseUrl ? <a href={source.licenseUrl} target="_blank" rel="noreferrer">{source.rights}</a> : source.rights}</p><p>{source.use} Diperiksa {source.checkedAt}.</p></div>)}</details>;
}

function StudyContent({ step, openWriting }: { step: StudyStep; openWriting: (text: string) => void }) {
  const chars = Array.from(step.kana ?? step.kanji ?? "");
  const [character, setCharacter] = useState(chars[0]);
  return <>
    <div className="course-prose">{step.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    {!!chars.length && <div className="course-characters"><div className="course-character-list" aria-label="Pilih huruf">{chars.map(char => <button key={char} aria-pressed={character === char} onClick={() => setCharacter(char)} lang="ja">{char}</button>)}</div><div className="course-guide"><div className="course-guide-image"><KanaGuide key={character} character={character} animate showArrows/></div><div><p><strong lang="ja">{character}</strong>{step.kana && <span> · {KANA.find(kana => kana.character === character)?.romaji}</span>}</p>{step.kana && <AudioButton text={character}/>}<button className="text-button" onClick={() => openWriting(character)}>Latih tulisan {character}</button><p className="field-hint">Ikuti urutan goresan. Untuk kanji, dengarkan bacaannya dalam kata di bawah.</p></div></div></div>}
    {step.words && <dl className="course-words">{step.words.map(word => <div key={word.japanese}><dt><span lang="ja">{word.japanese}</span><small>{word.reading}</small></dt><dd>{word.meaning}</dd><AudioButton text={/[a-z]/i.test(word.reading) ? word.japanese : word.reading} label={`Dengarkan kata ${word.japanese}`}/></div>)}</dl>}
    {step.example && <div className="course-example"><JapaneseText text={step.example}/><p>{step.translation}</p></div>}
    {step.sections?.map(section => <section className="course-study-section" key={section.title}><h4>{section.title}</h4><div className="course-prose">{section.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      {section.table && <><p className="course-table-hint">Geser tabel untuk melihat semua kolom.</p><div className="course-table-scroll" role="region" aria-label={section.title} tabIndex={0}><table><thead><tr>{section.table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => column === 0 ? <th scope="row" key={column}>{cell}</th> : <td key={column}>{cell}</td>)}</tr>)}</tbody></table></div></>}
      {section.examples?.map(example => <div className="course-example" key={example.japanese}><JapaneseText text={example.japanese}/><p>{example.translation}</p><p className="course-example-note"><strong>Perhatikan:</strong> {example.note}</p></div>)}
    </section>)}
  </>;
}

function QuizContent({ chapter, step, save, blocked }: { chapter: CourseChapter; step: QuizStep; save: CourseSave; blocked: boolean }) {
  const { state, speak } = useLearning();
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const active = useRef(true);
  useEffect(() => { active.current = true; return () => { active.current = false; }; }, []);
  const response = chapterRecord(state, chapter.id).responses[step.id] ?? {};
  const hasInput = !step.audioFirst || response.listened || response.assisted;
  async function play() {
    setPlaying(true);
    const played = await speak(step.passage!, .8);
    if (!active.current) return;
    setPlaying(false); setAudioFailed(!played);
    if (played) await save(current => saveResponse(current, chapter.id, step.id, { ...chapterRecord(current, chapter.id).responses[step.id], listened: true }));
  }
  async function check() {
    await save(current => {
      const previous = chapterRecord(current, chapter.id).responses[step.id] ?? {};
      if (previous.choice === undefined || (step.audioFirst && !previous.listened && !previous.assisted)) return current;
      return finishCourseStep(saveResponse(current, chapter.id, step.id, { ...previous, checked: true }), chapter, step);
    });
  }
  return <div className="course-quiz">
    {step.audioFirst && <div className="course-listen"><p>Dengarkan dahulu, lalu pilih jawaban. Suara dibacakan oleh perangkat atau mesin suara lokal.</p><button className="secondary-button" disabled={blocked || playing} onClick={play}>{playing ? "Menyiapkan suara…" : "Putar audio soal"}</button><button className="text-button" disabled={blocked || !!response.assisted || !!response.checked} onClick={() => save(current => saveResponse(current, chapter.id, step.id, { ...chapterRecord(current, chapter.id).responses[step.id], assisted: true }))}>Gunakan bantuan teks</button>{response.listened && <p className="field-hint">Audio sudah mulai diputar. Dengarkan sampai selesai sebelum menjawab.</p>}{audioFailed && <p className="field-hint">Audio belum tersedia. Siapkan suara Jepang atau lanjutkan dengan bantuan teks.</p>}{response.assisted && <p className="course-assisted">Dikerjakan dengan bantuan teks; tidak dihitung sebagai menyimak tanpa teks.</p>}</div>}
    {step.passage && (!step.audioFirst || response.assisted || response.checked) && <div className="course-example"><JapaneseText text={step.passage}/>{step.translation && response.checked && <details><summary>Arti dalam bahasa Indonesia</summary><p>{step.translation}</p></details>}</div>}
    <fieldset className="course-options" disabled={blocked || !!response.checked}><legend>{step.question}</legend>{step.options.map((option, index) => <label key={option} className={response.choice === index ? "selected" : ""}><input type="radio" name={`${chapter.id}-${step.id}`} checked={response.choice === index} onChange={() => save(current => saveResponse(current, chapter.id, step.id, { ...chapterRecord(current, chapter.id).responses[step.id], choice: index, checked: false }))}/><span>{option}</span></label>)}</fieldset>
    {!response.checked ? <button className="secondary-button" disabled={blocked || response.choice === undefined || !hasInput} onClick={check}>Periksa jawaban</button> : <><div className="course-feedback" role="status"><strong>{response.choice === step.answer ? (chapter.practiceBank?.includes(step) ? "Tepat. Jawaban latihan tercatat." : "Tepat. Langkah ini selesai.") : "Belum tepat. Coba periksa kembali."}</strong>{response.choice !== step.answer && <p>Jawaban yang sesuai adalah <strong>{step.options[step.answer]}</strong></p>}<p>{step.explanation}</p>{step.reviewStepId && <button className="text-button" disabled={blocked} onClick={() => save(current => openCourseStep(current, chapter, step.reviewStepId!))}>Pelajari lagi: {chapter.steps.find(item => item.id === step.reviewStepId)?.title}</button>}</div><button className="text-button" disabled={blocked} onClick={() => save(current => saveResponse(current, chapter.id, step.id, { listened: response.listened, assisted: response.assisted }))}>Coba lagi</button></>}
  </div>;
}

function PracticeContent({ chapter, step, save, blocked, openWriting }: { chapter: CourseChapter; step: PracticeStep; save: CourseSave; blocked: boolean; openWriting: (text: string) => void }) {
  const { state } = useLearning();
  const storedNote = chapterRecord(state, chapter.id).notes[step.id] ?? "";
  const [note, setNote] = useState(storedNote);
  useEffect(() => { if (!blocked) setNote(storedNote); }, [blocked, storedNote]);
  return <div className="course-practice"><p>{step.prompt}</p><details className="course-example"><summary>Lihat contoh untuk membandingkan</summary><JapaneseText text={step.example}/><p>{step.translation}</p></details>{chapter.stage === "foundation" && <button className="secondary-button" onClick={() => openWriting(step.example)}>Latih tulisan {step.example}</button>}<label className="course-note">Jawaban atau catatanmu<textarea rows={5} maxLength={4000} value={note} onChange={event => { const value = event.target.value; setNote(value); void save(current => changeChapter(current, chapter.id, record => ({ ...record, notes: { ...record.notes, [step.id]: value } }))); }}/></label><p className="field-hint">Catatan disimpan otomatis. Tulisan bebas belum dinilai otomatis; gunakan daftar berikut untuk memeriksa sendiri.</p><ul>{step.checks.map(check => <li key={check}>{check}</li>)}</ul></div>;
}

"use client";
import { useEffect, useState } from "react";
import type { Workbook } from "@/lib/workbooks";
import { gradeWorkbook, sectionName, snapshotWorkbook } from "@/lib/workbooks";
import { createId } from "@/lib/id";
import type { ExamAttempt, Subject } from "@/lib/types";
import { useLearning } from "./learning-store";

export function WorkbookSession({ book: currentBook }: { book: Workbook }) {
  const { state, update, notify } = useLearning();
  const [attemptId, setAttemptId] = useState(() => state.examAttempts?.findLast(item => item.workbookId === currentBook.id && !item.submittedAt)?.id);
  const [busy, setBusy] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [pendingAnswer, setPendingAnswer] = useState<{ key: string; value: number } | null>(null);
  const attempt = state.examAttempts?.find(item => item.id === attemptId);
  const book = attempt?.workbook ?? currentBook;
  const groupIndex = Math.max(0, book.groups.findIndex(group => group.id === attempt?.activeGroupId));
  const group = book.groups[groupIndex];
  const history = state.examAttempts?.filter(item => item.workbookId === book.id && item.submittedAt) ?? [];
  const grade = gradeWorkbook(book, attempt?.answers ?? {});
  const needsVersion = !!attempt && !attempt.workbook && !attempt.submittedAt;
  const editionChanged = !!attempt?.workbook && (book.sha256 !== currentBook.sha256 || JSON.stringify(book.groups) !== JSON.stringify(currentBook.groups));
  useEffect(() => {
    if (!attempt) return;
    const tick = () => setElapsed(Math.floor(((attempt.submittedAt ? Date.parse(attempt.submittedAt) : Date.now()) - Date.parse(attempt.startedAt)) / 1000));
    tick(); if (attempt.submittedAt) return;
    const timer = setInterval(tick, 1000); return () => clearInterval(timer);
  }, [attempt?.startedAt, attempt?.submittedAt]);
  async function begin() {
    const draft: ExamAttempt = { id: createId(), workbookId: currentBook.id, workbook: snapshotWorkbook(currentBook), activeGroupId: currentBook.groups[0].id, answers: {}, total: currentBook.count, startedAt: new Date().toISOString() };
    setBusy(true); const saved = await update(current => ({ ...current, examAttempts: [...(current.examAttempts ?? []), draft] })); setBusy(false);
    if (saved) setAttemptId(draft.id);
  }
  async function selectGroup(index: number) {
    if (!attempt || !book.groups[index]) return;
    setBusy(true);
    await update(current => ({ ...current, examAttempts: current.examAttempts?.map(draft => draft.id === attempt.id ? { ...draft, activeGroupId: book.groups[index].id } : draft) }));
    setBusy(false);
  }
  return <section className="workbook-session">
    <div className="section-heading"><h2>Lembar jawaban digital</h2><span>{book.count} soal · kunci dari PDF resmi</span></div>
    <p className="section-description">Buka PDF soal di atas, kemudian jawab di sini sesuai nomor dan kelompok 問題. Jawaban, bagian terakhir, dan waktu mulai disimpan otomatis. Kunci setiap percobaan baru tetap memakai versi saat percobaan dimulai.</p>
    {!attempt ? <button className="primary-button" disabled={busy} onClick={begin}>Mulai lembar jawaban</button> : <>
      {editionChanged && <p className="storage-warning" role="status">Materi workbook telah diperbarui. Percobaan ini tetap menggunakan susunan soal dan kunci yang tersimpan saat dimulai. Dokumen di situs penerbit mungkin sudah berubah.</p>}
      {needsVersion && <div className="storage-warning"><p>Draf lama belum menyimpan versi kunci. Jawabanmu tetap ada, tetapi kesesuaian dengan kunci saat draf dibuat belum dapat dipastikan. Cocokkan nomor soal dengan PDF sebelum melanjutkan.</p><button className="secondary-button" disabled={busy} onClick={async () => {
        setBusy(true);
        await update(current => ({ ...current, examAttempts: current.examAttempts?.map(draft => draft.id === attempt.id ? { ...draft, workbook: snapshotWorkbook(currentBook), total: currentBook.count, activeGroupId: currentBook.groups[0].id } : draft) }));
        setBusy(false);
      }}>Lanjutkan dengan edisi tersedia</button></div>}
      <div className="workbook-status"><span>{grade.answered} / {grade.total} terisi</span><span>{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} berlalu</span>{attempt.submittedAt && <strong>{attempt.score} / {attempt.total} benar</strong>}</div>
      <label className="workbook-group">Bagian soal<select aria-label="Bagian workbook" value={groupIndex} disabled={busy || needsVersion} onChange={event => selectGroup(Number(event.target.value))}>{book.groups.map((item, i) => <option key={item.id} value={i}>{sectionName(book.level, item.section)} · {item.title}</option>)}</select></label>
      <div className="answer-sheet">{group.answers.map(item => {
        const key = group.id + "-" + item.number;
        return <fieldset key={key} className={attempt.submittedAt ? attempt.answers[key] === item.answer ? "sheet-correct" : "sheet-incorrect" : ""}><legend>Soal {item.number}</legend>{[1, 2, 3, 4].map(value => <label key={value}><input type="radio" aria-label={"Soal " + item.number + " pilihan " + value} name={key} value={value} checked={(pendingAnswer?.key === key ? pendingAnswer.value : attempt.answers[key]) === value} disabled={!!attempt.submittedAt || busy || needsVersion} onChange={async () => { setPendingAnswer({ key, value }); setBusy(true); await update(current => ({ ...current, examAttempts: current.examAttempts?.map(draft => draft.id === attempt.id ? { ...draft, answers: { ...draft.answers, [key]: value } } : draft) })); setPendingAnswer(null); setBusy(false); }}/>{value}</label>)}{attempt.submittedAt && <small>Kunci: {item.answer}</small>}</fieldset>;
      })}</div>
      <div className="pagination"><button className="quiet-button" disabled={busy || needsVersion || groupIndex === 0} onClick={() => selectGroup(groupIndex - 1)}>Bagian sebelumnya</button><button className="quiet-button" disabled={busy || needsVersion || groupIndex === book.groups.length - 1} onClick={() => selectGroup(groupIndex + 1)}>Bagian berikutnya</button></div>
      {attempt.submittedAt ? <><p className="small-print">Skor dihitung sebagai jumlah jawaban benar. Skor ini tidak memakai penskalaan JLPT dan tidak menentukan kelulusan.</p><button className="secondary-button" disabled={busy} onClick={begin}>Mulai percobaan baru</button></> : <button className="primary-button" disabled={busy || needsVersion || !grade.answered} onClick={async () => {
        if (grade.answered < grade.total && !window.confirm("Masih ada " + (grade.total - grade.answered) + " soal kosong. Selesaikan dan hitung soal kosong sebagai salah?")) return;
        setBusy(true); const submittedAt = new Date().toISOString();
        const saved = await update(current => ({ ...current, examAttempts: current.examAttempts?.map(draft => draft.id === attempt.id ? { ...draft, submittedAt, score: grade.score } : draft), activities: [...current.activities, ...book.groups.flatMap(part => part.answers.filter(item => attempt.answers[part.id + "-" + item.number] !== undefined).map(item => ({ id: attempt.id + "-" + part.id + "-" + item.number, title: book.level + " workbook " + book.year + " · " + part.title + " soal " + item.number, subject: (sectionName(book.level, part.section) === "Menyimak" ? "choukai" : part.section === 1 && book.level !== "N1" && book.level !== "N2" ? "goi" : "dokkai") as Subject, createdAt: submittedAt, correct: attempt.answers[part.id + "-" + item.number] === item.answer })))] }));
        setBusy(false); if (saved) notify("Hasil workbook tersimpan di catatan progres.");
      }}>{busy ? "Menyimpan…" : "Selesaikan & periksa jawaban"}</button>}
    </>}
    {history.length > 0 && <details className="workbook-history"><summary>Riwayat {history.length} percobaan</summary>{history.slice().reverse().map(item => <p key={item.id}>{new Date(item.submittedAt!).toLocaleDateString("id-ID")} · {item.score} / {item.total} benar</p>)}</details>}
    <p className="source-caption">Kunci numerik diekstrak dari <a href={book.sourceUrl} target="_blank" rel="noreferrer">PDF jawaban resmi {book.year} ↗</a>. Cocokkan dengan dokumen asli jika menemukan perbedaan. Tidak mengonversi lembar ini menjadi skor resmi.</p>
  </section>;
}

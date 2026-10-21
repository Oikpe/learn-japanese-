"use client";

import { LESSONS, SUBJECTS } from "@/lib/content";
import { subjectStats } from "@/lib/learning";
import { useLearning } from "./learning-store";

export function ProgressDetails() {
  const { state } = useLearning();
  const unique = new Set(state.writing.flatMap(attempt => attempt.cells ? attempt.cells.filter(cell => cell.strokes.length).map(cell => cell.character) : [attempt.character]));
  return (
    <div className="progress-details">
      <p className="section-description">Jejak aktivitas nyata dari latihan yang kamu simpan. Selesai mencoba materi belum berarti sudah menguasainya.</p>
      <div className="progress-summary">
        <div><strong>{state.activities.length}</strong><span>aktivitas tersimpan</span></div>
        <div><strong>{unique.size}</strong><span>karakter pernah ditulis</span></div>
        <div><strong>{state.completedLessons.length}/{LESSONS.length}</strong><span>latihan konteks selesai</span></div>
      </div>
      <h3>Lima bidang pembelajaran</h3>
      {SUBJECTS.map(subject => {
        const stats = subjectStats(state, subject.id);
        const assisted = state.activities.some(activity => activity.subject === subject.id && activity.assisted);
        return <div className="progress-subject" key={subject.id}>
          <span className={`mini-glyph ${subject.color}`} lang="ja">{subject.glyph}</span>
          <div><strong>{subject.title}</strong><span>{stats.attempts} aktivitas{stats.answered > 0 ? ` · ${stats.correct}/${stats.answered} jawaban tepat` : ""}{assisted ? " · termasuk latihan berbantuan teks" : ""}</span></div>
        </div>;
      })}
      <h3>Catatan terakhir</h3>
      {state.activities.length ? <ul className="activity-history">{state.activities.slice(-8).reverse().map(activity => (
        <li key={activity.id}><span>{activity.title}</span><time>{new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(activity.createdAt))}</time></li>
      ))}</ul> : <p className="small-print">Catatan akan muncul setelah kamu mencoba aktivitas pertama.</p>}
    </div>
  );
}

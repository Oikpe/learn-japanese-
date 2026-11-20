"use client";
import { useEffect, useState } from "react";
import type { CourseChapter } from "@/lib/course-types";
import type { StageId } from "@/lib/roadmap";
import { courseSchedule } from "@/lib/course-plan";
import { useLearning } from "./learning-store";
import type { CourseSave } from "./use-course-save";

export function CoursePlanPanel({ stage, chapters, save, blocked }: { stage: StageId; chapters: CourseChapter[]; save: CourseSave; blocked: boolean }) {
  const { state } = useLearning();
  const stored = state.course?.plans?.[stage] ?? { minutes: Math.min(120, Math.max(5, state.preferences.minutes)), daysPerWeek: 5 };
  const [minutes, setMinutes] = useState(stored.minutes);
  const [days, setDays] = useState(stored.daysPerWeek);
  useEffect(() => {
    setMinutes(stored.minutes);
    setDays(stored.daysPerWeek);
  }, [stored.minutes, stored.daysPerWeek]);
  const schedule = courseSchedule(state, chapters, stored);
  return <section className="course-plan" aria-label="Jadwal course">
    <div className="section-heading"><h3>Ritme belajarmu</h3><span>{stored.minutes} menit · {stored.daysPerWeek} hari/minggu</span></div>
    <details><summary>Atur waktu belajar</summary><form onSubmit={event => { event.preventDefault(); void save(current => ({ ...current, course: { ...current.course, chapters: current.course?.chapters ?? {}, plans: { ...current.course?.plans, [stage]: { minutes, daysPerWeek: days } } } })); }}>
      <label>Menit per sesi<select value={minutes} disabled={blocked} onChange={event => setMinutes(Number(event.target.value))}>{[...new Set([10, 20, 30, 45, 60, stored.minutes])].sort((a,b) => a-b).map(value => <option key={value} value={value}>{value} menit</option>)}</select></label>
      <label>Hari per minggu<select value={days} disabled={blocked} onChange={event => setDays(Number(event.target.value))}>{[1,2,3,4,5,6,7].map(value => <option key={value} value={value}>{value} hari</option>)}</select></label>
      <button className="secondary-button" disabled={blocked}>Simpan jadwal</button>
    </form></details>
    {schedule.sessions.length ? <><p>Perkiraan sisa paket: {schedule.sessions.length} sesi / {schedule.weeks} minggu. Termasuk waktu mengulang; sesuaikan dengan pemahamanmu.</p><details><summary>Bagian untuk sesi berikutnya</summary><ol>{schedule.sessions[0].map(unit => <li key={`${unit.chapterId}/${unit.stepId}/${unit.page}`}><strong>{unit.title}</strong><span>{unit.chapterTitle}</span></li>)}</ol></details></> : <p>Semua langkah inti sudah dikerjakan. Pilih bab untuk mengulang.</p>}
  </section>;
}

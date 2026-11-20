import type { CourseChapter, CourseStep } from "./course-types.ts";
import type { CourseChapterProgress, CourseResponse, LearningState } from "./types.ts";
import { studyPages } from "./course-delivery.ts";

export const allChapterSteps = (chapter: CourseChapter): CourseStep[] => [...chapter.steps, ...chapter.practiceBank ?? []];

export function chapterRecord(state: LearningState, chapterId: string): CourseChapterProgress {
  return state.course?.chapters[chapterId] ?? { completedSteps: [], responses: {}, notes: {} };
}
export function stepCompleted(state: LearningState, chapter: CourseChapter, step: CourseStep): boolean {
  return chapterRecord(state, chapter.id).completedSteps.includes(step.id) || !!(step.sourceLessonId && state.completedLessons.includes(step.sourceLessonId));
}
export function completedSteps(state: LearningState, chapter: CourseChapter): number {
  return chapter.steps.filter(step => stepCompleted(state, chapter, step)).length;
}
export function suggestedChapter(state: LearningState, chapters: CourseChapter[]): CourseChapter | undefined {
  const activeId = state.course?.stagePositions?.[chapters[0]?.stage] ?? state.course?.active?.chapterId;
  const activeIndex = chapters.findIndex(chapter => chapter.id === activeId);
  const unfinished = (chapter: CourseChapter) => completedSteps(state, chapter) < chapter.steps.length;
  return chapters.slice(Math.max(0, activeIndex)).find(unfinished)
    ?? chapters.find(unfinished)
    ?? chapters[activeIndex]
    ?? chapters[0];
}
export function resumeStep(state: LearningState, chapter: CourseChapter): CourseStep {
  const active = state.course?.active;
  const saved = chapterRecord(state, chapter.id).cursor?.stepId;
  return (active?.chapterId === chapter.id && allChapterSteps(chapter).find(step => step.id === active.stepId)) || allChapterSteps(chapter).find(step => step.id === saved) || chapter.steps.find(step => !stepCompleted(state, chapter, step)) || chapter.steps[0];
}
export function resumePage(state: LearningState, chapter: CourseChapter, step: CourseStep): number {
  const cursor = chapterRecord(state, chapter.id).cursor;
  return cursor?.stepId === step.id ? Math.min(cursor.page, studyPages(step).length - 1) : 0;
}
export function openCourseStep(state: LearningState, chapter: CourseChapter, stepId: string, page = 0): LearningState {
  const step = allChapterSteps(chapter).find(step => step.id === stepId);
  if (!step || !Number.isInteger(page) || page < 0 || page >= studyPages(step).length) return state;
  const next = changeChapter(state, chapter.id, record => ({ ...record, cursor: { stepId, page } }));
  return { ...next, roadmap: { stage: chapter.stage, checkpoints: state.roadmap?.checkpoints ?? [] }, course: { ...next.course!, view: "reader", stagePositions: { ...state.course?.stagePositions, [chapter.stage]: chapter.id }, active: { chapterId: chapter.id, stepId } } };
}
export function changeChapter(state: LearningState, chapterId: string, change: (record: CourseChapterProgress) => CourseChapterProgress): LearningState {
  return { ...state, course: { ...state.course, chapters: { ...state.course?.chapters, [chapterId]: change(chapterRecord(state, chapterId)) } } };
}
export function saveResponse(state: LearningState, chapterId: string, stepId: string, response: CourseResponse): LearningState {
  return changeChapter(state, chapterId, record => ({ ...record, responses: { ...record.responses, [stepId]: response } }));
}
export function finishCourseStep(state: LearningState, chapter: CourseChapter, step: CourseStep): LearningState {
  if (!allChapterSteps(chapter).includes(step)) return state;
  const record = chapterRecord(state, chapter.id), response = record.responses[step.id];
  if (step.kind === "quiz" && (!response?.checked || response.choice !== step.answer || (step.audioFirst && !response.listened && !response.assisted))) return state;
  if (step.kind === "practice" && !record.notes[step.id]?.trim()) return state;
  const next = changeChapter(state, chapter.id, record => ({ ...record, completedSteps: [...new Set([...record.completedSteps, step.id])] }));
  return step.sourceLessonId ? { ...next, completedLessons: [...new Set([...next.completedLessons, step.sourceLessonId])] } : next;
}

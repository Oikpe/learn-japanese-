import type { StageId } from "./roadmap.ts";
import type { Subject } from "./types.ts";

export type CourseWord = { japanese: string; reading: string; meaning: string };
type StepBase = { id: string; title: string; subject: Subject; sourceLessonId?: string; sourceIds?: string[] };
export type StudySection = { title: string; body: string[]; examples?: { japanese: string; translation: string; note: string }[]; table?: { headers: string[]; rows: string[][] } };
export type StudyStep = StepBase & { kind: "study"; body: string[]; sections?: StudySection[]; words?: CourseWord[]; kana?: string; kanji?: string; example?: string; translation?: string };
export type QuizStep = StepBase & { kind: "quiz"; question: string; options: string[]; answer: number; explanation: string; passage?: string; translation?: string; audioFirst?: boolean; topic?: string; reviewStepId?: string };
export type PracticeStep = StepBase & { kind: "practice"; prompt: string; example: string; translation: string; checks: string[] };
export type CourseStep = StudyStep | QuizStep | PracticeStep;
export type CourseChapter = { id: string; stage: StageId; moduleId: string; title: string; goal: string; minutes: number; steps: CourseStep[]; practiceBank?: QuizStep[]; edition?: { revision: string; author: string; note: string } };
export type CourseModule = { id: string; stage: StageId; title: string; description: string; prerequisite: string; chapterIds: string[] };

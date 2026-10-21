import type { LearningState, ReviewState, Subject } from "./types.ts";

export function createInitialState(): LearningState {
  return { version: 1, preferences: { name: "", minutes: 20, showRomaji: true, dailyWords: 5 }, activities: [], writing: [], savedWordIds: [], personalWords: [], reviews: {}, completedLessons: [], lastCharacter: "あ" };
}

export function localDateKey(date: Date | string = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(date));
}

export function getDueReviews(state: LearningState, now = new Date()): ReviewState[] {
  return Object.values(state.reviews).filter(review => state.savedWordIds.includes(review.wordId) && new Date(review.dueAt).getTime() <= now.getTime()).sort((first, second) => new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime());
}

export function scheduleReview(previous: ReviewState | undefined, wordId: string, rating: "again" | "hard" | "good" | "easy", now = new Date()): ReviewState {
  const previousInterval = previous?.interval ?? 0;
  const interval = rating === "again" ? 10 / 1440 : rating === "hard" ? Math.max(1, previousInterval * 1.2) : rating === "easy" ? Math.max(4, Math.round(previousInterval * 3.5)) : Math.max(1, previousInterval ? Math.round(previousInterval * 2.3) : 1);
  return { wordId, interval, repetitions: rating === "again" ? 0 : (previous?.repetitions ?? 0) + 1, dueAt: new Date(now.getTime() + interval * 86400000).toISOString(), lastReviewedAt: now.toISOString() };
}

export function subjectStats(state: LearningState, subject: Subject) {
  const attempts = state.activities.filter(activity => activity.subject === subject);
  const answered = attempts.filter(activity => typeof activity.correct === "boolean");
  return { attempts: attempts.length, correct: answered.filter(activity => activity.correct).length, answered: answered.length };
}

export function addActivity(state: LearningState, activity: LearningState["activities"][number]): LearningState {
  if (state.activities.some(existing => existing.id === activity.id)) return state;
  return { ...state, activities: [...state.activities, activity] };
}

export function isLearningState(value: unknown): value is LearningState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<LearningState>;
  return state.version === 1 && Array.isArray(state.activities) && Array.isArray(state.writing) && Array.isArray(state.savedWordIds) && Array.isArray(state.personalWords) && Array.isArray(state.completedLessons) && typeof state.lastCharacter === "string" && !!state.reviews && typeof state.reviews === "object" && !!state.preferences && typeof state.preferences.name === "string" && typeof state.preferences.minutes === "number" && Number.isFinite(state.preferences.minutes) && typeof state.preferences.showRomaji === "boolean" && typeof state.preferences.dailyWords === "number";
}

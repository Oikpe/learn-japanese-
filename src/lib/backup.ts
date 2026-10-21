import type { LearningState } from "./types.ts";
import { isLearningState } from "./learning.ts";

export const MAX_BACKUP_BYTES = 8 * 1024 * 1024;
const subjects = new Set(["kana", "goi", "bunpou", "kanji", "dokkai", "choukai"]);
const modes = new Set(["trace", "copy", "recall"]);
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const text = (value: unknown, maximum = 1000): value is string => typeof value === "string" && value.length <= maximum;
const number = (value: unknown, minimum = 0, maximum = Number.MAX_SAFE_INTEGER): value is number => typeof value === "number" && Number.isFinite(value) && value >= minimum && value <= maximum;
const date = (value: unknown) => text(value, 100) && Number.isFinite(Date.parse(value));
const list = (value: unknown, check: (item: unknown) => boolean): boolean => Array.isArray(value) && value.every(check);
const strings = (value: unknown) => list(value, item => text(item, 200));

function strokes(value: unknown) {
  return list(value, stroke => list(stroke, point => record(point) && number(point.x, 0, 1) && number(point.y, 0, 1) && number(point.pressure, 0, 1) && number(point.time)));
}

export function validateBackupState(value: unknown): value is LearningState {
  if (!isLearningState(value)) return false;
  const preferences = value.preferences;
  return text(preferences.name, 32) && number(preferences.minutes, 1, 240) && number(preferences.dailyWords, 0, 500) &&
    text(value.lastCharacter, 160) && strings(value.savedWordIds) && strings(value.completedLessons) &&
    list(value.activities, activity => record(activity) && text(activity.id, 200) && text(activity.title) && subjects.has(String(activity.subject)) && date(activity.createdAt) &&
      (activity.correct === undefined || typeof activity.correct === "boolean") && (activity.assisted === undefined || typeof activity.assisted === "boolean") &&
      (activity.reviewRating === undefined || ["again", "hard", "good", "easy"].includes(String(activity.reviewRating)))) &&
    list(value.writing, attempt => record(attempt) && text(attempt.id, 200) && text(attempt.character, 160) && attempt.character.length > 0 && text(attempt.romaji, 1000) &&
      date(attempt.createdAt) && modes.has(String(attempt.mode)) && strokes(attempt.strokes) &&
      (attempt.cells === undefined || (Array.isArray(attempt.cells) && attempt.cells.length > 0 && attempt.cells.length <= 80 &&
        attempt.cells.every(cell => record(cell) && text(cell.character, 4) && Array.from(cell.character).length === 1 && strokes(cell.strokes)) &&
        attempt.cells.map(cell => cell.character).join("") === attempt.character))) &&
    list(value.personalWords, word => record(word) && text(word.id, 200) && text(word.japanese, 100) && text(word.reading, 100) && text(word.meaning, 250) &&
      (word.example === undefined || text(word.example, 500))) &&
    (value.mnemonics === undefined || (record(value.mnemonics) && Object.entries(value.mnemonics).every(([key, note]) => text(key, 200) && text(note, 1000)))) &&
    (value.roadmap === undefined || (record(value.roadmap) && ["foundation", "N5", "N4", "N3", "N2", "N1"].includes(String(value.roadmap.stage)) && list(value.roadmap.checkpoints, item => typeof item === "string" && /^(foundation|N[1-5])-[0-2]$/.test(item)) && new Set(value.roadmap.checkpoints).size === value.roadmap.checkpoints.length)) &&
    (value.examAttempts === undefined || list(value.examAttempts, attempt => record(attempt) && text(attempt.id, 200) && text(attempt.workbookId, 100) && date(attempt.startedAt) && number(attempt.total, 1, 500) && (attempt.submittedAt === undefined || date(attempt.submittedAt)) && (attempt.score === undefined || number(attempt.score, 0, 500)) && record(attempt.answers) && Object.entries(attempt.answers).every(([key, answer]) => text(key, 100) && number(answer, 1, 4) && Number.isInteger(answer)))) &&
    record(value.reviews) && Object.entries(value.reviews).every(([key, review]) => !["__proto__", "constructor", "prototype"].includes(key) &&
      record(review) && text(review.wordId, 200) && key === review.wordId && date(review.dueAt) && number(review.interval) && number(review.repetitions) &&
      (review.lastReviewedAt === undefined || date(review.lastReviewedAt)));
}

export function parseLearningBackup(source: string): LearningState {
  if (new TextEncoder().encode(source).byteLength > MAX_BACKUP_BYTES) throw new Error("Cadangan melebihi batas 8 MB.");
  let parsed: unknown;
  try { parsed = JSON.parse(source); }
  catch { throw new Error("File bukan JSON yang valid."); }
  const state = record(parsed) && "state" in parsed ? parsed.state : parsed;
  if (!validateBackupState(state)) throw new Error("Struktur cadangan tidak cocok atau berisi data latihan yang tidak valid.");
  return state;
}

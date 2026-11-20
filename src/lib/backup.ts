import type { LearningState } from "./types.ts";
import { isLearningState } from "./learning.ts";
import { LINE_COLUMNS } from "./writing-lines.ts";
import { isCheckpointId } from "./roadmap.ts";
import type { Workbook } from "./workbooks.ts";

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

function workbookSnapshot(value: unknown): value is Workbook {
  if (!record(value) || !text(value.id, 100) || !["N5", "N4", "N3", "N2", "N1"].includes(String(value.level)) ||
    !number(value.year, 2010, 9999) || !Number.isInteger(value.year) || !text(value.sha256, 64) || !/^[a-f0-9]{64}$/.test(value.sha256) ||
    !text(value.sourceUrl, 2000) || !number(value.count, 1, 500) || !Number.isInteger(value.count) ||
    !Array.isArray(value.groups) || !value.groups.length || value.groups.length > 100) return false;
  try { if (new URL(value.sourceUrl).protocol !== "https:") return false; } catch { return false; }
  const groupIds = new Set<string>(), questionIds = new Set<string>();
  for (const group of value.groups) {
    if (!record(group) || !text(group.id, 60) || !group.id || groupIds.has(group.id) || !text(group.title, 200) ||
      !number(group.section, 1, 3) || !Number.isInteger(group.section) || !Array.isArray(group.answers) || !group.answers.length) return false;
    groupIds.add(group.id);
    for (const item of group.answers) {
      if (!record(item) || !((text(item.number, 20) && /^\d+(?:\.\d+)?$/.test(item.number)) || (number(item.number, 1, 500) && Number.isInteger(item.number))) ||
        !number(item.answer, 1, 4) || !Number.isInteger(item.answer)) return false;
      const key = `${group.id}-${item.number}`;
      if (questionIds.has(key)) return false;
      questionIds.add(key);
    }
  }
  return questionIds.size === value.count;
}

function examAttempt(value: unknown): boolean {
  if (!record(value) || !text(value.id, 200) || !text(value.workbookId, 100) || !date(value.startedAt) ||
    !number(value.total, 1, 500) || !Number.isInteger(value.total) || (value.submittedAt !== undefined && !date(value.submittedAt)) ||
    (value.score !== undefined && (!number(value.score, 0, value.total) || !Number.isInteger(value.score))) || !record(value.answers) ||
    !Object.entries(value.answers).every(([key, answer]) => text(key, 100) && number(answer, 1, 4) && Number.isInteger(answer)) ||
    (value.activeGroupId !== undefined && !text(value.activeGroupId, 60))) return false;
  if (value.workbook === undefined) return true;
  return workbookSnapshot(value.workbook) && value.workbook.id === value.workbookId && value.workbook.count === value.total &&
    (value.activeGroupId === undefined || value.workbook.groups.some(group => group.id === value.activeGroupId));
}

// Archive IDs survive catalog changes; object keys must still be safe to merge.
const courseId = (value: unknown): value is string => text(value, 120) && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value) && !["__proto__", "prototype", "constructor"].includes(value);
const courseRecord = (value: unknown): value is Record<string, unknown> => record(value) && Object.keys(value).every(key => !["__proto__", "prototype", "constructor"].includes(key));
function courseMap(value: unknown, check: (item: unknown) => boolean, limit: number): boolean {
  return record(value) && Object.keys(value).length <= limit && Object.entries(value).every(([key, item]) => courseId(key) && check(item));
}
function courseProgress(value: unknown): boolean {
  if (!courseRecord(value) || (value.active !== undefined && (!courseRecord(value.active) || !courseId(value.active.chapterId) || !courseId(value.active.stepId)))) return false;
  const stages = ["foundation", "N5", "N4", "N3", "N2", "N1"];
  if (value.view !== undefined && value.view !== "index" && value.view !== "reader") return false;
  if (value.stagePositions !== undefined && (!courseRecord(value.stagePositions) || !Object.entries(value.stagePositions).every(([key, id]) => stages.includes(key) && courseId(id)))) return false;
  if (value.plans !== undefined && (!courseRecord(value.plans) || !Object.entries(value.plans).every(([key, plan]) => stages.includes(key) && courseRecord(plan) && number(plan.minutes, 5, 120) && Number.isInteger(plan.minutes) && number(plan.daysPerWeek, 1, 7) && Number.isInteger(plan.daysPerWeek)))) return false;
  return courseMap(value.chapters, chapter => courseRecord(chapter) &&
    (chapter.cursor === undefined || (courseRecord(chapter.cursor) && courseId(chapter.cursor.stepId) && number(chapter.cursor.page, 0, 199) && Number.isInteger(chapter.cursor.page))) &&
    Array.isArray(chapter.completedSteps) && chapter.completedSteps.length <= 200 && chapter.completedSteps.every(courseId) && new Set(chapter.completedSteps).size === chapter.completedSteps.length &&
    courseMap(chapter.responses, response => courseRecord(response) &&
      (response.choice === undefined || (number(response.choice, 0, 99) && Number.isInteger(response.choice))) &&
      [response.checked, response.listened, response.assisted].every(flag => flag === undefined || typeof flag === "boolean"), 200) &&
    courseMap(chapter.notes, note => text(note, 4000), 200), 1000);
}

export function validateBackupState(value: unknown): value is LearningState {
  if (!isLearningState(value)) return false;
  const preferences = value.preferences;
  return text(preferences.name, 32) && number(preferences.minutes, 1, 240) && number(preferences.dailyWords, 0, 500) &&
    text(value.lastCharacter, 160) && strings(value.savedWordIds) && strings(value.completedLessons) &&
    (value.savedResourceIds === undefined || (Array.isArray(value.savedResourceIds) && value.savedResourceIds.length <= 500 && value.savedResourceIds.every(courseId) && new Set(value.savedResourceIds).size === value.savedResourceIds.length)) &&
    list(value.activities, activity => record(activity) && text(activity.id, 200) && text(activity.title) && subjects.has(String(activity.subject)) && date(activity.createdAt) &&
      (activity.correct === undefined || typeof activity.correct === "boolean") && (activity.assisted === undefined || typeof activity.assisted === "boolean") &&
      (activity.reviewRating === undefined || ["again", "hard", "good", "easy"].includes(String(activity.reviewRating)))) &&
    list(value.writing, attempt => record(attempt) && text(attempt.id, 200) && text(attempt.character, 160) && attempt.character.length > 0 && text(attempt.romaji, 1000) &&
      date(attempt.createdAt) && modes.has(String(attempt.mode)) && strokes(attempt.strokes) &&
      (attempt.lines === undefined || (attempt.cells === undefined && Array.from(attempt.character).length <= 80 &&
        Array.isArray(attempt.lines) && attempt.lines.length === Math.ceil(Array.from(attempt.character).length / LINE_COLUMNS) && attempt.lines.every(strokes))) &&
      (attempt.cells === undefined || (Array.isArray(attempt.cells) && attempt.cells.length > 0 && attempt.cells.length <= 80 &&
        attempt.cells.every(cell => record(cell) && text(cell.character, 4) && Array.from(cell.character).length === 1 && strokes(cell.strokes)) &&
        attempt.cells.map(cell => cell.character).join("") === attempt.character))) &&
    list(value.personalWords, word => record(word) && text(word.id, 200) && text(word.japanese, 100) && text(word.reading, 100) && text(word.meaning, 250) &&
      (word.example === undefined || text(word.example, 500))) &&
    (value.mnemonics === undefined || (record(value.mnemonics) && Object.entries(value.mnemonics).every(([key, note]) => text(key, 200) && text(note, 1000)))) &&
    (value.roadmap === undefined || (record(value.roadmap) && ["foundation", "N5", "N4", "N3", "N2", "N1"].includes(String(value.roadmap.stage)) && list(value.roadmap.checkpoints, item => typeof item === "string" && isCheckpointId(item)) && new Set(value.roadmap.checkpoints).size === value.roadmap.checkpoints.length)) &&
    (value.examAttempts === undefined || list(value.examAttempts, examAttempt)) &&
    (value.course === undefined || courseProgress(value.course)) &&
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

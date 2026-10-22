import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { availableWorkbooks, gradeWorkbook, snapshotWorkbook, type Workbook } from "../src/lib/workbooks.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

const books = JSON.parse(await readFile(new URL("../public/data/curriculum/workbooks.json", import.meta.url), "utf8")) as Workbook[];

test("workbook snapshots keep grading and group identity across content updates and backup restore", () => {
  for (const original of books) {
    const book = snapshotWorkbook(original);
    const state = createInitialState();
    const group = book.groups[0], item = group.answers[0], key = `${group.id}-${item.number}`;
    state.examAttempts = [{ id: "draft", workbookId: book.id, workbook: snapshotWorkbook(book), activeGroupId: group.id, startedAt: "2026-10-22T00:00:00Z", answers: { [key]: item.answer }, total: book.count }];
    book.groups[0].answers[0].answer = item.answer % 4 + 1;
    book.groups.reverse();
    const restored = parseLearningBackup(JSON.stringify({ state })).examAttempts![0];
    assert.equal(gradeWorkbook(book, restored.answers).score, 0);
    assert.equal(gradeWorkbook(restored.workbook!, restored.answers).score, 1);
    assert.equal(restored.activeGroupId, restored.workbook!.groups[0].id);
    assert.deepEqual(parseLearningBackup(JSON.stringify({ state })).examAttempts, state.examAttempts);
  }
});

test("invalid workbook snapshots cannot enter backups or local storage", () => {
  const book = snapshotWorkbook(books[0]);
  const state = createInitialState();
  state.examAttempts = [{ id: "draft", workbookId: book.id, workbook: book, startedAt: "2026-10-22T00:00:00Z", answers: {}, total: book.count }];
  assert.ok(validateBackupState(state));
  const invalid: ((copy: typeof state) => void)[] = [
    copy => { copy.examAttempts![0].workbook!.groups[0].answers[0].answer = 8; },
    copy => { copy.examAttempts![0].workbook!.groups.push(copy.examAttempts![0].workbook!.groups[0]); },
    copy => { copy.examAttempts![0].workbook!.sourceUrl = "javascript:alert(1)"; },
    copy => { copy.examAttempts![0].workbook!.count++; },
    copy => { copy.examAttempts![0].workbookId = "another-book"; },
    copy => { copy.examAttempts![0].activeGroupId = "nonexistent-group"; },
  ];
  for (const corrupt of invalid) {
    const copy = structuredClone(state);
    corrupt(copy);
    assert.equal(validateBackupState(copy), false);
    assert.throws(() => parseLearningBackup(JSON.stringify(copy)), /Struktur/);
  }
});

test("catalog editions are derived from available books, including a new edition and an empty level", () => {
  const future = { ...books[0], id: "fixture-future-n5", year: 2030 };
  assert.equal(availableWorkbooks([...books, future], "N5")[0].id, future.id);
  assert.deepEqual(availableWorkbooks([future], "N1"), []);
  assert.equal(availableWorkbooks(books, "N5").length, 2);
});

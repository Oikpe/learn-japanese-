import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("saved discovery sources roundtrip with old progress and tolerate archived resource IDs", () => {
  const previous = { ...createInitialState(), savedWordIds: ["word-1"], completedLessons: ["lesson-1"] };
  assert.deepEqual(parseLearningBackup(JSON.stringify(previous)), previous);
  const next = { ...previous, savedResourceIds: ["erin-videos", "retired-source"] };
  assert.deepEqual(parseLearningBackup(JSON.stringify({ state: next })), next);
});

test("malformed and duplicate resource bookmarks cannot enter local or cloud backup state", () => {
  for (const savedResourceIds of ["bad", [12], ["__proto__"], ["a", "a"], ["https://example.com"], Array.from({ length: 501 }, (_, i) => `item-${i}`)]) {
    assert.equal(validateBackupState({ ...createInitialState(), savedResourceIds }), false);
  }
});

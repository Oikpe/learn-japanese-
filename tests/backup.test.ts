import assert from "node:assert/strict";
import test from "node:test";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("current exported envelopes and raw states can both be restored", () => {
  const state = createInitialState();
  assert.deepEqual(parseLearningBackup(JSON.stringify({ application: "LearnJapanese", state })), state);
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)), state);
});

test("malformed nested backup data is rejected before it reaches the app", () => {
  assert.throws(() => parseLearningBackup("not JSON"), /JSON/);
  assert.throws(() => parseLearningBackup(JSON.stringify({ ...createInitialState(), writing: [null] })), /Struktur/);
  assert.equal(validateBackupState({ ...createInitialState(), preferences: { ...createInitialState().preferences, minutes: -1 } }), false);
  assert.equal(validateBackupState({ ...createInitialState(), reviews: [] }), false);
});

test("sentence strokes survive a backup while out-of-bounds points are rejected", () => {
  const state = createInitialState();
  state.writing.push({ id: "attempt", character: "ねこ", romaji: "neko", createdAt: new Date().toISOString(), mode: "copy", strokes: [], cells: [
    { character: "ね", strokes: [[{ x: .3, y: .4, pressure: .5, time: 10 }]] }, { character: "こ", strokes: [] },
  ] });
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)), state);
  state.writing[0].cells![0].strokes[0][0].x = 2;
  assert.equal(validateBackupState(state), false);
});

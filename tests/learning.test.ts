import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { addActivity, createInitialState, getDueReviews, isLearningState, localDateKey, scheduleReview } from "../src/lib/learning.ts";
import { KANA } from "../src/lib/content.ts";

test("new learners start with actual empty progress", () => {
  const state = createInitialState();
  assert.equal(state.activities.length, 0);
  assert.equal(state.writing.length, 0);
  assert.equal(getDueReviews(state).length, 0);
  assert.ok(isLearningState(state));
  assert.equal(isLearningState({ version: 1 }), false);
});

test("daily progress uses Jakarta midnight rather than the device's UTC date", () => {
  assert.equal(localDateKey("2026-10-19T17:00:00.000Z"), "2026-10-20");
  assert.equal(localDateKey("2026-10-19T16:59:59.000Z"), "2026-10-19");
});

test("a repeated activity ID cannot count twice", () => {
  const activity = { id: "attempt-one", title: "Menulis あ", subject: "kana" as const, createdAt: "2026-10-20T03:00:00.000Z" };
  const state = addActivity(createInitialState(), activity);
  assert.equal(addActivity(state, activity).activities.length, 1);
});

test("review schedules a forgotten word close and a recalled word later", () => {
  const now = new Date("2026-10-20T03:00:00.000Z");
  const forgotten = scheduleReview(undefined, "word-one", "again", now);
  const recalled = scheduleReview(undefined, "word-one", "good", now);
  assert.equal(new Date(forgotten.dueAt).getTime() - now.getTime(), 600000);
  assert.equal(new Date(recalled.dueAt).getTime() - now.getTime(), 86400000);
  assert.ok(scheduleReview(recalled, "word-one", "good", now).interval > recalled.interval);
});

test("only saved words due now enter a review session", () => {
  const state = createInitialState();
  state.savedWordIds = ["due", "future"];
  state.reviews = {
    due: { wordId: "due", dueAt: "2026-10-19T00:00:00Z", interval: 1, repetitions: 1 },
    future: { wordId: "future", dueAt: "2026-10-22T00:00:00Z", interval: 2, repetitions: 1 },
    removed: { wordId: "removed", dueAt: "2026-10-19T00:00:00Z", interval: 1, repetitions: 1 },
  };
  assert.deepEqual(getDueReviews(state, new Date("2026-10-20T00:00:00Z")).map(review => review.wordId), ["due"]);
});

test("every kana taught by this version has imported stroke guides", async () => {
  assert.equal(KANA.filter(kana => kana.category === "basic").length, 92);
  for (const kana of KANA) {
    const asset = JSON.parse(await readFile(new URL(`../public/data/kana/${kana.character.codePointAt(0)}.json`, import.meta.url), "utf8"));
    assert.equal(asset.character, kana.character);
    assert.ok(asset.strokes.length > 0, kana.character);
    assert.ok(asset.strokes.every((stroke: { guide: string; outlines: string[] }) => stroke.guide && stroke.outlines.length), kana.character);
  }
});

test("split SVG shapes do not become extra handwriting strokes", async () => {
  const asset = JSON.parse(await readFile(new URL("../public/data/kana/12354.json", import.meta.url), "utf8"));
  assert.equal(asset.outlines.length, 4);
  assert.equal(asset.strokes.length, 3);
  assert.equal(asset.strokes[2].outlines.length, 2);
  assert.ok(asset.strokes.every((stroke: { guide: string }) => !stroke.guide.startsWith("M -")));
});

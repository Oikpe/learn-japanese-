import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { COURSE_CHAPTERS } from "../src/lib/course.ts";
import { COURSE_REFERENCES } from "../src/lib/course-references.ts";
import { allChapterSteps, chapterRecord, completedSteps, finishCourseStep, openCourseStep, resumeStep, saveResponse } from "../src/lib/course-progress.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("published step IDs and quiz meanings survive enrichment", async () => {
  const published = JSON.parse(await readFile(new URL("fixtures/published-course.json", import.meta.url), "utf8"));
  for (const oldChapter of published) {
    const chapter = COURSE_CHAPTERS.find(c => c.id === oldChapter.id)!;
    assert.ok(chapter, oldChapter.id);
    for (const old of oldChapter.steps) {
      const current = allChapterSteps(chapter).find(s => s.id === old.id)!;
      assert.ok(current, `${chapter.id}/${old.id}`);
      for (const [field, value] of Object.entries(old)) assert.deepEqual(current[field as keyof typeof current], value, `${chapter.id}/${old.id}/${field}`);
    }
    assert.deepEqual(new Set(oldChapter.steps.map((step: { id: string }) => step.id)), new Set(allChapterSteps(chapter).map(step => step.id)), `${chapter.id}: snapshot every published step`);
  }
  assert.deepEqual(new Set(published.map((chapter: { id: string }) => chapter.id)), new Set(COURSE_CHAPTERS.map(chapter => chapter.id)));
});

test("enriched banks have bounded stable IDs, valid references, review targets and varied activities", () => {
  const enriched = COURSE_CHAPTERS.filter(c => c.practiceBank);
  assert.equal(enriched.length, 6);
  for (const chapter of enriched) {
    assert.equal(chapter.practiceBank!.length, 30);
    assert.ok(chapter.edition?.revision);
    const steps = allChapterSteps(chapter);
    assert.ok(steps.length < 200);
    assert.equal(new Set(steps.map(s => s.id)).size, steps.length);
    assert.equal(new Set(chapter.practiceBank!.map(s => `${s.question}/${s.passage ?? ""}`)).size, 30);
    assert.equal(new Set(chapter.practiceBank!.map(s => s.topic)).size, 5);
    assert.equal(chapter.practiceBank!.filter(s => s.audioFirst).length, 6);
    for (const step of steps) {
      assert.ok(step.id.length <= 120);
      for (const id of step.sourceIds ?? []) assert.ok(COURSE_REFERENCES.some(r => r.id === id), id);
      if (step.kind === "study") for (const section of step.sections ?? []) {
        assert.ok(section.body.length);
        for (const row of section.table?.rows ?? []) assert.equal(row.length, section.table!.headers.length);
      }
    }
    for (const q of chapter.practiceBank!) {
      assert.match(q.id, /^extra-v1-/);
      assert.ok(q.sourceIds?.length);
      assert.ok(chapter.steps.some(s => s.id === q.reviewStepId && s.kind === "study"));
      assert.equal(new Set(q.options).size, q.options.length);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
      assert.ok(q.explanation.length > 60);
      if (q.audioFirst) assert.ok(q.passage);
    }
  }
  for (const reference of COURSE_REFERENCES) {
    assert.equal(new URL(reference.url).protocol, "https:");
    assert.ok(reference.creator && reference.rights && reference.use && reference.checkedAt);
  }
});

test("optional answers resume and roundtrip without completing core steps or resetting old progress", () => {
  let state = createInitialState();
  state.course = { chapters: { archive: { completedSteps: ["old"], responses: {}, notes: { old: "Keep this" } } } };
  for (const chapter of COURSE_CHAPTERS.filter(c => c.practiceBank)) {
    const core = chapter.steps[0];
    state = finishCourseStep(state, chapter, core);
    for (const q of chapter.practiceBank!) {
      state = openCourseStep(state, chapter, q.id);
      assert.equal(resumeStep(state, chapter).id, q.id);
      state = saveResponse(state, chapter.id, q.id, { choice: (q.answer + 1) % q.options.length, checked: true });
      assert.equal(finishCourseStep(state, chapter, q), state);
      state = saveResponse(state, chapter.id, q.id, { choice: q.answer, checked: true });
      if (q.audioFirst) {
        assert.equal(finishCourseStep(state, chapter, q), state);
        state = saveResponse(state, chapter.id, q.id, { choice: q.answer, checked: true, assisted: true });
      }
      state = finishCourseStep(state, chapter, q);
      assert.ok(chapterRecord(state, chapter.id).completedSteps.includes(q.id));
      assert.equal(completedSteps(state, chapter), 1);
    }
  }
  assert.equal(validateBackupState(state), true);
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)), state);
  assert.equal(state.version, 1);
  assert.equal(chapterRecord(state, "archive").notes.old, "Keep this");
});

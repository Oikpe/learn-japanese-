import assert from "node:assert/strict";
import test from "node:test";
import { COURSE_CHAPTERS, chaptersForStage } from "../src/lib/course.ts";
import { studyPages } from "../src/lib/course-delivery.ts";
import { courseSchedule } from "../src/lib/course-plan.ts";
import { changeChapter, openCourseStep, resumeStep, resumePage } from "../src/lib/course-progress.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("each course and chapter retains its page when switching levels or restoring backup", () => {
  let state = createInitialState();
  for (const stage of ["foundation", "N5", "N4", "N3", "N2", "N1"] as const) {
    const chapter = chaptersForStage(stage)[0];
    const step = chapter.steps.find(item => item.kind === "study")!;
    const page = studyPages(step).length - 1;
    state = openCourseStep(state, chapter, step.id, page);
    state = changeChapter(state, chapter.id, record => ({ ...record, notes: { use: "Catatan lama" } }));
  }
  state = parseLearningBackup(JSON.stringify(state));
  for (const stage of ["foundation", "N5", "N4", "N3", "N2", "N1"] as const) {
    const chapter = chaptersForStage(stage)[0], step = resumeStep(state, chapter);
    assert.equal(state.course?.stagePositions?.[stage], chapter.id);
    assert.equal(resumePage(state, chapter, step), studyPages(step).length - 1);
    const restarted = openCourseStep(state, chapter, chapter.steps[0].id);
    assert.equal(restarted.course?.chapters[chapter.id].notes.use, "Catatan lama");
  }
});

test("plans change session size, preserve content and reject malformed backups", () => {
  const chapters = chaptersForStage("N5"), state = createInitialState();
  const short = courseSchedule(state, chapters, { minutes: 10, daysPerWeek: 3 });
  const long = courseSchedule(state, chapters, { minutes: 45, daysPerWeek: 5 });
  assert.ok(short.sessions.length > long.sessions.length);
  assert.deepEqual(short.sessions.flat(), long.sessions.flat());
  for (const plans of [{ N5: { minutes: 0, daysPerWeek: 5 } }, { N5: { minutes: 20, daysPerWeek: 8 } }, { bad: { minutes: 20, daysPerWeek: 5 } }]) {
    assert.equal(validateBackupState({ ...state, course: { chapters: {}, plans } }), false);
  }
  assert.equal(validateBackupState({ ...state, course: { chapters: {}, stagePositions: { N5: "__proto__" } } }), false);
  const valid = { ...state, course: { chapters: {}, plans: { N5: { minutes: 20, daysPerWeek: 5 } } } };
  assert.deepEqual(parseLearningBackup(JSON.stringify(valid)), valid);
});

test("kana groups stay small and N5 context teaching comes before full examples and quizzes", () => {
  for (const chapter of chaptersForStage("foundation")) for (const step of chapter.steps) {
    for (const page of studyPages(step)) assert.ok(Array.from(page.kana ?? "").length <= 5);
  }
  for (const id of ["library", "lunch", "shopping", "station", "weekend"]) {
    const chapter = COURSE_CHAPTERS.find(chapter => chapter.id === `n5-${id}`)!;
    const pattern = chapter.steps.find(step => step.id === "pattern")!;
    const pages = studyPages(pattern);
    assert.ok(pages.length >= 4);
    assert.ok(pages.at(-1)?.example);
    assert.equal(pages[0].example, undefined);
    assert.ok(chapter.steps.indexOf(pattern) < chapter.steps.findIndex(step => step.kind === "quiz"));
  }
});

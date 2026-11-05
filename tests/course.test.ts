import assert from "node:assert/strict";
import test from "node:test";
import { access } from "node:fs/promises";
import { COURSE_CHAPTERS, COURSE_MODULES, chaptersForStage } from "../src/lib/course.ts";
import { CONTEXTS, CONTEXT_LESSONS } from "../src/lib/context-lessons.ts";
import { chapterRecord, changeChapter, completedSteps, finishCourseStep, openCourseStep, resumeStep, saveResponse, suggestedChapter } from "../src/lib/course-progress.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("course modules resolve unique chapters, valid questions, source lessons, and local stroke guides", async () => {
  assert.equal(COURSE_CHAPTERS.length, 40);
  assert.equal(COURSE_MODULES.length, 14);
  assert.equal(new Set(COURSE_CHAPTERS.map(item => item.id)).size, 40);
  assert.equal(new Set(COURSE_MODULES.map(item => item.id)).size, 14);
  assert.deepEqual(["foundation", "N5", "N4", "N3", "N2", "N1"].map(stage => chaptersForStage(stage as "N5").length), [9, 11, 5, 5, 5, 5]);
  for (const module of COURSE_MODULES) {
    assert.ok(module.prerequisite);
    for (const id of module.chapterIds) assert.equal(COURSE_CHAPTERS.find(chapter => chapter.id === id)?.moduleId, module.id);
  }
  for (const chapter of COURSE_CHAPTERS) {
    assert.equal(new Set(chapter.steps.map(step => step.id)).size, chapter.steps.length);
    assert.equal(COURSE_MODULES.find(module => module.id === chapter.moduleId)?.stage, chapter.stage);
    assert.ok(chapter.steps.some(step => step.kind === "practice"));
    for (const step of chapter.steps) {
      assert.ok(!JSON.stringify(step).includes("undefined"), chapter.id);
      if (step.sourceLessonId) assert.ok(CONTEXT_LESSONS.some(lesson => lesson.id === step.sourceLessonId));
      if (step.kind === "quiz") {
        assert.ok(Number.isInteger(step.answer) && step.answer >= 0 && step.answer < step.options.length);
        assert.equal(new Set(step.options).size, step.options.length);
        assert.ok(step.explanation);
        if (step.audioFirst) assert.ok(step.passage);
      }
      if (step.kind === "study") for (const char of step.kana ?? step.kanji ?? "") {
        await access(new URL(`../public/data/${step.kana ? "kana" : "kanji"}/${char.codePointAt(0)}.json`, import.meta.url));
      }
    }
  }
});

test("chapter suggestions advance after completion and retain unfinished or archived progress", () => {
  const chapters = chaptersForStage("foundation");
  let state = openCourseStep(createInitialState(), chapters[0], "use");
  assert.equal(suggestedChapter(state, chapters)?.id, chapters[0].id);
  state = changeChapter(state, chapters[0].id, record => ({ ...record, completedSteps: chapters[0].steps.map(step => step.id), notes: { use: "Keep my note" } }));
  assert.equal(suggestedChapter(state, chapters)?.id, chapters[1].id);
  assert.equal(chapterRecord(state, chapters[0].id).notes.use, "Keep my note");
  for (const chapter of chapters) state = changeChapter(state, chapter.id, record => ({ ...record, completedSteps: chapter.steps.map(step => step.id) }));
  assert.equal(suggestedChapter(state, chapters)?.id, chapters[0].id);
  state = { ...state, course: { ...state.course!, active: { chapterId: "archived-chapter", stepId: "old-step" } } };
  assert.equal(suggestedChapter(state, chapters)?.id, chapters[0].id);
  assert.equal(suggestedChapter(state, []), undefined);
});

test("context course questions and examples stay attached to their source material", () => {
  for (const context of CONTEXTS) {
    const chapter = COURSE_CHAPTERS.find(chapter => chapter.id === `${context.level}-${context.slug}`.toLowerCase())!;
    const grammar = chapter.steps.find(step => step.id === "grammar-check")!;
    const reading = chapter.steps.find(step => step.id === "reading")!;
    const listening = chapter.steps.find(step => step.id === "listening")!;
    const pattern = chapter.steps.find(step => step.id === "pattern")!;
    assert.ok(grammar.kind === "quiz" && grammar.options[grammar.answer] === context.pattern);
    assert.ok(reading.kind === "quiz" && reading.options[reading.answer] === context.options[context.answer]);
    assert.ok(listening.kind === "quiz" && listening.question !== context.question && listening.passage === context.text);
    assert.ok(pattern.kind === "study" && pattern.example?.includes(context.pattern));
    assert.ok(pattern.kind === "study" && pattern.example === context.text && pattern.translation === context.translation);
  }
});

test("wrong, unchecked, unheard, and blank responses cannot complete steps", () => {
  const chapter = COURSE_CHAPTERS[0];
  let state = createInitialState();
  for (const step of chapter.steps) {
    if (step.kind === "study") continue;
    assert.equal(finishCourseStep(state, chapter, step), state);
    if (step.kind === "quiz") {
      state = saveResponse(state, chapter.id, step.id, { choice: (step.answer + 1) % step.options.length, checked: true });
      assert.equal(finishCourseStep(state, chapter, step), state);
      state = saveResponse(state, chapter.id, step.id, { choice: step.answer });
      assert.equal(finishCourseStep(state, chapter, step), state);
      state = saveResponse(state, chapter.id, step.id, { choice: step.answer, checked: true });
      if (step.audioFirst) {
        assert.equal(finishCourseStep(state, chapter, step), state);
        state = saveResponse(state, chapter.id, step.id, { choice: step.answer, checked: true, assisted: true });
      }
    } else {
      state = changeChapter(state, chapter.id, record => ({ ...record, notes: { [step.id]: "  " } }));
      assert.equal(finishCourseStep(state, chapter, step), state);
      state = changeChapter(state, chapter.id, record => ({ ...record, notes: { [step.id]: "Saya masih tertukar か dan き." } }));
    }
    state = finishCourseStep(state, chapter, step);
    assert.ok(chapterRecord(state, chapter.id).completedSteps.includes(step.id));
    assert.deepEqual(finishCourseStep(state, chapter, step), state);
  }
  assert.equal(completedSteps(state, chapter), 3);
  assert.equal(completedSteps(createInitialState(), chapter), 0);
});

test("resume and old lesson credit preserve independent chapter progress and reflection", () => {
  const chapter = COURSE_CHAPTERS.find(chapter => chapter.id === "n3-remote")!;
  const state = createInitialState();
  state.roadmap = { stage: "N3", checkpoints: ["N3-0"] };
  state.completedLessons = ["N3-read-remote", "N3-grammar-remote", "N3-listen-remote"];
  assert.equal(completedSteps(state, chapter), 2);
  const opened = openCourseStep(state, chapter, "use");
  assert.equal(resumeStep(opened, chapter).id, "use");
  assert.deepEqual(opened.roadmap?.checkpoints, ["N3-0"]);
  assert.equal(openCourseStep(state, chapter, "unknown"), state);
  assert.equal(completedSteps(opened, chapter), 2);
  assert.equal(resumeStep({ ...opened, course: { chapters: {}, active: { chapterId: chapter.id, stepId: "retired" } } }, chapter).id, "words");
  const reading = chapter.steps.find(step => step.id === "reading")!;
  assert.ok(reading.kind === "quiz");
  const finished = finishCourseStep(saveResponse(createInitialState(), chapter.id, reading.id, { choice: reading.answer, checked: true }), chapter, reading);
  assert.ok(finished.completedLessons.includes("N3-read-remote"));
  assert.equal(completedSteps(finished, chapter), 1);
});

test("course backup roundtrips active drafts and archived IDs without a schema migration", () => {
  const state = createInitialState();
  assert.equal(validateBackupState(state), true);
  state.course = { active: { chapterId: "retired-chapter", stepId: "old-step" }, chapters: { "retired-chapter": { completedSteps: ["old-step"], responses: { draft: { choice: 2, checked: false, listened: true, assisted: true } }, notes: { use: "私の名前はアディです。" } } } };
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)), state);
  assert.equal(state.version, 1);
  const invalid = [
    null, [], { chapters: {} , active: { chapterId: "x" } },
    { chapters: { x: { completedSteps: ["s", "s"], responses: {}, notes: {} } } },
    { chapters: { x: { completedSteps: [], responses: { s: { choice: -1 } }, notes: {} } } },
    { chapters: { x: { completedSteps: [], responses: { s: { choice: 1.5 } }, notes: {} } } },
    { chapters: { x: { completedSteps: [], responses: { s: { checked: "true" } }, notes: {} } } },
    { chapters: { x: { completedSteps: [], responses: {}, notes: { s: "x".repeat(4001) } } } },
    JSON.parse('{"chapters":{"__proto__":{"completedSteps":[],"responses":{},"notes":{}}}}'),
    JSON.parse('{"chapters":{"x":{"completedSteps":[],"responses":{"constructor":{}},"notes":{}}}}'),
    JSON.parse('{"chapters":{"x":{"completedSteps":[],"responses":{},"notes":{"prototype":"bad"}}}}'),
    JSON.parse('{"chapters":{"x":{"completedSteps":[],"responses":{"s":{"__proto__":{}}},"notes":{}}}}'),
  ];
  for (const course of invalid) assert.equal(validateBackupState({ ...state, course }), false, JSON.stringify(course));
});

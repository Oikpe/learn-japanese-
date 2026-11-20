import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assessHandwriting, resampleStroke } from "../src/lib/handwriting.ts";
import { WRITING_PROMPTS, writingCharacters } from "../src/lib/writing-prompts.ts";
import type { Stroke } from "../src/lib/types.ts";

const templates = [
  [{ x: 0.2, y: 0.3 }, { x: 0.8, y: 0.3 }],
  [{ x: 0.5, y: 0.15 }, { x: 0.5, y: 0.85 }],
];
const strokes: Stroke[] = templates.map(stroke => stroke.map(point => ({ ...point, pressure: 0.5, time: 0 })));

test("matching geometry is accepted, including different sampling density", () => {
  const dense = strokes.map(stroke => resampleStroke(stroke, 100).map(point => ({ ...point, pressure: 0.5, time: 0 })));
  assert.equal(assessHandwriting(dense, templates).passed, true);
});

test("equal stroke count is not sufficient to pass", () => {
  const scribbles = strokes.map(stroke => stroke.map(point => ({ ...point, x: 0.03, y: 0.97 })));
  const assessment = assessHandwriting(scribbles, templates);
  assert.equal(assessment.passed, false);
  assert.ok(assessment.strokes.every(stroke => stroke.issues.includes("shape")));
});

test("a reversed stroke is distinguished from a shape mismatch", () => {
  const assessment = assessHandwriting([strokes[0].slice().reverse(), strokes[1]], templates);
  assert.deepEqual(assessment.strokes[0].issues, ["direction"]);
  assert.equal(assessment.passed, false);
});

test("swapped strokes produce an order correction", () => {
  const assessment = assessHandwriting([strokes[1], strokes[0]], templates);
  assert.equal(assessment.strokes[0].expectedIndex, 1);
  assert.ok(assessment.strokes.every(stroke => stroke.issues.includes("order")));
  assert.equal(assessment.passed, false);
});

test("small handwriting variation is accepted without requiring exact tracing", () => {
  const shifted = strokes.map(stroke => stroke.map(point => ({ ...point, x: point.x + 0.035, y: point.y - 0.025 })));
  assert.equal(assessHandwriting(shifted, templates).passed, true);
});

test("tolerance levels change shape thresholds, not whether direction is checked", () => {
  const shifted = strokes.map(stroke => stroke.map(point => ({ ...point, y: point.y + 0.105 })));
  assert.equal(assessHandwriting(shifted, templates, "relaxed").passed, true);
  assert.equal(assessHandwriting(shifted, templates, "strict").passed, false);
  assert.equal(assessHandwriting([strokes[0].slice().reverse(), strokes[1]], templates, "relaxed").passed, false);
});

test("missing, extra, empty, and single-point strokes do not silently pass", () => {
  assert.deepEqual(assessHandwriting([strokes[0]], templates).missing, [1]);
  assert.ok(assessHandwriting([...strokes, strokes[0]], templates).strokes.some(stroke => stroke.issues.includes("extra")));
  assert.equal(assessHandwriting([[], []], templates).passed, false);
  assert.equal(assessHandwriting([[strokes[0][0]], [strokes[1][0]]], templates).passed, false);
  assert.equal(assessHandwriting([], []).passed, false);
});

test("preset letters have local guides; punctuation uses its printed form", async () => {
  for (const prompt of WRITING_PROMPTS) {
    for (const character of writingCharacters(prompt.text)) {
      if (/[。、！？]/u.test(character)) continue;
      const collection = /[\u3040-\u30ff]/u.test(character) ? "kana" : "kanji";
      const asset = JSON.parse(await readFile(new URL(`../public/data/${collection}/${character.codePointAt(0)}.json`, import.meta.url), "utf8"));
      assert.ok(asset.strokes.length, character);
    }
  }
});

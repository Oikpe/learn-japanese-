import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { COUNTS, LEVELS, dictionaryIndex, quizChoices, tokenizeJapanese, type Vocab } from "../src/lib/curriculum.ts";
import { CONTEXTS, CONTEXT_LESSONS } from "../src/lib/context-lessons.ts";
import { gradeWorkbook, type Workbook } from "../src/lib/workbooks.ts";
import { parseLearningBackup } from "../src/lib/backup.ts";
import { createInitialState, scheduleReview } from "../src/lib/learning.ts";
const data = (file: string) => readFile(new URL("../public/data/curriculum/" + file, import.meta.url), "utf8").then(JSON.parse);

test("all five levels have the declared corpus, valid examples, and unique stable word IDs", async () => {
  const ids = new Set(); let total = 0;
  for (const level of LEVELS) {
    const words: Vocab[] = await data("vocab/" + level.toLowerCase() + ".json");
    assert.equal(words.length, COUNTS[level].vocab);
    for (const word of words) { assert.ok(word.word && word.reading && word.meanings.length); assert.equal(word.level, level); assert.ok(!ids.has(word.id)); ids.add(word.id); total++; }
    for (const kind of ["kanji", "grammar"] as const) assert.equal((await data(kind + "/" + level.toLowerCase() + ".json")).length, COUNTS[level][kind]);
  }
  assert.equal(total, 7811);
});
test("context exercises have actual cloze targets and valid Indonesian explanations at every level", () => {
  for (const context of CONTEXTS) { assert.ok(context.text.includes(context.pattern), context.slug); assert.equal(context.options.length, 4); assert.ok(context.explanation.length > 50); }
  assert.equal(CONTEXT_LESSONS.length, 75);
  for (const lesson of CONTEXT_LESSONS) { assert.ok(lesson.answer >= 0 && lesson.answer < lesson.options.length); assert.equal(new Set(lesson.options).size, lesson.options.length); }
});
test("every kanji in the five-level corpus has a retained SVG source and usable local stroke guide", async () => {
  const manifest = JSON.parse(await readFile(new URL("../public/data/kanji/manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.characters.length, 2383);
  for (const character of manifest.characters) {
    const code = character.codePointAt(0);
    const asset = JSON.parse(await readFile(new URL("../public/data/kanji/" + code + ".json", import.meta.url), "utf8"));
    assert.equal(asset.character, character);
    assert.ok(asset.strokes.length > 0 && asset.strokes.every((stroke: { guide: string }) => /^[Mm]/.test(stroke.guide)));
    const svg = await readFile(new URL("../public/data/kanji/source/" + code.toString(16).padStart(5, "0") + ".svg", import.meta.url), "utf8");
    assert.ok(svg.includes("http://kanjivg.tagaini.net"));
  }
});
test("all ten official workbook answer keys are consistent, including split listening questions", async () => {
  const books: Workbook[] = await data("workbooks.json");
  assert.equal(books.length, 10);
  assert.equal(books.reduce((sum, book) => sum + book.count, 0), 1001);
  for (const book of books) {
    const answers = Object.fromEntries(book.groups.flatMap(group => group.answers.map(item => [group.id + "-" + item.number, item.answer])));
    assert.deepEqual(gradeWorkbook(book, answers), { score: book.count, total: book.count, answered: book.count });
    assert.equal(gradeWorkbook(book, {}).score, 0);
    assert.equal(new Set(book.groups.map(group => group.id)).size, book.groups.length);
    assert.match(book.sha256, /^[a-f0-9]{64}$/);
  }
  const n5 = books.find(book => book.level === "N5" && book.year === 2012)!;
  assert.deepEqual(n5.groups[0].answers.slice(0, 5).map(item => item.answer), [2, 4, 1, 2, 2]);
  const n2 = books.find(book => book.level === "N2" && book.year === 2018)!;
  assert.deepEqual(n2.groups.at(-1)!.answers.map(item => item.number), [1, 2, "3.1", "3.2"]);
});
test("dictionary segmentation retains every character and generated choices never duplicate the answer", () => {
  const dictionary = dictionaryIndex([{ id: "a", word: "水", reading: "みず", romaji: "mizu", meanings: ["water"], level: "N5" }]);
  const text = "水をください。\n水！";
  const tokens = tokenizeJapanese(text, dictionary);
  assert.equal(tokens.map(token => token.text).join(""), text);
  assert.ok(tokens.some(token => token.word?.id === "a"));
  for (let i = 0; i < 30; i++) { const options = quizChoices("water", ["water", "water", "cat", "dog", "book", "cat"], i); assert.equal(options.length, 4); assert.equal(new Set(options).size, 4); }
});
test("mnemonics, imported vocabulary, workbook drafts, and the easy rating survive backup", () => {
  const state = { ...createInitialState(), mnemonics: { 用事: "Gunakan waktu untuk suatu urusan" }, examAttempts: [{ id: "a", workbookId: "jlpt-2012-n5", startedAt: "2026-10-20T00:00:00Z", answers: { "s1-g1-1": 2 }, total: 89 }] };
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)), state);
  assert.throws(() => parseLearningBackup(JSON.stringify({ ...state, mnemonics: { 用事: 123 } })));
  assert.throws(() => parseLearningBackup(JSON.stringify({ ...state, examAttempts: [{ ...state.examAttempts[0], answers: { x: 9 } }] })));
  assert.equal(scheduleReview(undefined, "x", "easy", new Date("2026-10-20T00:00:00Z")).interval, 4);
});

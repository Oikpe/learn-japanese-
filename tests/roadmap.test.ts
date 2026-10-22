import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { ROADMAP, roadmapEvidence, studyMinutes } from "../src/lib/roadmap.ts";
import { PHRASE_PACKS } from "../src/lib/phrase-packs.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

test("roadmap checkpoints survive backup without affecting old backups", () => {
  const state = createInitialState();
  assert.equal(validateBackupState(state), true);
  state.roadmap = { stage: "N3", checkpoints: ["N3-0", "foundation-1", "N3-retired-reading-goal"] };
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)).roadmap, state.roadmap);
  assert.equal(validateBackupState({ ...state, roadmap: { stage: "N0", checkpoints: [] } }), false);
  assert.equal(validateBackupState({ ...state, roadmap: { stage: "N3", checkpoints: ["N3-9"] } }), false);
  assert.equal(validateBackupState({ ...state, roadmap: { stage: "N3", checkpoints: ["N3-0", "N3-0"] } }), false);
});
test("published checklist and phrase IDs remain attached to their original content", async () => {
  const published = JSON.parse(await readFile(new URL("./fixtures/published-material-ids.json", import.meta.url), "utf8"));
  const checkpoints = ROADMAP.flatMap(stage => stage.checkpoints);
  const phrases = PHRASE_PACKS.flatMap(pack => pack.phrases);
  assert.equal(new Set(checkpoints.map(item => item.id)).size, checkpoints.length);
  for (const [id, text] of Object.entries(published.checkpoints)) assert.equal(checkpoints.find(item => item.id === id)?.text, text);
  for (const [id, word] of Object.entries(published.phrases)) assert.equal(phrases.find(item => item.id === id)?.word, word);
});
test("roadmap evidence reflects completed work, not merely selecting a stage", () => {
  const state = createInitialState();
  state.completedLessons = ["N3-read-trip", "N3-listen-trip", "N2-read-trip"];
  state.examAttempts = [{ id: "1", workbookId: "jlpt-2018-n3", startedAt: "2026-10-20", total: 102, answers: {} }];
  assert.equal(roadmapEvidence(state, "N3"), "2 latihan konteks selesai · 0 workbook dikumpulkan");
  state.examAttempts[0].submittedAt = "2026-10-20";
  assert.equal(roadmapEvidence(state, "N3"), "2 latihan konteks selesai · 1 workbook dikumpulkan");
  for (let minutes = 5; minutes <= 240; minutes++) {
    const plan = studyMinutes(minutes);
    assert.equal(plan.review + plan.input + plan.output, minutes);
    assert.ok(plan.review > 0 && plan.input > 0 && plan.output > 0);
  }
  assert.equal(new Set(ROADMAP.map(stage => stage.id)).size, 6);
});
test("all phrase packs have usable readings, original contexts, and distinct quiz meanings", async () => {
  type Tokenizer = { tokenize(text: string): { basic_form: string }[] };
  const kuromoji = createRequire(import.meta.url)("kuromoji");
  const tokenizer = await new Promise<Tokenizer>((resolve, reject) => {
    kuromoji.builder({ dicPath: fileURLToPath(new URL("../node_modules/kuromoji/dict/", import.meta.url)) })
      .build((error: Error | null, result: Tokenizer) => error ? reject(error) : resolve(result));
  });
  assert.equal(PHRASE_PACKS.flatMap(pack => pack.phrases).length, 48);
  const ids = new Set<string>();
  for (const pack of PHRASE_PACKS) {
    assert.equal(pack.phrases.length, 8);
    assert.equal(new Set(pack.phrases.map(phrase => phrase.meanings[0])).size, 8);
    for (const phrase of pack.phrases) {
      assert.ok(!ids.has(phrase.id)); ids.add(phrase.id);
      assert.ok(phrase.romaji && !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(phrase.romaji));
      assert.ok(phrase.example.includes(phrase.word) || tokenizer.tokenize(phrase.example).some(token => token.basic_form === phrase.word), `${phrase.word} must appear in its example, including conjugated forms`);
      assert.ok(phrase.translation && phrase.usage);
    }
  }
});

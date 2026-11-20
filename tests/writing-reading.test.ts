import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import { lineCells } from "../src/lib/writing-lines.ts";
import { createInitialState } from "../src/lib/learning.ts";
import { parseLearningBackup, validateBackupState } from "../src/lib/backup.ts";

const point = (x: number, y: number) => ({ x, y, pressure: 0.5, time: 1 });
const kana = [
  [[.22,.2],[.21,.39],[.23,.52],[.30,.70],[.35,.72],[.43,.57]],
  [[.64,.2],[.73,.26],[.79,.37],[.82,.51]],
].map(stroke => stroke.map(([x,y]) => point(x,y)));

test("blind local reading handles reordered kana, a different kanji, blank ink and noise", () => {
  let report: { readings: {state: string; character?: string}[]; supported: string } | undefined;
  const worker = vm.createContext({ self: { postMessage: (result: typeof report) => { report = result; } },
    importScripts: (...paths: string[]) => {
      for (const path of paths) vm.runInContext(readFileSync(new URL("../public" + path, import.meta.url), "utf8"), worker);
    },
  });
  vm.runInContext(readFileSync(new URL("../public/workers/read-writing.js", import.meta.url), "utf8"), worker);
  const noise = [[12,7],[70,66],[22,28],[89,82],[17,52],[77,21],[28,44],[40,66],[12,3],[47,89],[55,11]].map(([x,y]) => point(x/100,y/100));
  worker.self.onmessage({ data: [kana, [...kana].reverse(), [[point(.1,.5), point(.9,.5)]], [], [[point(.4,.4)]], [noise]] });
  assert.deepEqual(Array.from(report!.readings, item => item.character ?? item.state), ["い","い","一","empty","unclear","unclear"]);
  assert.ok(report!.supported.includes("あ"));
  assert.ok(!report!.supported.includes("。"));
});

test("line notebooks preserve original ink through backups and map the short last row at its own width", () => {
  const state = createInitialState();
  const lines = [[[point(.45,.5), point(.55,.6)]], [[point(.15,.2),point(.25,.3)]]];
  const text = "さしすせそたち";
  state.writing.push({ id: "line", character: text, romaji: "", strokes: [], lines, createdAt: new Date().toISOString(), mode: "copy" });
  assert.deepEqual(parseLearningBackup(JSON.stringify(state)).writing[0].lines, lines);
  const cells = lineCells(Array.from(text), lines);
  assert.equal(cells[2].strokes.length, 1);
  assert.equal(cells[5].strokes[0][0].x, .3);
  assert.deepEqual(cells[6].strokes, []);
  state.writing[0].lines!.push([]);
  assert.equal(validateBackupState(state), false);
});

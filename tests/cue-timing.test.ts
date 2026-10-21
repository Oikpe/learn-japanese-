import test from "node:test";
import assert from "node:assert/strict";
import { activeCueIndex, exportVtt, parseSubtitles, validateCueTiming } from "../src/lib/subtitles.ts";
const cues = [{ id: "one", text: "水です。", start: .5, end: 1.5 }, { id: "two", text: "本です。", start: 2, end: 4 }];
test("timing edits reject overlaps, inverted ranges, empty input, and values past media duration", () => {
  const context = { previous: cues[0], duration: 8, offset: 1 };
  assert.equal(validateCueTiming("2.2", "4.4", context), "");
  for (const [start, end] of [["", "4"], ["2", "2"], ["-1", "4"], ["1", "4"], ["2", "9"], ["NaN", "4"]]) assert.ok(validateCueTiming(start, end, context));
  assert.ok(validateCueTiming(".5", "2.2", { next: cues[1], duration: 8, offset: 0 }));
});
test("export includes offset and reproduces playback timing after reimport", () => {
  const reimported = parseSubtitles(exportVtt(cues, .8));
  assert.equal(reimported[1].start, 2.8);
  for (const time of [0, 1.3, 2.1, 2.5, 2.9, 4.9]) assert.equal(activeCueIndex(reimported, time), activeCueIndex(cues, time, .8));
  const negative = parseSubtitles(exportVtt(cues, -2.5));
  assert.equal(negative.length, 1);
  assert.equal(negative[0].start, 0);
  assert.equal(negative[0].end, 1.5);
});

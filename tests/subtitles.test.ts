import assert from "node:assert/strict";
import test from "node:test";
import { activeCueIndex, exportVtt, parseSubtitles, parseTimestamp } from "../src/lib/subtitles.ts";

test("SRT and WebVTT preserve Japanese text, timings, and chronological order", () => {
  const cues = parseSubtitles("1\r\n00:00:03,500 --> 00:00:05,000\r\n本を読みます。\r\n\r\n2\r\n00:00:00,500 --> 00:00:02,000\r\n<b>水</b>をください。\r\n");
  assert.equal(cues[0].text, "水をください。");
  assert.equal(cues[1].start, 3.5);
  assert.deepEqual(parseSubtitles(exportVtt(cues)).map(({ start, end, text }) => ({ start, end, text })), cues.map(({ start, end, text }) => ({ start, end, text })));
});
test("subtitle gaps, offsets, and exact end boundaries do not show a stale sentence", () => {
  const cues = [{ id: "a", start: 1, end: 2, text: "水" }, { id: "b", start: 3, end: 4, text: "本" }];
  assert.equal(activeCueIndex(cues, .9), -1);
  assert.equal(activeCueIndex(cues, 1), 0);
  assert.equal(activeCueIndex(cues, 2), -1);
  assert.equal(activeCueIndex(cues, 3.5, 1), -1);
  assert.equal(activeCueIndex(cues, 4, 1), 1);
  assert.equal(activeCueIndex(cues, 2.5, -.5), 1);
});
test("invalid, empty, and backwards timestamps are rejected; VTT styling is not rendered", () => {
  assert.ok(Number.isNaN(parseTimestamp("00:99:00")));
  assert.throws(() => parseSubtitles("hello"));
  assert.throws(() => parseSubtitles("00:02.000 --> 00:01.000\n水"));
  const cues = parseSubtitles("WEBVTT\n\nNOTE ignored\n00:00.000 --> 00:01.000\nnot a cue\n\n00:01.000 --> 00:02.000 align:start\n<v Alice><c.green>こんにちは</c></v>");
  assert.equal(cues.length, 1);
  assert.equal(cues[0].text, "こんにちは");
});
import { editCueText } from "../src/lib/subtitles.ts";

test("editing Japanese preserves the translation but marks it for review", () => {
  const cue = { id: "one", start: 0, end: 1, text: "猫", translation: "Kucing" };
  assert.equal(editCueText(cue, "猫").translationNeedsReview, false);
  const changed = editCueText(cue, "犬");
  assert.equal(changed.translation, "Kucing");
  assert.equal(changed.translationNeedsReview, true);
  assert.equal(editCueText(changed, "犬です").translationNeedsReview, true);
});

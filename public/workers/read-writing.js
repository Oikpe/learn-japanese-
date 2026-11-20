/* global KanjiCanvas */
importScripts("/vendor/kanjicanvas/classifier.js", "/vendor/kanjicanvas/ref-patterns.js", "/vendor/kanjicanvas/kana-patterns.js");

const supported = [...new Set(KanjiCanvas.refPatterns.map(pattern => pattern[0]))].join("");

function sample(stroke) {
  const points = [[stroke[0].x * 255, stroke[0].y * 255]];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1], b = stroke[i];
    const distance = Math.hypot(b.x - a.x, b.y - a.y) * 255;
    for (let offset = 3 - carry; offset <= distance; offset += 3) {
      const t = offset / distance;
      points.push([(a.x + t * (b.x - a.x)) * 255, (a.y + t * (b.y - a.y)) * 255]);
    }
    carry = (carry + distance) % 3;
  }
  points.push([stroke.at(-1).x * 255, stroke.at(-1).y * 255]);
  return points;
}

function readInk(strokes) {
  if (!strokes.some(stroke => stroke.length)) return { state: "empty" };
  if (strokes.length > 35) return { state: "unclear" };
  const ink = strokes.filter(stroke => stroke.length).map(sample);
  const bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  for (const stroke of ink) for (const [x, y] of stroke) {
    bounds.left = Math.min(bounds.left, x);
    bounds.right = Math.max(bounds.right, x);
    bounds.top = Math.min(bounds.top, y);
    bounds.bottom = Math.max(bounds.bottom, y);
  }
  if (Math.max(bounds.right - bounds.left, bounds.bottom - bounds.top) < 18) return { state: "unclear" };
  KanjiCanvas.recordedPattern_ink = ink;
  const features = KanjiCanvas.extractFeatures(KanjiCanvas.momentNormalize("ink"), 20);
  const ranked = KanjiCanvas.fineClassification(features, KanjiCanvas.coarseClassification(features));
  const best = ranked[0];
  if (!best || best[1] > 38) return { state: "unclear" };
  const character = KanjiCanvas.refPatterns[best[0]][0];
  const rival = ranked.find(([index]) => KanjiCanvas.refPatterns[index][0] !== character);
  if (rival && rival[1] - best[1] < 3) return { state: "unclear" };
  return { state: "read", character };
}

self.onmessage = event => {
  const readings = event.data.map(readInk);
  self.postMessage({ readings, supported });
};

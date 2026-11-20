import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

// Pass a checkout of asdfjkl/kanjicanvas at a9214105f156def3b96930e5fcf10b7652b7a1f7.
const upstream = process.argv[2];
if (!upstream) throw new Error("Pass the directory containing hiragana/ and katakana/.");
const engine = vm.createContext({});
vm.runInContext(await fs.readFile("public/vendor/kanjicanvas/classifier.js", "utf8"), engine);
const classifier = engine.KanjiCanvas;
const patterns = [];
for (const script of ["hiragana", "katakana"]) {
  const directory = path.join(upstream, script);
  for (const filename of (await fs.readdir(directory)).sort()) {
    if (!/^[0-9a-f]{4}\.xml$/i.test(filename)) continue;
    const xml = await fs.readFile(path.join(directory, filename), "utf8");
    const character = String.fromCodePoint(parseInt(filename, 16));
    const strokes = [...xml.matchAll(/<stroke>([\s\S]*?)<\/stroke>/g)].map(([, stroke]) =>
      [...stroke.matchAll(/<point x="(\d+)" y="(\d+)"\s*\/>/g)].map(([, x, y]) => [Number(x), Number(y)]));
    if (!strokes.length || strokes.some(stroke => !stroke.length)) throw new Error(filename);
    classifier.recordedPattern_ink = strokes;
    const features = classifier.extractFeatures(classifier.momentNormalize("ink"), 20);
    patterns.push([character, strokes.length, features.map(stroke => stroke.map(point => point.map(Math.round)))]);
  }
}
const header = "// Kana handwriting samples from Kanji Canvas. See LICENSE.txt and classifier.js for attribution.\n";
await fs.writeFile("public/vendor/kanjicanvas/kana-patterns.js", header + "KanjiCanvas.refPatterns.push(\n" +
  patterns.map(pattern => JSON.stringify(pattern)).join(",\n") + "\n);\n");
console.log(`${patterns.length} kana patterns prepared.`);

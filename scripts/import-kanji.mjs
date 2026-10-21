import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const destination = path.join(root, "public/data/kanji");
const commit = "70a0b7ae0c18ceb5cb358274b029cce0234a43bc";
const source = `https://raw.githubusercontent.com/KanjiVG/kanjivg/${commit}`;
const characters = Array.from(new Set(Array.from("学生水今日天気毎本語勉強明図書館読私一二三人月火木金土山川口田上中下大小")));
for (const level of [5, 4, 3, 2, 1]) {
  try { for (const entry of JSON.parse(await readFile(path.join(root, `public/data/curriculum/kanji/n${level}.json`), "utf8"))) if (!characters.includes(entry.character)) characters.push(entry.character); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}

async function fetchText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status}: ${url}`);
  return response.text();
}

await mkdir(path.join(destination, "source"), { recursive: true });
await mkdir(path.join(root, "public/licenses/kanjivg"), { recursive: true });
await writeFile(path.join(root, "public/licenses/kanjivg/COPYING.txt"), await fetchText(`${source}/COPYING`));

let completed = 0;
const pending = characters.slice();
await Promise.all(Array.from({ length: 8 }, async () => {
while (pending.length) {
  const character = pending.shift();
  const code = character.codePointAt(0);
  const filename = `${code.toString(16).padStart(5, "0")}.svg`;
  const sourcePath = path.join(destination, "source", filename);
  let svg;
  try { svg = await readFile(sourcePath, "utf8"); }
  catch { svg = await fetchText(`${source}/kanji/${filename}`); }
  const strokes = [];
  for (const match of svg.matchAll(/<path\b([^>]+)>/g)) {
    const attributes = match[1];
    if (!/id="kvg:[^"]+-s\d+"/.test(attributes)) continue;
    const guide = attributes.match(/\sd="([^"]+)"/)?.[1];
    if (!guide || !/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+\-]+$/.test(guide)) throw new Error(`Invalid path: ${filename}`);
    strokes.push({ outlines: [], guide });
  }
  if (!strokes.length) throw new Error(`No strokes: ${filename}`);
  await writeFile(sourcePath, svg);
  await writeFile(path.join(destination, `${code}.json`), JSON.stringify({
    character, viewBox: "0 0 109 109", format: "centerline", outlines: [],
    guides: strokes.map(stroke => stroke.guide), strokes, commit,
  }));
  completed++;
  if (completed % 250 === 0) console.log(`Imported ${completed}/${characters.length} kanji guides.`);
}
}));

await writeFile(path.join(destination, "manifest.json"), JSON.stringify({
  project: "KanjiVG", source: "https://github.com/KanjiVG/kanjivg", commit,
  copyright: "Ulrich Apel", license: "CC-BY-SA-3.0", characters,
  modifications: "Stroke paths extracted into JSON; original SVG retained. Derived JSON and guides remain CC-BY-SA-3.0.",
}, null, 2));
console.log(`Imported ${characters.length} kanji from ${commit}.`);

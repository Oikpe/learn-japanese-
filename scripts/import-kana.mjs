import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public", "data", "kana");
const licenseDirectory = path.join(root, "public", "licenses", "animcjk");
const headers = { "User-Agent": "LearnJapanese-kana-importer", Accept: "application/vnd.github+json" };

async function fetchText(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status}: ${url}`);
  return response.text();
}

function attribute(attributes, name) {
  return attributes.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
}

await mkdir(output, { recursive: true });
await mkdir(path.join(output, "source"), { recursive: true });
await mkdir(licenseDirectory, { recursive: true });
let manifest;
try {
  manifest = JSON.parse(await readFile(path.join(output, "manifest.json"), "utf8"));
} catch {
  const commit = JSON.parse(await fetchText("https://api.github.com/repos/parsimonhi/animCJK/commits/master"));
  const listing = JSON.parse(await fetchText(`https://api.github.com/repos/parsimonhi/animCJK/contents/svgsJaKana?ref=${commit.sha}`));
  manifest = {
    project: "AnimCJK",
    source: "https://github.com/parsimonhi/animCJK",
    commit: commit.sha,
    license: "LGPL-3.0-or-later (option for kana SVGs)",
    files: listing.filter(entry => /^\d+\.svg$/.test(entry.name)).map(entry => entry.name),
    importedAt: new Date().toISOString(),
  };
  await writeFile(path.join(output, "manifest.json"), JSON.stringify(manifest, null, 2));
}

const sourceBase = `https://raw.githubusercontent.com/parsimonhi/animCJK/${manifest.commit}`;
for (const filename of ["COPYING.txt", "LGPL.txt"]) {
  try { await readFile(path.join(licenseDirectory, filename)); }
  catch { await writeFile(path.join(licenseDirectory, filename), await fetchText(`${sourceBase}/licenses/${filename}`)); }
}

let completed = 0;
for (let offset = 0; offset < manifest.files.length; offset += 8) {
  await Promise.all(manifest.files.slice(offset, offset + 8).map(async filename => {
    const unicode = Number(filename.replace(".svg", ""));
    const destination = path.join(output, `${unicode}.json`);
    try {
      const existing = JSON.parse(await readFile(destination, "utf8"));
      if (existing.commit === manifest.commit && existing.schemaVersion === 2) { completed++; return; }
    } catch {}
    let svg;
    try { svg = await readFile(path.join(output, "source", filename), "utf8"); }
    catch { svg = await fetchText(`${sourceBase}/svgsJaKana/${filename}`); }
    const outlines = [];
    const groups = new Map();
    for (const match of svg.matchAll(/<path\b([^>]*)>/g)) {
      const attributes = match[1];
      const definition = attribute(attributes, "d");
      if (!definition || !/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+\-]+$/.test(definition)) continue;
      const clip = attribute(attributes, "clip-path");
      const identifier = attribute(attributes, "id");
      const strokeNumber = (clip ?? identifier ?? "").match(new RegExp(`z${unicode}[cd](\\d+)`))?.[1];
      if (!strokeNumber) continue;
      const group = groups.get(Number(strokeNumber)) ?? { outlines: [], guide: "" };
      if (clip) {
        const start = definition.match(/^M\s*(-?[\d.]+)[,\s]+(-?[\d.]+)/);
        if (!group.guide || (start && Number(start[1]) >= 0 && Number(start[2]) >= 0)) {
          if (!group.guide || !group.validGuide) group.guide = definition;
          if (start && Number(start[1]) >= 0 && Number(start[2]) >= 0) group.validGuide = true;
        }
      } else if (identifier?.startsWith(`z${unicode}d`)) {
        outlines.push(definition);
        group.outlines.push(definition);
      }
      groups.set(Number(strokeNumber), group);
    }
    const strokes = [...groups.entries()].sort(([first], [second]) => first - second).map(([, group]) => ({ outlines: group.outlines, guide: group.guide }));
    const guides = strokes.map(stroke => stroke.guide);
    if (!outlines.length || !guides.length) throw new Error(`Missing stroke data: ${filename}`);
    const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 1024 1024";
    if (!/^[0-9.\s-]+$/.test(viewBox)) throw new Error(`Invalid viewBox: ${filename}`);
    await writeFile(path.join(output, "source", filename), svg);
    await writeFile(destination, JSON.stringify({ schemaVersion: 2, character: String.fromCodePoint(unicode), viewBox, outlines, guides, strokes, commit: manifest.commit }));
    completed++;
  }));
  console.log(`Kana imported: ${completed}/${manifest.files.length}`);
}
console.log(`Source pinned to ${manifest.commit}. Original SVGs and license notices retained.`);

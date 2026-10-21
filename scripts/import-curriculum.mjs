import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../public/data/curriculum/', import.meta.url);
await mkdir(root, { recursive: true });
const request = async url => {
  const response = await fetch(url, { signal: AbortSignal.timeout(60000), headers: { 'User-Agent': 'LearnJapanese curriculum importer' } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
};
const commit = JSON.parse(await request('https://api.github.com/repos/evanclan/OpenJLPT/commits/main')).sha;
const base = `https://raw.githubusercontent.com/evanclan/OpenJLPT/${commit}/`;
const files = ['NOTICE.md', 'LICENSE', 'data/json/meta.json', ...['vocab', 'kanji', 'grammar'].flatMap(kind => [5, 4, 3, 2, 1].map(level => `data/json/${kind}/n${level}.json`))];
const manifest = { importedAt: new Date().toISOString(), repository: 'https://github.com/evanclan/OpenJLPT', commit, license: 'CC-BY-SA-4.0', files: [] };
for (const file of files) {
  const content = await request(base + file);
  const destination = file.replace('data/json/', '');
  await mkdir(new URL(destination.includes('/') ? destination.slice(0, destination.lastIndexOf('/') + 1) : './', root), { recursive: true });
  if (file.endsWith('.json')) JSON.parse(content);
  await writeFile(new URL(destination, root), content);
  manifest.files.push({ file: destination, url: base + file, sha256: createHash('sha256').update(content).digest('hex') });
  console.log(`Imported ${destination}`);
}
// A compact dictionary is shared by every reading, lesson, and video. Full examples load per level.
const { readFile } = await import('node:fs/promises');
const vocabulary = (await Promise.all([5, 4, 3, 2, 1].map(level => readFile(new URL(`vocab/n${level}.json`, root), 'utf8').then(JSON.parse)))).flat();
await writeFile(new URL('dictionary.json', root), JSON.stringify(vocabulary.map(({ id, word, reading, meanings, level, romaji }) => ({ id, word, reading, meanings, level, romaji }))));
const sourcePages = [
  ['jlpt-workbooks', 'https://www.jlpt.jp/e/samples/sampleindex.html'],
  ['irodori-starter', 'https://www.irodori.jpf.go.jp/starter/pdf.html'],
  ['irodori-elementary1', 'https://www.irodori.jpf.go.jp/elementary01/pdf.html'],
  ['irodori-elementary2', 'https://www.irodori.jpf.go.jp/elementary02/pdf.html'],
];
const resources = [];
for (const [source, url] of sourcePages) {
  const html = await request(url);
  const links = [...html.matchAll(/(?:href|src)=["']([^"']+\.(?:pdf|mp3)(?:\?[^"']*)?)["']/gi)];
  for (const match of links) {
    const link = new URL(match[1], url).href;
    if (resources.some(item => item.url === link)) continue;
    const name = decodeURIComponent(new URL(link).pathname.split('/').pop());
    const level = name.match(/^n([1-5])/i)?.[1];
    resources.push({ source, url: link, name, level: level ? `N${level}` : 'A1–A2', year: source === 'jlpt-workbooks' ? (/2018|2018s/.test(link) ? 2018 : 2012) : 2020, format: /\.pdf(?:\?|$)/i.test(link) ? 'PDF' : 'Audio', checkedAt: new Date().toISOString(), sourceUrl: url });
  }
  manifest.files.push({ file: source, url, sha256: createHash('sha256').update(html).digest('hex'), links: links.length });
  console.log(`Indexed ${source}: ${links.length} document/audio links`);
}
await writeFile(new URL('resources.json', root), JSON.stringify(resources, null, 2));
await writeFile(new URL('manifest.json', root), JSON.stringify(manifest, null, 2));
console.log(`Complete: ${vocabulary.length} words, ${resources.length} source documents. Commit ${commit}`);

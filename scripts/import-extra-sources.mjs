import { readFile, writeFile, mkdir } from 'node:fs/promises';
await mkdir('references/source-pages', { recursive: true });
const resources = JSON.parse(await readFile('public/data/curriculum/resources.json', 'utf8'));
for (const [source, url] of [['jtest-reading', 'https://j-test.jp/wadai'], ['jtest-monthly', 'https://j-test.jp/page_id2066'], ['jtest-sample', 'https://j-test.jp/newj-sample']]) {
  const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(response.status + ' ' + url);
  const html = await response.text();
  await writeFile('references/source-pages/' + source + '.html', html);
  let count = 0;
  for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    if (!/wpdmdl=|\/download\/|\.pdf/i.test(match[1])) continue;
    const label = match[2].replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, ' ').trim();
    const year = source === 'jtest-sample' ? 2019 : Number(label.match(/20\d{2}/)?.[0] ?? 0);
    if (year < 2010 || year > new Date().getUTCFullYear()) continue;
    const link = new URL(match[1].replace(/&amp;/g, '&'), url); link.searchParams.delete('refresh'); link.searchParams.delete('tmstv');
    if (resources.some(item => item.url === link.href)) continue;
    resources.push({ source, sourceUrl: url, url: link.href, name: label.replace(/\s*\([^)]*ダウンロード[^)]*\)/g, ''), level: 'beragam', year, format: 'PDF', checkedAt: new Date().toISOString() }); count++;
  }
  console.log(source + ': ' + count + ' documents');
}
const sample = { source: 'jft-basic', sourceUrl: 'https://www.jpf.go.jp/jft-basic/e/', url: 'https://www.jpf.go.jp/jft-basic/sample/q01.html', name: 'Contoh interaktif resmi JFT-Basic', level: 'A1–A2', year: 0, format: 'Web', checkedAt: new Date().toISOString() };
if (!resources.some(item => item.url === sample.url)) resources.push(sample);
await writeFile('public/data/curriculum/resources.json', JSON.stringify(resources, null, 2));
// Kept under references (git-ignored): original copyrighted audio is only a local QA fixture.
const audioResponse = await fetch('https://www.jlpt.jp/samples/sample2012/mp3/N5Q4.mp3', { signal: AbortSignal.timeout(60000) });
if (!audioResponse.ok) throw new Error('Audio fixture ' + audioResponse.status);
await writeFile('references/workbooks/N5-2012-Q4.mp3', new Uint8Array(await audioResponse.arrayBuffer()));
console.log('Resource index total: ' + resources.length);

import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
await mkdir('references/workbooks', { recursive: true });
const url = 'https://www.jlpt.jp/samples/sample2012/pdf/N5answer.pdf';
const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
if (!response.ok) throw new Error(response.status + ' ' + url);
const buffer = new Uint8Array(await response.arrayBuffer());
await writeFile('references/workbooks/N5-2012-answer.pdf', buffer);
const doc = await getDocument({ data: buffer, useSystemFonts: true }).promise;
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i);
  const text = await page.getTextContent();
  const items = text.items.filter(item => item.str.trim()).map(item => ({ text: item.str, x: Math.round(item.transform[4]), y: Math.round(item.transform[5]) }));
  console.log(JSON.stringify({ page: i, items }));
}

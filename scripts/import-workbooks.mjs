import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
await mkdir('references/workbooks', { recursive: true });
const books = [];
for (const year of [2012, 2018]) {
  for (const level of [5, 4, 3, 2, 1]) {
    const url = `https://www.jlpt.jp/samples/sample${year}/pdf/N${level}answer.pdf`;
    const filename = `references/workbooks/N${level}-${year}-answer.pdf`;
    let bytes;
    try { bytes = new Uint8Array(await readFile(filename)); }
    catch {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!response.ok) throw new Error(`${response.status} ${url}`);
      bytes = new Uint8Array(await response.arrayBuffer());
      await writeFile(filename, bytes);
    }
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    const document = await getDocument({ data: bytes, useSystemFonts: true }).promise;
    const groups = [];
    let section = 0, group = null;
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      const content = await (await document.getPage(pageNumber)).getTextContent();
      const rows = new Map();
      for (const item of content.items) {
        if (!item.str.trim()) continue;
        const y = Math.round(item.transform[5]);
        if (!rows.has(y)) rows.set(y, []);
        rows.get(y).push({ text: item.str.normalize('NFKC').trim(), x: item.transform[4] });
      }
      const lines = [...rows.entries()].sort((a, b) => b[0] - a[0]).map(([y, cells]) => ({ y, cells: cells.sort((a, b) => a.x - b.x) }));
      for (let i = 0; i < lines.length; i++) {
        const row = lines[i];
        if (row.cells.some(cell => cell.text.includes('●'))) { section++; group = null; continue; }
        const label = row.cells.find(cell => /^問題\s*[0-9]+/.test(cell.text));
        if (label) {
          group = { id: `s${section}-g${label.text.match(/\d+/)[0]}`, section, title: `問題 ${label.text.match(/\d+/)[0]}`, answers: [] };
          groups.push(group);
          const following = lines.slice(i, i + 5);
          const subIndex = following.findIndex(line => line.cells.some(cell => /質問|^\([12]\)$/.test(cell.text)));
          if (subIndex >= 0) {
            const headers = following.slice(0, subIndex).flatMap(line => line.cells.filter(cell => cell.x > 100 && /^\d+$/.test(cell.text))).sort((a, b) => a.x - b.x);
            const values = following[subIndex + 1]?.cells.filter(cell => cell.x > 100 && /^[1-4]$/.test(cell.text)) ?? [];
            if (values.length !== headers.length + 1) throw new Error(`Unrecognised nested question N${level}/${year}`);
            headers.slice(0, -1).forEach((number, index) => group.answers.push({ number: Number(number.text), answer: Number(values[index].text) }));
            const final = headers[headers.length - 1].text;
            group.answers.push({ number: final + '.1', answer: Number(values[values.length - 2].text) }, { number: final + '.2', answer: Number(values[values.length - 1].text) });
            i += subIndex + 1; continue;
          }
        }
        const numbers = row.cells.filter(cell => cell.x > 100 && /^\d+$/.test(cell.text));
        let next = lines[i + 1];
        if (!group || !numbers.length || !next || row.y - next.y > 25) continue;
        const answers = next.cells.filter(cell => cell.x > 100 && /^[1-4]$/.test(cell.text));
        if (!answers.length) continue;
        // Match the number and answer by column; examples labelled 例 are excluded.
        for (const number of numbers) {
          const answer = answers.find(cell => Math.abs(cell.x - number.x) < 7);
          if (!answer) throw new Error(`Unmatched cell ${level}/${year}/${pageNumber}/${number.text}`);
          group.answers.push({ number: Number(number.text), answer: Number(answer.text) });
        }
        i++;
      }
    }
    if (groups.some(group => !group.answers.length) || groups.length < 8) throw new Error(`Incomplete extraction N${level}/${year}: ${JSON.stringify(groups)}`);
    for (const group of groups) {
      if (new Set(group.answers.map(item => item.number)).size !== group.answers.length) throw new Error('Duplicate question numbers');
    }
    const count = groups.reduce((sum, group) => sum + group.answers.length, 0);
    books.push({ id: `jlpt-${year}-n${level}`, year, level: `N${level}`, sourceUrl: url, sha256, extractedAt: new Date().toISOString(), groups, count });
    console.log(`N${level} ${year}: ${groups.length} groups / ${count} numeric answers`);
    await document.cleanup();
  }
}
await writeFile('public/data/curriculum/workbooks.json', JSON.stringify(books, null, 2));

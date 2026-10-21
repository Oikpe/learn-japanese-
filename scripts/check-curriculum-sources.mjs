import { readFile, writeFile } from 'node:fs/promises';
const file = 'public/data/curriculum/resources.json';
const resources = JSON.parse(await readFile(file, 'utf8'));
let cursor = 0, complete = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (cursor < resources.length) {
    const resource = resources[cursor++];
    try {
      const response = await fetch(resource.url, { method: 'HEAD', signal: AbortSignal.timeout(20000) });
      resource.httpStatus = response.status;
      resource.available = response.ok;
      resource.contentType = response.headers.get('content-type');
      resource.verifiedAt = new Date().toISOString();
    } catch (error) { resource.available = false; resource.httpStatus = 0; resource.checkError = error.message; }
    complete++;
    if (complete % 50 === 0) console.log('Checked ' + complete + ' / ' + resources.length);
  }
}));
await writeFile(file, JSON.stringify(resources, null, 2));
const failures = resources.filter(resource => !resource.available);
await writeFile('references/source-check-report.json', JSON.stringify({ checkedAt: new Date().toISOString(), total: resources.length, available: resources.length - failures.length, failures }, null, 2));
console.log(JSON.stringify({ total: resources.length, available: resources.length - failures.length, failures: failures.map(({ source, url, httpStatus, checkError }) => ({ source, url, httpStatus, checkError })) }));

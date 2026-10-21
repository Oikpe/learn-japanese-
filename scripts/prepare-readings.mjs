import { mkdir, copyFile, readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const target = new URL("../public/vendor/readings/", import.meta.url);
await mkdir(new URL("dict/", target), { recursive: true });
const files = [
  ["kuromoji/build/kuromoji.js", "kuromoji.js"],
  ["kuromoji/LICENSE-2.0.txt", "KUROMOJI-LICENSE.txt"],
  ["kuromoji/NOTICE.md", "IPADIC-NOTICE.md"],
  ["wanakana/wanakana.min.js", "wanakana.min.js"],
  ["wanakana/LICENSE", "WANAKANA-LICENSE.txt"],
  ...(await readdir(new URL("../node_modules/kuromoji/dict/", import.meta.url))).filter(name => name.endsWith(".dat.gz")).map(name => [`kuromoji/dict/${name}`, `dict/${name}`]),
];
const manifest = { sources: ["https://github.com/takuyaa/kuromoji.js", "https://github.com/WaniKani/WanaKana"], versions: {}, files: [] };
for (const name of ["kuromoji", "wanakana"]) manifest.versions[name] = JSON.parse(await readFile(new URL(`../node_modules/${name}/package.json`, import.meta.url), "utf8")).version;
for (const [from, to] of files) {
  const source = new URL(`../node_modules/${from}`, import.meta.url);
  await copyFile(source, new URL(to, target));
  const bytes = await readFile(source);
  manifest.files.push({ path: to, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") });
}
await writeFile(new URL("manifest.json", target), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Prepared ${files.length} local reading assets (${manifest.files.reduce((sum, file) => sum + file.bytes, 0)} bytes).`);

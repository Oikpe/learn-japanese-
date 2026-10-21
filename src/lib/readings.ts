export type Reading = { romaji: string; unknown: boolean };
let worker: Worker | null = null, serial = 0;
const requests = new Map<number, { resolve: (value: Reading) => void; reject: (error: Error) => void; timer: ReturnType<typeof setTimeout> }>();
const cache = new Map<string, Promise<Reading>>();
function reset(message: string) {
  worker?.terminate(); worker = null;
  for (const pending of requests.values()) { clearTimeout(pending.timer); pending.reject(new Error(message)); }
  requests.clear(); cache.clear();
}
export function readJapanese(text: string): Promise<Reading> {
  if (cache.has(text)) return cache.get(text)!;
  if (!worker) {
    worker = new Worker("/workers/readings.js");
    worker.onerror = () => reset("Kamus romaji gagal dimuat. Coba lagi.");
    worker.onmessage = ({ data }: MessageEvent<Reading & { id: number; error?: string }>) => {
      const pending = requests.get(data.id);
      if (!pending) return;
      clearTimeout(pending.timer); requests.delete(data.id);
      if (data.error) pending.reject(new Error(data.error)); else pending.resolve({ romaji: data.romaji, unknown: data.unknown });
    };
  }
  const id = ++serial;
  const request = new Promise<Reading>((resolve, reject) => {
    requests.set(id, { resolve, reject, timer: setTimeout(() => reset("Kamus romaji belum siap. Coba lagi."), 60000) });
    worker!.postMessage({ id, text });
  }).catch(error => { cache.delete(text); throw error; });
  if (cache.size >= 500) cache.delete(cache.keys().next().value!);
  cache.set(text, request);
  return request;
}

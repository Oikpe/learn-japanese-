export type Cue = { id: string; start: number; end: number; text: string; translation?: string; translationNeedsReview?: boolean };
export function editCueText(cue: Cue, text: string): Cue {
  return { ...cue, text, translationNeedsReview: cue.translationNeedsReview || (!!cue.translation && text !== cue.text) };
}
export const MAX_SUBTITLE_BYTES = 2 * 1024 * 1024;
export function parseTimestamp(value: string): number {
  const parts = value.trim().replace(",", ".").split(":").map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some(part => !Number.isFinite(part) || part < 0)) return NaN;
  if (parts[parts.length - 1] >= 60 || parts[parts.length - 2] >= 60) return NaN;
  return parts.reduce((sum, part) => sum * 60 + part, 0);
}
export function parseSubtitles(source: string): Cue[] {
  if (new TextEncoder().encode(source).byteLength > MAX_SUBTITLE_BYTES) throw new Error("Subtitle maksimal 2 MB.");
  const blocks = source.replace(/^\uFEFF/, "").replace(/\r/g, "").split(/\n\s*\n/);
  const cues: Cue[] = [];
  for (const block of blocks) {
    const lines = block.trim().split("\n");
    if (/^(NOTE|STYLE|REGION)(\s|$)/.test(lines[0])) continue;
    const timeIndex = lines.findIndex(line => line.includes("-->"));
    if (timeIndex < 0) continue;
    const [from, to] = lines[timeIndex].split("-->");
    const start = parseTimestamp(from), end = parseTimestamp(to.trim().split(/\s/)[0]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) throw new Error("Waktu subtitle tidak valid pada bagian " + (cues.length + 1) + ".");
    const text = lines.slice(timeIndex + 1).join("\n").replace(/<[^>]*>/g, "").trim();
    if (text) cues.push({ id: "cue-" + cues.length, start, end, text });
  }
  if (!cues.length) throw new Error("Tidak ditemukan subtitle SRT atau WebVTT yang berisi waktu dan teks.");
  if (cues.length > 10000) throw new Error("Subtitle maksimal 10.000 bagian.");
  return cues.sort((a, b) => a.start - b.start);
}
export function activeCueIndex(cues: Cue[], time: number, offset = 0): number {
  let low = 0, high = cues.length - 1, found = -1;
  const adjusted = time - offset;
  while (low <= high) {
    const middle = (low + high) >>> 1;
    if (cues[middle].start <= adjusted) { found = middle; low = middle + 1; } else high = middle - 1;
  }
  return found >= 0 && adjusted < cues[found].end ? found : -1;
}
export function formatTimestamp(seconds: number): string {
  const milliseconds = Math.max(0, Math.round(seconds * 1000));
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor(milliseconds / 60000) % 60;
  const rest = (milliseconds % 60000) / 1000;
  return [hours.toString().padStart(2, "0"), minutes.toString().padStart(2, "0"), rest.toFixed(3).padStart(6, "0")].join(":");
}
export function exportVtt(cues: Cue[], offset = 0): string {
  return "WEBVTT\n\n" + cues.filter(cue => cue.end + offset > 0).map(cue => formatTimestamp(cue.start + offset) + " --> " + formatTimestamp(cue.end + offset) + "\n" + cue.text).join("\n\n") + "\n";
}
export function validateCueTiming(start: string, end: string, context: { previous?: Cue; next?: Cue; duration: number; offset: number }): string {
  const from = Number(start), to = Number(end);
  if (!start.trim() || !end.trim() || !Number.isFinite(from) || !Number.isFinite(to) || from < 0 || to <= from) return "Waktu selesai harus lebih besar daripada mulai; keduanya harus berupa angka positif atau nol.";
  if (context.previous && from < context.previous.end) return "Waktu mulai bertumpang tindih dengan bagian sebelumnya.";
  if (context.next && to > context.next.start) return "Waktu selesai bertumpang tindih dengan bagian berikutnya.";
  if (Number.isFinite(context.duration) && context.duration > 0 && to + context.offset > context.duration + .05) return "Waktu selesai setelah offset melewati durasi video.";
  return "";
}

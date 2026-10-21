import { KokoroJP } from "kokoro-js-jp";
let engine: Promise<KokoroJP> | undefined;
self.onmessage = async (event: MessageEvent<{ id: number; text: string; rate: number }>) => {
  try {
    engine ??= KokoroJP.load({ device: "wasm", dtype: "q4" });
    const tts = await engine;
    const sentences = event.data.text.match(/[^。！？\n]+[。！？]?/g) ?? [event.data.text];
    const chunks = sentences.flatMap(sentence => sentence.match(/.{1,70}/gu) ?? []).filter(text => text.trim());
    const parts: Float32Array[] = []; let samplingRate = 24000;
    for (const chunk of chunks) { const audio = await tts.speak(chunk, "jf_alpha", event.data.rate); parts.push(audio.audio); samplingRate = audio.sampling_rate; }
    const samples = new Float32Array(parts.reduce((sum, part) => sum + part.length, 0)); let offset = 0;
    for (const part of parts) { samples.set(part, offset); offset += part.length; }
    self.postMessage({ type: "audio", id: event.data.id, samples, samplingRate });
  } catch (error) { engine = undefined; self.postMessage({ type: "error", id: event.data.id, message: error instanceof Error ? error.message : "Audio lokal gagal." }); }
};

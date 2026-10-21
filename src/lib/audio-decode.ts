export async function decodeMedia(file: Blob): Promise<{ audio: Float32Array; duration: number }> {
  const context = new AudioContext({ sampleRate: 16000 });
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    if (decoded.duration > 900) throw new Error("Transkripsi lokal dibatasi 15 menit per klip. Potong video atau impor subtitle untuk video panjang.");
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * 16000), 16000);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const mono = await offline.startRendering();
    return { audio: mono.getChannelData(0), duration: decoded.duration };
  } catch (error) {
    if (error instanceof DOMException && error.name === "EncodingError") throw new Error("Audio video ini belum dapat dibaca browser. Gunakan MP4/AAC, WebM/Opus, WAV, atau impor subtitle SRT/VTT.");
    throw error;
  } finally { await context.close(); }
}

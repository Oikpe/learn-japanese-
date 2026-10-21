import { env, pipeline } from "@huggingface/transformers";
env.allowLocalModels = false;
if (env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1;

self.onmessage = async (event: MessageEvent<{ audio: Float32Array; model: string }>) => {
  try {
    const transcriber = await pipeline("automatic-speech-recognition", event.data.model, {
      device: "wasm", dtype: "q8",
      progress_callback: progress => self.postMessage({ type: "download", progress }),
    });
    self.postMessage({ type: "processing" });
    const result = await transcriber(event.data.audio, {
      language: "japanese", task: "transcribe", return_timestamps: true,
      chunk_length_s: 30, stride_length_s: 5,
    });
    self.postMessage({ type: "complete", result: Array.isArray(result) ? result[0] : result });
    await transcriber.dispose();
  } catch (error) {
    self.postMessage({ type: "error", message: error instanceof Error ? error.message : "Transkripsi gagal." });
  }
};

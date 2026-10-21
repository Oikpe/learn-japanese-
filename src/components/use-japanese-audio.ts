"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function useJapaneseAudio(notify: (message: string) => void) {
  const [engine, setEngine] = useState<"device" | "local">("device");
  const chooseEngine = useCallback((value: "device" | "local") => { setEngine(value); try { window.localStorage.setItem("learn-japanese-audio-engine", value); } catch {} }, []);
  const [localReady, setLocalReady] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [japaneseVoices, setJapaneseVoices] = useState<SpeechSynthesisVoice[]>([]);
  const worker = useRef<Worker | null>(null);
  const requestId = useRef(0);
  const playId = useRef(0);
  const context = useRef<AudioContext | null>(null);
  const playing = useRef<AudioBufferSourceNode | null>(null);
  const pending = useRef(new Map<number, { resolve: (value: { samples: Float32Array; samplingRate: number }) => void; reject: (error: Error) => void }>());
  const cache = useRef(new Map<string, AudioBuffer>());
  useEffect(() => {
    try { if (window.localStorage.getItem("learn-japanese-audio-engine") === "local") setEngine("local"); } catch {}
    if (!("speechSynthesis" in window)) return;
    const updateVoices = () => setJapaneseVoices(window.speechSynthesis.getVoices().filter(voice => /^ja(?:-|_)/i.test(voice.lang)));
    updateVoices(); window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => { window.speechSynthesis.removeEventListener("voiceschanged", updateVoices); worker.current?.terminate(); context.current?.close(); for (const request of pending.current.values()) request.reject(new Error("Audio ditutup.")); };
  }, []);
  const stop = useCallback(() => { playId.current++; playing.current?.stop(); playing.current = null; if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);
  useEffect(() => { window.addEventListener("learn-japanese-stop-audio", stop); window.addEventListener("hashchange", stop); return () => { window.removeEventListener("learn-japanese-stop-audio", stop); window.removeEventListener("hashchange", stop); }; }, [stop]);
  const synthesize = useCallback((text: string, rate: number) => new Promise<{ samples: Float32Array; samplingRate: number }>((resolve, reject) => {
    if (!worker.current) {
      worker.current = new Worker(new URL("../workers/speech.ts", import.meta.url), { type: "module" });
      worker.current.onmessage = event => {
        const task = pending.current.get(event.data.id); if (!task) return;
        pending.current.delete(event.data.id);
        if (event.data.type === "error") task.reject(new Error(event.data.message)); else task.resolve(event.data);
      };
      worker.current.onerror = () => { for (const task of pending.current.values()) task.reject(new Error("Mesin suara gagal dimuat. Periksa koneksi atau gunakan suara Jepang perangkat.")); pending.current.clear(); worker.current?.terminate(); worker.current = null; };
    }
    const id = ++requestId.current; pending.current.set(id, { resolve, reject }); worker.current.postMessage({ id, text, rate });
  }), []);
  const prepareLocal = useCallback(async () => {
    if (loading) return;
    setLoading(true); setError("");
    try { await synthesize("こんにちは。", 1); setLocalReady(true); chooseEngine("local"); notify("Suara Jepang lokal siap. Semua tombol speaker dapat dipakai."); }
    catch (error) { setError(error instanceof Error ? error.message : "Persiapan audio gagal."); }
    finally { setLoading(false); }
  }, [loading, synthesize, notify, chooseEngine]);
  const cancelLocal = useCallback(() => {
    worker.current?.terminate(); worker.current = null;
    for (const task of pending.current.values()) task.reject(new Error("Persiapan dibatalkan."));
    pending.current.clear(); setLoading(false); setLocalReady(false); setEngine("device");
  }, []);
  const speak = useCallback(async (text: string, rate = .85): Promise<boolean> => {
    stop(); const current = playId.current;
    if (engine === "device") {
      const voice = window.speechSynthesis?.getVoices().find(candidate => /^ja(?:-|_)/i.test(candidate.lang));
      if (!voice) { setSetupOpen(true); return false; }
      return new Promise(resolve => {
        const utterance = new SpeechSynthesisUtterance(text); utterance.voice = voice; utterance.lang = "ja-JP"; utterance.rate = rate;
        utterance.onstart = () => resolve(true);
        utterance.onerror = () => { notify("Audio belum berhasil diputar. Periksa suara Jepang pada perangkat."); resolve(false); };
        window.speechSynthesis.speak(utterance);
      });
    }
    try {
      context.current ??= new AudioContext(); await context.current.resume();
      const key = text + "|" + rate; let buffer = cache.current.get(key);
      if (!buffer) {
        notify("Menyiapkan audio Jepang…");
        const data = await synthesize(text, rate);
        buffer = context.current.createBuffer(1, data.samples.length, data.samplingRate);
        buffer.copyToChannel(new Float32Array(data.samples), 0); cache.current.set(key, buffer);
        if (cache.current.size > 24) cache.current.delete(cache.current.keys().next().value!);
      }
      if (playId.current !== current) return false;
      const source = context.current.createBufferSource(); source.buffer = buffer; source.connect(context.current.destination); playing.current = source; source.start(); return true;
    } catch (error) { setError(error instanceof Error ? error.message : "Audio gagal."); setSetupOpen(true); return false; }
  }, [engine, notify, stop, synthesize]);
  return { speak, stop, engine, setEngine: chooseEngine, localReady, japaneseVoices, setupOpen, setSetupOpen, loading, error, prepareLocal, cancelLocal };
}

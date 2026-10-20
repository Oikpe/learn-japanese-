"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createInitialState } from "@/lib/learning";
import { readLearningState, writeLearningState } from "@/lib/storage";
import type { LearningState } from "@/lib/types";

type LearningContext = { state: LearningState; ready: boolean; storageError: string; update: (change: (current: LearningState) => LearningState) => Promise<boolean>; notify: (message: string) => void; speak: (text: string) => boolean };
const LearningContext = createContext<LearningContext | null>(null);

export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(createInitialState);
  const currentState = useRef(state);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const canWrite = useRef(false);
  const saveQueue = useRef<Promise<unknown>>(Promise.resolve());
  const [notice, setNotice] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const notify = useCallback((message: string) => {
    setNotice(message);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setNotice(""), 6500);
  }, []);

  useEffect(() => {
    let mounted = true;
    readLearningState().then(saved => {
      if (!mounted) return;
      if (saved) { currentState.current = saved; setState(saved); }
      canWrite.current = true;
      setReady(true);
    }).catch(error => { if (mounted) { setStorageError(error instanceof Error ? error.message : "Penyimpanan perangkat tidak dapat dibuka."); setReady(true); } });
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
    return () => { mounted = false; clearTimeout(timeoutRef.current); };
  }, []);

  const update = useCallback(async (change: (current: LearningState) => LearningState): Promise<boolean> => {
    if (!canWrite.current) { notify("Penyimpanan belum tersedia. Data belum disimpan."); return false; }
    const task = saveQueue.current.then(async () => {
      try {
        const next = change(currentState.current);
        await writeLearningState(next);
        currentState.current = next;
        setState(next);
        setStorageError("");
        return true;
      } catch {
        setStorageError("Perubahan terakhir belum tersimpan. Unduh cadangan data yang sudah tersimpan, lalu coba lagi.");
        notify("Belum berhasil menyimpan. Latihan tetap terbuka; coba simpan kembali.");
        return false;
      }
    });
    saveQueue.current = task;
    return task;
  }, [notify]);

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window)) { notify("Browser ini belum mendukung pembacaan suara."); return false; }
    const voice = window.speechSynthesis.getVoices().find(candidate => /^ja(?:-|_)/i.test(candidate.lang));
    if (!voice) { notify("Suara Jepang belum tersedia. Aktifkan suara bahasa Jepang pada perangkat, lalu coba lagi."); return false; }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = "ja-JP";
    utterance.rate = 0.8;
    utterance.onerror = () => notify("Audio gagal diputar. Coba lagi atau periksa suara Jepang di perangkat.");
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return true;
  }, [notify]);

  return <LearningContext.Provider value={{ state, ready, storageError, update, notify, speak }}>{children}<div className={`toast ${notice ? "toast-visible" : ""}`} role="status" aria-live="polite">{notice}</div></LearningContext.Provider>;
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) throw new Error("LearningProvider is required.");
  return context;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createInitialState } from "@/lib/learning";
import { readLearningState, writeLearningState } from "@/lib/storage";
import type { LearningState } from "@/lib/types";
import type { Vocab } from "@/lib/curriculum";
import { useJapaneseAudio } from "./use-japanese-audio";
import { JapaneseAudioSettings } from "./japanese-audio-settings";
import { Dialog } from "./dialog";

type LearningContext = { state: LearningState; ready: boolean; storageError: string; update: (change: (current: LearningState) => LearningState) => Promise<boolean>; notify: (message: string) => void; speak: (text: string, rate?: number) => Promise<boolean>; openAudioSettings: () => void; saveVocabulary: (word: Vocab, example?: string) => Promise<boolean> };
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
  const audio = useJapaneseAudio(notify);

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

  const saveVocabulary = useCallback(async (word: Vocab, example?: string) => {
    const id = `corpus-${word.id}`;
    const now = new Date().toISOString();
    const saved = await update(current => current.savedWordIds.includes(id) ? current : ({
      ...current,
      personalWords: [...current.personalWords.filter(item => item.id !== id), { id, japanese: word.word, reading: word.reading, meaning: word.meanings.join("; ").slice(0, 250), example: example?.slice(0, 500) }],
      savedWordIds: [...current.savedWordIds, id],
      reviews: { ...current.reviews, [id]: { wordId: id, dueAt: now, interval: 0, repetitions: 0 } },
    }));
    if (saved) notify("Kata dan konteks tersimpan untuk review.");
    return saved;
  }, [update, notify]);

  return <LearningContext.Provider value={{ state, ready, storageError, update, notify, speak: audio.speak, openAudioSettings: () => audio.setSetupOpen(true), saveVocabulary }}>{children}{audio.setupOpen && <Dialog title="Audio Jepang" onClose={() => { audio.stop(); audio.setSetupOpen(false); }}><JapaneseAudioSettings audio={audio}/></Dialog>}<div className={`toast ${notice ? "toast-visible" : ""}`} role="status" aria-live="polite">{notice}</div></LearningContext.Provider>;
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) throw new Error("LearningProvider is required.");
  return context;
}

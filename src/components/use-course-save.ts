"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LearningState } from "@/lib/types";
import { useLearning } from "./learning-store";

export type CourseSave = (change: (state: LearningState) => LearningState) => Promise<boolean>;

export function useCourseSave(onDirtyChange: (dirty: boolean) => void) {
  const { update } = useLearning();
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const revision = useRef(0);
  const lastChange = useRef<Parameters<CourseSave>[0] | null>(null);
  const save: CourseSave = useCallback(async change => {
    const version = ++revision.current;
    lastChange.current = change;
    onDirtyChange(true);
    setStatus("saving");
    const saved = await update(change);
    if (version === revision.current) {
      setStatus(saved ? "saved" : "error");
      onDirtyChange(!saved);
    }
    return saved;
  }, [update, onDirtyChange]);
  const blocked = status === "saving" || status === "error";
  useEffect(() => {
    if (!blocked) return;
    const protect = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", protect);
    return () => window.removeEventListener("beforeunload", protect);
  }, [blocked]);
  useEffect(() => () => { revision.current++; onDirtyChange(false); }, [onDirtyChange]);
  return { save, blocked, status, retry: () => lastChange.current && save(lastChange.current) };
}

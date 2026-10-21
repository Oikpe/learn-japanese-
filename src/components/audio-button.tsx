"use client";
import { Icon } from "./icon";
import { useLearning } from "./learning-store";

export function AudioButton({ text, label, slow = false }: { text: string; label?: string; slow?: boolean }) {
  const { speak } = useLearning();
  return <button type="button" className="icon-button audio-button" aria-label={label ?? `Dengarkan ${text}`} title={slow ? "Dengarkan perlahan" : "Dengarkan bahasa Jepang"} onClick={() => speak(text, slow ? .6 : .85)}><Icon name="sound" size={18} /></button>;
}

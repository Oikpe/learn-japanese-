"use client";
import { useEffect, useRef, useState } from "react";
import { readJapanese, type Reading } from "@/lib/readings";

export function RomajiLine({ text }: { text: string }) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false), [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ text: string; value: Reading } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { setVisible(true); observer.disconnect(); } }, { rootMargin: "120px" });
    if (element.current) observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    let current = true;
    setError("");
    readJapanese(text).then(value => { if (current) setResult({ text, value }); }).catch(error => { if (current) setError(error.message); });
    return () => { current = false; };
  }, [text, visible, retry]);
  return <div ref={element} className="romaji-line" aria-label="Romaji otomatis">{result?.text === text ? <>{result.value.romaji}{result.value.unknown && <small> · sebagian bacaan belum dikenali</small>}</> : error ? <><span>{error}</span> <button className="text-button" onClick={() => setRetry(value => value + 1)}>Coba romaji lagi</button></> : <span className="romaji-loading">Menyiapkan romaji…</span>}</div>;
}

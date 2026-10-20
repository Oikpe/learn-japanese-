"use client";

import { useState } from "react";
import { WORDS } from "@/lib/content";
import { addActivity, getDueReviews, scheduleReview } from "@/lib/learning";
import { useLearning } from "./learning-store";
import { Icon } from "./icon";
import { createId } from "@/lib/id";

export function ReviewPage({ openLibrary }: { openLibrary: () => void }) {
  const { state, update, speak } = useLearning();
  const [queue, setQueue] = useState(() => getDueReviews(state).map(item => item.wordId));
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [busy, setBusy] = useState(false);
  const wordId = queue[0];
  const word = [...WORDS, ...state.personalWords].find(candidate => candidate.id === wordId);

  const rate = async (rating: "again" | "hard" | "good") => {
    if (!word || busy) return;
    setBusy(true);
    const now = new Date();
    const saved = await update(current => addActivity({ ...current, reviews: { ...current.reviews, [word.id]: scheduleReview(current.reviews[word.id], word.id, rating, now) } }, { id: createId(), title: `Review: ${word.japanese}`, subject: "goi", createdAt: now.toISOString(), reviewRating: rating }));
    setBusy(false);
    if (saved) { setQueue(queue.slice(1)); setCompleted(completed + 1); setRevealed(false); }
  };

  return <><div className="page-heading"><div><p className="eyebrow">Beri ingatanmu kesempatan kedua</p><h1>Yang dipelajari, diingat lagi.</h1><p>Jawab dari ingatan, lalu nilai sejujur mungkin.</p></div></div>{word ? <div className="review-layout"><section className="review-card"><div className="review-card-top"><span>Kosakata Jepang</span><span>{completed} selesai · {queue.length} tersisa</span></div><div className="review-word"><p lang="ja">{word.japanese}</p><button className="icon-button" aria-label="Dengarkan kata review" onClick={() => speak(word.reading)}><Icon name="sound"/></button></div>{revealed ? <div className="review-answer"><p lang="ja">{word.reading}</p><h2>{word.meaning}</h2>{word.example && <p lang="ja">{word.example}</p>}</div> : <p className="review-prompt">Apa bacaan dan artinya?</p>}<div className="review-card-bottom">{revealed ? <div className="review-ratings"><button disabled={busy} onClick={() => rate("again")}><strong>Lupa</strong><span>Ulang ± 10 menit</span></button><button disabled={busy} onClick={() => rate("hard")}><strong>Masih sulit</strong><span>Perlu penguatan</span></button><button disabled={busy} onClick={() => rate("good")}><strong>Ingat</strong><span>Jadwalkan berikutnya</span></button></div> : <button className="primary-button" onClick={() => setRevealed(true)}>Tampilkan jawaban</button>}</div></section><aside className="review-tip"><Icon name="leaf" size={27}/><h3>Lupa juga bagian dari belajar.</h3><p>Pilih “Lupa” bila jawabannya belum muncul. Kartu akan dijadwalkan lebih dekat untuk dicoba kembali.</p><p>Jadwal ini memakai aturan pengulangan sederhana pada versi awal.</p></aside></div> : <div className="large-empty-state"><span className="empty-glyph" lang="ja">復</span><h2>{completed ? "Sesi kecilmu selesai." : "Ingatan butuh bahan untuk tumbuh."}</h2><p>{completed ? `${completed} kata sudah kamu ulang. Jadwal berikutnya tersimpan bersama progresmu.` : state.savedWordIds.length ? "Belum ada kata yang jatuh tempo. Kata tersimpan akan muncul sesuai jadwal review." : "Simpan kata dari Pustaka, lalu kembali ke sini untuk mengulanginya."}</p><div className="empty-actions"><button className="primary-button" onClick={openLibrary}>Buka koleksi kata<Icon name="arrow" size={18}/></button>{getDueReviews(state).length > 0 && <button className="secondary-button" onClick={() => { setQueue(getDueReviews(state).map(item => item.wordId)); setCompleted(0); }}>Mulai sesi baru</button>}</div></div>}</>;
}

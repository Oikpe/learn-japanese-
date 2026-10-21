"use client";
import { useState } from "react";
import { WORDS } from "@/lib/content";
import { addActivity, getDueReviews, scheduleReview } from "@/lib/learning";
import { useLearning } from "./learning-store";
import { Icon } from "./icon";
import { createId } from "@/lib/id";
import { MnemonicTree } from "./mnemonic-tree";
import { JapaneseText } from "./japanese-text";
import { AudioButton } from "./audio-button";

export function ReviewPage({ openLibrary }: { openLibrary: () => void }) {
  const { state, update } = useLearning();
  const [queue, setQueue] = useState(() => getDueReviews(state).map(item => item.wordId));
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [busy, setBusy] = useState(false);
  const word = [...WORDS, ...state.personalWords].find(candidate => candidate.id === queue[0]);
  const ratings = [{ id: "again", title: "Ulang" }, { id: "hard", title: "Sulit" }, { id: "good", title: "Baik" }, { id: "easy", title: "Mudah" }] as const;
  async function rate(rating: "again" | "hard" | "good" | "easy") {
    if (!word || busy) return;
    setBusy(true); const now = new Date();
    const saved = await update(current => addActivity({ ...current, reviews: { ...current.reviews, [word.id]: scheduleReview(current.reviews[word.id], word.id, rating, now) } }, { id: createId(), title: "Review: " + word.japanese, subject: "goi", createdAt: now.toISOString(), reviewRating: rating }));
    setBusy(false);
    if (saved) { setQueue(queue.slice(1)); setCompleted(completed + 1); setRevealed(false); }
  }
  return <>
    <div className="page-heading"><div><p className="eyebrow">復習 · pengulangan terjadwal</p><h1>Uji ingatanmu.</h1><p>Ingat bacaannya dan artinya, lalu pilih jadwal yang sesuai.</p></div></div>
    {word ? <div className="review-layout"><section className="review-card"><div className="review-card-top"><span>Kosakata Jepang</span><span>{completed} selesai · {queue.length} tersisa</span></div><div className="review-word"><p lang="ja">{word.japanese}</p><AudioButton text={word.reading} label="Dengarkan kata review"/></div>
      {revealed ? <div className="review-answer"><p lang="ja">{word.reading}</p><h2>{word.meaning}</h2>{word.example && <JapaneseText text={word.example}/>}<MnemonicTree key={word.id} text={word.japanese}/></div> : <p className="review-prompt">Apa bacaan dan artinya?</p>}
      <div className="review-card-bottom">{revealed ? <div className="review-ratings">{ratings.map(rating => {
        const interval = scheduleReview(state.reviews[word.id], word.id, rating.id).interval;
        const label = interval < 1 ? "10 menit" : Math.round(interval) + " hari";
        return <button key={rating.id} disabled={busy} onClick={() => rate(rating.id)}><strong>{rating.title}</strong><span>{label}</span></button>;
      })}</div> : <button className="primary-button" onClick={() => setRevealed(true)}>Tampilkan jawaban</button>}</div>
    </section><aside className="review-tip"><span className="eyebrow">CATATAN REVIEW</span><h3>Buat kata ini lebih mudah diingat.</h3><p>Buka jawabannya untuk melihat kanji penyusun, mendengarkan contoh, dan menulis pengingat pribadi.</p><p>Jadwal mengikuti pilihanmu. Ulang kembali dalam 10 menit, sementara kartu mudah mendapat jarak yang lebih panjang. Ini memakai aturan interval sederhana.</p></aside></div> : <div className="large-empty-state"><span className="empty-glyph" lang="ja">復</span><h2>{completed ? "Sesi kecilmu selesai." : "Belum ada kata untuk diulang."}</h2><p>{completed ? completed + " kata sudah kamu ulang. Jadwal berikutnya tersimpan bersama progresmu." : state.savedWordIds.length ? "Belum ada kata yang jatuh tempo. Kata tersimpan akan muncul sesuai jadwal review." : "Simpan kata dari materi atau Pustaka, lalu kembali untuk mengulanginya."}</p><div className="empty-actions"><button className="primary-button" onClick={openLibrary}>Buka koleksi kata<Icon name="arrow" size={18}/></button>{getDueReviews(state).length > 0 && <button className="secondary-button" onClick={() => { setQueue(getDueReviews(state).map(item => item.wordId)); setCompleted(0); }}>Mulai sesi baru</button>}</div></div>}
  </>;
}

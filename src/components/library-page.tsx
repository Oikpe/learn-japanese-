"use client";

import { useState, type FormEvent } from "react";
import { WORDS } from "@/lib/content";
import { addActivity } from "@/lib/learning";
import { createId } from "@/lib/id";
import { useLearning } from "./learning-store";
import { VocabularyPicture } from "./vocabulary-picture";
import { Icon } from "./icon";

export function LibraryPage({ saveWord }: { saveWord: (id: string) => Promise<void> }) {
  const { state, update, notify, speak } = useLearning();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"saved" | "examples">("saved");
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const words = [...WORDS, ...state.personalWords].filter(word => {
    const inCollection = tab === "examples" ? WORDS.some(example => example.id === word.id) : state.savedWordIds.includes(word.id);
    const matches = `${word.japanese} ${word.reading} ${word.meaning}`.toLowerCase().includes(query.toLowerCase());
    return inCollection && matches;
  });

  async function addWord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const word = {
      id: `personal-${createId()}`,
      japanese: String(form.get("japanese") ?? "").trim(),
      reading: String(form.get("reading") ?? "").trim(),
      meaning: String(form.get("meaning") ?? "").trim(),
      example: String(form.get("example") ?? "").trim(),
    };
    if (!word.japanese || !word.reading || !word.meaning) {
      notify("Isi kata Jepang, bacaan, dan arti terlebih dahulu.");
      return;
    }
    setBusy(true);
    const now = new Date().toISOString();
    const saved = await update(current => addActivity({
      ...current,
      personalWords: [...current.personalWords, word],
      savedWordIds: [...current.savedWordIds, word.id],
      reviews: { ...current.reviews, [word.id]: { wordId: word.id, dueAt: now, interval: 0, repetitions: 0 } },
    }, { id: createId(), title: `Menyimpan kata: ${word.japanese}`, subject: "goi", createdAt: now }));
    setBusy(false);
    if (saved) { setAdding(false); setTab("saved"); notify("Kata ditambahkan dan siap masuk review."); }
  }

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">語彙 · goi</p><h1>Pustaka kecilmu.</h1><p>Kata yang dikumpulkan hari ini, bekal percakapan nanti.</p></div>
        <button className="primary-button" onClick={() => setAdding(!adding)}><Icon name={adding ? "close" : "plus"} size={18} />{adding ? "Tutup formulir" : "Tambah kata"}</button>
      </div>
      {adding && <form className="add-word-form" onSubmit={addWord}>
        <div className="section-heading"><h2>Satu kata baru</h2><span>Disimpan di perangkat ini</span></div>
        <div className="form-grid">
          <label>Kata Jepang<input name="japanese" required maxLength={100} placeholder="例：友達" lang="ja" autoFocus /></label>
          <label>Bacaan<input name="reading" required maxLength={100} placeholder="ともだち" lang="ja" /></label>
          <label>Arti Indonesia<input name="meaning" required maxLength={250} placeholder="Teman" /></label>
          <label>Contoh kalimat (opsional)<input name="example" maxLength={500} placeholder="友達と話します。" lang="ja" /></label>
        </div>
        <button className="primary-button" disabled={busy} type="submit">{busy ? "Menyimpan…" : "Simpan ke koleksi"}</button>
      </form>}
      <div className="library-toolbar">
        <div className="small-tabs"><button aria-pressed={tab === "saved"} onClick={() => setTab("saved")}>Koleksiku <span>{state.savedWordIds.length}</span></button><button aria-pressed={tab === "examples"} onClick={() => setTab("examples")}>Kata awal</button></div>
        <label className="search-field"><Icon name="search" size={17} /><input aria-label="Cari kosakata" placeholder="Cari kata, bacaan, atau arti" value={query} onChange={event => setQuery(event.target.value)} /></label>
      </div>
      {words.length ? <div className="word-collection">{words.map(word => (
        <article key={word.id} className="collection-word">
          <VocabularyPicture wordId={word.id} />
          <div className="collection-word-top"><ruby lang="ja">{word.japanese}<rt>{word.reading}</rt></ruby><button className="icon-button" aria-label={`Dengarkan ${word.japanese}`} onClick={() => speak(word.reading)}><Icon name="sound" size={18} /></button></div>
          <h3>{word.meaning}</h3>{word.example && <p lang="ja">{word.example}</p>}
          <button className={`text-button ${state.savedWordIds.includes(word.id) ? "saved-word" : ""}`} onClick={() => saveWord(word.id)}><Icon name={state.savedWordIds.includes(word.id) ? "check" : "plus"} size={16} />{state.savedWordIds.includes(word.id) ? "Tersimpan untuk review" : "Simpan kata"}</button>
        </article>
      ))}</div> : <div className="large-empty-state">
        <span className="empty-glyph" lang="ja">言</span><h2>{query ? "Kata belum ditemukan." : "Koleksimu dimulai dari satu kata."}</h2>
        <p>{query ? "Coba gunakan kata pencarian lain." : "Tambahkan kata sendiri atau pilih dari kata awal yang sudah disiapkan."}</p>
        {!query && <button className="secondary-button" onClick={() => setTab("examples")}>Lihat kata awal</button>}
      </div>}
      <div className="library-roadmap"><Icon name="book" size={24} /><div><h3>Tempat untuk materi yang kamu temui.</h3><p>Versi ini berfokus pada kosakata. Pemutar video, impor subtitle, dan pembahasan transkrip masuk tahap pengembangan berikutnya.</p></div></div>
    </>
  );
}

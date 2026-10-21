"use client";
import { useState } from "react";
import { PHRASE_PACKS, type PhrasePack } from "@/lib/phrase-packs";
import { quizChoices } from "@/lib/curriculum";
import { addActivity } from "@/lib/learning";
import { createId } from "@/lib/id";
import { useLearning } from "./learning-store";
import { JapaneseText } from "./japanese-text";
import { AudioButton } from "./audio-button";

export function PhraseLibrary() {
  const { state, saveVocabulary } = useLearning();
  const [selected, setSelected] = useState(PHRASE_PACKS[0].id);
  const [query, setQuery] = useState("");
  const [quiz, setQuiz] = useState(false);
  const pack = PHRASE_PACKS.find(item => item.id === selected)!;
  const phrases = pack.phrases.filter(item => `${item.word} ${item.reading} ${item.romaji} ${item.meanings} ${item.usage}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="phrase-library">
    <div className="phrase-toolbar"><label>Paket situasi<select aria-label="Paket ungkapan" value={selected} onChange={event => { setSelected(event.target.value); setQuery(""); setQuiz(false); }}>{PHRASE_PACKS.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label><label>Cari dalam paket<input aria-label="Cari ungkapan" placeholder="Kata, romaji, atau arti…" value={query} onChange={event => setQuery(event.target.value)}/></label></div>
    <div className="section-heading"><h2>{pack.title}</h2><span>{pack.level} · 8 ungkapan</span></div><p className="section-description">{pack.goal}</p>
    <p className="practice-tip"><strong>Coba cara ini</strong>{pack.tip}</p>
    <div className="inline-actions"><button className="secondary-button" onClick={() => setQuiz(!quiz)}>{quiz ? "Kembali ke ungkapan" : "Latihan ingatan · 8 soal"}</button><a className="text-button" href={pack.source.url} target="_blank" rel="noreferrer">Rujukan belajar ↗</a></div>
    {quiz ? <PhraseQuiz key={pack.id} pack={pack}/> : <div className="phrase-list">{phrases.map(phrase => <article key={phrase.id} className="phrase-entry"><div className="phrase-entry-heading"><div><h3 lang="ja">{phrase.word}</h3><p lang="ja">{phrase.reading}</p>{state.preferences.showRomaji && <p className="romaji-line">{phrase.romaji}</p>}</div><AudioButton text={phrase.word}/></div><p className="phrase-meaning">{phrase.meanings[0]}</p><JapaneseText text={phrase.example} compact/><p className="phrase-translation">{phrase.translation}</p><p className="phrase-usage">{phrase.usage}</p><button className="text-button" disabled={state.savedWordIds.includes(`corpus-${phrase.id}`)} onClick={() => saveVocabulary(phrase, phrase.example)}>{state.savedWordIds.includes(`corpus-${phrase.id}`) ? "Tersimpan untuk review" : "Simpan ungkapan ke review"}</button></article>)}{!phrases.length && <p>Tidak ada ungkapan yang cocok dalam paket ini.</p>}</div>}
    <p className="source-caption">48 ungkapan dengan contoh dan penjelasan Indonesia ditulis untuk aplikasi. Label N5–N1 adalah urutan latihan yang disarankan, bukan daftar kosakata resmi JLPT. Sumber mendasari pendekatan belajar; contoh di sini bukan kutipan buku. <a href={pack.source.url} target="_blank" rel="noreferrer">{pack.source.name} ↗</a></p>
    <details className="roadmap-notes"><summary>Perluas kosakata dengan bahan resmi</summary><p>Pilih satu topik yang sedang kamu pelajari, dengarkan contohnya, lalu buat satu kalimat tentang dirimu.</p><div className="roadmap-sources"><a href="https://marugoto.jpf.go.jp/en/download/starter_c/" target="_blank" rel="noreferrer">Marugoto Starter · buku kosakata bahasa Indonesia dan audio ↗</a><a href="https://www.irodori.jpf.go.jp/en/wordlists/audio/starter_01.html" target="_blank" rel="noreferrer">Irodori Starter · audio daftar kosakata per pelajaran ↗</a></div><p className="source-caption">Bahan pemula ini dibuka di situs penerbit. Gunakan untuk memperkuat fondasi; level JF/CEFR bukan padanan langsung JLPT.</p></details>
  </section>;
}
function PhraseQuiz({ pack }: { pack: PhrasePack }) {
  const { update } = useLearning();
  const [index, setIndex] = useState(0), [choice, setChoice] = useState<string | null>(null), [score, setScore] = useState(0), [busy, setBusy] = useState(false);
  const phrase = pack.phrases[index];
  if (!phrase) return <div className="phrase-quiz"><h3>{score} / {pack.phrases.length} tepat</h3><p>Ulangi contoh yang belum nyaman. Nilai ini hanya untuk sesi ingatan ini.</p><button className="secondary-button" onClick={() => { setIndex(0); setChoice(null); setScore(0); }}>Ulangi latihan</button></div>;
  const choices = quizChoices(phrase.meanings[0], pack.phrases.map(item => item.meanings[0]), index + 17);
  return <div className="phrase-quiz"><p className="eyebrow">INGATAN UNGKAPAN · {index + 1} / {pack.phrases.length}</p><h3 lang="ja">{phrase.word}</h3><AudioButton text={phrase.word}/><p>Pilih makna yang paling sesuai.</p><div className="quiz-options">{choices.map(option => <button key={option} disabled={choice !== null || busy} onClick={async () => {
    setBusy(true);
    const correct = option === phrase.meanings[0];
    const saved = await update(current => addActivity(current, { id: createId(), title: `Ungkapan: ${phrase.word}`, subject: "goi", correct, createdAt: new Date().toISOString() }));
    if (saved) { setChoice(option); if (correct) setScore(value => value + 1); }
    setBusy(false);
  }}>{option}</button>)}</div>{choice !== null && <><p role="status">{choice === phrase.meanings[0] ? "Tepat." : `Jawaban: ${phrase.meanings[0]}.`} {phrase.usage}</p><JapaneseText text={phrase.example} compact/><p>{phrase.translation}</p><button className="primary-button" onClick={() => { setIndex(value => value + 1); setChoice(null); }}>{index === pack.phrases.length - 1 ? "Lihat hasil" : "Soal berikutnya"}</button></>}</div>;
}

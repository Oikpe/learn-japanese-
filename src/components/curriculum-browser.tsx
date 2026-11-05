"use client";
import { useEffect, useMemo, useState } from "react";
import { COUNTS, loadCorpus, type Vocab, type KanjiEntry, type GrammarEntry, type Level, quizChoices } from "@/lib/curriculum";
import { useLearning } from "./learning-store";
import { JapaneseText } from "./japanese-text";
import { AudioButton } from "./audio-button";
import { MnemonicTree } from "./mnemonic-tree";
import { Icon } from "./icon";
import { Dialog } from "./dialog";
import { addActivity } from "@/lib/learning";
import { createId } from "@/lib/id";
import { KanaGuide } from "./kana-guide";

type Kind = "vocab" | "kanji" | "grammar";
type Entry = Vocab | KanjiEntry | GrammarEntry;
export function CurriculumBrowser({ kind, level }: { kind: Kind; level: Level }) {
  const { state, saveVocabulary } = useLearning();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Entry | null>(null);
  const [quiz, setQuiz] = useState(false);
  useEffect(() => {
    let active = true;
    setEntries([]); setError(""); setLoading(true); setPage(0); setSelected(null); setQuiz(false);
    loadCorpus<Entry[]>(kind + "/" + level.toLowerCase() + ".json")
      .then(data => { if (active) setEntries(data); })
      .catch(error => { if (active) setError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [kind, level, retry]);
  const filtered = useMemo(() => entries.filter(entry => JSON.stringify(entry).toLowerCase().includes(query.trim().toLowerCase())), [entries, query]);
  const title = (entry: Entry) => "word" in entry ? entry.word : "character" in entry ? entry.character : entry.pattern;
  const meaning = (entry: Entry) => "meaning" in entry ? entry.meaning : entry.meanings.join("; ");
  const reading = (entry: Entry) => "reading" in entry ? entry.reading : "onyomi" in entry ? entry.onyomi.join(" · ") : "";
  return <section className="curriculum-browser">
    <div className="section-heading"><h2>{kind === "vocab" ? "Kamus kosakata" : kind === "kanji" ? "Indeks kanji" : "Referensi tata bahasa"} <span className="level-tag">{level}</span></h2><span>{COUNTS[level][kind].toLocaleString("id-ID")} entri · definisi Inggris</span></div>
    <div className="corpus-toolbar"><label className="search-control">Cari materi<span className="search-field"><Icon name="search" size={17}/><input value={query} placeholder="Kata, kana, romaji, atau arti Inggris" onChange={event => { setQuery(event.target.value); setPage(0); }}/></span></label><button className="secondary-button" disabled={loading || filtered.length < 4} onClick={() => setQuiz(true)}><Icon name="test" size={17}/>Latihan dari daftar ini</button></div>
    {error ? <div role="alert" className="content-note"><p>{error}</p><button className="text-button" onClick={() => setRetry(value => value + 1)}>Muat ulang materi</button></div> : loading ? <p className="loading-message" role="status">Memuat materi {level}…</p> : <>
      <div className="corpus-table" role="list">{filtered.slice(page * 24, (page + 1) * 24).map((entry, i) => <div className="corpus-row" role="listitem" key={title(entry) + i}>
        <button className="corpus-entry" onClick={() => setSelected(entry)}><span lang="ja" className="corpus-japanese">{title(entry)}</span><span lang="ja" className="corpus-reading">{reading(entry)}</span><span className="corpus-definition">{meaning(entry)}</span><Icon name="chevron" size={15}/></button>
        <AudioButton text={reading(entry) || title(entry)}/>
      </div>)}</div>
      {!filtered.length && <p className="empty-state" role="status">{entries.length ? "Tidak ada hasil. Coba ejaan atau arti lain." : "Belum ada entri untuk tingkat ini. Pilih tingkat atau bidang materi lain."}</p>}
      <div className="pagination"><span>{filtered.length ? page * 24 + 1 : 0}–{Math.min((page + 1) * 24, filtered.length)} dari {filtered.length.toLocaleString("id-ID")}</span><button className="quiet-button" disabled={page === 0} onClick={() => setPage(page - 1)}>Sebelumnya</button><button className="quiet-button" disabled={(page + 1) * 24 >= filtered.length} onClick={() => setPage(page + 1)}>Berikutnya</button></div>
    </>}
    <p className="source-caption">Sumber: OpenJLPT · JMdict · KANJIDIC2 · Tatoeba. Level merupakan perkiraan komunitas, bukan daftar resmi ujian. <a href="/data/curriculum/NOTICE.md" target="_blank" rel="noreferrer">Atribusi & lisensi ↗</a></p>
    {selected && <Dialog title={title(selected)} onClose={() => setSelected(null)} wide>
      <div className="entry-detail"><div className="entry-heading"><div><span className="eyebrow">{level} · definisi Inggris</span><h2 lang="ja">{title(selected)}</h2><p lang="ja">{reading(selected)}</p>{"romaji" in selected && state.preferences.showRomaji && <p className="small-print">{selected.romaji}</p>}</div><AudioButton text={reading(selected) || title(selected)}/></div><p className="entry-meaning">{meaning(selected)}</p>
        {"word" in selected && <button className="primary-button" disabled={state.savedWordIds.includes("corpus-" + selected.id)} onClick={() => saveVocabulary(selected, selected.examples?.[0]?.ja)}>{state.savedWordIds.includes("corpus-" + selected.id) ? "Tersimpan untuk review" : "Simpan ke review"}</button>}
        {"formation" in selected && <div className="grammar-explanation"><h3>Pembentukan</h3><p>{selected.formation}</p>{selected.notes && <><h3>Catatan penggunaan (Inggris)</h3><p>{selected.notes}</p></>}</div>}
        {"onyomi" in selected && <><div className="entry-kanji-guide"><KanaGuide character={selected.character} showNumbers showArrows/></div><dl className="kanji-facts"><div><dt>On'yomi</dt><dd>{selected.onyomi.length ? <span lang="ja">{selected.onyomi.join(" · ")}</span> : "Tidak tercatat"}</dd></div><div><dt>Kun'yomi</dt><dd>{selected.kunyomi.length ? <span lang="ja">{selected.kunyomi.join(" · ")}</span> : "Tidak tercatat"}</dd></div><div><dt>Radikal / goresan</dt><dd>{selected.radical} / {selected.strokes}</dd></div></dl><h3>Dalam kosakata</h3>{selected.words.map(word => <JapaneseText key={word} text={word} compact/>)}</>}
        {"examples" in selected && <section className="entry-examples"><h3>Contoh dalam konteks</h3>{selected.examples?.length ? selected.examples.map((example, i) => <div className="example-row" key={i}><JapaneseText text={example.ja} furigana={example.furigana}/><p>{example.en}</p>{example.tatoeba_id && <a className="source-caption" href={"https://tatoeba.org/sentences/show/" + example.tatoeba_id} target="_blank" rel="noreferrer">Tatoeba #{example.tatoeba_id} · penulis & lisensi ↗</a>}</div>) : <p className="field-hint">Sumber belum menyediakan contoh untuk entri ini.</p>}</section>}
        <MnemonicTree text={title(selected)}/>
      </div>
    </Dialog>}
    {quiz && <Dialog title={"Latihan " + level + " · " + (kind === "kanji" ? "kanji" : kind === "grammar" ? "pola & makna" : "kosakata")} onClose={() => setQuiz(false)}><CorpusQuiz entries={filtered} kind={kind} onClose={() => setQuiz(false)}/></Dialog>}
  </section>;
}

function CorpusQuiz({ entries, kind, onClose }: { entries: Entry[]; kind: Kind; onClose: () => void }) {
  const { update, speak } = useLearning();
  const [questions] = useState(() => {
    const pool = entries.slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool.slice(0, 10);
  });
  const [position, setPosition] = useState(0);
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [score, setScore] = useState(0);
  const [mode, setMode] = useState<"meaning" | "reading" | "listening">("meaning");
  const [listened, setListened] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [assistedCount, setAssistedCount] = useState(0);
  const current = questions[position];
  const getAnswer = (entry: Entry) => mode === "reading" && "reading" in entry ? entry.reading || "" : "meaning" in entry ? entry.meaning : entry.meanings[0];
  const options = useMemo(() => current ? quizChoices(getAnswer(current), entries.map(getAnswer), position * 19 + 13) : [], [current, entries, mode, position]);
  if (!current) return <div className="entry-detail"><span className="eyebrow">Hasil latihan</span><h2>{score} / {questions.length} benar</h2>{assistedCount > 0 && <p>{assistedCount} soal dikerjakan dengan bantuan teks.</p>}<p>Ini skor latihan mentah, bukan skor atau prediksi kelulusan JLPT.</p><button className="primary-button" onClick={onClose}>Kembali ke materi</button></div>;
  const prompt = "word" in current ? current.word : "character" in current ? current.character : current.pattern;
  return <div className="entry-detail quiz-detail"><div className="section-heading"><span>Soal {position + 1} / {questions.length}</span><span>{score} benar</span></div>
    {kind === "vocab" && position === 0 && !checked && <label className="quiz-mode">Jenis latihan<select aria-label="Jenis latihan" value={mode} onChange={event => { setMode(event.target.value as typeof mode); setChoice(""); setListened(false); setAssisted(false); }}><option value="meaning">Pilih arti</option><option value="reading">Pilih bacaan</option><option value="listening">Dengar dan pilih arti</option></select></label>}
    {mode === "listening" && <><div className="inline-actions"><button className="secondary-button" onClick={async () => { if (await speak("reading" in current ? current.reading || prompt : prompt)) setListened(true); }}><Icon name="sound"/>Putar soal</button><button className="text-button" disabled={checked || assisted} onClick={() => setAssisted(true)}>Gunakan bantuan teks</button></div>{assisted && <p className="field-hint" role="status">Latihan ini memakai bantuan teks, bukan menyimak tanpa teks.</p>}</>}
    {(mode !== "listening" || assisted) && <p className="corpus-quiz-prompt" lang="ja">{prompt}</p>}
    <p className="small-print">{mode === "reading" ? "Pilih bacaan kana yang sesuai." : "Pilih arti Inggris yang sesuai."}</p>
    <div className="quiz-options">{options.map(option => <button key={option} disabled={checked || busy || (mode === "listening" && !listened && !assisted)} aria-pressed={choice === option} className={"quiz-option " + (choice === option ? "selected " : "") + (checked && option === getAnswer(current) ? "correct" : "")} onClick={() => setChoice(option)}>{option}</button>)}</div>
    {checked && <div role="status" className="answer-feedback"><strong>{choice === getAnswer(current) ? "Jawaban benar." : "Jawaban yang tepat: " + getAnswer(current)}</strong><JapaneseText text={prompt}/>{"reading" in current && <p lang="ja">{current.reading}</p>}</div>}
    <div className="lesson-footer">{checked ? <button className="primary-button" onClick={() => { setPosition(position + 1); setChoice(""); setChecked(false); setListened(false); setAssisted(false); }}>Soal berikutnya<Icon name="arrow" size={16}/></button> : <button className="primary-button" disabled={!choice || busy} onClick={async () => {
      setBusy(true); const correct = choice === getAnswer(current);
      const saved = await update(state => addActivity(state, { id: createId(), title: "Latihan " + current.level + ": " + prompt, subject: mode === "listening" ? "choukai" : kind === "kanji" ? "kanji" : kind === "grammar" ? "bunpou" : "goi", correct, assisted: mode === "listening" && assisted, createdAt: new Date().toISOString() }));
      setBusy(false); if (saved) { setChecked(true); if (correct) setScore(score + 1); if (assisted) setAssistedCount(assistedCount + 1); }
    }}>{busy ? "Menyimpan…" : "Periksa jawaban"}</button>}</div>
  </div>;
}

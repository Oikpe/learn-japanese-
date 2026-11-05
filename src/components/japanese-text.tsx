"use client";
import { useMemo, useState } from "react";
import { tokenizeJapanese } from "@/lib/curriculum";
import { useCorpus } from "./corpus-provider";
import { useLearning } from "./learning-store";
import { AudioButton } from "./audio-button";
import { MnemonicTree } from "./mnemonic-tree";
import { RomajiLine } from "./romaji-line";

export function JapaneseText({ text, furigana, compact = false, romaji }: { text: string; furigana?: string; compact?: boolean; romaji?: boolean }) {
  const { index, error, loading, retry } = useCorpus();
  const { state, saveVocabulary } = useLearning();
  const [selectedText, setSelected] = useState<string | null>(null);
  const [tree, setTree] = useState(false);
  const tokens = useMemo(() => tokenizeJapanese(text, index), [text, index]);
  const selected = tokens.find(token => token.text === selectedText);
  const id = selected?.word?.id;
  const saved = id && state.savedWordIds.includes(`corpus-${id}`);
  function renderToken(value: string) {
    // Never guess a reading by splitting a compound kanji's pronunciation.
    const ruby = furigana?.match(/\{([^|{}]+)\|([^{}]+)\}/g)?.find(item => item.slice(1).split("|")[0] === value);
    const reading = ruby?.slice(1, -1).split("|")[1];
    return reading ? <ruby>{value}<rt>{reading}</rt></ruby> : value;
  }
  return <div className={`japanese-block ${compact ? "japanese-compact" : ""}`}>
    <div className="japanese-line"><span className="interactive-japanese" lang="ja">{tokens.map((token, i) => /[\p{L}\p{N}]/u.test(token.text) ? <button type="button" key={i} className={`word-token ${token.word ? "word-known" : ""} ${selected?.text === token.text ? "word-selected" : ""}`} aria-label={`Arti ${token.text}`} aria-pressed={selected?.text === token.text} onClick={() => { setSelected(selected?.text === token.text ? null : token.text); setTree(false); }}>{renderToken(token.text)}</button> : <span key={i}>{token.text}</span>)}</span><AudioButton text={text} label="Dengarkan kalimat"/></div>
    {(romaji ?? state.preferences.showRomaji) && <RomajiLine text={text}/>}
    {error && <p className="field-hint">Kamus belum dimuat. <button className="text-button" onClick={retry}>Coba lagi</button></p>}
    {selected && <aside className="word-inspector" aria-label="Detail kata">
      <div className="word-inspector-head"><strong lang="ja">{selected.text}</strong><AudioButton text={selected.word?.reading ?? selected.text}/><button className="text-button" onClick={() => setSelected(null)}>Tutup detail</button></div>
      {selected.word ? <><p lang="ja">{selected.word.reading} <span className="level-tag">{selected.word.level}</span></p>{state.preferences.showRomaji && selected.word.romaji && <p>{selected.word.romaji}</p>}<p>{selected.word.meanings.join("; ")}</p><div className="inline-actions"><button className="text-button" disabled={!!saved} onClick={() => saveVocabulary(selected.word!, text)}>{saved ? "Tersimpan untuk review" : "Simpan ke review"}</button><button className="text-button" aria-expanded={tree} onClick={() => setTree(!tree)}>Pohon mnemonik</button></div>{tree && <MnemonicTree text={selected.word.word}/>}</> : loading ? <p role="status">Memuat arti kata dari kamus…</p> : error ? <p>Kamus belum tersedia. Gunakan tombol Coba lagi di atas untuk memuat artinya.</p> : <><p>Bentuk ini belum cocok dengan kamus. Kata terkonjugasi dan partikel dapat terpisah saat dibaca.</p><a href={`https://jisho.org/search/${encodeURIComponent(selected.text)}`} target="_blank" rel="noreferrer">Cari bentuk ini di Jisho ↗</a><button className="text-button" aria-expanded={tree} onClick={() => setTree(!tree)}>Buat pengingat</button>{tree && <MnemonicTree text={selected.text}/>}</>}
    </aside>}
  </div>;
}

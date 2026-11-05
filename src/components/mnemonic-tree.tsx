"use client";
import { useEffect, useState } from "react";
import { useCorpus } from "./corpus-provider";
import { useLearning } from "./learning-store";
import { AudioButton } from "./audio-button";

export function MnemonicTree({ text }: { text: string }) {
  const { kanji, loading, error, retry } = useCorpus();
  const { state, update, notify } = useLearning();
  const [note, setNote] = useState(state.mnemonics?.[text] ?? "");
  const [busy, setBusy] = useState(false);
  useEffect(() => setNote(state.mnemonics?.[text] ?? ""), [text, state.mnemonics]);
  const characters = [...new Set(Array.from(text).filter(character => /\p{Script=Han}/u.test(character)))];
  return <section className="mnemonic" aria-label="Pohon mnemonik">
    <div className="section-heading"><h3>Pohon mnemonik</h3><span>Susun pengingatmu</span></div>
    {characters.length > 0 ? <><div className="tree-root" lang="ja">{text}</div>{loading && <p role="status">Memuat arti dan komponen kanji…</p>}{error && <div role="alert"><p>Indeks kanji belum berhasil dimuat.</p><button className="text-button" onClick={retry}>Muat ulang indeks kanji</button></div>}<div className="tree-branches">{characters.map(character => {
      const entry = kanji.find(item => item.character === character);
      return <div className="tree-node" key={character}><div><span lang="ja">{character}</span>{entry && <AudioButton text={entry.onyomi[0] ?? character}/>}</div><p>{entry?.meanings.slice(0, 2).join(" · ") ?? (loading ? "Menunggu indeks…" : error ? "Arti belum tersedia" : "Belum ada dalam indeks kanji")}</p>{entry && <small>Radikal {entry.radical} · {entry.strokes} goresan</small>}</div>;
    })}</div><p className="field-hint">Arti komponen dari KANJIDIC2 (Inggris). Pengingat pribadi membantu mengingat, bukan penjelasan asal-usul kanji.</p></> : <p className="field-hint">Kata ini ditulis dengan kana. Buat pengingat bunyi atau konteksnya.</p>}
    <label className="mnemonic-note">Pengingat pribadi<textarea maxLength={1000} value={note} onChange={event => setNote(event.target.value)} placeholder={text === "用事" ? "Ada hal (事) yang perlu menggunakan (用) waktuku: urusan." : "Hubungkan kata ini dengan pengalaman atau gambar yang kamu ingat."}/></label>
    <button className="text-button" disabled={busy || note === (state.mnemonics?.[text] ?? "")} onClick={async () => { setBusy(true); const saved = await update(current => ({ ...current, mnemonics: { ...current.mnemonics, [text]: note } })); setBusy(false); if (saved) notify("Pengingat tersimpan dan muncul saat review."); }}>{busy ? "Menyimpan…" : "Simpan pengingat"}</button>
  </section>;
}

"use client";

import { useState } from "react";
import { KANA, KANA_EXAMPLES } from "@/lib/content";
import { useLearning } from "./learning-store";
import { KanaGuide, useKanaAsset } from "./kana-guide";
import { Icon } from "./icon";
import { AudioButton } from "./audio-button";

export function KanaDetails({ character, onWriting, onChange }: {
  character: string;
  onWriting: () => void;
  onChange: (character: string) => void;
}) {
  const { state, speak } = useLearning();
  const kana = KANA.find(candidate => candidate.character === character)!;
  const { asset, error } = useKanaAsset(character);
  const [animation, setAnimation] = useState(0);
  const [arrows, setArrows] = useState(true);
  const example = KANA_EXAMPLES[character];
  const siblings = KANA.filter(candidate => candidate.script === kana.script && candidate.category === kana.category);
  const index = siblings.findIndex(candidate => candidate.character === character);

  return (
    <div className="kana-details">
      <div className="kana-detail-visual">
        <div className="kana-detail-sheet"><div className="glyph-guide-lines" /><KanaGuide key={animation} character={character} animate={animation > 0} showArrows={arrows} /></div>
        <div className="kana-detail-controls">
          <button className="icon-button previous-button" aria-label="Huruf sebelumnya" disabled={index === 0} onClick={() => onChange(siblings[index - 1].character)}><Icon name="chevron" /></button>
          <button className="secondary-button" onClick={() => setAnimation(animation + 1)}><Icon name="play" size={17} />Lihat urutan</button>
          <button className="icon-button" aria-label="Huruf berikutnya" disabled={index === siblings.length - 1} onClick={() => onChange(siblings[index + 1].character)}><Icon name="chevron" /></button>
        </div>
      </div>
      <div className="kana-detail-copy">
        <span className="eyebrow">{kana.script} · {kana.group}</span>
        <h3><span lang="ja">{character}</span>{state.preferences.showRomaji && <span>{kana.romaji}</span>}</h3>
        <p>{asset ? `${asset.strokes.length} goresan. Perhatikan nomor dan titik mulai sebelum mencoba.` : error ? "Panduan gagal dimuat. Coba tutup lalu buka kembali." : "Menyiapkan panduan goresan…"}</p>
        <button className="text-button" onClick={() => speak(character)}><Icon name="sound" size={18} />Dengarkan bunyi</button>
        <label className="checkbox-label"><input type="checkbox" checked={arrows} onChange={event => setArrows(event.target.checked)} /><span>Tampilkan panah arah</span></label>
        {example && <div className="kana-example"><span className="eyebrow">Dalam sebuah kata</span><strong lang="ja">{example.word}</strong>{state.preferences.showRomaji && <span>{example.reading}</span>}<p>{example.meaning}</p><AudioButton text={example.word} label="Dengarkan contoh kata"/></div>}
        <button className="primary-button" onClick={onWriting}>Coba tulis sendiri<Icon name="pen" size={18} /></button>
        <p className="asset-credit">Panduan goresan: AnimCJK. Variasi tulisan tangan dapat berbeda dari contoh.</p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CAFE_WORDS } from "@/lib/scenes";
import { useLearning } from "./learning-store";
import { Icon } from "./icon";

export function LearningScene({ saveWord }: { saveWord: (id: string) => Promise<void> }) {
  const { state, speak } = useLearning();
  const [selected, setSelected] = useState(0);
  const [part, setPart] = useState<number | null>(null);
  const word = CAFE_WORDS[selected];

  function selectWord(index: number) {
    setSelected(index);
    setPart(null);
  }

  return (
    <section className="learning-scene" aria-label="Belajar melalui gambar">
      <div className="scene-visual">
        <div className="scene-picture">
          <img src="/images/morning-cafe.webp" alt="Ilustrasi kedai Jepang: air di atas meja, kucing di dekat jendela, buku terbuka, dan semangkuk nasi." width="1400" height="933" fetchPriority="high" />
          {CAFE_WORDS.map((item, index) => <button key={item.id} className={`scene-hotspot ${selected === index ? "selected" : ""}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }} aria-label={`Pelajari ${item.meaning.toLowerCase()}`} aria-pressed={selected === index} onClick={() => selectWord(index)}>{index + 1}</button>)}
          <span className="scene-image-note">Ilustrasi pembelajaran</span>
        </div>
        <div className="scene-word-tabs" aria-label="Benda dalam gambar">
          {CAFE_WORDS.map((item, index) => <button key={item.id} aria-pressed={selected === index} onClick={() => selectWord(index)}>
            <span>{index + 1}</span><span lang="ja">{item.japanese}</span><span>{item.meaning.split(" /")[0]}</span>
          </button>)}
        </div>
      </div>
      <div className="scene-content">
        <div className="scene-heading"><span className="eyebrow">日常 · bahasa sehari-hari</span><h2>Pagi di kedai kecil.</h2><p>Ketuk benda. Kenali katanya.<br />Lalu pahami cara memakainya.</p></div>
        <div className="scene-word-detail" key={word.id}>
          <div className="scene-word-title"><ruby lang="ja">{word.japanese}<rt>{word.reading}</rt></ruby><button className="icon-button" aria-label={`Dengarkan kata ${word.meaning.toLowerCase()}`} onClick={() => speak(word.reading)}><Icon name="sound" /></button></div>
          <p className="scene-word-meaning">{state.preferences.showRomaji && <span>{word.romaji}</span>}{word.meaning}</p>
          <div className="scene-sentence" aria-label="Pecahan kalimat">
            {word.parts.map((item, index) => <button key={item.text} lang="ja" aria-pressed={part === index} onClick={() => setPart(part === index ? null : index)}>{item.text}</button>)}<span lang="ja">。</span>
          </div>
          {state.preferences.showRomaji && <p className="scene-reading">{word.sentenceReading}</p>}
          <p className="scene-translation">{word.translation}</p>
          <div className="scene-explanation" aria-live="polite">{part !== null ? word.parts[part].explanation : "Ketuk potongan kalimat untuk melihat arti kata dan fungsi partikelnya."}</div>
          <div className="scene-actions"><button className="primary-button" onClick={() => saveWord(word.id)}>
            <Icon name={state.savedWordIds.includes(word.id) ? "check" : "plus"} size={17} />{state.savedWordIds.includes(word.id) ? "Ada di koleksi" : "Simpan kata"}
          </button><button className="icon-button" aria-label="Dengarkan kalimat" onClick={() => speak(word.sentence)}><Icon name="sound" /></button></div>
        </div>
      </div>
    </section>
  );
}

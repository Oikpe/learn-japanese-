"use client";

import { useState, type FormEvent } from "react";
import { KANA } from "@/lib/content";
import { WRITING_PROMPTS, writingCharacters } from "@/lib/writing-prompts";
import { lineCells } from "@/lib/writing-lines";
import type { WritingAttempt } from "@/lib/types";
import { useLearning } from "./learning-store";
import { KanaGuide } from "./kana-guide";
import { Icon } from "./icon";

type PracticePageProps = {
  openWriting: (character: string) => void;
  openAttempt: (attempt: WritingAttempt) => void;
  openKana: () => void;
};

export function PracticePage({ openWriting, openAttempt, openKana }: PracticePageProps) {
  const { state } = useLearning();
  const [category, setCategory] = useState<"word" | "sentence" | "passage">("passage");
  const [customText, setCustomText] = useState("");
  const [validation, setValidation] = useState("");
  const kana = KANA.find(candidate => candidate.character === state.lastCharacter) ?? KANA[0];

  function openCustom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const characters = writingCharacters(customText);
    if (!characters.length || characters.length > 80) {
      setValidation("Isi 1–80 karakter Jepang. Spasi tidak memakai kotak.");
      return;
    }
    if (characters.some(character => !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々。、！？]/u.test(character))) {
      setValidation("Gunakan kana, kanji, atau tanda baca Jepang untuk isi buku tulis.");
      return;
    }
    setValidation("");
    openWriting(characters.join(""));
  }

  return (
    <>
      <div className="page-heading">
        <div><h1>Menulis</h1><p>Tulis satu huruf atau satu paragraf, lalu periksa huruf yang terbaca dari tintamu.</p></div>
      </div>
      <section className="section-block prompt-section">
        <div className="section-heading"><h2>Buku tulis</h2>
          <div className="segmented" aria-label="Jenis latihan tulisan">
            <button aria-pressed={category === "passage"} onClick={() => setCategory("passage")}>Paragraf</button>
            <button aria-pressed={category === "word"} onClick={() => setCategory("word")}>Kata</button>
            <button aria-pressed={category === "sentence"} onClick={() => setCategory("sentence")}>Kalimat</button>
          </div>
        </div>
        <div className="writing-prompts">
          {WRITING_PROMPTS.filter(prompt => prompt.category === category).map((prompt, index) => (
            <button key={prompt.text} className="writing-prompt" onClick={() => openWriting(prompt.text)}>
              <span className="prompt-number">{String(index + 1).padStart(2, "0")}</span>
              <span><strong lang="ja">{prompt.text}</strong><span>{prompt.reading}</span><span>{prompt.meaning}</span></span>
              <span className="prompt-length">{writingCharacters(prompt.text).length} karakter<Icon name="chevron" size={18} /></span>
            </button>
          ))}
        </div>
        <form className="custom-writing-form" onSubmit={openCustom}>
          <label htmlFor="custom-writing">Tulis beberapa kalimatmu sendiri</label>
          <p>Hingga 80 karakter Jepang, termasuk tanda baca. Pilih kotak huruf atau kertas bergaris setelah membuka buku tulis.</p>
          <div><textarea id="custom-writing" lang="ja" placeholder="例：わたしは学生です" value={customText} maxLength={160} onChange={event => setCustomText(event.target.value)} rows={4} />
            <button className="secondary-button" type="submit">Buka buku tulis</button></div>
          {validation && <p role="alert">{validation}</p>}
        </form>
      </section>
      <section className="practice-start">
        <div>
          <h2>Latihan <span lang="ja">{kana.character}</span></h2>
          <p>Lihat urutan goresan di samping, lalu coba tulis sendiri. Panduan ini membandingkan bentuk dan urutan goresan.</p>
          <div className="practice-start-actions">
            <button className="primary-button" onClick={() => openWriting(kana.character)}>Latih {kana.romaji}<Icon name="pen" size={18} /></button>
            <button className="text-button" onClick={openKana}>Pilih huruf lain</button>
          </div>
        </div>
        <div className="practice-guide"><KanaGuide character={kana.character} showArrows /><span>{kana.romaji} / {kana.script}</span></div>
      </section>
      <section className="section-block">
        <div className="section-heading"><h2>Halaman latihanmu</h2><span>{state.writing.length} percobaan tersimpan</span></div>
        {state.writing.length ? <div className="writing-history">
          {state.writing.slice().reverse().map(attempt => (
            <button className="writing-history-card" key={attempt.id} onClick={() => openAttempt(attempt)}>
              <WritingPreview attempt={attempt} />
              <div><strong lang="ja">{attempt.character}</strong><span>{new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(new Date(attempt.createdAt))}</span></div>
              <span className="history-mode">{attempt.lines ? `${attempt.lines.filter(line => line.length).length}/${attempt.lines.length} baris terisi` : attempt.cells ? `${attempt.cells.filter(cell => cell.strokes.length).length}/${attempt.cells.length} kotak terisi` : `${attempt.strokes.length} goresan`} · {attempt.mode === "trace" ? "Jiplak" : attempt.mode === "copy" ? "Salin" : "Dari ingatan"}</span>
            </button>
          ))}
        </div> : <div className="history-empty"><Icon name="pen" size={30} /><h3>Belum ada halaman tersimpan.</h3><p>Pilih kata atau kalimat di atas. Kamu boleh berhenti di tengah dan melanjutkannya nanti.</p></div>}
      </section>
    </>
  );
}

export function WritingPreview({ attempt }: { attempt: WritingAttempt }) {
  const cells = attempt.lines ? lineCells(writingCharacters(attempt.character), attempt.lines).slice(0, 10) :
    (attempt.cells ?? [{ character: attempt.character, strokes: attempt.strokes }]).slice(0, 6);
  const columns = attempt.lines ? Math.min(5, cells.length) : cells.length === 1 ? 1 : 3;
  const rows = Math.ceil(cells.length / columns);
  return (
    <svg viewBox={`0 0 ${columns * 100} ${rows * 100}`} role="img" className="writing-preview" aria-label={`Tulisan tersimpan ${attempt.character}`}>
      {cells.map((cell, cellIndex) => <g key={cellIndex} transform={`translate(${cellIndex % columns * 100}, ${Math.floor(cellIndex / columns) * 100})`}>
        <path d="M50 0v100M0 50h100" stroke="var(--line)" strokeDasharray="3 3" fill="none" />
        {cell.strokes.map((stroke, index) => stroke.length > 1 ? <polyline key={index} points={stroke.map(point => `${point.x * 100},${point.y * 100}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /> : stroke.length === 1 ? <circle key={index} cx={stroke[0].x * 100} cy={stroke[0].y * 100} r="1" fill="currentColor" /> : null)}
      </g>)}
    </svg>
  );
}

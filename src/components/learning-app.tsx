"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { KANA, LESSONS, WORDS } from "@/lib/content";
import { addActivity, getDueReviews } from "@/lib/learning";
import { createId } from "@/lib/id";
import { WRITING_PROMPTS } from "@/lib/writing-prompts";
import type { Page, WritingAttempt } from "@/lib/types";
import { LearningProvider, useLearning } from "./learning-store";
import { Icon } from "./icon";
import { Dialog } from "./dialog";
import { TodayPage } from "./today-page";
import { LearnPage } from "./learn-page";
import { ReviewPage } from "./review-page";
import { LibraryPage } from "./library-page";
import { PracticePage } from "./practice-page";
import { LessonDialog } from "./lesson-dialog";
import { SettingsDialog } from "./settings-dialog";
import { KanaDetails } from "./kana-details";
import { ProgressDetails } from "./progress-details";
import { SourceCredits } from "./source-credits";
import { CorpusProvider } from "./corpus-provider";
const VideoPage = dynamic(() => import("./video-page").then(module => module.VideoPage), { loading: () => <p className="loading-message">Memuat ruang video…</p> });
const TestBankPage = dynamic(() => import("./test-bank-page").then(module => module.TestBankPage), { loading: () => <p className="loading-message">Memuat bank latihan…</p> });
const RoadmapPage = dynamic(() => import("./roadmap-page").then(module => module.RoadmapPage), { loading: () => <p className="loading-message">Memuat roadmap…</p> });

const WritingPad = dynamic(() => import("./writing-pad").then(module => module.WritingPad), {
  loading: () => <p className="loading-message">Menyiapkan ruang tulis…</p>,
});
const NAVIGATION = [
  { id: "today", title: "Hari ini", icon: "home" },
  { id: "learn", title: "Belajar", icon: "book" },
  { id: "roadmap", title: "Roadmap", icon: "roadmap" },
  { id: "video", title: "Video", icon: "video" },
  { id: "tests", title: "Bank latihan", icon: "test" },
  { id: "review", title: "Review", icon: "repeat" },
  { id: "practice", title: "Praktik", icon: "pen" },
  { id: "library", title: "Pustaka", icon: "library" },
] as const;
type Modal =
  | { kind: "kana"; character: string }
  | { kind: "writing"; character: string; attempt?: WritingAttempt }
  | { kind: "lesson"; id: string }
  | { kind: "settings" | "progress" | "credits" }
  | null;

export function LearningApp() {
  return <LearningProvider><CorpusProvider><AppShell /></CorpusProvider></LearningProvider>;
}

function AppShell() {
  const { state, ready, storageError, update, notify } = useLearning();
  const [page, setPage] = useState<Page>("today");
  const [modal, setModal] = useState<Modal>(null);
  const [writingDirty, setWritingDirty] = useState(false);
  const mediaDirty = useRef(false);
  const courseDirty = useRef(false);
  const writingDirtyRef = useRef(false);
  const currentPage = useRef<Page>("today");
  const onCourseDirtyChange = useCallback((dirty: boolean) => { courseDirty.current = dirty; }, []);
  const onWritingDirtyChange = useCallback((dirty: boolean) => { writingDirtyRef.current = dirty; setWritingDirty(dirty); }, []);
  const dueCount = ready ? getDueReviews(state).length : 0;

  useEffect(() => {
    if (!writingDirty) return;
    const protectWriting = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", protectWriting);
    return () => window.removeEventListener("beforeunload", protectWriting);
  }, [writingDirty]);

  useEffect(() => {
    function readLocation() {
      const next = window.location.hash.slice(1);
      if (next !== "roadmap" && courseDirty.current && !window.confirm("Progres roadmap belum tersimpan. Tinggalkan halaman dan buang perubahan terakhir?")) { window.history.replaceState(null, "", "#roadmap"); return; }
      if (writingDirtyRef.current && !window.confirm("Tulisan belum disimpan. Tinggalkan latihan dan buang perubahan?")) { window.history.replaceState(null, "", `#${currentPage.current}`); return; }
      if (next !== "video" && mediaDirty.current && !window.confirm("Video atau transkrip belum disimpan. Tinggalkan halaman dan buang perubahan?")) { window.history.replaceState(null, "", "#video"); return; }
      currentPage.current = NAVIGATION.some(item => item.id === next) ? next as Page : "today";
      setPage(currentPage.current);
      setModal(null);
    }
    readLocation();
    window.addEventListener("hashchange", readLocation);
    return () => window.removeEventListener("hashchange", readLocation);
  }, []);

  function closeModal() {
    if (writingDirty && !window.confirm("Tulisan belum disimpan. Tutup latihan dan buang perubahan?")) return;
    setModal(null);
  }

  function navigate(next: Page) {
    window.location.hash = next;
    setPage(next);
    setModal(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const openKana = (character: string) => setModal({ kind: "kana", character });
  const openWriting = (character: string, attempt?: WritingAttempt) => setModal({ kind: "writing", character, attempt });
  const openLesson = (id: string) => setModal({ kind: "lesson", id });

  async function saveWord(id: string) {
    if (state.savedWordIds.includes(id)) { notify("Kata ini sudah ada di koleksimu."); return; }
    const word = [...WORDS, ...state.personalWords].find(candidate => candidate.id === id);
    if (!word) return;
    const now = new Date().toISOString();
    const saved = await update(current => current.savedWordIds.includes(id) ? current : addActivity({
      ...current,
      savedWordIds: [...current.savedWordIds, id],
      reviews: { ...current.reviews, [id]: { wordId: id, dueAt: now, interval: 0, repetitions: 0 } },
    }, { id: createId(), title: `Menyimpan kata: ${word.japanese}`, subject: "goi", createdAt: now }));
    if (saved) notify("Kata tersimpan. Kamu bisa mengulanginya di Review.");
  }

  async function saveWriting(attempt: WritingAttempt) {
    const practicedKana = attempt.cells?.slice().reverse().find(cell => cell.strokes.length && KANA.some(kana => kana.character === cell.character));
    const saved = await update(current => current.writing.some(existing => existing.id === attempt.id) ? current : addActivity({
      ...current,
      writing: [...current.writing, attempt],
      lastCharacter: practicedKana?.character ?? (attempt.cells ? current.lastCharacter : attempt.character),
    }, { id: attempt.id, title: `Menulis ${attempt.character}`, subject: "kana", createdAt: attempt.createdAt }));
    if (saved) notify("Tulisan tersimpan di halaman Praktik.");
    return saved;
  }

  const selectedKana = modal && (modal.kind === "kana" || modal.kind === "writing") ? KANA.find(kana => kana.character === modal.character) : undefined;
  const writingTarget = modal?.kind === "writing" ? selectedKana ?? {
    character: modal.character,
    romaji: modal.attempt?.romaji ?? WRITING_PROMPTS.find(prompt => prompt.text === modal.character)?.reading ?? "",
    script: "teks Jepang",
  } : undefined;
  const modalTitle = modal?.kind === "kana" ? "Kenali huruf" : modal?.kind === "writing" ? "Ruang menulis" : modal?.kind === "lesson" ? LESSONS.find(lesson => lesson.id === modal.id)?.title ?? "Materi belajar" : modal?.kind === "settings" ? "Pengaturan belajar" : modal?.kind === "progress" ? "Perjalanan belajarmu" : "Sumber dan atribusi";
  const modalKey = modal?.kind === "kana" || modal?.kind === "writing" ? `${modal.kind}-${modal.character}-${modal.kind === "writing" ? modal.attempt?.id ?? "new" : ""}` : modal?.kind === "lesson" ? modal.id : modal?.kind;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Lewati ke isi utama</a>
      <aside className="sidebar">
        <a className="brand" href="#today" aria-label="LearnJapanese, halaman Hari ini"><span className="brand-japanese" lang="ja">まいにち</span><span className="brand-name">LearnJapanese<span>ruang belajar pribadi</span></span></a>
        <div className="sidebar-rule" /><span className="sidebar-caption">Ruang belajarmu</span>
        <nav aria-label="Navigasi utama">{NAVIGATION.map(item => (
          <a href={`#${item.id}`} className={`nav-item ${page === item.id ? "nav-active" : ""}`} aria-current={page === item.id ? "page" : undefined} key={item.id}>
            <Icon name={item.icon} /><span>{item.title}</span>{item.id === "review" && dueCount > 0 && <span className="nav-count">{dueCount}</span>}
          </a>
        ))}</nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note"><span lang="ja">継続は力なり。</span><p>Langkah kecil yang dijaga,<br />menjadi kemampuan.</p></div>
          <button className="nav-item settings-nav" onClick={() => setModal({ kind: "settings" })}><Icon name="settings" /><span>Pengaturan</span></button>
          <div className="profile-line"><span className="profile-avatar">{state.preferences.name ? state.preferences.name[0].toUpperCase() : "私"}</span><span><strong>{state.preferences.name || "Ruang pribadimu"}</strong><span>Belajar sesuai ritmemu</span></span></div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">Ruang belajar<span>/</span><strong>{NAVIGATION.find(item => item.id === page)?.title}</strong></div>
          <div className="topbar-right"><span className={`storage-indicator ${storageError ? "storage-failed" : ""}`}><span />{storageError ? "Penyimpanan perlu diperiksa" : ready ? "Data di perangkat ini" : "Membuka catatan…"}</span>
            <button className="icon-button mobile-settings" aria-label="Buka pengaturan" onClick={() => setModal({ kind: "settings" })}><Icon name="settings" /></button>
          </div>
        </header>
        <main id="main-content" className="main-content" tabIndex={-1}>
          {storageError && <div className="storage-warning" role="alert"><strong>Data belum dapat disimpan.</strong><p>{storageError}</p><button className="text-button" onClick={() => setModal({ kind: "settings" })}>Buka pengaturan dan cadangan</button></div>}
          {!ready ? <div className="loading-screen"><span lang="ja">あ</span><p>Membuka ruang belajarmu…</p></div> : <>
            {page === "today" && <TodayPage navigate={navigate} openKana={openKana} openLesson={openLesson} openProgress={() => setModal({ kind: "progress" })} saveWord={saveWord} />}
            {page === "learn" && <LearnPage openKana={openKana} openLesson={openLesson} />}
            {page === "review" && <ReviewPage openLibrary={() => navigate("library")} />}
            {page === "practice" && <PracticePage openWriting={openWriting} openAttempt={attempt => openWriting(attempt.character, attempt)} openKana={() => navigate("learn")} />}
            {page === "library" && <LibraryPage saveWord={saveWord} />}
            {page === "video" && <VideoPage onDirtyChange={value => { mediaDirty.current = value; }} />}
            {page === "tests" && <TestBankPage openLesson={openLesson} />}
            {page === "roadmap" && <RoadmapPage openWriting={openWriting} onDirtyChange={onCourseDirtyChange} />}
          </>}
          <footer className="main-footer"><span>Ruang kecil untuk belajar, setiap hari.</span><button onClick={() => setModal({ kind: "credits" })}>Tentang versi awal & sumber</button></footer>
        </main>
      </div>
      <nav className="mobile-nav" aria-label="Navigasi ponsel">{NAVIGATION.map(item => (
        <a href={`#${item.id}`} className={page === item.id ? "active" : ""} aria-current={page === item.id ? "page" : undefined} key={item.id}><Icon name={item.icon} size={21} /><span>{item.title}</span></a>
      ))}</nav>
      {modal && <Dialog key={modalKey} title={modalTitle} wide={modal.kind === "writing" || modal.kind === "kana"} onClose={closeModal}>
        {modal.kind === "kana" && selectedKana && <KanaDetails character={selectedKana.character} onWriting={() => openWriting(selectedKana.character)} onChange={openKana} />}
        {modal.kind === "writing" && writingTarget && <WritingPad kana={writingTarget} initial={modal.attempt} onSave={saveWriting} onDirtyChange={onWritingDirtyChange} />}
        {modal.kind === "lesson" && <LessonDialog lessonId={modal.id} onClose={() => setModal(null)} />}
        {modal.kind === "settings" && <SettingsDialog openCredits={() => setModal({ kind: "credits" })} />}
        {modal.kind === "progress" && <ProgressDetails />}
        {modal.kind === "credits" && <SourceCredits />}
      </Dialog>}
    </div>
  );
}

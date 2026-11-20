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
import { CorpusProvider } from "./corpus-provider";
import { NAVIGATION, MOBILE_PAGES } from "@/lib/navigation";
import { NavigationMenu } from "./navigation-menu";
const LearnPage = dynamic(() => import("./learn-page").then(module => module.LearnPage), { loading: () => <p className="loading-message" role="status">Memuat materi…</p> });
const ReviewPage = dynamic(() => import("./review-page").then(module => module.ReviewPage), { loading: () => <p className="loading-message" role="status">Memuat review…</p> });
const LibraryPage = dynamic(() => import("./library-page").then(module => module.LibraryPage), { loading: () => <p className="loading-message" role="status">Memuat koleksi kata…</p> });
const PracticePage = dynamic(() => import("./practice-page").then(module => module.PracticePage), { loading: () => <p className="loading-message" role="status">Memuat latihan menulis…</p> });
const LessonDialog = dynamic(() => import("./lesson-dialog").then(module => module.LessonDialog), { loading: () => <p className="loading-message" role="status">Memuat pelajaran…</p> });
const SettingsDialog = dynamic(() => import("./settings-dialog").then(module => module.SettingsDialog), { loading: () => <p className="loading-message" role="status">Memuat pengaturan…</p> });
const KanaDetails = dynamic(() => import("./kana-details").then(module => module.KanaDetails), { loading: () => <p className="loading-message" role="status">Memuat panduan huruf…</p> });
const ProgressDetails = dynamic(() => import("./progress-details").then(module => module.ProgressDetails), { loading: () => <p className="loading-message" role="status">Memuat catatan progres…</p> });
const SourceCredits = dynamic(() => import("./source-credits").then(module => module.SourceCredits), { loading: () => <p className="loading-message" role="status">Memuat sumber…</p> });
const ExplorePage = dynamic(() => import("./explore-page").then(module => module.ExplorePage), { loading: () => <p className="loading-message">Menyiapkan pilihan untuk dijelajahi…</p> });
const VideoPage = dynamic(() => import("./video-page").then(module => module.VideoPage), { loading: () => <p className="loading-message">Memuat ruang video…</p> });
const TestBankPage = dynamic(() => import("./test-bank-page").then(module => module.TestBankPage), { loading: () => <p className="loading-message">Memuat bank latihan…</p> });
const RoadmapPage = dynamic(() => import("./roadmap-page").then(module => module.RoadmapPage), { loading: () => <p className="loading-message">Memuat roadmap…</p> });

const WritingPad = dynamic(() => import("./writing-pad").then(module => module.WritingPad), {
  loading: () => <p className="loading-message">Menyiapkan ruang tulis…</p>,
});
type Modal =
  | { kind: "kana"; character: string }
  | { kind: "writing"; character: string; attempt?: WritingAttempt }
  | { kind: "lesson"; id: string }
  | { kind: "settings" | "progress" | "credits" | "navigation" }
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
  const onMediaDirtyChange = useCallback((dirty: boolean) => { mediaDirty.current = dirty; }, []);
  const dueCount = ready ? getDueReviews(state).length : 0;

  useEffect(() => {
    document.title = `${NAVIGATION.find(item => item.id === page)?.title ?? "Belajar"} | LearnJapanese`;
    if (ready) document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [page, ready]);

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
      try { window.localStorage.setItem("learn-japanese-last-page", currentPage.current); } catch {}
      setModal(null);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (!window.location.hash) {
      try { const saved = window.localStorage.getItem("learn-japanese-last-page"); if (NAVIGATION.some(item => item.id === saved)) window.history.replaceState(null, "", `#${saved}`); } catch {}
    }
    readLocation();
    window.addEventListener("hashchange", readLocation);
    return () => window.removeEventListener("hashchange", readLocation);
  }, []);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !document.querySelector("dialog[open]")) {
        event.preventDefault(); setModal({ kind: "navigation" });
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function closeModal() {
    if (writingDirty && !window.confirm("Tulisan belum disimpan. Tutup latihan dan buang perubahan?")) return;
    setModal(null);
  }

  function navigate(next: Page) {
    if (next === page) { setModal(null); return; }
    window.location.hash = next;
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
      lastCharacter: practicedKana?.character ?? (attempt.cells || attempt.lines ? current.lastCharacter : attempt.character),
    }, { id: attempt.id, title: `Menulis ${attempt.character}`, subject: "kana", createdAt: attempt.createdAt }));
    if (saved) notify("Tulisan tersimpan di halaman Menulis.");
    return saved;
  }

  const selectedKana = modal && (modal.kind === "kana" || modal.kind === "writing") ? KANA.find(kana => kana.character === modal.character) : undefined;
  const writingTarget = modal?.kind === "writing" ? selectedKana ?? {
    character: modal.character,
    romaji: modal.attempt?.romaji ?? WRITING_PROMPTS.find(prompt => prompt.text === modal.character)?.reading ?? "",
    script: "teks Jepang",
  } : undefined;
  const modalTitle = modal?.kind === "kana" ? "Kenali huruf" : modal?.kind === "writing" ? "Ruang menulis" : modal?.kind === "lesson" ? LESSONS.find(lesson => lesson.id === modal.id)?.title ?? "Materi belajar" : modal?.kind === "settings" ? "Pengaturan belajar" : modal?.kind === "progress" ? "Catatan progres" : modal?.kind === "navigation" ? "Semua halaman" : "Sumber dan atribusi";
  const modalKey = modal?.kind === "kana" || modal?.kind === "writing" ? `${modal.kind}-${modal.character}-${modal.kind === "writing" ? modal.attempt?.id ?? "new" : ""}` : modal?.kind === "lesson" ? modal.id : modal?.kind;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById("main-content")?.focus(); }}>Lewati ke isi utama</a>
      <aside className="sidebar">
        <a className="brand" href="#today" aria-label="LearnJapanese, halaman Hari ini"><span className="brand-mark" lang="ja" aria-hidden="true">ま</span><span className="brand-name">LearnJapanese</span></a>
        <nav aria-label="Navigasi utama">{[...new Set(NAVIGATION.map(item => item.group))].map(group => <div className="nav-group" key={group}><span className="sidebar-caption">{group}</span>{NAVIGATION.filter(item => item.group === group).map(item => (
          <a href={`#${item.id}`} className={`nav-item ${page === item.id ? "nav-active" : ""}`} aria-current={page === item.id ? "page" : undefined} key={item.id}>
            <span className={`nav-icon nav-icon-${item.id}`}><Icon name={item.icon} /></span><span>{item.title}</span>{item.id === "review" && dueCount > 0 && <span className="nav-count">{dueCount}</span>}
          </a>
        ))}</div>)}</nav>
        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setModal({ kind: "progress" })}><Icon name="chart"/><span>Catatan progres</span></button>
          <button className="nav-item settings-nav" onClick={() => setModal({ kind: "settings" })}><Icon name="settings" /><span>Pengaturan</span></button>
          {state.preferences.name && <div className="profile-line">{state.preferences.name}</div>}
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">{NAVIGATION.find(item => item.id === page)?.title}</div>
          <a className="mobile-brand" href="#today"><span lang="ja" aria-hidden="true">ま</span>LearnJapanese</a>
          <div className="topbar-right"><button className="navigation-search" onClick={() => setModal({ kind: "navigation" })} aria-label="Cari halaman"><Icon name="search" size={17}/><span>Cari halaman</span><kbd>Ctrl K</kbd></button><span className={`storage-indicator ${storageError ? "storage-failed" : ""}`}><span />{storageError ? "Periksa penyimpanan" : ready ? "Tersimpan lokal" : "Memuat…"}</span>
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
            {page === "explore" && <ExplorePage navigate={navigate} />}
            {page === "video" && <VideoPage onDirtyChange={onMediaDirtyChange} />}
            {page === "tests" && <TestBankPage openLesson={openLesson} />}
            {page === "roadmap" && <RoadmapPage openWriting={openWriting} onDirtyChange={onCourseDirtyChange} />}
          </>}
          <footer className="main-footer"><span>LearnJapanese</span><button onClick={() => setModal({ kind: "credits" })}>Sumber & tentang aplikasi</button></footer>
        </main>
      </div>
      <nav className="mobile-nav" aria-label="Navigasi ponsel">{MOBILE_PAGES.map(id => NAVIGATION.find(item => item.id === id)!).map(item => (
        <a href={`#${item.id}`} className={page === item.id ? "active" : ""} aria-label={item.title} aria-current={page === item.id ? "page" : undefined} key={item.id}><Icon name={item.icon} size={22} /><span>{item.id === "roadmap" ? "Jalur" : item.title}</span></a>
      ))}<button className={!MOBILE_PAGES.includes(page) ? "active" : ""} aria-label="Menu lainnya" onClick={() => setModal({ kind: "navigation" })}><Icon name="grid" size={21}/><span>Lainnya</span></button></nav>
      {modal && <Dialog key={modalKey} title={modalTitle} wide={modal.kind === "writing" || modal.kind === "kana"} onClose={closeModal}>
        {modal.kind === "kana" && selectedKana && <KanaDetails character={selectedKana.character} onWriting={() => openWriting(selectedKana.character)} onChange={openKana} />}
        {modal.kind === "writing" && writingTarget && <WritingPad kana={writingTarget} initial={modal.attempt} onSave={saveWriting} onDirtyChange={onWritingDirtyChange} />}
        {modal.kind === "lesson" && <LessonDialog lessonId={modal.id} onClose={() => setModal(null)} />}
        {modal.kind === "settings" && <SettingsDialog openCredits={() => setModal({ kind: "credits" })} />}
        {modal.kind === "progress" && <ProgressDetails />}
        {modal.kind === "credits" && <SourceCredits />}
        {modal.kind === "navigation" && <NavigationMenu page={page} navigate={navigate} openSettings={() => setModal({ kind: "settings" })} openProgress={() => setModal({ kind: "progress" })}/>}
      </Dialog>}
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { LEVELS, loadCorpus, type Level, type Resource } from "@/lib/curriculum";
import { availableWorkbooks, type Workbook } from "@/lib/workbooks";
import { LESSONS } from "@/lib/content";
import { Icon } from "./icon";
import { WorkbookSession } from "./workbook-session";
import { CurriculumBrowser } from "./curriculum-browser";

const SOURCE_NAMES: Record<string, string> = { "jlpt-workbooks": "JLPT resmi", "irodori-starter": "Irodori · Starter", "irodori-elementary1": "Irodori · Elementary 1", "irodori-elementary2": "Irodori · Elementary 2", "jtest-reading": "J.TEST · membaca bulanan", "jtest-monthly": "J.TEST · latihan bulanan", "jtest-sample": "J.TEST · contoh ujian", "jft-basic": "JFT-Basic · contoh interaktif" };
function documentTitle(resource: Resource) {
  const label = resource.name.match(/^N[1-5](V|G|R|L|sheet|answer|script|Q\d+)\./i)?.[1];
  if (label) return ({ V: "Soal kosakata", G: "Soal tata bahasa", R: "Soal membaca", L: "Soal menyimak", sheet: "Lembar jawaban asli", answer: "Kunci jawaban", script: "Naskah menyimak" } as Record<string, string>)[label] ?? "Audio menyimak · " + label;
  return resource.name;
}
export function TestBankPage({ openLesson }: { openLesson: (id: string) => void }) {
  const [tab, setTab] = useState<"workbook" | "practice" | "sources">("workbook");
  const [level, setLevel] = useState<Level>("N5");
  const [selectedBookId, setSelectedBookId] = useState("");
  const [resources, setResources] = useState<Resource[]>([]);
  const [books, setBooks] = useState<Workbook[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [source, setSource] = useState("jtest-reading");
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState(0);
  const [limit, setLimit] = useState(24);
  const [practice, setPractice] = useState("dokkai");
  useEffect(() => {
    try { const selected = window.sessionStorage.getItem("learn-japanese-test-level"); if (LEVELS.includes(selected as Level)) setLevel(selected as Level); window.sessionStorage.removeItem("learn-japanese-test-level"); } catch {}
  }, []);
  useEffect(() => {
    let active = true;
    setLoaded(false); setError("");
    Promise.all([loadCorpus<Resource[]>("resources.json"), loadCorpus<Workbook[]>("workbooks.json")]).then(([sources, workbooks]) => { if (active) { setResources(sources.filter(item => item.available !== false)); setBooks(workbooks); setLoaded(true); setError(""); } }).catch(error => { if (active) setError(error.message); });
    return () => { active = false; };
  }, [retry]);
  const editions = availableWorkbooks(books, level);
  const book = editions.find(item => item.id === selectedBookId) ?? editions[0];
  const selectedResources = resources.filter(item => item.source === "jlpt-workbooks" && item.level === level && item.year === book?.year);
  const sourceResources = resources.filter(item => item.source === source && (!yearFilter || item.year === yearFilter) && item.name.toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="page-heading"><div><h1>Bank latihan</h1><p>Kerjakan workbook resmi atau latihan aplikasi, lalu periksa jawabannya.</p></div></div>
    <div className="subject-tabs" aria-label="Jenis bank latihan"><button aria-pressed={tab === "workbook"} className={tab === "workbook" ? "active" : ""} onClick={() => setTab("workbook")}>Workbook JLPT</button><button aria-pressed={tab === "practice"} className={tab === "practice" ? "active" : ""} onClick={() => setTab("practice")}>Latihan aplikasi</button><button aria-pressed={tab === "sources"} className={tab === "sources" ? "active" : ""} onClick={() => setTab("sources")}>J.TEST, JFT & Irodori</button></div>
    {error && <div className="storage-warning" role="alert">{error}<button className="text-button" onClick={() => setRetry(value => value + 1)}>Coba muat lagi</button></div>}
    {tab !== "sources" && <div className="level-selector" aria-label="Tingkat latihan">{LEVELS.map(item => <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>{item}</button>)}</div>}
    {tab === "workbook" && <>
      <div className="section-heading"><div><span className="eyebrow">JAPAN FOUNDATION / JEES</span><h2>Official Practice Workbook · {level}</h2></div><div className="segmented" aria-label="Edisi workbook">{editions.map(edition => <button key={edition.id} aria-pressed={book?.id === edition.id} onClick={() => setSelectedBookId(edition.id)}>{edition.year}</button>)}</div></div>
      <p className="section-description">Paket resmi menggunakan soal yang dipilih dari ujian sejak revisi 2010. Tahun di atas adalah tahun penerbitan workbook, bukan arsip ujian setiap tahun. Dokumen dan rekaman dibuka dari situs penerbit; lembar jawaban di bawah bisa dinilai langsung.</p>
      {loaded && <p className="source-caption">Koleksi aplikasi untuk {level}: {editions.length} edisi workbook. Latihan aplikasi, J.TEST, JFT-Basic, dan Irodori tersedia pada tab terpisah.</p>}
      <div className="workbook-documents">{selectedResources.filter(item => item.format === "PDF").map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer"><span>{documentTitle(item)}</span><small>PDF ↗</small></a>)}</div>
      <div className="official-audio"><h3>Rekaman menyimak asli</h3>{selectedResources.filter(item => item.format === "Audio").map(item => <a href={item.url} key={item.url} target="_blank" rel="noreferrer"><Icon name="sound" size={17}/>{documentTitle(item)}<span>MP3 ↗</span></a>)}</div>
      {book ? <WorkbookSession key={book.id} book={book}/> : !error && <p className="loading-message" role="status">{loaded ? "Belum ada workbook untuk tingkat ini dalam koleksi aplikasi." : "Menyiapkan lembar jawaban…"}</p>}
      <p className="source-caption"><a href="https://www.jlpt.jp/e/samples/sampleindex.html" target="_blank" rel="noreferrer">Halaman resmi workbook & ketentuan penggunaan ↗</a> · PDF dan rekaman milik penerbit masing-masing. Beberapa bacaan serta audio mengandung karya pihak ketiga.</p>
    </>}
    {tab === "practice" && <>
      <div className="small-tabs" aria-label="Bidang latihan">{[["goi", "Kosakata"], ["kanji", "Kanji"], ["bunpou", "Tata bahasa"], ["dokkai", "Membaca"], ["choukai", "Menyimak"]].map(([id, name]) => <button key={id} aria-pressed={practice === id} onClick={() => setPractice(id)}>{name}</button>)}</div>
      {(practice === "goi" || practice === "kanji") ? <CurriculumBrowser level={level} kind={practice === "goi" ? "vocab" : "kanji"}/> : <><p className="section-description">Latihan buatan aplikasi dengan pembahasan Indonesia. Ketuk kata untuk membuka kamus; audio menyimak menggunakan suara Jepang perangkat.</p>{LESSONS.filter(item => (item.level ?? "N5") === level && item.subject === practice).map(lesson => <button className="lesson-list-item" key={lesson.id} onClick={() => openLesson(lesson.id)}><span className="lesson-status"><Icon name={practice === "choukai" ? "sound" : "book"}/></span><span><strong>{lesson.title}</strong><span>{lesson.description}</span></span><Icon name="chevron" size={17}/></button>)}</>}
    </>}
    {tab === "sources" && <>
      <div className="source-filters">
        <label>Penerbit / seri<select aria-label="Sumber materi" value={source} onChange={event => { setSource(event.target.value); setYearFilter(0); setLimit(24); }}>{Object.entries(SOURCE_NAMES).filter(([id]) => id !== "jlpt-workbooks").map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
        <label>Tahun<select aria-label="Tahun sumber" value={yearFilter} onChange={event => { setYearFilter(Number(event.target.value)); setLimit(24); }}><option value="0">Semua tahun</option>{[...new Set(resources.filter(item => item.source === source && item.year).map(item => item.year))].sort((a, b) => b - a).map(year => <option key={year} value={year}>{year}</option>)}</select></label>
        <label className="search-control">Cari dokumen sumber<span className="search-field"><Icon name="search" size={17}/><input placeholder="Judul atau nomor bab" value={query} onChange={event => { setQuery(event.target.value); setLimit(24); }}/></span></label>
      </div>
      <div className="section-heading"><h2>{SOURCE_NAMES[source]}</h2><span>{sourceResources.length} dokumen / tautan</span></div>
      <p className="section-description">{source.startsWith("jtest") ? "Arsip resmi berisi latihan atau bacaan beserta materi pemeriksaan sesuai berkas penerbit. Tingkat J.TEST memakai pengelompokan sendiri; tidak disamakan otomatis dengan N5–N1." : source === "jft-basic" ? "Contoh interaktif dari Japan Foundation untuk mengenal format JFT-Basic. Terbuka di situs resmi." : "Materi kehidupan sehari-hari level A1–A2 dari Japan Foundation. Halaman sumber menyediakan pilihan bahasa dan unduhan audio lengkap."}</p>
      <div className="source-document-list">{sourceResources.slice(0, limit).map(item => <a href={item.url} key={item.url} target="_blank" rel="noreferrer"><span>{item.name}<small>{item.year || "Tahun terbit tidak dinyatakan"} · {item.format}</small></span><span>Buka ↗</span></a>)}</div>
      {!loaded && !error && <p className="loading-message" role="status">Memuat daftar dokumen sumber…</p>}
      {loaded && !sourceResources.length && !error && <p className="empty-state" role="status">Belum ada dokumen yang cocok dengan filter ini. Coba ubah tahun atau kata pencarian.</p>}
      {sourceResources.length > limit && <button className="secondary-button" onClick={() => setLimit(limit + 24)}>Tampilkan 24 berikutnya</button>}
      {!!sourceResources.length && <p className="source-caption">Dikumpulkan dari <a href={sourceResources[0].sourceUrl} target="_blank" rel="noreferrer">halaman penerbit ↗</a>. Judul dan tautan diindeks; berkas asli tetap di situs sumber. Tahun Irodori menandai seri 2020, bukan tanggal revisi setiap PDF.</p>}
    </>}
  </>;
}

"use client";
import { useEffect, useRef, useState } from "react";
import { editCueText, exportVtt, formatTimestamp, parseSubtitles, type Cue } from "@/lib/subtitles";
import { readMediaSessions, writeMediaSession, deleteMediaSession, type MediaSession } from "@/lib/media-storage";
import { decodeMedia } from "@/lib/audio-decode";
import { createId } from "@/lib/id";
import { JapaneseText } from "./japanese-text";
import { useLearning } from "./learning-store";
import { Icon } from "./icon";
import { useCueClock } from "./use-cue-clock";
import { CueTimingEditor } from "./cue-timing-editor";
const EMPTY_CUES: Cue[] = [];

export function VideoPage({ onDirtyChange }: { onDirtyChange?: (value: boolean) => void }) {
  const { notify, state, update } = useLearning();
  const [session, setSession] = useState<MediaSession | null>(null);
  const [sessions, setSessions] = useState<MediaSession[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sessionsError, setSessionsError] = useState("");
  const [sessionsRetry, setSessionsRetry] = useState(0);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [model, setModel] = useState("onnx-community/whisper-base");
  const [loop, setLoop] = useState<number | null>(null);
  const [autoscroll, setAutoscroll] = useState(true);
  const [editing, setEditing] = useState<number | null>(null);
  const [dirty, setDirty] = useState(false);
  const [storageBusy, setStorageBusy] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showTranslations, setShowTranslations] = useState(true);
  const currentSession = useRef(session);
  currentSession.current = session;
  const video = useRef<HTMLVideoElement>(null);
  const worker = useRef<Worker | null>(null);
  const generation = useRef(0);
  const activeRef = useRef<HTMLLIElement>(null);
  const active = useCueClock(video, session?.cues ?? EMPTY_CUES, session?.offset ?? 0, loop, source);
  const activeCue = session?.cues[active];
  const nextCue = active >= 0 ? (active + 1 < (session?.cues.length ?? 0) ? active + 1 : -1) : (session?.cues.findIndex(cue => cue.start + session.offset > (video.current?.currentTime ?? 0)) ?? -1);
  const previousCue = active >= 0 ? active - 1 : (session?.cues.findLastIndex(cue => cue.end + session.offset <= (video.current?.currentTime ?? 0)) ?? -1);
  useEffect(() => { onDirtyChange?.(dirty); return () => onDirtyChange?.(false); }, [dirty, onDirtyChange]);

  useEffect(() => {
    let active = true;
    setSessionsLoading(true); setSessionsError("");
    readMediaSessions().then(items => { if (active) setSessions(items); })
      .catch(error => { if (active) setSessionsError(error.message); })
      .finally(() => { if (active) setSessionsLoading(false); });
    return () => { active = false; };
  }, [sessionsRetry]);
  useEffect(() => {
    return () => { generation.current++; worker.current?.terminate(); };
  }, []);
  useEffect(() => {
    if (!session) { setSource(""); return; }
    const url = URL.createObjectURL(session.file); setSource(url);
    return () => URL.revokeObjectURL(url);
  }, [session?.file]);
  useEffect(() => {
    if (autoscroll && activeRef.current) {
      const element = activeRef.current, parent = element.parentElement;
      if (parent) parent.scrollTo({ top: element.offsetTop - parent.offsetTop - 12, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }, [active, autoscroll]);
  useEffect(() => {
    if (!dirty) return;
    const protect = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", protect);
    return () => window.removeEventListener("beforeunload", protect);
  }, [dirty]);
  function cancel() { generation.current++; worker.current?.terminate(); worker.current = null; setBusy(false); setStatus("Proses dibatalkan. Video dan subtitle sebelumnya tetap tersedia."); setProgress(null); }
  function chooseSession(next: MediaSession) {
    if (dirty && !window.confirm("Transkrip belum disimpan. Ganti video dan buang perubahan?")) return false;
    cancel(); setSession(next); setLoop(null); setEditing(null); setDirty(false); setError(""); setStatus("");
    return true;
  }
  async function persist(next: MediaSession) {
    setStorageBusy(true); setError("");
    try { await writeMediaSession(next); setSessions(await readMediaSessions()); if (currentSession.current === next) setDirty(false); notify("Video dan transkrip tersimpan di perangkat ini."); }
    catch (error) { setDirty(true); setError(error instanceof Error ? error.message : "Penyimpanan gagal."); }
    finally { setStorageBusy(false); }
  }
  async function transcribe() {
    if (!session || busy) return;
    const run = ++generation.current;
    setBusy(true); setError(""); setProgress(null); setStatus("Membaca audio dari video…");
    const snapshot = session;
    try {
      const { audio, duration } = await decodeMedia(snapshot.file);
      if (run !== generation.current) return;
      setStatus("Mengunduh model bahasa. Unduhan pertama dapat memerlukan beberapa menit…");
      const instance = new Worker(new URL("../workers/transcribe.ts", import.meta.url), { type: "module" });
      worker.current = instance;
      instance.onerror = () => { if (run !== generation.current) return; setError("Mesin transkripsi gagal dimuat. Periksa koneksi atau impor subtitle SRT/VTT."); setBusy(false); instance.terminate(); };
      instance.onmessage = async (event: MessageEvent) => {
        if (run !== generation.current) return;
        const data = event.data;
        if (data.type === "download") {
          if (typeof data.progress.progress === "number") setProgress(Math.round(data.progress.progress));
          setStatus("Mengunduh model: " + (data.progress.file ?? "menyiapkan berkas") + ". Video tetap di perangkat.");
        } else if (data.type === "processing") { setStatus("Mengenali percakapan Jepang. Biarkan halaman terbuka sampai selesai…"); setProgress(null); }
        else if (data.type === "error") { setError("Transkripsi gagal: " + data.message); setBusy(false); instance.terminate(); }
        else if (data.type === "complete") {
          const chunks = data.result.chunks as { text: string; timestamp: [number, number | null] }[] | undefined;
          const cues = (chunks ?? []).filter(chunk => chunk.text.trim()).map((chunk, i): Cue => ({ id: "asr-" + i, start: Math.max(0, chunk.timestamp[0] ?? 0), end: Math.min(duration, chunk.timestamp[1] ?? duration), text: chunk.text.trim() })).filter(cue => cue.end > cue.start);
          if (!cues.length) { setError("Tidak ada percakapan yang berhasil dikenali. Coba klip dengan suara lebih jelas atau impor subtitle."); setBusy(false); instance.terminate(); return; }
          const next = { ...snapshot, cues, offset: 0 }; setSession(next); setDirty(true); setLoop(null); setEditing(null);
          setBusy(false); setStatus("Transkrip selesai: " + cues.length + " bagian. Periksa dan koreksi kata serta waktunya bila perlu."); instance.terminate();
          await persist(next);
        }
      };
      instance.postMessage({ audio, model }, [audio.buffer]);
    } catch (error) {
      if (run !== generation.current) return;
      setBusy(false); setError(error instanceof Error ? error.message : "Audio gagal diproses.");
    }
  }
  function seek(index: number, repeat = false) {
    if (!video.current || !session) return;
    video.current.currentTime = Math.max(0, session.cues[index].start + session.offset + .01);
    setLoop(repeat ? index : null);
    video.current.play().catch(() => setError("Tekan tombol putar pada video untuk mulai mendengar."));
  }
  function download() {
    if (!session) return;
    const url = URL.createObjectURL(new Blob([exportVtt(session.cues, session.offset)], { type: "text/vtt;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = session.name.replace(/\.[^.]+$/, "") + ".vtt"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <>
    <div className="page-heading"><div><h1>Video</h1><p>Putar video atau audio sendiri, ikuti transkrip, lalu simpan kosakata yang ingin diulang.</p></div><a className="quiet-button" href="#explore"><Icon name="compass" size={17}/>Cari inspirasi tontonan</a></div>
    <div className="video-import">
      <label className="upload-control"><Icon name="plus" size={18}/><span>{session ? "Ganti video / audio" : "Pilih video / audio"}</span><input type="file" aria-label="Unggah video atau audio" accept="video/mp4,video/webm,audio/*" disabled={busy || storageBusy} onChange={event => {
        const file = event.target.files?.[0]; event.target.value = ""; if (!file) return;
        if (file.size > 250 * 1024 * 1024) { setError("Berkas maksimal 250 MB. Potong video untuk pemrosesan lokal."); return; }
        if (chooseSession({ id: createId(), name: file.name, file, cues: [], offset: 0, createdAt: new Date().toISOString() })) setDirty(true);
      }}/></label>
      <label className={"upload-control " + (!session ? "upload-disabled" : "")}><Icon name="book" size={18}/><span>Impor subtitle SRT / VTT</span><input type="file" aria-label="Impor subtitle" accept=".srt,.vtt,text/vtt" disabled={!session || busy || storageBusy} onChange={async event => {
        const file = event.target.files?.[0]; event.target.value = ""; if (!file || !session) return;
        try { const cues = parseSubtitles(await file.text()); const next = { ...session, cues, offset: 0 }; setSession(next); setDirty(true); setLoop(null); setEditing(null); setError(""); await persist(next); }
        catch (error) { setError(error instanceof Error ? error.message : "Subtitle gagal dibaca."); }
      }}/></label>
      <span className="field-hint">MP4 / WebM / audio · maks. 250 MB</span>
    </div>
    {error && <div className="storage-warning" role="alert">{error}</div>}
    {session ? <>
      <div className="video-workspace" onClickCapture={event => { if (event.target instanceof Element && event.target.closest(".word-token, .audio-button")) video.current?.pause(); }}>
        <section className="video-viewer"><video ref={video} src={source || undefined} controls playsInline preload="metadata" aria-label="Pemutar materi video" onLoadedMetadata={event => { event.currentTarget.playbackRate = playbackRate; }} onError={() => setError("Format video tidak dapat diputar. Coba MP4 H.264/AAC atau WebM.")}/>
          <div className="video-caption"><span className="eyebrow">{session.name}</span>{activeCue ? <><JapaneseText key={activeCue.id} text={activeCue.text}/>{showTranslations && !activeCue.translationNeedsReview && activeCue.translation && <p>{activeCue.translation}</p>}</> : <p>{session.cues.length ? "Subtitle muncul sesuai waktu percakapan." : "Proses percakapan atau impor subtitle untuk mulai belajar."}</p>}</div>
          {!!session.cues.length && <div className="studio-shortcuts" aria-label="Navigasi percakapan"><button className="quiet-button" disabled={previousCue < 0} onClick={() => seek(previousCue)}><Icon name="back" size={16}/>Sebelumnya</button><button className="quiet-button" disabled={active < 0} aria-pressed={loop !== null} onClick={() => loop !== null ? setLoop(null) : seek(active, true)}><Icon name="repeat" size={16}/>{loop !== null ? "Berhenti mengulang" : "Ulang kalimat"}</button><button className="quiet-button" disabled={nextCue < 0} onClick={() => seek(nextCue)}>Berikutnya<Icon name="arrow" size={16}/></button></div>}
          <div className="playback-controls"><label>Kecepatan<select aria-label="Kecepatan video" value={String(playbackRate)} onChange={event => { const rate = Number(event.target.value); setPlaybackRate(rate); if (video.current) video.current.playbackRate = rate; }}><option value="0.5">0,5×</option><option value="0.75">0,75×</option><option value="1">1×</option><option value="1.25">1,25×</option></select></label><label>Geser subtitle (detik)<input type="number" aria-label="Offset subtitle" min="-120" max="120" step=".1" disabled={busy} value={session.offset} onChange={event => { const offset = Number(event.target.value); if (Number.isFinite(offset)) { setSession({ ...session, offset: Math.max(-120, Math.min(120, offset)) }); setDirty(true); } }}/></label>{loop !== null && <button className="text-button" onClick={() => setLoop(null)}>Hentikan ulang kalimat</button>}</div>
          <label className="checkbox-label video-romaji-toggle"><input type="checkbox" checked={state.preferences.showRomaji} onChange={event => { const showRomaji = event.target.checked; void update(current => ({ ...current, preferences: { ...current.preferences, showRomaji } })); }}/>Tampilkan romaji</label>
          <label className="checkbox-label"><input type="checkbox" checked={showTranslations} onChange={event => setShowTranslations(event.target.checked)}/>Tampilkan terjemahan pribadi</label>
          <p className="field-hint">Tambahkan arti Indonesia lewat Koreksi pada transkrip. Terjemahan disimpan bersama video di perangkat; unduhan VTT berisi teks Jepang.</p>
          <p className="field-hint">Offset positif membuat subtitle lebih lambat; negatif membuatnya lebih awal. Jika hanya satu bagian meleset, buka Koreksi pada bagian itu. VTT yang diunduh menyertakan koreksi waktu dan offset. Impor subtitle atau transkripsi baru mengatur offset kembali ke nol.</p>
          <details className="transcript-explainer"><summary>Cara kerja transkrip, romaji & sinkronisasi</summary><p>Whisper membuat teks dan perkiraan waktu per potongan ucapan. Sorotan mengikuti potongan aktif; belum menunjukkan posisi setiap kata di dalamnya. Ubah batas mulai/selesai jika waktunya meleset.</p><p>Untuk video rekaman, hasil diproses sekali lalu diputar mengikuti jam video. Ini bukan transkripsi siaran langsung. Pemrosesan berjalan di perangkat tanpa biaya API; unduhan, memori, dan waktu komputasi tetap diperlukan.</p><p>Romaji otomatis memakai kamus bacaan lokal, dimuat saat diperlukan (sekitar 18 MB). Nama dan bacaan yang ambigu bisa keliru. Tombol speaker membaca ulang teks dengan suara sintetis; tombol putar/ulang memakai suara asli video.</p></details>
          <div className="transcription-controls"><label>Model transkripsi<select disabled={busy} aria-label="Model transkripsi" value={model} onChange={event => setModel(event.target.value)}><option value="onnx-community/whisper-tiny">Tiny · lebih ringan</option><option value="onnx-community/whisper-base">Base · model lokal lebih besar</option></select></label><button className="primary-button" disabled={busy || storageBusy} onClick={() => { if (session.cues.length && !window.confirm("Ganti subtitle saat ini dengan hasil transkripsi baru?")) return; void transcribe(); }}><Icon name="sound" size={17}/>{session.cues.length ? "Transkripsi ulang" : "Proses percakapan Jepang"}</button>{busy && <button className="quiet-button" onClick={cancel}>Batalkan proses</button>}</div>
          <p className="field-hint">Transkripsi lokal maksimal 15 menit. Model diunduh saat pertama dipakai dan dapat memakai ratusan MB. Kecepatan dan ketepatan bergantung pada perangkat serta kejernihan audio; hasil bisa diedit. Video tidak dikirim ke server.</p>
          {status && <div role="status" className="processing-status">{status}{progress !== null && <progress max="100" value={progress} aria-label="Unduhan model"/>}</div>}
        </section>
        <section className="transcript-panel" aria-label="Transkrip video"><div className="section-heading"><h2>Transkrip <span className="level-tag">{session.cues.length}</span></h2><label className="checkbox-label"><input type="checkbox" checked={autoscroll} onChange={event => setAutoscroll(event.target.checked)}/>Ikuti video</label></div>
          {session.cues.length ? <ol className="transcript-list">{session.cues.map((cue, i) => <li key={cue.id} ref={i === active ? activeRef : undefined} className={i === active ? "cue-active" : ""} aria-current={i === active ? "true" : undefined}><div className="cue-controls"><button className="cue-timestamp" onClick={() => seek(i)} aria-label={"Putar bagian " + (i + 1)}>{formatTimestamp(cue.start + session.offset).slice(3, 12)}–{formatTimestamp(cue.end + session.offset).slice(3, 12)}</button><button className="icon-button" aria-label={"Ulangi bagian " + (i + 1)} aria-pressed={loop === i} onClick={() => loop === i ? setLoop(null) : seek(i, true)}><Icon name="repeat" size={15}/></button><button className="text-button" onClick={() => { video.current?.pause(); setEditing(editing === i ? null : i); }}>{editing === i ? "Tutup editor" : "Koreksi"}</button></div>{editing === i ? <><label className="cue-editor">Teks Jepang<textarea aria-label="Koreksi teks subtitle" maxLength={2000} value={cue.text} onChange={event => { setSession({ ...session, cues: session.cues.map((item, j) => j === i ? editCueText(item, event.target.value) : item) }); setDirty(true); }}/></label>{cue.translationNeedsReview && <p role="status">Teks Jepang berubah. Periksa kembali terjemahannya sebelum ditampilkan.</p>}<label className="cue-editor">Terjemahan pribadi (opsional)<textarea aria-label="Terjemahan subtitle" maxLength={2000} value={cue.translation ?? ""} placeholder="Tulis arti kalimat dalam bahasa Indonesia…" onChange={event => { setSession({ ...session, cues: session.cues.map((item, j) => j === i ? { ...item, translation: event.target.value, translationNeedsReview: false } : item) }); setDirty(true); }}/></label><CueTimingEditor key={`${cue.id}-${cue.start}-${cue.end}`} cue={cue} previous={session.cues[i - 1]} next={session.cues[i + 1]} offset={session.offset} getPosition={() => video.current?.currentTime ?? 0} duration={() => video.current?.duration ?? NaN} onApply={(start, end) => { setSession({ ...session, cues: session.cues.map((item, j) => j === i ? { ...item, start, end } : item) }); setDirty(true); notify("Waktu diterapkan. Simpan video & transkrip untuk menyimpannya."); }}/></> : <><JapaneseText text={cue.text} compact/>{showTranslations && !cue.translationNeedsReview && cue.translation && <p className="cue-translation">{cue.translation}</p>}</>}</li>)}</ol> : <div className="transcript-empty"><span lang="ja">話</span><p>Belum ada transkrip.</p><p>Impor subtitle yang sudah ada, atau proses audio video dengan model Jepang.</p></div>}
          <div className="transcript-actions"><button className="secondary-button" disabled={!dirty || busy || storageBusy} onClick={() => persist(session)}>{storageBusy ? "Menyimpan…" : dirty ? "Simpan video & transkrip" : "Tersimpan"}</button><button className="text-button" disabled={!session.cues.length} onClick={download}>Unduh VTT Jepang<Icon name="download" size={15}/></button></div>
        </section>
      </div>
    </> : <div className="video-empty"><h2>Buka klip untuk mulai menyimak</h2><p>Pilih video atau audio lewat tombol di atas. Jika sudah punya subtitle, impor SRT atau VTT agar bisa langsung mengikuti percakapannya.</p><p>Tanpa subtitle, kamu dapat menjalankan transkripsi lokal setelah klip dibuka. Teks dan waktunya bisa dikoreksi sebelum disimpan.</p><a className="text-button" href="#explore">Cari sumber video dan audio</a></div>}
    <section className="saved-media"><div className="section-heading"><h2>Video tersimpan</h2><span>Di perangkat ini · video terpisah dari backup progres</span></div>
      {sessionsLoading && <p role="status">Memuat video tersimpan…</p>}
      {sessionsError && <div className="storage-warning" role="alert"><p>{sessionsError}</p><button className="text-button" onClick={() => setSessionsRetry(value => value + 1)}>Muat ulang video tersimpan</button></div>}
      {!sessionsLoading && !sessionsError && !sessions.length && <p className="field-hint">Belum ada video tersimpan. Setelah membuka klip, pilih Simpan video & transkrip untuk melanjutkannya nanti.</p>}
      {sessions.map(item => <div className="saved-media-row" key={item.id}><button disabled={busy || storageBusy} onClick={() => chooseSession(item)}><Icon name="video" size={19}/><span>{item.name}<small>{item.cues.length} bagian · {(item.file.size / 1024 / 1024).toFixed(1)} MB</small></span></button><button className="icon-button" aria-label={"Hapus video " + item.name} disabled={busy || storageBusy} onClick={async () => { if (!window.confirm("Hapus video dan transkrip tersimpan ini dari perangkat?")) return; try { await deleteMediaSession(item.id); setSessions(await readMediaSessions()); if (session?.id === item.id) { setSession(null); setDirty(false); } } catch (error) { setError(error instanceof Error ? error.message : "Gagal menghapus video."); } }}><Icon name="trash" size={17}/></button></div>)}</section>
  </>;
}


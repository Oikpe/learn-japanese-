"use client";
import { useState } from "react";
import { DISCOVERY_RESOURCES, MEDIA_KINDS, type MediaKind } from "@/lib/discovery";
import type { Page } from "@/lib/types";
import { Icon } from "./icon";
import { useLearning } from "./learning-store";

export function ExplorePage({ navigate }: { navigate: (page: Page) => void }) {
  const { state, update, notify } = useLearning();
  const [kind, setKind] = useState<MediaKind | "all">("all");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [pending, setPending] = useState<string[]>([]);
  const saved = state.savedResourceIds ?? [];
  const visible = DISCOVERY_RESOURCES.filter(item =>
    (kind === "all" || kind === item.kind) && (!savedOnly || saved.includes(item.id)) &&
    `${item.title} ${item.provider} ${item.description}`.toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id").trim())
  );

  async function toggleSave(id: string) {
    setPending(current => [...current, id]);
    const wasSaved = saved.includes(id);
    const success = await update(current => ({
      ...current,
      savedResourceIds: current.savedResourceIds?.includes(id)
        ? current.savedResourceIds.filter(value => value !== id)
        : [...current.savedResourceIds ?? [], id],
    }));
    setPending(current => current.filter(value => value !== id));
    if (success) notify(wasSaved ? "Sumber dihapus dari simpanan." : "Sumber disimpan.");
  }

  return <div className="explore-page">
    <div className="page-heading">
      <div><h1>Jelajah</h1><p>Bacaan, anime, dan video dari penyedia materi bahasa Jepang. Simpan sumber yang ingin kamu buka lagi.</p></div>
      <button className={`secondary-button saved-filter ${savedOnly ? "is-active" : ""}`} aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>
        <Icon name="bookmark" size={18}/>Tersimpan <span>{saved.length}</span>
      </button>
    </div>
    <div className="discovery-toolbar">
      <div className="discovery-filters" aria-label="Jenis media">{MEDIA_KINDS.map(item =>
        <button aria-pressed={kind === item.id} key={item.id} onClick={() => setKind(item.id)}>{item.label}</button>
      )}</div>
      <label className="search-control">Cari sumber media<span className="search-field"><Icon name="search" size={18}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Judul atau penyedia"/></span></label>
    </div>
    <p className="discovery-count" role="status">{visible.length} sumber · tautan dibuka di tab baru</p>
    <div className="discovery-grid">{visible.map(item => <article className="discovery-card" key={item.id}>
      <div className="resource-heading">
        <div><p className="resource-meta">{item.provider} · {item.access}</p><h2>{item.title}</h2></div>
        <button className="resource-save icon-button" aria-label={`${saved.includes(item.id) ? "Hapus simpanan" : "Simpan"} ${item.title}`} aria-pressed={saved.includes(item.id)} disabled={pending.includes(item.id)} onClick={() => toggleSave(item.id)}>
          <Icon name={saved.includes(item.id) ? "check" : "bookmark"} size={20}/>
        </button>
      </div>
      <p>{item.description}</p><span className="resource-level">{item.level}</span>
      <a href={item.url} target="_blank" rel="noreferrer" className="resource-link">{item.action}<Icon name="external" size={16}/><span className="sr-only"> (tab baru)</span></a>
    </article>)}</div>
    {!visible.length && <div className="large-empty-state">
      <h2>{savedOnly ? "Tidak ada simpanan yang cocok" : "Sumber tidak ditemukan"}</h2>
      <p>{savedOnly ? "Coba hapus filter, atau simpan sumber lewat tombol penanda di samping judulnya." : "Coba judul, penyedia, atau jenis media lain."}</p>
      <button className="secondary-button" onClick={() => { setQuery(""); setKind("all"); setSavedOnly(false); }}>Lihat semua pilihan</button>
    </div>}
    <p className="source-caption">Tingkat Tadoku, JF, dan skor jpdb memakai ukuran berbeda. Simpanan sumber ikut cadangan progresmu.</p>
    <aside className="explore-video"><div><h2>Belajar dari video sendiri</h2><p>Buka video lokal beserta subtitle untuk mengulang percakapan dan menyimpan kosakatanya.</p></div><button className="secondary-button" onClick={() => navigate("video")}><Icon name="video"/>Buka video</button></aside>
  </div>;
}

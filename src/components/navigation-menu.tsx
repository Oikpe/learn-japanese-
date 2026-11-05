"use client";
import { useState } from "react";
import { NAVIGATION } from "@/lib/navigation";
import type { Page } from "@/lib/types";
import { Icon } from "./icon";

export function NavigationMenu({ page, navigate, openSettings, openProgress }: { page: Page; navigate: (page: Page) => void; openSettings: () => void; openProgress: () => void }) {
  const [query, setQuery] = useState("");
  const matches = NAVIGATION.filter(item => `${item.title} ${item.description}`.toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id").trim()));
  return <div className="navigation-menu">
    <label className="search-control">Cari halaman<span className="search-field"><Icon name="search"/><input autoFocus placeholder="Misalnya: kanji atau video" value={query} onChange={event => setQuery(event.target.value)}/></span></label>
    <div className="navigation-results">{matches.map(item => <button key={item.id} className={page === item.id ? "selected" : ""} onClick={() => navigate(item.id)}><span className={`nav-icon nav-icon-${item.id}`}><Icon name={item.icon}/></span><span><strong>{item.title}</strong><small>{item.description}</small></span><Icon name="chevron" size={17}/></button>)}</div>
    {!matches.length && <p className="empty-state">Halaman belum ditemukan. Coba “belajar”, “video”, atau “kata”.</p>}
    <div className="navigation-utilities"><button className="quiet-button" onClick={openProgress}><Icon name="chart"/>Catatan progres</button><button className="quiet-button" onClick={openSettings}><Icon name="settings"/>Pengaturan</button></div>
  </div>;
}

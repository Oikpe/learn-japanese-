export type IconName = "home" | "book" | "repeat" | "pen" | "library" | "settings" | "arrow" | "chevron" | "close" | "check" | "sound" | "play" | "undo" | "redo" | "trash" | "plus" | "search" | "download" | "clock" | "leaf" | "grid" | "eye" | "select" | "video" | "test" | "roadmap" | "compass" | "bookmark" | "spark" | "chart" | "more" | "external" | "headphones" | "pause" | "back" | "sun";

const paths: Record<IconName, React.ReactNode> = {
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z" fill="currentColor"/></>,
  bookmark: <path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>,
  spark: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/><path d="M20 2v4m-2-2h4"/></>,
  chart: <><path d="M3 20h18"/><rect x="4" y="11" width="3" height="6" rx=".7" fill="currentColor" stroke="none"/><rect x="10" y="4" width="4" height="13" rx=".7" fill="currentColor" stroke="none"/><rect x="17" y="8" width="3" height="9" rx=".7" fill="currentColor" stroke="none"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  external: <><path d="M14 3h7v7m0-7L11 13M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6"/></>,
  headphones: <><path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/></>,
  pause: <><path d="M8 5v14M16 5v14"/></>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  roadmap: <><circle cx="5" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="19" r="2" fill="currentColor"/><path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7"/></>,
  video: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></>,
  test: <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9Z" fill="currentColor"/><path d="m9 12 2 2 4-4M9 17h6"/></>,
  home: <path d="m3 10 9-8 9 8v11h-6v-7H9v7H3Z"/>,
  book: <><path d="M12 5C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1ZM12 5v15"/><path d="M6 8h3m6 0h3M6 12h3m6 0h3"/></>,
  repeat: <><path d="M19 8a7 7 0 0 0-12-3L4 8m1 8a7 7 0 0 0 12 3l3-3"/><path d="M3 3v6h6Zm18 18v-6h-6Z" fill="currentColor" stroke="none"/></>,
  pen: <><path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15ZM5 15l4 4"/><path d="M3 22h18"/></>,
  library: <><rect x="3" y="4" width="5" height="16" rx="1"/><path d="M11 4v16m5-15 4-1 3 15-4 1ZM3 8h5M3 16h5"/></>,
  settings: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="var(--paper, white)"/><circle cx="15" cy="17" r="3" fill="var(--paper, white)"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  chevron: <path d="m9 5 7 7-7 7"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  sound: <><path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,
  play: <path d="m7 4 14 8-14 8Z"/>,
  undo: <><path d="M4 8h10a6 6 0 0 1 0 12H9M4 8l5-5M4 8l5 5"/></>,
  redo: <><path d="M20 8H10a6 6 0 0 0 0 12h5m5-12-5-5m5 5-5 5"/></>,
  trash: <><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></>,
  plus: <path d="M12 4v16M4 12h16"/>,
  search: <><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,
  leaf: <><path d="M20 3C6 1 1 12 7 17s15 0 13-14ZM5 21 16 9"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  select: <path d="m5 3 13 10-7 1-3 7Z"/>,
};

export function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>{paths[name]}</svg>;
}

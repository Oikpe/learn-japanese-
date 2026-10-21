type IconName = "home" | "book" | "repeat" | "pen" | "library" | "settings" | "arrow" | "chevron" | "close" | "check" | "sound" | "play" | "undo" | "redo" | "trash" | "plus" | "search" | "download" | "clock" | "leaf" | "grid" | "eye" | "select" | "video" | "test" | "roadmap";

const paths: Record<IconName, React.ReactNode> = {
  roadmap: <><circle cx="6" cy="5" r="2"/><circle cx="20" cy="21" r="2"/><path d="M8 5h8a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h9"/></>,
  video: <><rect x="3" y="5" width="15" height="16" rx="1"/><path d="m18 10 6-4v14l-6-4M8 9l6 4-6 4Z"/></>,
  test: <><rect x="5" y="4" width="16" height="19" rx="1"/><path d="M9 2h8v4H9Zm0 9h8m-8 5h8m-8 4h4"/></>,
  home: <><path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/></>,
  book: <><path d="M12 6C9 4 6 4 3 5v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v15"/></>,
  repeat: <><path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/></>,
  pen: <><path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15Z"/><path d="m5 15 4 4"/></>,
  library: <><path d="M3 4h4v16H3Zm7 0h4v16h-4Zm7 1 3-1 4 15-3 1Z"/></>,
  settings: <><path d="m9 3-1 3-3 1 1 3-2 2 2 2-1 3 3 1 1 3h6l1-3 3-1-1-3 2-2-2-2 1-3-3-1-1-3Z"/><circle cx="12" cy="12" r="3"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  chevron: <path d="m9 5 7 7-7 7"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  sound: <><path d="M3 9h4l5-4v14l-5-4H3Zm13-2a7 7 0 0 1 0 10m3-13a11 11 0 0 1 0 16"/></>,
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
  return <svg width={size} height={size} viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="round" aria-hidden="true" className={className}>{paths[name]}</svg>;
}

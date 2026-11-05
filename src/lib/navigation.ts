import type { Page } from "./types";

export const NAVIGATION = [
  { id: "today", title: "Hari ini", icon: "home", description: "Lanjutkan bab dan pilih latihan", group: "Belajar" },
  { id: "roadmap", title: "Jalur belajar", icon: "roadmap", description: "Pelajari bab berurutan, lalu kerjakan latihannya", group: "Belajar" },
  { id: "learn", title: "Materi", icon: "book", description: "Referensi kana, kanji, kosakata, dan tata bahasa N5–N1", group: "Belajar" },
  { id: "review", title: "Review", icon: "repeat", description: "Ulangi kata dari koleksi dengan flashcard", group: "Belajar" },
  { id: "explore", title: "Jelajah", icon: "compass", description: "Temukan video, anime, manga, dan bacaan", group: "Temukan & praktikkan" },
  { id: "video", title: "Video", icon: "video", description: "Studio video pribadi dan transkrip interaktif", group: "Temukan & praktikkan" },
  { id: "practice", title: "Menulis", icon: "pen", description: "Panduan goresan dan latihan menulis kana", group: "Temukan & praktikkan" },
  { id: "tests", title: "Bank latihan", icon: "test", description: "Latihan JLPT dan workbook sumber resmi", group: "Temukan & praktikkan" },
  { id: "library", title: "Koleksi kata", icon: "library", description: "Cari dan ulangi kosakata yang kamu simpan", group: "Temukan & praktikkan" },
] as const satisfies readonly { id: Page; title: string; icon: string; description: string; group: string }[];

export const MOBILE_PAGES: readonly Page[] = ["today", "roadmap", "learn", "review"];

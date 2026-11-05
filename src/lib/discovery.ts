export type MediaKind = "video" | "manga" | "reading" | "anime";
export type DiscoveryResource = {
  id: string; title: string; provider: string; kind: MediaKind; description: string;
  url: string; level: string; access: string; glyph: string; tone: string; action: string;
};

// Editorial links, checked 2026-10-26. These are source collections, not a mirrored media catalog.
export const DISCOVERY_RESOURCES: readonly DiscoveryResource[] = [
  { id: "erin-videos", title: "Sehari-hari bersama Erin", provider: "The Japan Foundation", kind: "video", description: "Percakapan dan situasi sehari-hari lewat seri video Erin. Pilih pelajaran di situs resminya.", url: "https://www.erin.jpf.go.jp/en/", level: "Untuk mulai menyimak", access: "Gratis", glyph: "話", tone: "sky", action: "Lihat video" },
  { id: "anime-manga-jpf", title: "Bahasa di balik manga", provider: "Japanese in Anime & Manga", kind: "manga", description: "Jelajahi bahasa karakter dan ungkapan khas anime serta manga dalam situs belajar interaktif.", url: "https://anime-manga.jp/", level: "Belajar lewat konteks", access: "Gratis", glyph: "漫", tone: "rose", action: "Jelajahi manga" },
  { id: "tadoku-books", title: "Satu cerita, sedikit demi sedikit", provider: "NPO Tadoku", kind: "reading", description: "Bacaan bergambar dengan tingkat Start–5. Pilih cerita ringan dan baca tanpa harus memahami setiap kata.", url: "https://tadoku.org/japanese/free-books/", level: "Start–5 versi Tadoku", access: "Gratis", glyph: "読", tone: "mint", action: "Pilih bacaan" },
  { id: "jpdb-anime", title: "Temukan anime berikutnya", provider: "jpdb", kind: "anime", description: "Bandingkan anime berdasarkan kesulitan bahasa dan jelajahi deck kosakatanya sebelum menonton.", url: "https://jpdb.io/anime-difficulty-list", level: "Kesulitan versi jpdb", access: "Indeks & deck", glyph: "映", tone: "violet", action: "Lihat daftar anime" },
  { id: "jpdb-novels", title: "Mulai dari novel yang tepat", provider: "jpdb", kind: "reading", description: "Cari novel melalui indeks kesulitan dan statistik kosakata. Buku dibaca melalui penyedia masing-masing.", url: "https://jpdb.io/novel-difficulty-list", level: "Kesulitan versi jpdb", access: "Indeks & deck", glyph: "本", tone: "sand", action: "Lihat daftar novel" },
  { id: "jpdb-live-action", title: "Jepang dalam percakapan nyata", provider: "jpdb", kind: "video", description: "Daftar film dan serial live action untuk menyiapkan kosakata. Halaman ini berisi indeks, bukan pemutar.", url: "https://jpdb.io/live-action-difficulty-list", level: "Kesulitan versi jpdb", access: "Indeks & deck", glyph: "声", tone: "sky", action: "Lihat daftar tayangan" },
  { id: "satori-stories", title: "Baca, dengar, pahami ceritanya", provider: "Satori Reader", kind: "reading", description: "Cerita dengan audio, arti kata sesuai konteks, dan penjelasan kalimat di platform Satori Reader.", url: "https://www.satorireader.com/", level: "Pilih tingkat di penyedia", access: "Sampel & berlangganan", glyph: "物", tone: "violet", action: "Jelajahi cerita" },
  { id: "irodori-audio", title: "Bekal untuk hidup di Jepang", provider: "The Japan Foundation · Irodori", kind: "video", description: "Materi keseharian dan audio untuk berlatih menyimak. Mulai dari paket Starter dan ikuti kegiatan komunikatifnya.", url: "https://www.irodori.jpf.go.jp/en/starter/pdf.html", level: "Starter · JF A1", access: "Audio & PDF gratis", glyph: "聴", tone: "mint", action: "Buka audio & materi" },
];

export const MEDIA_KINDS = [
  { id: "all", label: "Semua", icon: "compass" },
  { id: "video", label: "Video & audio", icon: "headphones" },
  { id: "anime", label: "Anime", icon: "video" },
  { id: "manga", label: "Manga", icon: "book" },
  { id: "reading", label: "Bacaan", icon: "library" },
] as const;

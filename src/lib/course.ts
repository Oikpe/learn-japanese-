import { FOUNDATION_CHAPTERS } from "./course-foundation.ts";
import { INTRO_CHAPTERS } from "./course-intro.ts";
import { CONTEXT_CHAPTERS } from "./course-context.ts";
import { enrichChapter, TE_CHAPTER } from "./course-enrichment.ts";
import { enrichDailyActions } from "./course-daily-enrichment.ts";
import { NAI_CHAPTER } from "./course-negative.ts";
import { TA_CHAPTER } from "./course-past.ts";
import { supportN5Contexts } from "./course-n5-context-support.ts";
import { teachContextPattern } from "./course-advanced-contexts.ts";
import type { CourseChapter, CourseModule } from "./course-types.ts";
import type { StageId } from "./roadmap.ts";

export const COURSE_MODULES: CourseModule[] = [
  { id: "foundation-hiragana", stage: "foundation", title: "01 / Membaca hiragana", description: "Dari satu bunyi menjadi kata pendek.", prerequisite: "Mulai di sini jika belum mengenal kana.", chapterIds: ["foundation-hira-vowels-k", "foundation-hira-s-t-n", "foundation-hira-h-m-y", "foundation-hira-r-w-n"] },
  { id: "foundation-sounds", stage: "foundation", title: "02 / Membedakan bunyi", description: "Tanda bunyi, kana kecil, dan panjang-pendek.", prerequisite: "Kenali hiragana dasar dari modul sebelumnya.", chapterIds: ["foundation-hira-voiced", "foundation-hira-small-long"] },
  { id: "foundation-katakana", stage: "foundation", title: "03 / Membaca katakana", description: "Bentuk baru untuk bunyi yang sudah dikenal.", prerequisite: "Pahami ketukan dan perubahan bunyi kana.", chapterIds: ["foundation-kata-a-n", "foundation-kata-h-n", "foundation-kata-marks"] },
  { id: "n5-first-sentences", stage: "N5", title: "01 / Kalimat pertama", description: "Diri sendiri, kegiatan, dan waktu.", prerequisite: "Kana dasar; bantuan bacaan tetap tersedia.", chapterIds: ["n5-introductions", "n5-daily-actions", "n5-time-numbers"] },
  { id: "n5-connect", stage: "N5", title: "02 / Bentuk kata kerja", description: "Bentuk て, ない, dan た.", prerequisite: "Pelajari kegiatan, partikel dan waktu di modul Kalimat pertama. Ikuti urutan て → ない → た.", chapterIds: ["n5-te-form", "n5-nai-form", "n5-ta-form"] },
  { id: "n5-daily-life", stage: "N5", title: "03 / Membaca situasi sehari-hari", description: "Terapkan pola dalam jadwal, makanan, belanja, tempat dan cerita.", prerequisite: "Kalimat nomina, partikel, waktu dan bentuk kata kerja dari dua modul sebelumnya. Sifat, keberadaan dan ajakan dijelaskan sebelum latihan terkait.", chapterIds: ["n5-library", "n5-lunch", "n5-shopping", "n5-station", "n5-weekend"] },
  { id: "n4-instructions", stage: "N4", title: "01 / Kebiasaan dan instruksi", description: "Dua kegiatan, larangan, dan tenggat.", prerequisite: "Kalimat dasar N5; bab-bab ini memperkenalkan pola terkait bentuk ます, ない, dan て dalam konteks.", chapterIds: ["n4-hobby", "n4-medicine", "n4-recycling"] },
  { id: "n4-plans", stage: "N4", title: "02 / Mengurus perubahan rencana", description: "Menjelaskan penyebab dan meminta bantuan.", prerequisite: "Pahami instruksi dan urutan kegiatan dari modul sebelumnya.", chapterIds: ["n4-train", "n4-reservation"] },
  { id: "n3-information", stage: "N3", title: "01 / Mengikuti informasi dan syarat", description: "Aturan, pengecualian, dan penanganan masalah.", prerequisite: "Nyaman membaca teks pendek dan alasan sederhana pada N4.", chapterIds: ["n3-remote", "n3-museum", "n3-delivery"] },
  { id: "n3-connections", stage: "N3", title: "02 / Menghubungkan manfaat dan keputusan", description: "Tambahan informasi serta keputusan dari sumber lain.", prerequisite: "Bedakan aturan dan detail pendukung dalam modul pertama N3.", chapterIds: ["n3-volunteer", "n3-forecast"] },
  { id: "n2-evidence", stage: "N2", title: "01 / Memeriksa alasan dan bukti", description: "Kompromi kebijakan, perubahan, dan batas angka.", prerequisite: "Bisa merangkum gagasan utama teks N3.", chapterIds: ["n2-transport", "n2-repair", "n2-survey"] },
  { id: "n2-positions", stage: "N2", title: "02 / Menilai syarat dan sudut pandang", description: "Apa yang diperlukan dan siapa yang terdampak.", prerequisite: "Ikuti hubungan sebab, konsesi, dan batasan pada modul pertama N2.", chapterIds: ["n2-training", "n2-tourism"] },
  { id: "n1-concepts", stage: "N1", title: "01 / Menafsirkan konsep dan kritik", description: "Tujuan, definisi, dan kesimpulan yang terlalu cepat.", prerequisite: "Mampu menjelaskan posisi penulis dan bukti pada teks N2.", chapterIds: ["n1-metrics", "n1-archive", "n1-consensus"] },
  { id: "n1-nuance", stage: "N1", title: "02 / Membaca syarat yang tersirat", description: "Akurasi penjelasan dan hambatan yang tidak langsung terlihat.", prerequisite: "Bisa membedakan tesis, contoh, dan definisi pada modul pertama N1.", chapterIds: ["n1-expertise", "n1-public-space"] },
];
const chapters = [...FOUNDATION_CHAPTERS, ...INTRO_CHAPTERS, ...CONTEXT_CHAPTERS, TE_CHAPTER, NAI_CHAPTER, TA_CHAPTER].map(enrichChapter).map(enrichDailyActions).map(supportN5Contexts).map(teachContextPattern);
export const COURSE_CHAPTERS: CourseChapter[] = COURSE_MODULES.flatMap(module => module.chapterIds.map(id => {
  const chapter = chapters.find(item => item.id === id);
  if (!chapter) throw new Error(`Missing course chapter: ${id}`);
  return { ...chapter, moduleId: module.id };
}));
export const chaptersForStage = (stage: StageId) => COURSE_CHAPTERS.filter(chapter => chapter.stage === stage);
export const COURSE_SOURCES = [
  { title: "Irodori · tujuan komunikasi dan belajar dalam konteks", url: "https://www.irodori.jpf.go.jp/en/about.html", use: "Dasar pendekatan: belajar untuk melakukan kegiatan, dengan kata dan pola yang mendukungnya." },
  { title: "Irodori Starter · susunan topik pemula", url: "https://www.irodori.jpf.go.jp/en/starter/pdf.html", use: "Rujukan pengurutan topik awal seperti perkenalan, makanan, tempat, dan kegiatan harian." },
  { title: "JLPT · gambaran kemampuan N5–N1", url: "https://www.jlpt.jp/e/about/levelsummary.html", use: "Arah latihan pemahaman bahasa per tingkat. Bukan daftar resmi seluruh kosakata atau tata bahasa." },
];

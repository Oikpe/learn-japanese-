import type { LearningState, Subject } from "./types.ts";
import type { Level } from "./curriculum.ts";

export type StageId = "foundation" | Level;
export type RoadmapStage = { id: StageId; title: string; aim: string; focus: string; checkpoints: string[]; subject: Subject };
export const ROADMAP: RoadmapStage[] = [
  { id: "foundation", title: "Bunyikan dan baca kana", aim: "Baca hiragana dan katakana sederhana, lalu perkenalkan dirimu.", focus: "Bunyi panjang, っ kecil, dan gabungan seperti きゃ. Latih bunyi bersama bentuknya.", checkpoints: ["Saya membaca kana dasar tanpa romaji.", "Saya membedakan bunyi panjang dan konsonan rangkap.", "Saya memperkenalkan diri dalam tiga kalimat."], subject: "kana" },
  { id: "N5", title: "Bertahan dalam percakapan sehari-hari", aim: "Pahami kalimat dasar tentang diri, waktu, tempat, dan kebutuhan sederhana.", focus: "です・ます, partikel は・が・を・に・で, angka, waktu, dan kata kerja sehari-hari.", checkpoints: ["Saya bertanya lokasi, waktu, dan harga.", "Saya memahami inti percakapan pendek yang diucapkan perlahan.", "Saya membaca pengumuman sederhana dan memeriksa kesalahan latihan."], subject: "goi" },
  { id: "N4", title: "Ceritakan kegiatan dan rencana", aim: "Ikuti percakapan sehari-hari dan baca teks pendek tentang hal yang dekat denganmu.", focus: "Bentuk て, bentuk biasa, pengalaman, izin, kewajiban, serta alasan sederhana.", checkpoints: ["Saya menceritakan pengalaman dan rencana.", "Saya mengikuti instruksi sederhana tanpa menerjemahkan setiap kata.", "Saya menjelaskan alasan jawaban latihan membaca dan menyimak."], subject: "bunpou" },
  { id: "N3", title: "Hubungkan kalimat dan maksud", aim: "Temukan inti, urutan kejadian, serta hubungan sebab-akibat dalam teks sehari-hari.", focus: "Penghubung, parafrasa, perbedaan ragam formal dan santai, serta dugaan makna dari konteks.", checkpoints: ["Saya merangkum isi bacaan dengan kata sendiri.", "Saya mengenali perubahan topik dan alasan pembicara.", "Saya memahami klip pendek lalu memeriksa ulang dengan transkrip."], subject: "dokkai" },
  { id: "N2", title: "Bandingkan argumen dan informasi", aim: "Pahami gagasan utama artikel, pengumuman kerja, dan percakapan dengan kecepatan alami.", focus: "Kolokasi, hubungan antarparagraf, keigo dalam konteks, dan informasi tersirat.", checkpoints: ["Saya membedakan pendapat, fakta, serta contoh pendukung.", "Saya menangkap keputusan akhir dalam percakapan.", "Saya meninjau hasil workbook dan mengelompokkan penyebab salah."], subject: "choukai" },
  { id: "N1", title: "Baca nuansa, ikuti penalaran", aim: "Ikuti teks dan percakapan kompleks dengan memperhatikan struktur, sikap, dan nuansa.", focus: "Abstraksi, register, argumen yang berlapis, dan makna yang tidak disebutkan secara langsung.", checkpoints: ["Saya menjelaskan sikap penulis beserta bukti dari teks.", "Saya merangkum argumen kompleks tanpa mengubah maksudnya.", "Saya membandingkan ungkapan yang mirip dan menjelaskan batas penggunaannya."], subject: "dokkai" },
];
export const ROADMAP_SOURCES = [
  { name: "JLPT · gambaran kemampuan N5–N1", url: "https://www.jlpt.jp/e/about/levelsummary.html" },
  { name: "Irodori · tujuan Can-do dan latihan mandiri", url: "https://www.irodori.jpf.go.jp/en/faq.html" },
  { name: "Marugoto · belajar bahasa untuk berkomunikasi", url: "https://marugoto.jpf.go.jp/en/teacher/feature/" },
];
export function checkpointId(stage: StageId, index: number) { return `${stage}-${index}`; }
export function studyMinutes(minutes: number) {
  const total = Math.max(5, Math.round(minutes));
  const review = Math.max(1, Math.round(total * .25)), input = Math.max(1, Math.round(total * .4));
  return { total, review, input, output: total - review - input };
}
export function roadmapEvidence(state: LearningState, level: StageId) {
  if (level === "foundation") {
    const kana = new Set(state.writing.flatMap(attempt => attempt.cells ? attempt.cells.filter(cell => cell.strokes.length).map(cell => cell.character) : attempt.strokes.length ? [attempt.character] : []).filter(character => /^[\u3041-\u3096\u30a1-\u30fa]$/u.test(character)));
    return `${kana.size} kana pernah ditulis`;
  }
  const completed = state.completedLessons.filter(id => id.startsWith(`${level}-`)).length;
  const exams = (state.examAttempts ?? []).filter(attempt => attempt.workbookId.toLowerCase().includes(level.toLowerCase()) && attempt.submittedAt).length;
  return `${completed} latihan konteks selesai · ${exams} workbook dikumpulkan`;
}

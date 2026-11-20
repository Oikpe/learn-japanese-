export type CourseReference = { id: string; title: string; creator: string; url: string; rights: string; licenseUrl?: string; use: string; checkedAt: string };

function yokubi(id: string, lesson: number, title: string, use: string): CourseReference {
  return { id, title: `Yokubi · ${title}`, creator: "Morgawr dan kontributor Yokubi", url: `https://yoku.bi/Section1/Part1/Lesson${lesson}.html`, rights: "Sumber: CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", use: `${use} Penjelasan Indonesia, contoh, dialog, dan soal disusun untuk aplikasi; tanpa menyalin kutipan media pihak ketiga.`, checkedAt: "2026-10-25" };
}

export const COURSE_REFERENCES: CourseReference[] = [
  { id: "irodori-starter-grammar", title: "Irodori Starter · topik dan catatan tata bahasa", creator: "The Japan Foundation", url: "https://www.irodori.jpf.go.jp/en/starter/pdf.html", rights: "Rujukan eksternal; tidak menyalin buku atau latihan.", use: "Rujukan konsep tempat, sifat, ajakan, waktu dan kegiatan. Penjelasan Indonesia serta contoh aplikasi ditulis sendiri.", checkedAt: "2026-11-14" },
  yokubi("yokubi-negative", 7, "Negated verbs", "Rujukan pembentukan negatif ichidan/godan dan akhiran う → わない."),
  yokubi("yokubi-past", 9, "Past verbs", "Rujukan perubahan bunyi pada lampau positif kata kerja."),
  yokubi("yokubi-polite", 17, "Basic politeness and ます form", "Rujukan pasangan ragam biasa/sopan dan empat akhir kata kerja."),
  yokubi("yokubi-direction", 6, "Particles に, へ, and から", "Rujukan arah, tujuan, dan waktu kegiatan dengan に/へ."),
  yokubi("yokubi-place", 13, "The で particle, では and じゃ", "Rujukan で untuk tempat kegiatan dan sarana."),
  yokubi("yokubi-irregular", 16, "Irregular and する verbs", "Rujukan perubahan する dan 来る serta gabungan kata dengan する."),
  yokubi("yokubi-existence", 18, "Existence with いる and ある", "Rujukan pasangan negatif ある → ない dan いる → いない."),
  yokubi("yokubi-negative-past", 8, "い-adjectives · negative past verbs", "Rujukan perubahan ない → なかった; bab adjektiva lengkap belum disertakan."),
  { id: "imabi-kana", title: "IMABI · Kana III: Orthography", creator: "IMABI", url: "https://imabi.org/kana-iii-orthography%E3%80%80%E4%BB%AE%E5%90%8D%E9%81%A3%E3%81%84/", rights: "Rujukan eksternal; izin reproduksi terbuka belum terverifikasi.", use: "Pendalaman ejaan vokal panjang dan っ. Uraian, contoh kegiatan, dan soal aplikasi disusun sendiri; halaman sumber tidak diterjemahkan atau diimpor.", checkedAt: "2026-10-25" },
  { id: "imabi-copula", title: "IMABI · Copular Sentences II", creator: "IMABI", url: "https://imabi.org/copular-sentences-ii%E3%80%80%E3%82%B3%E3%83%94%E3%83%A5%E3%83%A9%E6%96%87%EF%BC%88%E4%B8%81%E5%AF%A7%E4%BD%93%EF%BC%89/", rights: "Rujukan eksternal; izin reproduksi terbuka belum terverifikasi.", use: "Pendalaman kalimat nomina sopan. Penjelasan Indonesia dan dialog aplikasi disusun sendiri, bukan terjemahan halaman sumber.", checkedAt: "2026-10-25" },
  { id: "yokubi-verbs", title: "Yokubi · Verbs", creator: "Morgawr dan kontributor Yokubi", url: "https://yoku.bi/Section1/Part1/Lesson4.html", rights: "Sumber: CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", use: "Rujukan kelompok kata kerja. Penjelasan dirancang ulang dalam bahasa Indonesia; contoh dan latihan dibuat untuk aplikasi, tanpa kutipan media pihak ketiga.", checkedAt: "2026-10-25" },
  { id: "yokubi-te", title: "Yokubi · The て form", creator: "Morgawr dan kontributor Yokubi", url: "https://yoku.bi/Section1/Part1/Lesson10.html", rights: "Sumber: CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", use: "Rujukan fungsi penghubung dan pengecualian 行く. Urutan pengajaran dan contoh dibuat ulang; soal tidak diambil dari sumber.", checkedAt: "2026-10-25" },
  { id: "yokubi-requests", title: "Yokubi · Requests with てください", creator: "Morgawr dan kontributor Yokubi", url: "https://yoku.bi/Section1/Part1/Lesson12.html", rights: "Sumber: CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", use: "Rujukan fungsi permintaan. Dialog, pembahasan, dan latihan Indonesia dibuat khusus untuk aplikasi.", checkedAt: "2026-10-25" },
];

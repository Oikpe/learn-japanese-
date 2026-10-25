import type { CourseChapter, StudyStep } from "./course-types.ts";
import { DAILY_PRACTICE } from "./course-questions-daily.ts";

export const VERB_EDITION = { revision: "2026-10-25.2", author: "LearnJapanese · draf berbantuan AI", note: "Uraian Indonesia, contoh, dialog, dan soal disusun untuk aplikasi dengan rujukan konsep di bawah. Belum ditinjau pengajar bahasa Jepang." };

const detail: StudyStep = {
  id: "daily-workshop-v1", kind: "study", subject: "bunpou", title: "Bengkel rutinitas: kegiatan, tempat, dan waktu",
  sourceIds: ["yokubi-polite", "yokubi-direction", "yokubi-place"],
  body: ["Tujuan bagian ini adalah menceritakan satu hari secara jelas: melakukan apa, di mana, dan kapan. Mulai dari satu kegiatan, lalu tambahkan informasi yang diperlukan. Tidak semua kalimat harus menyebut saya jika orang yang dibicarakan sudah jelas.", "Pelajari pasangan kata bersama: 本を読みます (membaca buku), 家で勉強します (belajar di rumah), 学校へ行きます (pergi ke sekolah). Partikel menunjukkan hubungan kata dengan kegiatan, bukan hiasan yang bebas ditukar."],
  words: [
    { japanese: "起きます", reading: "おきます", meaning: "bangun · bentuk kamus 起きる (ichidan)" },
    { japanese: "読みます", reading: "よみます", meaning: "membaca · bentuk kamus 読む (godan)" },
    { japanese: "勉強します", reading: "べんきょうします", meaning: "belajar · bentuk kamus 勉強する" },
    { japanese: "家", reading: "いえ", meaning: "rumah" },
    { japanese: "図書館", reading: "としょかん", meaning: "perpustakaan" },
    { japanese: "毎朝", reading: "まいあさ", meaning: "setiap pagi" },
    { japanese: "朝ご飯", reading: "あさごはん", meaning: "sarapan" },
    { japanese: "昼ご飯", reading: "ひるごはん", meaning: "makan siang" },
  ],
  sections: [
    { title: "1. Beri setiap informasi tugasnya", body: ["Pola awal yang mudah: waktu + tempat kegiatan + objek + kata kerja. Ini urutan latihan, bukan satu-satunya urutan sah. Pilih partikelnya dari fungsi informasi itu.", "を dibaca o; へ sebagai partikel dibaca e. Untuk tujuan dengan 行きます, に juga dapat dipakai. Jangan membuat aturan bahwa に selalu untuk jam atau bahwa hanya へ yang boleh menunjukkan tujuan."], table: { headers: ["Fungsi", "Pola", "Contoh"], rows: [
      ["Objek kegiatan", "benda + を", "本を読みます · membaca buku"],
      ["Arah/tujuan", "tempat + へ / に", "学校へ行きます · pergi ke sekolah"],
      ["Tempat kegiatan", "tempat + で", "家で勉強します · belajar di rumah"],
      ["Jam kegiatan", "jam + に", "六時に起きます · bangun pukul enam"],
      ["Sarana perjalanan", "kendaraan + で", "バスで行きます · pergi naik bus"],
    ] }, examples: [
      { japanese: "七時に家で朝ご飯を食べます。", translation: "Saya sarapan di rumah pukul tujuh.", note: "七時に memberi waktu, 家で tempat, 朝ご飯を objek, dan 食べます kegiatan. Topik saya dipahami dari konteks." },
      { japanese: "図書館へ行きます。図書館で本を読みます。", translation: "Saya pergi ke perpustakaan. Di perpustakaan saya membaca buku.", note: "Tempat yang sama menjadi tujuan pada kalimat pertama dan lokasi membaca pada kalimat kedua; partikelnya mengikuti peran tersebut." },
    ] },
    { title: "2. Kebiasaan, rencana, dan petunjuk waktu", body: ["毎日 (setiap hari) dan 毎朝 (setiap pagi) membantu menunjukkan kebiasaan. 明日 (besok) dapat membuat bentuk ます menyatakan rencana. Karena itu ます bukan terjemahan otomatis sedang melakukan.", "Untuk kalimat dasar di sini, pakai 今日 (hari ini), 昨日 (kemarin), 明日, dan 毎日 langsung sebagai keterangan, tanpa menambahkan に. Sebaliknya, jam tertentu seperti 七時 lazim memakai に. Bab angka dan jam memperluas cara menyebut waktunya.", "Jika hanya tahu penutur tidak pergi ke sekolah, jangan menebak ia tidak belajar. Baca atau dengarkan kegiatan berikutnya sebelum menyimpulkan rutinitasnya."], examples: [
      { japanese: "毎日、日本語を勉強します。明日は図書館で勉強します。", translation: "Saya belajar bahasa Jepang setiap hari. Besok saya belajar di perpustakaan.", note: "Akhir kata kerjanya sama, tetapi 毎日 menyatakan kebiasaan dan 明日 memberi konteks rencana." },
    ] },
    { title: "3. Empat akhir sopan yang berbeda", body: ["Mulai dari bentuk ます yang sudah kamu kenal. Pertahankan bagian sebelumnya, lalu ganti akhir untuk memilih positif/negatif dan nonlampau/lampau. Tidak perlu menambahkan です setelah ます atau ました.", "Nonlampau mencakup kebiasaan atau rencana sesuai konteks. Lampau pada latihan ini menceritakan kejadian yang sudah terjadi. Bentuk biasa seperti 読む, 読まない, dan 読んだ akan dipelajari lebih rinci di bab konjugasi."], table: { headers: ["Makna", "Akhir sopan", "Contoh membaca"], rows: [
      ["Positif nonlampau", "ます", "読みます"], ["Negatif nonlampau", "ません", "読みません"],
      ["Positif lampau", "ました", "読みました"], ["Negatif lampau", "ませんでした", "読みませんでした"],
    ] }, examples: [
      { japanese: "昨日は本を読みました。今日は読みません。", translation: "Kemarin saya membaca buku. Hari ini saya tidak membaca.", note: "Akhiran dan keterangan waktu bekerja bersama. Negatif pada kalimat kedua tidak membatalkan kegiatan kemarin." },
    ] },
    { title: "4. Dialog: membandingkan kegiatan hari ini", body: ["Temukan kegiatan, tempat, dan hal yang tidak dilakukan. どこで menanyakan tempat kegiatan, sedangkan 何時に menanyakan pukul berapa. Bacaan 何時 adalah なんじ."], examples: [
      { japanese: "リナ：今日はどこで勉強しますか。\nアディ：家で勉強します。図書館へは行きません。\nリナ：何時に昼ご飯を食べますか。\nアディ：十二時に食べます。", translation: "Rina: Hari ini belajar di mana? Adi: Saya belajar di rumah. Saya tidak pergi ke perpustakaan. Rina: Makan siang pukul berapa? Adi: Pukul dua belas.", note: "Pada 図書館へは, は memberi topik/kontras sementara へ tetap menandai arah. Tidak pergi ke perpustakaan bukan berarti tidak belajar." },
    ] },
    { title: "5. Susun rutinitasmu dan periksa", body: ["Tulis tiga kalimat: kebiasaan pagi, lokasi satu kegiatan, dan kegiatan yang tidak dilakukan hari ini. Tambahkan それから (setelah itu) jika perlu menunjukkan urutan dua kalimat.", "Baca akhir kata kerja dengan jelas. 飲みます dan 飲みません memiliki bagian awal sama tetapi maknanya berlawanan. Pada soal menyimak, dengarkan hingga akhir sebelum memilih.", "Kesalahan yang perlu diperiksa: memakai で untuk tujuan pergi, menambah です setelah ます, atau mengira negatif pada satu kegiatan berlaku untuk seluruh cerita. Perbaiki satu bagian setiap kali, lalu ucapkan ulang seluruh kalimat." ] },
  ],
};

export function enrichDailyActions(chapter: CourseChapter): CourseChapter {
  if (chapter.id !== "n5-daily-actions") return chapter;
  return { ...chapter, minutes: 35, edition: VERB_EDITION, practiceBank: DAILY_PRACTICE,
    steps: chapter.steps.flatMap(step => step.id === "check" ? [detail, step] : [step]),
  };
}

import type { CourseChapter, CourseWord } from "./course-types.ts";

type Intro = { id: string; title: string; goal: string; words: CourseWord[]; body: string[]; example: string; translation: string; question: string; options: string[]; answer: number; feedback: string; audio: string; audioQuestion: string; audioOptions: string[]; audioAnswer: number; audioFeedback: string; prompt: string };
const intros: Intro[] = [
  {
    id: "introductions", title: "Memperkenalkan diri dan bertanya", goal: "Menyebut nama dan peran, lalu menanyakan peran orang lain dengan sopan.",
    words: [{ japanese: "私", reading: "わたし", meaning: "saya" }, { japanese: "学生", reading: "がくせい", meaning: "pelajar / mahasiswa" }, { japanese: "先生", reading: "せんせい", meaning: "guru" }, { japanese: "名前", reading: "なまえ", meaning: "nama" }],
    body: ["Mulai dari pola A は B です. は menandai topik dan dibaca wa ketika menjadi partikel. です membuat pernyataan nomina ini sopan.", "私はリナです = Saya Rina. 私は学生です = Saya mahasiswa. Tambahkan か untuk bertanya: 学生ですか。Jika topiknya sudah jelas, 私は tidak harus diulang.", "はじめまして digunakan ketika pertama berkenalan. よろしくお願いします adalah ungkapan sopan untuk memulai hubungan/perkenalan, bukan terjemahan kata demi kata dari satu kalimat Indonesia."],
    example: "はじめまして。私はリナです。学生です。よろしくお願いします。", translation: "Salam kenal. Saya Rina. Saya mahasiswa. Senang berkenalan dengan Anda.",
    question: "Kalimat mana yang menanyakan apakah seseorang mahasiswa?", options: ["学生です。", "学生ですか。", "学生をです。", "学生にです。"], answer: 1, feedback: "か di akhir pernyataan sopan membentuk pertanyaan. 学生です。adalah pernyataan, sedangkan 学生ですか。adalah pertanyaan.",
    audio: "私はアディです。先生です。", audioQuestion: "Apa peran Adi menurut rekaman?", audioOptions: ["Mahasiswa", "Dokter", "Guru", "Pegawai toko"], audioAnswer: 2, audioFeedback: "先生です menyatakan bahwa penutur adalah guru. Dengarkan perbedaan 先生 dan 学生.",
    prompt: "Tulis dua kalimat perkenalan dengan nama dan peranmu. Ucapkan, lalu tambahkan satu pertanyaan untuk lawan bicara.",
  },
  {
    id: "daily-actions", title: "Menyampaikan kegiatan sehari-hari", goal: "Menyebut kegiatan, objek, dan tujuan dengan kalimat sopan sederhana.",
    words: [{ japanese: "食べます", reading: "たべます", meaning: "makan (sopan)" }, { japanese: "飲みます", reading: "のみます", meaning: "minum (sopan)" }, { japanese: "行きます", reading: "いきます", meaning: "pergi (sopan)" }, { japanese: "水", reading: "みず", meaning: "air" }],
    body: ["Pada kalimat sopan, kata kerja sering berakhir dengan ます. Bentuk ません menyatakan tidak melakukan: 飲みません = tidak minum.", "を dibaca o dan menandai objek: 水を飲みます。へ dibaca e dan menunjukkan arah: 学校へ行きます。Jangan menambahkan です setelah kata kerja berakhiran ます.", "Untuk waktu lampau, ます menjadi ました: 食べました = sudah makan. Kita akan memakai perbedaan hari ini dan kemarin dalam bab akhir pekan."],
    example: "朝、水を飲みます。それから、学校へ行きます。", translation: "Pagi hari saya minum air. Setelah itu, saya pergi ke sekolah.",
    question: "Lengkapi: 水＿＿飲みます。", options: ["へ", "はです", "を", "から"], answer: 2, feedback: "Air merupakan objek yang diminum, sehingga partikel yang sesuai adalah を: 水を飲みます。",
    audio: "朝、パンを食べます。コーヒーは飲みません。", audioQuestion: "Apa yang tidak dilakukan penutur?", audioOptions: ["Makan roti", "Minum kopi", "Bangun pagi", "Minum air"], audioAnswer: 1, audioFeedback: "コーヒーは飲みません menyatakan tidak minum kopi. Akhiran ません mengubah makna menjadi negatif.",
    prompt: "Tulis satu kegiatan yang kamu lakukan dan satu yang tidak kamu lakukan. Pakai ます dan ません, lalu periksa objeknya.",
  },
  {
    id: "time-numbers", title: "Angka, jam, dan hari", goal: "Menyebut waktu kegiatan dan memahami rentang jam sederhana.",
    words: [{ japanese: "一・二・三", reading: "いち・に・さん", meaning: "satu, dua, tiga" }, { japanese: "四・五・六", reading: "よん・ご・ろく", meaning: "empat, lima, enam" }, { japanese: "七・八・九・十", reading: "なな・はち・きゅう・じゅう", meaning: "tujuh, delapan, sembilan, sepuluh" }, { japanese: "午前・午後", reading: "ごぜん・ごご", meaning: "sebelum tengah hari / sesudah tengah hari" }],
    body: ["Angka berubah bacaan dalam beberapa gabungan. Untuk jam: 四時 = よじ, 七時 = しちじ, 九時 = くじ. Sepuluh adalah 十; 十一 = sebelas dan 二十 = dua puluh.", "に dapat menandai jam kegiatan: 九時に行きます。から menandai awal dan まで akhir: 九時から五時まで。午前 dan 午後 membedakan pagi dan sesudah tengah hari.", "Hari: 月曜日 Senin, 火曜日 Selasa, 水曜日 Rabu, 木曜日 Kamis, 金曜日 Jumat, 土曜日 Sabtu, 日曜日 Minggu. Cari dulu hari atau jam yang ditanyakan sebelum membaca detail lain."],
    example: "学校は午前九時から午後三時までです。日曜日は休みです。", translation: "Sekolah berlangsung dari pukul sembilan pagi sampai tiga sore. Hari Minggu libur.",
    question: "Berdasarkan contoh, pukul berapa sekolah berakhir?", options: ["09.00", "12.00", "17.00", "15.00"], answer: 3, feedback: "午後三時まで menunjukkan batas akhir pukul tiga sore, yaitu 15.00. 九時から adalah jam mulai.",
    audio: "土曜日、午前十時に会いましょう。", audioQuestion: "Kapan mereka akan bertemu?", audioOptions: ["Sabtu pukul 10 pagi", "Minggu pukul 10 pagi", "Sabtu pukul 10 malam", "Minggu pukul 3 sore"], audioAnswer: 0, audioFeedback: "土曜日 berarti Sabtu dan 午前十時 berarti pukul sepuluh pagi.",
    prompt: "Tulis jam mulai dan selesai kegiatanmu dengan から dan まで. Tambahkan satu hari ketika kegiatan itu berlangsung.",
  },
];

export const INTRO_CHAPTERS: CourseChapter[] = intros.map(item => ({
  id: `n5-${item.id}`, stage: "N5", moduleId: "n5-first-sentences", title: item.title, goal: item.goal, minutes: 20,
  steps: [
    { id: "words", kind: "study", title: "Bekal kata", subject: "goi", body: ["Dengarkan dan baca kata berikut. Kata-kata ini dipakai dalam pelajaran yang akan kamu kerjakan."], words: item.words },
    { id: "pattern", kind: "study", title: "Bangun kalimat", subject: "bunpou", body: item.body, example: item.example, translation: item.translation },
    { id: "check", kind: "quiz", title: "Cek pemahaman", subject: "bunpou", passage: item.example, translation: item.translation, question: item.question, options: item.options, answer: item.answer, explanation: item.feedback },
    { id: "listening", kind: "quiz", title: "Tangkap informasi", subject: "choukai", audioFirst: true, passage: item.audio, question: item.audioQuestion, options: item.audioOptions, answer: item.audioAnswer, explanation: item.audioFeedback },
    { id: "use", kind: "practice", title: "Pakai untuk dirimu", subject: "bunpou", prompt: item.prompt, example: item.example, translation: item.translation, checks: ["Saya mengganti informasi contoh dengan informasi saya.", "Saya memeriksa partikel dan mengucapkan kalimatnya."] },
  ],
}));

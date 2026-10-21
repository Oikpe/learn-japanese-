import type { Kana, Lesson, PersonalWord, Script, Subject } from "./types";
import { CONTEXT_LESSONS } from "./context-lessons.ts";

const rows: [string, string, string, string[], Kana["category"]][] = [
  ["Vokal", "あいうえお", "アイウエオ", ["a", "i", "u", "e", "o"], "basic"],
  ["K", "かきくけこ", "カキクケコ", ["ka", "ki", "ku", "ke", "ko"], "basic"],
  ["S", "さしすせそ", "サシスセソ", ["sa", "shi", "su", "se", "so"], "basic"],
  ["T", "たちつてと", "タチツテト", ["ta", "chi", "tsu", "te", "to"], "basic"],
  ["N", "なにぬねの", "ナニヌネノ", ["na", "ni", "nu", "ne", "no"], "basic"],
  ["H", "はひふへほ", "ハヒフヘホ", ["ha", "hi", "fu", "he", "ho"], "basic"],
  ["M", "まみむめも", "マミムメモ", ["ma", "mi", "mu", "me", "mo"], "basic"],
  ["Y", "や ゆ よ", "ヤ ユ ヨ", ["ya", "", "yu", "", "yo"], "basic"],
  ["R", "らりるれろ", "ラリルレロ", ["ra", "ri", "ru", "re", "ro"], "basic"],
  ["W", "わ   を", "ワ   ヲ", ["wa", "", "", "", "wo"], "basic"],
  ["N akhir", "ん    ", "ン    ", ["n", "", "", "", ""], "basic"],
  ["G", "がぎぐげご", "ガギグゲゴ", ["ga", "gi", "gu", "ge", "go"], "voiced"],
  ["Z", "ざじずぜぞ", "ザジズゼゾ", ["za", "ji", "zu", "ze", "zo"], "voiced"],
  ["D", "だぢづでど", "ダヂヅデド", ["da", "ji", "zu", "de", "do"], "voiced"],
  ["B", "ばびぶべぼ", "バビブベボ", ["ba", "bi", "bu", "be", "bo"], "voiced"],
  ["P", "ぱぴぷぺぽ", "パピプペポ", ["pa", "pi", "pu", "pe", "po"], "voiced"],
  ["V", "  ゔ  ", "  ヴ  ", ["", "", "vu", "", ""], "voiced"],
  ["Vokal kecil", "ぁぃぅぇぉ", "ァィゥェォ", ["a kecil", "i kecil", "u kecil", "e kecil", "o kecil"], "small"],
  ["Kana kecil", "ゃゅょっゎ", "ャュョッヮ", ["ya kecil", "yu kecil", "yo kecil", "tsu kecil", "wa kecil"], "small"],
  ["Kana tambahan", "ゕゖ   ", "ヵヶ   ", ["ka kecil", "ke kecil", "", "", ""], "small"],
];

export const KANA_ROWS = rows;
export const KANA: Kana[] = (["hiragana", "katakana"] as Script[]).flatMap(script => rows.flatMap(([group, hiragana, katakana, readings, category]) => Array.from(script === "hiragana" ? hiragana : katakana).flatMap((character, index) => character === " " ? [] : [{ character, romaji: readings[index], script, group, category }])));
export const SUBJECTS: { id: Exclude<Subject, "kana">; title: string; japanese: string; description: string; glyph: string; color: string }[] = [
  { id: "goi", title: "Kosakata", japanese: "語彙 · Goi", description: "Kata yang dekat dengan keseharian.", glyph: "言", color: "olive" },
  { id: "bunpou", title: "Tata bahasa", japanese: "文法 · Bunpou", description: "Pahami cara kata menjadi kalimat.", glyph: "文", color: "clay" },
  { id: "kanji", title: "Kanji", japanese: "漢字", description: "Kenali bentuk, bacaan, dan maknanya.", glyph: "字", color: "ochre" },
  { id: "dokkai", title: "Membaca", japanese: "読解 · Dokkai", description: "Temukan makna di balik bacaan.", glyph: "読", color: "blue" },
  { id: "choukai", title: "Menyimak", japanese: "聴解 · Choukai", description: "Biasakan telinga dengan bahasa Jepang.", glyph: "聴", color: "plum" },
];

export const WORDS: PersonalWord[] = [
  { id: "w-ohayou", japanese: "おはよう", reading: "おはよう", meaning: "Selamat pagi (kasual)", example: "おはよう、元気？" },
  { id: "w-konnichiwa", japanese: "こんにちは", reading: "こんにちは", meaning: "Halo / selamat siang" },
  { id: "w-arigatou", japanese: "ありがとう", reading: "ありがとう", meaning: "Terima kasih (kasual)", example: "ありがとう。またね。" },
  { id: "w-watashi", japanese: "私", reading: "わたし", meaning: "Saya", example: "私は学生です。" },
  { id: "w-tomodachi", japanese: "友達", reading: "ともだち", meaning: "Teman", example: "友達と話します。" },
  { id: "w-mizu", japanese: "水", reading: "みず", meaning: "Air", example: "水をください。" },
  { id: "w-neko", japanese: "猫", reading: "ねこ", meaning: "Kucing", example: "猫がいます。" },
  { id: "w-hon", japanese: "本", reading: "ほん", meaning: "Buku", example: "本を読みます。" },
  { id: "w-ame", japanese: "雨", reading: "あめ", meaning: "Hujan", example: "今日は雨です。" },
  { id: "w-gohan", japanese: "ご飯", reading: "ごはん", meaning: "Nasi / makanan", example: "ご飯を食べます。" },
  { id: "w-gakusei", japanese: "学生", reading: "がくせい", meaning: "Pelajar / mahasiswa", example: "私は学生です。" },
  { id: "w-ashita", japanese: "明日", reading: "あした", meaning: "Besok", example: "明日は休みです。" },
];

export const KANA_EXAMPLES: Record<string, { word: string; reading: string; meaning: string }> = {
  "あ": { word: "あめ", reading: "ame", meaning: "hujan" },
  "い": { word: "いぬ", reading: "inu", meaning: "anjing" },
  "う": { word: "うみ", reading: "umi", meaning: "laut" },
  "え": { word: "えき", reading: "eki", meaning: "stasiun" },
  "お": { word: "おと", reading: "oto", meaning: "bunyi" },
  "か": { word: "かさ", reading: "kasa", meaning: "payung" },
  "き": { word: "き", reading: "ki", meaning: "pohon" },
  "く": { word: "くも", reading: "kumo", meaning: "awan" },
  "け": { word: "けさ", reading: "kesa", meaning: "tadi pagi" },
  "こ": { word: "こえ", reading: "koe", meaning: "suara" },
  "さ": { word: "さかな", reading: "sakana", meaning: "ikan" },
  "し": { word: "しお", reading: "shio", meaning: "garam" },
  "す": { word: "すし", reading: "sushi", meaning: "sushi" },
  "せ": { word: "せかい", reading: "sekai", meaning: "dunia" },
  "そ": { word: "そら", reading: "sora", meaning: "langit" },
  "ア": { word: "アイス", reading: "aisu", meaning: "es krim" },
  "イ": { word: "インク", reading: "inku", meaning: "tinta" },
  "ウ": { word: "ウイルス", reading: "uirusu", meaning: "virus" },
  "エ": { word: "エアコン", reading: "eakon", meaning: "AC" },
  "オ": { word: "オレンジ", reading: "orenji", meaning: "jeruk" },
};

export const LESSONS: Lesson[] = [
  ...CONTEXT_LESSONS,
  { id: "goi-greetings", subject: "goi", title: "Sapaan untuk memulai hari", description: "Tiga ungkapan kecil yang sering dipakai.", minutes: 4, japanese: "おはようございます。", reading: "Ohayou gozaimasu.", translation: "Selamat pagi.", explanation: "おはようございます adalah sapaan pagi yang sopan. Kepada teman dekat, bentuk おはよう dapat digunakan. こんにちは digunakan sebagai sapaan pada siang hari; ungkapan ini diakhiri は yang dibaca wa.", question: "Kamu menyapa dosen pada pagi hari. Ungkapan mana yang sesuai?", options: ["おはようございます。", "おやすみなさい。", "さようなら。"], answer: 0, feedback: "おはようございます adalah sapaan pagi yang sopan. おやすみなさい berarti selamat tidur, sedangkan さようなら adalah salam perpisahan." },
  { id: "bunpou-wa", subject: "bunpou", title: "Memperkenalkan diri dengan は", description: "Mulai dari pola A は B です.", minutes: 6, japanese: "私は学生です。", reading: "Watashi wa gakusei desu.", translation: "Saya seorang pelajar / mahasiswa.", explanation: "私 berarti saya. は menandai topik yang sedang dibicarakan dan dibaca wa saat menjadi partikel. 学生 berarti pelajar atau mahasiswa. です menutup pernyataan dengan bentuk sopan. Pola ini dapat digunakan untuk menyatakan identitas atau kategori seseorang.", question: "Lengkapi: 私 ___ 学生です。", options: ["を", "は", "に"], answer: 1, feedback: "は menandai 私 sebagai topik. Pada contoh ini, informasi mengenai topiknya adalah 学生です." },
  { id: "kanji-numbers", subject: "kanji", title: "Tiga kanji pertamamu", description: "Kenali 一, 二, dan 三 dalam kata.", minutes: 5, japanese: "一 ・ 二 ・ 三", reading: "Ichi · ni · san", translation: "Satu · dua · tiga", explanation: "一, 二, dan 三 digunakan untuk bilangan satu, dua, dan tiga. Bacaan kanji bergantung pada kata serta konteksnya. Pada hitungan bilangan ini, bacaannya adalah いち, に, dan さん. Perhatikan bahwa dua dan tiga dibedakan oleh jumlah garisnya.", question: "Kanji mana yang berarti dua?", options: ["三", "一", "二"], answer: 2, feedback: "二 berarti dua dan dibaca に pada hitungan ini. Bacaan yang berbeda dapat muncul ketika kanji menjadi bagian kata lain." },
  { id: "dokkai-note", subject: "dokkai", title: "Membaca pesan singkat", description: "Cari informasi penting dari dua kalimat.", minutes: 5, japanese: "明日は休みです。図書館で本を読みます。", reading: "Ashita wa yasumi desu. Toshokan de hon o yomimasu.", translation: "Besok libur. Saya akan membaca buku di perpustakaan.", explanation: "明日 berarti besok, 休み berarti libur atau waktu istirahat, dan 図書館 berarti perpustakaan. Partikel で menunjukkan lokasi kegiatan membaca. Subjek kalimat kedua tidak disebutkan; terjemahan saya dipilih sebagai konteks contoh ini.", question: "Di mana kegiatan membaca dilakukan?", options: ["Di sekolah", "Di perpustakaan", "Di rumah"], answer: 1, feedback: "図書館で menunjukkan bahwa kegiatan berlangsung di perpustakaan." },
  { id: "choukai-order", subject: "choukai", title: "Mendengar pesanan sederhana", description: "Dengarkan, lalu temukan yang diminta.", minutes: 4, japanese: "水をください。", reading: "Mizu o kudasai.", translation: "Tolong beri saya air.", explanation: "水 berarti air. を menandai benda yang diminta. ください digunakan untuk meminta sesuatu dengan sopan. Dengarkan audionya dahulu, kemudian buka teks bila perlu. Pemutaran memakai suara Jepang bawaan perangkat jika tersedia.", question: "Apa yang diminta dalam audio?", options: ["Air", "Buku", "Nasi"], answer: 0, feedback: "Kata yang terdengar adalah 水 (みず), yaitu air." },
];

export const WORD_OF_DAY = WORDS.find(word => word.id === "w-tomodachi")!;

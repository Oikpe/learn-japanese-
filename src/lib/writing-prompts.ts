export type WritingPrompt = {
  text: string;
  reading: string;
  meaning: string;
  category: "word" | "sentence";
};

export const WRITING_PROMPTS: WritingPrompt[] = [
  { text: "ねこ", reading: "neko", meaning: "Kucing", category: "word" },
  { text: "ありがとう", reading: "arigatou", meaning: "Terima kasih", category: "word" },
  { text: "コーヒー", reading: "koohii", meaning: "Kopi", category: "word" },
  { text: "おはようございます", reading: "ohayou gozaimasu", meaning: "Selamat pagi (sopan)", category: "sentence" },
  { text: "わたしは学生です", reading: "watashi wa gakusei desu", meaning: "Saya seorang pelajar.", category: "sentence" },
  { text: "水をください", reading: "mizu o kudasai", meaning: "Tolong beri saya air.", category: "sentence" },
  { text: "今日はいい天気です", reading: "kyou wa ii tenki desu", meaning: "Cuaca hari ini bagus.", category: "sentence" },
  { text: "毎日日本語を勉強します", reading: "mainichi nihongo o benkyou shimasu", meaning: "Saya belajar bahasa Jepang setiap hari.", category: "sentence" },
  { text: "明日は図書館で本を読みます", reading: "ashita wa toshokan de hon o yomimasu", meaning: "Besok saya membaca buku di perpustakaan.", category: "sentence" },
];

export function writingCharacters(text: string) {
  return Array.from(text.normalize("NFC")).filter(character => !/\s/u.test(character));
}

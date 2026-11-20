export type WritingPrompt = {
  text: string;
  reading: string;
  meaning: string;
  category: "word" | "sentence" | "passage";
};

export const WRITING_PROMPTS: WritingPrompt[] = [
  { text: "私は学生です。毎日日本語を勉強します。今日は図書館で本を読みます。", reading: "watashi wa gakusei desu. mainichi nihongo o benkyou shimasu. kyou wa toshokan de hon o yomimasu.", meaning: "Saya mahasiswa. Saya belajar bahasa Jepang setiap hari. Hari ini saya membaca buku di perpustakaan.", category: "passage" },
  { text: "ねこ", reading: "neko", meaning: "Kucing", category: "word" },
  { text: "あさ、まどをあけた。そとはあめだった。きょうはうちでほんをよむ。", reading: "asa, mado o aketa. soto wa ame datta. kyou wa uchi de hon o yomu.", meaning: "Pagi tadi aku membuka jendela. Di luar hujan. Hari ini aku akan membaca buku di rumah.", category: "passage" },
  { text: "駅で妹を待った。妹は小さな花を持っていた。二人で母に渡しに行った。", reading: "eki de imouto o matta. imouto wa chiisana hana o motte ita. futari de haha ni watashi ni itta.", meaning: "Aku menunggu adikku di stasiun. Ia membawa bunga kecil. Kami berdua pergi memberikannya kepada ibu.", category: "passage" },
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

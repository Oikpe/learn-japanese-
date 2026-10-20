export const CAFE_WORDS = [
  { id: "w-mizu", japanese: "水", reading: "みず", romaji: "mizu", meaning: "Air", x: 87, y: 72,
    sentence: "水をください。", sentenceReading: "mizu o kudasai", translation: "Tolong beri saya air.",
    parts: [{ text: "水", explanation: "水 (みず / mizu) berarti air. Ini benda yang diminta." }, { text: "を", explanation: "を dibaca ‘o’. Partikel ini menandai objek dari permintaan." }, { text: "ください", explanation: "ください adalah ungkapan sopan untuk meminta sesuatu. Pola: kata benda + を + ください." }] },
  { id: "w-neko", japanese: "猫", reading: "ねこ", romaji: "neko", meaning: "Kucing", x: 83, y: 40,
    sentence: "猫がいます。", sentenceReading: "neko ga imasu", translation: "Ada seekor kucing.",
    parts: [{ text: "猫", explanation: "猫 (ねこ / neko) berarti kucing, makhluk hidup yang keberadaannya dibicarakan." }, { text: "が", explanation: "が menandai subjek yang diperkenalkan: seekor kucing." }, { text: "います", explanation: "います menyatakan keberadaan makhluk hidup, seperti orang dan hewan. Untuk benda mati, gunakan あります." }] },
  { id: "w-hon", japanese: "本", reading: "ほん", romaji: "hon", meaning: "Buku", x: 17, y: 88,
    sentence: "本を読みます。", sentenceReading: "hon o yomimasu", translation: "Saya membaca buku.",
    parts: [{ text: "本", explanation: "本 (ほん / hon) berarti buku. Di sini buku menjadi objek yang dibaca." }, { text: "を", explanation: "を dibaca ‘o’ dan menandai objek dari kata kerja 読みます." }, { text: "読みます", explanation: "読みます (よみます / yomimasu) adalah bentuk sopan nonlampau dari 読む, membaca. Konteks menentukan apakah kebiasaan atau tindakan mendatang." }] },
  { id: "w-gohan", japanese: "ご飯", reading: "ごはん", romaji: "gohan", meaning: "Nasi / makanan", x: 46, y: 58,
    sentence: "ご飯を食べます。", sentenceReading: "gohan o tabemasu", translation: "Saya makan nasi.",
    parts: [{ text: "ご飯", explanation: "ご飯 (ごはん / gohan) dapat berarti nasi matang atau makanan. Pada gambar ini, artinya nasi." }, { text: "を", explanation: "を menandai benda yang dimakan, yaitu ご飯." }, { text: "食べます", explanation: "食べます (たべます / tabemasu) adalah bentuk sopan nonlampau dari 食べる, makan. Subjek ‘saya’ bisa dihilangkan ketika jelas dari konteks." }] },
] as const;

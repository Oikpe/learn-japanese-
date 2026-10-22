import { toRomaji } from "wanakana";
import type { Level, Vocab } from "./curriculum.ts";

// Original Indonesian explanations and example sentences, organized around communicative
// tasks. References support the learning approach; these are not copied textbook entries.
type PhraseRow = [id: string, japanese: string, reading: string, meaning: string, example: string, translation: string, usage: string, romaji?: string];
export type Phrase = Vocab & { example: string; translation: string; usage: string };
export type PhrasePack = { id: string; title: string; level: Level; goal: string; tip: string; source: { name: string; url: string }; phrases: Phrase[] };
function pack(id: string, title: string, level: Level, goal: string, tip: string, source: PhrasePack["source"], rows: PhraseRow[]): PhrasePack {
  return { id, title, level, goal, tip, source, phrases: rows.map(([phraseId, word, reading, meaning, example, translation, usage, romaji]) => ({ id: phraseId, word, reading, romaji: romaji ?? toRomaji(reading), meanings: [meaning], level, example, translation, usage })) };
}
const irodori = { name: "Irodori · belajar mandiri dan komunikasi sehari-hari", url: "https://www.irodori.jpf.go.jp/en/faq.html" };
const marugoto = { name: "Marugoto · kosakata dalam tujuan komunikasi", url: "https://marugoto.jpf.go.jp/en/teacher/feature/" };
const resources = { name: "Marugoto · audio dan daftar kosakata resmi", url: "https://marugoto.jpf.go.jp/en/download/" };
export const PHRASE_PACKS: PhrasePack[] = [
  pack("repair", "Saat belum memahami lawan bicara", "N5", "Minta pengulangan atau penjelasan tanpa menghentikan percakapan.", "Putar satu kalimat, dengarkan, lalu ulangi. Setelah paham, ganti kata yang ditanyakan dengan kata baru dari videomu.", irodori, [
    ["phrase-repair-0", "もう一度", "もういちど", "sekali lagi", "もう一度お願いします。", "Tolong sekali lagi.", "Tambahkan お願いします agar permintaan terdengar sopan."],
    ["phrase-repair-1", "ゆっくり", "ゆっくり", "pelan-pelan", "ゆっくり話してください。", "Tolong bicara pelan-pelan.", "Bisa merujuk ke kecepatan gerak atau ucapan; konteks menentukan."],
    ["phrase-repair-2", "どういう意味", "どういういみ", "apa maksudnya", "この言葉はどういう意味ですか。", "Apa arti kata ini?", "Tunjuk kata atau bagian yang tidak dipahami agar pertanyaannya jelas."],
    ["phrase-repair-3", "例えば", "たとえば", "misalnya", "例えば、どんな料理ですか。", "Misalnya, masakan seperti apa?", "Dipakai untuk meminta atau memperkenalkan contoh."],
    ["phrase-repair-4", "わかりました", "わかりました", "saya mengerti", "はい、わかりました。明日持ってきます。", "Baik, saya mengerti. Besok saya bawa.", "Menandai pemahaman; bukan selalu persetujuan terhadap suatu pendapat."],
    ["phrase-repair-5", "ちょっと待ってください", "ちょっとまってください", "tolong tunggu sebentar", "ちょっと待ってください。メモします。", "Tolong tunggu sebentar. Saya catat.", "ちょっと melembutkan permintaan menunggu."],
    ["phrase-repair-6", "書いてください", "かいてください", "tolong tuliskan", "ここに名前を書いてください。", "Tolong tulis namanya di sini.", "Sebutkan apa yang perlu ditulis dan tempatnya."],
    ["phrase-repair-7", "日本語で何と言いますか", "にほんごでなんといいますか", "disebut apa dalam bahasa Jepang", "これは日本語で何と言いますか。", "Ini disebut apa dalam bahasa Jepang?", "Gunakan benda atau gambar sebagai penunjuk これ."],
  ]),
  pack("food", "Memesan dan membayar", "N5", "Sampaikan pesanan, jumlah, dan cara membayar.", "Latih ungkapan sebagai satu kesatuan. Ulangi pesanan yang sama dengan jumlah atau makanan berbeda.", marugoto, [
    ["phrase-food-0", "おすすめ", "おすすめ", "rekomendasi", "今日のおすすめは何ですか。", "Apa rekomendasi hari ini?", "Bisa dipakai untuk makanan, tempat, buku, dan pilihan lain."],
    ["phrase-food-1", "持ち帰り", "もちかえり", "dibawa pulang; takeaway", "持ち帰りでお願いします。", "Tolong dibungkus untuk dibawa pulang.", "Untuk makan di tempat, kamu bisa mendengar 店内で."],
    ["phrase-food-2", "店内", "てんない", "di dalam toko atau restoran", "店内で食べます。", "Saya makan di tempat.", "店内 menunjuk ruang di dalam tempat usaha."],
    ["phrase-food-3", "お会計", "おかいけい", "pembayaran; tagihan", "お会計をお願いします。", "Tolong tagihannya.", "Ungkapan sopan saat akan membayar."],
    ["phrase-food-4", "別々", "べつべつ", "terpisah; masing-masing", "お会計は別々でお願いします。", "Tolong pembayarannya dipisah.", "Tanyakan lebih dulu apakah tempat tersebut menerima pembayaran terpisah."],
    ["phrase-food-5", "現金", "げんきん", "uang tunai", "現金で払います。", "Saya membayar tunai.", "Partikel で menunjukkan cara atau alat pembayaran."],
    ["phrase-food-6", "おかわり", "おかわり", "tambahan porsi atau isi ulang", "ご飯のおかわりはできますか。", "Bolehkah saya menambah nasi?", "Tidak otomatis berarti gratis; tanyakan ketentuannya."],
    ["phrase-food-7", "抜き", "ぬき", "tanpa; dihilangkan", "ねぎ抜きでお願いします。", "Tolong tanpa daun bawang.", "Nama bahan + 抜き untuk meminta bahan tertentu tidak disertakan."],
  ]),
  pack("travel", "Menemukan jalan dan naik kereta", "N4", "Tanyakan jalur, titik turun, serta perubahan perjalanan.", "Baca tujuan sebelum detail. Coba jelaskan perjalanan dengan urutan berangkat, pindah, lalu turun.", irodori, [
    ["phrase-travel-0", "乗り換え", "のりかえ", "pindah kendaraan atau jalur", "次の駅で乗り換えます。", "Saya pindah kereta di stasiun berikutnya.", "Bentuk kata kerja yang terkait: 乗り換える."],
    ["phrase-travel-1", "改札", "かいさつ", "gerbang pemeriksaan tiket", "改札の前で会いましょう。", "Mari bertemu di depan gerbang tiket.", "Bedakan dengan 出口, pintu keluar stasiun."],
    ["phrase-travel-2", "出口", "でぐち", "pintu keluar", "東口はどの出口ですか。", "Pintu yang mana adalah pintu keluar timur?", "Pasangan yang berguna: 入口, pintu masuk."],
    ["phrase-travel-3", "片道", "かたみち", "sekali jalan", "東京まで片道の切符をください。", "Tolong tiket sekali jalan ke Tokyo.", "Bandingkan dengan 往復 untuk pulang-pergi."],
    ["phrase-travel-4", "往復", "おうふく", "pulang-pergi", "往復でいくらですか。", "Berapa harga pulang-perginya?", "おう dibaca dengan bunyi o panjang; ふく tidak memiliki vokal panjang."],
    ["phrase-travel-5", "遅延", "ちえん", "keterlambatan", "電車の遅延で少し遅れます。", "Saya agak terlambat karena keterlambatan kereta.", "Sering muncul pada pengumuman transportasi."],
    ["phrase-travel-6", "間に合う", "まにあう", "sempat; tiba tepat waktu", "この電車なら間に合います。", "Kalau naik kereta ini, saya akan sempat.", "Menyatakan masih memenuhi batas waktu."],
    ["phrase-travel-7", "迷う", "まよう", "tersesat; bingung memilih", "道に迷いました。駅はどちらですか。", "Saya tersesat. Stasiun ke arah mana?", "道に迷う berarti tersesat; pilihan juga dapat membuat seseorang 迷う."],
  ]),
  pack("conversation", "Menjaga percakapan tetap berjalan", "N3", "Tanggapi, beri konteks, dan pindahkan topik dengan jelas.", "Simpan pasangan ungkapan dan situasinya. Jangan menerjemahkan setiap penghubung dengan satu arti yang sama.", marugoto, [
    ["phrase-conversation-0", "なるほど", "なるほど", "oh, begitu; masuk akal", "なるほど、それで遅れたんですね。", "Oh begitu, jadi karena itu kamu terlambat.", "Menandai pemahaman baru; pilih respons lebih formal bila situasi menuntut."],
    ["phrase-conversation-1", "そういえば", "そういえば", "ngomong-ngomong; jadi teringat", "そういえば、田中さんから連絡がありました。", "Jadi teringat, tadi ada kabar dari Tanaka.", "Menghubungkan topik saat ini dengan sesuatu yang baru teringat."],
    ["phrase-conversation-2", "ところで", "ところで", "ngomong-ngomong; beralih topik", "ところで、明日の予定は決まりましたか。", "Ngomong-ngomong, apakah rencana besok sudah diputuskan?", "Sering menjadi penanda pergantian topik."],
    ["phrase-conversation-3", "実は", "じつは", "sebenarnya", "実は、来月引っ越すんです。", "Sebenarnya, bulan depan saya akan pindah.", "Memperkenalkan informasi yang belum diketahui lawan bicara. Partikel は di sini dibaca wa.", "jitsu wa"],
    ["phrase-conversation-4", "つまり", "つまり", "dengan kata lain; jadi", "つまり、今日は休みということですね。", "Jadi, maksudnya hari ini libur, ya.", "Merangkum atau mengungkapkan kembali maksud sebelumnya."],
    ["phrase-conversation-5", "たしかに", "たしかに", "memang; benar juga", "たしかに便利ですが、少し高いですね。", "Memang praktis, tetapi agak mahal, ya.", "Bisa diikuti keberatan setelah mengakui satu sisi argumen."],
    ["phrase-conversation-6", "とりあえず", "とりあえず", "untuk sementara; pertama-tama dulu", "とりあえず、場所だけ決めましょう。", "Untuk sekarang, mari tentukan tempatnya dulu.", "Menandai langkah awal sebelum hal lain diputuskan."],
    ["phrase-conversation-7", "せっかく", "せっかく", "mumpung; sudah susah-susah", "せっかく来たので、写真を撮りましょう。", "Mumpung sudah datang, mari berfoto.", "Menekankan kesempatan atau usaha yang sayang dilewatkan."],
  ]),
  pack("work", "Mengatur pekerjaan dan janji", "N2", "Konfirmasi, laporkan perkembangan, dan minta perubahan dengan sopan.", "Catat siapa berbicara kepada siapa. Gunakan ungkapan sopan dalam situasi yang sesuai, lalu bandingkan dengan bentuk biasa.", resources, [
    ["phrase-work-0", "確認", "かくにん", "pemeriksaan; konfirmasi", "日程を確認してから連絡します。", "Saya akan menghubungi setelah memeriksa jadwal.", "確認する dipakai untuk memastikan informasi."],
    ["phrase-work-1", "締め切り", "しめきり", "tenggat waktu", "締め切りは金曜日の午後です。", "Tenggatnya Jumat sore.", "Ingat bersama waktu atau tanggal agar mudah dipakai."],
    ["phrase-work-2", "変更", "へんこう", "perubahan", "会議の時間を変更できますか。", "Bisakah waktu rapat diubah?", "Bedakan mengubah jadwal dari membatalkannya, キャンセル."],
    ["phrase-work-3", "承知しました", "しょうちしました", "baik, saya memahami dan menerima instruksinya", "承知しました。今日中に送ります。", "Baik, akan saya kirim hari ini.", "Lebih formal daripada わかりました; sering dipakai dalam pekerjaan."],
    ["phrase-work-4", "念のため", "ねんのため", "untuk berjaga-jaga; memastikan", "念のため、もう一度確認します。", "Untuk memastikan, saya akan memeriksanya sekali lagi.", "Menjelaskan tindakan pencegahan atau pemeriksaan tambahan."],
    ["phrase-work-5", "差し支えなければ", "さしつかえなければ", "jika tidak keberatan", "差し支えなければ、理由を教えていただけますか。", "Jika tidak keberatan, bolehkah saya tahu alasannya?", "Melembutkan pertanyaan yang mungkin menyangkut urusan pribadi."],
    ["phrase-work-6", "お手数ですが", "おてすうですが", "maaf merepotkan, tetapi", "お手数ですが、こちらにご記入ください。", "Maaf merepotkan, tolong isi bagian ini.", "Mengakui bahwa permintaan membutuhkan usaha lawan bicara."],
    ["phrase-work-7", "進捗", "しんちょく", "perkembangan pekerjaan", "進捗について短く報告します。", "Saya akan melaporkan perkembangan pekerjaan secara singkat.", "Lebih lazim pada konteks proyek atau pekerjaan daripada obrolan santai."],
  ]),
  pack("argument", "Membaca argumen dan nuansa", "N1", "Bedakan alasan, batasan, pertentangan, dan kesimpulan.", "Setelah membaca, tandai klaim dan buktinya. Tulis parafrasa singkat sebelum membuka pembahasan atau kamus.", marugoto, [
    ["phrase-argument-0", "一方で", "いっぽうで", "di sisi lain", "便利になった一方で、新たな課題も生まれた。", "Di satu sisi menjadi lebih praktis, tetapi muncul pula persoalan baru.", "Menghadirkan sisi lain, bukan selalu menyangkal kalimat sebelumnya."],
    ["phrase-argument-1", "必ずしも", "かならずしも", "tidak selalu; belum tentu", "価格が高ければ必ずしも品質がよいとは限らない。", "Harga tinggi belum tentu berarti kualitasnya baik.", "Sering berpasangan dengan bentuk negatif seperti とは限らない."],
    ["phrase-argument-2", "とはいえ", "とはいえ", "meskipun demikian", "費用は下がった。とはいえ、負担はまだ大きい。", "Biaya sudah turun. Meskipun demikian, bebannya masih besar.", "Mengakui fakta sebelumnya lalu memberi batasan."],
    ["phrase-argument-3", "あくまで", "あくまで", "sebatas; tetap pada batas tertentu", "これはあくまで一つの例にすぎない。", "Ini sebatas satu contoh saja.", "Dapat menegaskan batas cakupan suatu pernyataan."],
    ["phrase-argument-4", "踏まえる", "ふまえる", "mempertimbangkan sebagai dasar", "調査結果を踏まえて、方針を見直す。", "Kebijakan akan ditinjau dengan mempertimbangkan hasil survei.", "Lazim muncul bersama hasil, keadaan, atau pengalaman."],
    ["phrase-argument-5", "一概に", "いちがいに", "secara menyamaratakan", "この方法が悪いとは一概に言えない。", "Kita tidak bisa begitu saja menyimpulkan bahwa cara ini buruk.", "Sering diikuti penyangkalan terhadap penilaian yang terlalu umum."],
    ["phrase-argument-6", "余地", "よち", "ruang atau peluang untuk sesuatu", "この提案には改善の余地がある。", "Usulan ini masih memiliki ruang untuk perbaikan.", "Ingat sebagai pasangan 改善の余地 atau 検討の余地."],
    ["phrase-argument-7", "見据える", "みすえる", "memandang ke depan dengan mempertimbangkan", "将来を見据えて、人材を育てる必要がある。", "Kita perlu mengembangkan SDM dengan memikirkan masa depan.", "Sering dipakai dalam rencana jangka panjang; bukan sekadar melihat secara fisik."],
  ]),
];

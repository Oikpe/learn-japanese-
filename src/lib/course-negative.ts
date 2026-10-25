import type { CourseChapter } from "./course-types.ts";
import { VERB_EDITION } from "./course-daily-enrichment.ts";
import { NAI_PRACTICE } from "./course-questions-nai.ts";

export const NAI_CHAPTER: CourseChapter = {
  id: "n5-nai-form", stage: "N5", moduleId: "n5-connect", title: "Bentuk ない: menyangkal dan meminta jangan",
  goal: "Membentuk negatif kata kerja, membedakan ragam biasa dan sopan, serta memahami permintaan ないでください.",
  minutes: 40, edition: VERB_EDITION, practiceBank: NAI_PRACTICE,
  steps: [
    { id: "nai-words-v1", kind: "study", subject: "goi", title: "Bekal untuk memilih tindakan", sourceIds: ["yokubi-verbs", "yokubi-irregular", "yokubi-existence"],
      body: ["Bekal yang disarankan: bentuk kamus dan kelompok kata kerja dari bab て. Kita mulai dengan negatif nonlampau biasa, misalnya 読まない, lalu membandingkannya dengan 読みません yang sudah kamu kenal.", "Bentuk biasa dipakai dalam catatan, percakapan akrab, dan banyak susunan kalimat lain. Mempelajarinya tidak berarti harus memakai ragam akrab kepada semua orang. Untuk percakapan sopan awal, bentuk ません tetap berguna."],
      words: [
        { japanese: "買う", reading: "かう", meaning: "membeli · godan" }, { japanese: "帰る", reading: "かえる", meaning: "pulang · godan, meskipun berakhir -eru" },
        { japanese: "入る", reading: "はいる", meaning: "masuk · godan" }, { japanese: "撮る", reading: "とる", meaning: "mengambil foto · godan" },
        { japanese: "働く", reading: "はたらく", meaning: "bekerja · godan" }, { japanese: "ある", reading: "ある", meaning: "ada (misalnya benda atau waktu); negatif biasa: ない" },
        { japanese: "いる", reading: "いる", meaning: "ada (misalnya orang/hewan) · ichidan; negatif: いない" },
        { japanese: "住所", reading: "じゅうしょ", meaning: "alamat" }, { japanese: "部屋", reading: "へや", meaning: "kamar / ruangan" },
      ],
    },
    { id: "nai-formation-v1", kind: "study", subject: "bunpou", title: "Peta bentuk ない dan pengecualian", sourceIds: ["yokubi-negative", "yokubi-irregular", "yokubi-existence"],
      body: ["Selalu mulai dari bentuk kamus dan kelompok. Ichidan: buang る, lalu tambah ない, seperti 食べる → 食べない dan 見る → 見ない. Jangan membuat 食べらない hanya karena kata itu berakhir る.", "Untuk godan, ubah bunyi akhir ke baris a lalu tambah ない. Akhiran う memakai わ, bukan あ. Gunakan tabel untuk mengecek, kemudian latih dalam kalimat agar bentuk dan maknanya terhubung."],
      sections: [
        { title: "Akhiran godan sebelum ない", body: ["Perubahan ini berbeda dari bentuk ます: 飲む → 飲まない, tetapi 飲みます. Pangkal sebelum ない dan sebelum ます tidak selalu sama."], table: { headers: ["Akhir kamus", "Sebelum ない", "Contoh"], rows: [
          ["う", "わ", "買う → 買わない"], ["く", "か", "書く → 書かない"], ["ぐ", "が", "泳ぐ → 泳がない"],
          ["す", "さ", "話す → 話さない"], ["つ", "た", "待つ → 待たない"], ["ぬ", "な", "死ぬ → 死なない"],
          ["ぶ", "ば", "遊ぶ → 遊ばない"], ["む", "ま", "飲む → 飲まない"], ["る (godan)", "ら", "帰る → 帰らない"],
        ] } },
        { title: "Empat pasangan yang jangan ditebak", body: ["する → しない dan 来る（くる）→ 来ない（こない）tidak mengikuti tabel godan. Pada 勉強する, ubah hanya bagian する: 勉強しない.", "ある memiliki negatif standar khusus ない. Sebaliknya, いる yang berarti ada untuk orang/hewan adalah ichidan dan menjadi いない. Jangan memakai ない sebagai pengganti semua kata kerja negatif.", "行く → 行かない mengikuti pola godan biasa. Pengecualian 行って yang dipelajari sebelumnya tidak membuat negatifnya menjadi 行ったない."], table: { headers: ["Kamus", "Negatif biasa", "Negatif sopan (ません)"], rows: [
          ["する", "しない", "しません"], ["来る（くる）", "来ない（こない）", "来ません（きません）"],
          ["ある", "ない", "ありません"], ["いる", "いない", "いません"],
        ] } },
        { title: "Contoh terbimbing: satu huruf akhir belum cukup", body: ["帰る dan 食べる sama-sama berakhir る, tetapi kelompoknya berbeda. Untuk 帰る godan, pilih ら + ない: 帰らない. Untuk 食べる ichidan, buang る: 食べない.", "Saat ragu, cek kelompok pada kamus; jangan menentukan ichidan hanya dari -iru/-eru. Catat satu pasangan positif-negatif bersama arti katanya."], examples: [
          { japanese: "今日は本を買わない。図書館で読む。", translation: "Hari ini saya tidak membeli buku. Saya membaca di perpustakaan.", note: "買う → 買わない. Negatif berlaku untuk membeli; kegiatan membaca pada kalimat berikutnya tetap positif." },
          { japanese: "水はある。お茶はない。", translation: "Air ada. Teh tidak ada.", note: "ある dan ない membandingkan ketersediaan. は menyoroti dua benda yang berbeda." },
        ] },
      ],
    },
    { id: "nai-uses-v1", kind: "study", subject: "bunpou", title: "Dari tidak melakukan ke tolong jangan", sourceIds: ["yokubi-negative", "yokubi-polite", "yokubi-requests"],
      body: ["Pisahkan dua tujuan: melaporkan tindakan yang tidak dilakukan dan meminta orang lain tidak melakukan sesuatu. Bentuk ない saja tidak otomatis berarti larangan."],
      sections: [
        { title: "1. Melaporkan kebiasaan atau rencana", body: ["毎朝、コーヒーを飲まない menyatakan kebiasaan tidak minum kopi setiap pagi. 明日は学校へ行かない menyatakan rencana tidak pergi besok. Keterangan waktu membantu menafsirkan negatif nonlampau.", "Pasangan sopannya dapat memakai 飲みません dan 行きません. Bentuk 飲まないです juga dipakai dalam percakapan sopan; jangan menganggapnya selalu salah. Latihan akan menyebut pola ません jika menghendaki bentuk tersebut."], examples: [
          { japanese: "日曜日は働かない。月曜日は働く。", translation: "Saya tidak bekerja hari Minggu. Hari Senin saya bekerja.", note: "Bentuk negatif pada satu hari tidak berarti tidak pernah bekerja. Baca topik waktu masing-masing kalimat." },
        ] },
        { title: "2. Meminta dengan ないでください", body: ["Buat bentuk ない terlebih dahulu, lalu tambahkan でください: 入る → 入らない → 入らないでください (tolong jangan masuk). Untuk menulis: 書く → 書かないでください.", "Jangan memakai ませんください atau ないてください. Pola yang dilatih ialah ないでください. Bentuk lain seperti なくて memiliki penggunaan lain; tidak perlu menukarnya pada permintaan ini.", "Bandingkan 写真を撮ってください (tolong ambil foto) dengan 写真を撮らないでください (tolong jangan ambil foto). Keduanya memakai kata yang sama, tetapi akhir kalimat menentukan tindakan yang diminta. Hubungan sosial dan intonasi tetap memengaruhi kesopanan."], examples: [
          { japanese: "この部屋に入らないでください。", translation: "Tolong jangan masuk ruangan ini.", note: "入る adalah godan: 入らない. 部屋に menunjukkan tujuan masuk; jangan menafsirkannya sebagai larangan keluar." },
        ] },
        { title: "3. Dialog: petunjuk formulir", body: ["Tentukan apa yang perlu ditulis dan apa yang tidak perlu ditulis. Kamu tidak perlu menebak alasan petugas jika dialog tidak menjelaskannya."], examples: [
          { japanese: "係の人：ここに名前を書いてください。住所は書かないでください。\nリナ：電話番号は書きますか。\n係の人：いいえ、電話番号も書かないでください。", translation: "Petugas: Tolong tulis nama di sini. Tolong jangan tulis alamat. Rina: Apakah nomor telepon ditulis? Petugas: Tidak, nomor telepon juga jangan ditulis.", note: "電話番号（でんわばんごう）berarti nomor telepon. も menyatakan juga: nama ditulis, alamat dan nomor telepon tidak." },
        ] },
        { title: "4. Periksa sendiri sebelum mengirim pesan", body: ["Tanyakan: siapa yang melakukan, kegiatan mana yang disangkal, dan apakah ini laporan atau permintaan? Untuk laporan sopan, periksa pasangan ません; untuk permintaan negatif, periksa ないでください.", "Pada latihan bebas, buat satu pilihan pribadi dan satu instruksi. Gunakan situasi rekaan jika tidak ingin menulis kebiasaan pribadi. Catatan ini untuk berlatih, bukan penilaian otomatis bahasa Jepang." ] },
      ],
    },
    { id: "nai-check-v1", kind: "quiz", subject: "bunpou", title: "Cek negatif dan permintaan", sourceIds: ["yokubi-negative", "yokubi-requests"], question: "Pilih permintaan ‘tolong jangan membeli buku’. Bentuk kamus: 買う（かう）.", options: ["本を買ってください。", "本を買わないでください。", "本を買いませんください。"], answer: 1, explanation: "買う → 買わない, lalu tambahkan でください. 買ってください meminta membeli; ませんください bukan pembentukan permintaan negatif ini.", reviewStepId: "nai-uses-v1" },
    { id: "nai-listening-v1", kind: "quiz", subject: "choukai", title: "Dengarkan yang tidak diminta", sourceIds: ["yokubi-requests"], audioFirst: true, passage: "ここに名前を書いてください。住所は書かないでください。", question: "Apa yang diminta agar tidak ditulis?", options: ["Nama", "Hari", "Alamat"], answer: 2, explanation: "住所は書かないでください meminta tidak menulis alamat. Nama justru diminta melalui 名前を書いてください; hari tidak dibicarakan.", reviewStepId: "nai-uses-v1" },
    { id: "nai-use-v1", kind: "practice", subject: "bunpou", title: "Tulis pilihan dan satu permintaan", sourceIds: ["yokubi-negative", "yokubi-requests"], prompt: "Tulis satu kegiatan yang tidak kamu lakukan hari ini dalam bentuk biasa. Lalu buat satu permintaan ないでください untuk situasi kelas, formulir, atau ruangan.", example: "今日は本を買わない。\nここに住所を書かないでください。", translation: "Hari ini saya tidak membeli buku. Tolong jangan tulis alamat di sini.", checks: ["Saya memeriksa kelompok kata kerja dan perubahan sebelum ない.", "Saya membedakan laporan negatif dari permintaan ないでください.", "Saya dapat menyebut pasangan sopan ません untuk laporan saya."] },
  ],
};

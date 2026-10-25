import type { CourseChapter } from "./course-types.ts";
import { VERB_EDITION } from "./course-daily-enrichment.ts";
import { TA_PRACTICE } from "./course-questions-ta.ts";

export const TA_CHAPTER: CourseChapter = {
  id: "n5-ta-form", stage: "N5", moduleId: "n5-connect", title: "Bentuk た: bercerita tentang kemarin",
  goal: "Membentuk lampau positif dan negatif, lalu menceritakan kegiatan dalam ragam biasa atau sopan.",
  minutes: 40, edition: VERB_EDITION, practiceBank: TA_PRACTICE,
  steps: [
    { id: "ta-formation-v1", kind: "study", subject: "bunpou", title: "Dari bentuk て ke bentuk た", sourceIds: ["yokubi-past", "yokubi-te", "yokubi-irregular"],
      body: ["Bekal yang disarankan: kelompok kata kerja, bentuk て, dan bentuk ない. Pada bab ini, bentuk た dipakai untuk menceritakan kejadian lampau. Fungsi た dalam susunan yang lebih luas dapat bergantung konteks; jangan menganggap setiap た selalu bisa diterjemahkan kemarin.", "Untuk kata kerja dasar yang kita latih, pola bunyinya sejajar: bentuk berakhir て berpasangan dengan た, sedangkan で berpasangan dengan だ. Ini cara membandingkan bentuk, bukan menambahkan た setelah bentuk て."],
      words: [
        { japanese: "昨日", reading: "きのう", meaning: "kemarin" }, { japanese: "先週", reading: "せんしゅう", meaning: "minggu lalu" },
        { japanese: "寝る", reading: "ねる", meaning: "tidur · ichidan: 寝て / 寝た" }, { japanese: "買う", reading: "かう", meaning: "membeli · godan: 買って / 買った" },
        { japanese: "働く", reading: "はたらく", meaning: "bekerja · godan: 働いて / 働いた" },
      ],
      sections: [
        { title: "Peta lampau positif", body: ["Ichidan melepas る lalu menambah た. Godan mengikuti akhiran pada tabel. Aturan る → った hanya untuk godan, bukan untuk semua kata yang berakhir る."], table: { headers: ["Kelompok / akhir", "Bentuk て", "Bentuk た"], rows: [
          ["Ichidan", "食べる → 食べて", "食べた"], ["Godan う・つ・る", "買って・待って・帰って", "買った・待った・帰った"],
          ["Godan む・ぶ・ぬ", "読んで・遊んで・死んで", "読んだ・遊んだ・死んだ"],
          ["Godan く", "書く → 書いて", "書いた"], ["Godan ぐ", "泳ぐ → 泳いで", "泳いだ"],
          ["Godan す", "話す → 話して", "話した"], ["行く (pengecualian)", "行って", "行った"],
          ["する", "して", "した"], ["来る（くる）", "来て（きて）", "来た（きた）"],
        ] } },
        { title: "Contoh terbimbing dan kesalahan umum", body: ["読む adalah godan berakhir む, jadi 読んだ. Jangan memakai 読みた: 読み adalah pangkal untuk 読みます, sedangkan bentuk lampau biasa memakai perubahan bunyi yang berbeda.", "帰る adalah godan: 帰った. 食べる adalah ichidan: 食べた. 行く memiliki pengecualian 行った, bukan 行いた. 来た dibaca kita; bukan kuta atau kota.", "Perhatikan だ pada 読んだ dan 泳いだ. Pada bentuk-bentuk ini, だ adalah bagian konjugasi lampau kata kerja; bukan だ yang ditambahkan setelah nomina seperti 学生だ."], examples: [
          { japanese: "昨日、図書館で本を読んだ。", translation: "Kemarin saya membaca buku di perpustakaan.", note: "Bentuk biasa cocok untuk catatan singkat ini. 読んだ sudah lampau tanpa です di belakangnya." },
          { japanese: "先週、友達が来た。", translation: "Minggu lalu teman saya datang.", note: "来た dibaca kita. 先週 menyatakan minggu lalu; teman yang datang ditandai が." },
        ] },
      ],
    },
    { id: "ta-negative-v1", kind: "study", subject: "bunpou", title: "Yang terjadi dan yang tidak terjadi", sourceIds: ["yokubi-negative", "yokubi-negative-past", "yokubi-polite", "yokubi-irregular"],
      body: ["Negatif lampau biasa dibuat melalui bentuk ない, bukan dengan menambahkan ない setelah bentuk た. Ubah akhir ない menjadi なかった: 食べない → 食べなかった.", "Langkah lengkap untuk 行く: tentukan negatif 行かない, lalu ubah menjadi 行かなかった. Untuk 来る: 来ない（こない）→ 来なかった（こなかった）; bacaan ko tetap."],
      sections: [
        { title: "Empat bentuk biasa dan pasangan sopannya", body: ["Pilih dulu maknanya: positif atau negatif, lampau atau nonlampau. Sesudah itu pilih ragam. Mengubah ragam tidak boleh mengubah apakah kegiatan itu dilakukan."], table: { headers: ["Makna", "Biasa", "Sopan dengan ます"], rows: [
          ["Membaca (nonlampau)", "読む", "読みます"], ["Tidak membaca (nonlampau)", "読まない", "読みません"],
          ["Membaca (lampau)", "読んだ", "読みました"], ["Tidak membaca (lampau)", "読まなかった", "読みませんでした"],
        ] }, examples: [
          { japanese: "昨日はテレビを見なかった。", translation: "Kemarin saya tidak menonton televisi.", note: "見る → 見ない → 見なかった. Negatif lampau sopan dengan pola ませんでした adalah 見ませんでした." },
          { japanese: "昨日、アディさんは来ませんでした。", translation: "Kemarin Adi tidak datang.", note: "来ませんでした dibaca kimasen deshita. Pasangan biasanya 来なかった, konakatta; bacaannya mengikuti ragam dan bentuk." },
        ] },
        { title: "Jaga makna saat berganti ragam", body: ["Untuk cerita sopan, gunakan misalnya 飲みました dan 飲みませんでした. Jangan mengganti 飲まなかった dengan 飲みました: negatifnya akan hilang.", "Bentuk negatif lampau biasa + です, seperti 飲まなかったです, juga lazim dalam percakapan sopan. Soal akan meminta pola ませんでした secara eksplisit bila itu yang diuji.", "Bentuk lampau positif biasa tidak dibuat sopan hanya dengan menempelkan です: untuk latihan ini, ganti 読んだ menjadi 読みました. Pola penjelasan seperti 読んだんです mempunyai struktur lain dan belum dibahas di sini." ] },
      ],
    },
    { id: "ta-story-v1", kind: "study", subject: "dokkai", title: "Baca dan susun cerita kemarin", sourceIds: ["yokubi-past", "yokubi-te", "yokubi-polite"],
      body: ["Baca cerita dalam dua putaran. Pertama cari waktu dan orang yang dibicarakan. Kedua tandai kegiatan positif, kegiatan negatif, dan urutannya. Jangan menebak kegiatan yang tidak disebutkan."],
      sections: [
        { title: "1. Catatan singkat dalam ragam biasa", body: ["Kalimat terpisah boleh sama-sama memakai lampau. Untuk latihan pertama, pertahankan ragam biasa sepanjang catatan agar perubahan bentuk mudah diperiksa."], examples: [
          { japanese: "昨日は家で日本語を勉強した。午後、図書館へ行った。本を読んだ。本は買わなかった。", translation: "Kemarin saya belajar bahasa Jepang di rumah. Sore hari saya pergi ke perpustakaan. Saya membaca buku. Saya tidak membeli buku.", note: "勉強した・行った・読んだ adalah positif; 買わなかった negatif. Membaca buku tidak berarti membelinya." },
        ] },
        { title: "2. Rangkaian dengan て dan akhir lampau", body: ["Saat menceritakan rangkaian sederhana, kata kerja penghubung tetap bentuk て; akhir terakhir dapat memakai ました untuk cerita lampau sopan. て sendiri tidak menetapkan waktu.", "朝、パンを買って、家へ帰りました menceritakan membeli roti lalu pulang. Mengubah 買って menjadi 買った tanpa penyesuaian lain akan menghilangkan penghubung yang sedang dilatih; sebagai dua kalimat terpisah, 買いました。帰りました。juga bisa dipakai."], examples: [
          { japanese: "昨日、本を読んで、寝ました。", translation: "Kemarin saya membaca buku, lalu tidur.", note: "読んで menghubungkan tindakan; 昨日 dan 寝ました memberi konteks lampau. Bentuk sopan seluruh rangkaian ditutup pada kata kerja terakhir." },
        ] },
        { title: "3. Dialog: menanyakan hari libur", body: ["Dengarkan pertanyaannya sampai akhir lalu tentukan apakah jawaban mengiyakan atau menyangkal kegiatan yang sama."], examples: [
          { japanese: "リナ：昨日、図書館へ行きましたか。\nアディ：いいえ、行きませんでした。家で勉強しました。\nリナ：テレビを見ましたか。\nアディ：いいえ、見ませんでした。本を読んで、寝ました。", translation: "Rina: Kemarin pergi ke perpustakaan? Adi: Tidak. Saya belajar di rumah. Rina: Menonton televisi? Adi: Tidak. Saya membaca buku lalu tidur.", note: "Dua kegiatan disangkal: pergi ke perpustakaan dan menonton televisi. Belajar, membaca, dan tidur tetap terjadi." },
        ] },
        { title: "4. Buat cerita yang bisa diperiksa", body: ["Tulis dua kegiatan yang terjadi dan satu yang tidak terjadi kemarin. Tandai kata kerja dan jelaskan bentuk kamusnya. Bila memakai ragam biasa, pilih た/だ atau なかった; bila sopan, pilih ました atau ませんでした.", "Ucapkan sekali dengan melihat catatan, lalu sekali tanpa melihat. Periksa っ kecil, bunyi だ, dan akhir negatif yang mudah terlewat. Kamu boleh memakai hari rekaan; isi pribadi tidak diperlukan." ] },
      ],
    },
    { id: "ta-check-v1", kind: "quiz", subject: "bunpou", title: "Cek cerita negatif lampau", sourceIds: ["yokubi-negative-past", "yokubi-polite"], question: "Pilih ‘Kemarin saya tidak membaca buku’ dalam ragam biasa.", options: ["昨日、本を読まなかった。", "昨日、本を読んだ。", "明日、本を読みません。"], answer: 0, explanation: "読まない menjadi 読まなかった untuk negatif lampau. 読んだ justru positif lampau, sedangkan 明日 berarti besok dan tidak sesuai waktu yang diminta.", reviewStepId: "ta-negative-v1" },
    { id: "ta-listening-v1", kind: "quiz", subject: "choukai", title: "Ikuti kejadian kemarin", sourceIds: ["yokubi-past", "yokubi-negative-past"], audioFirst: true, passage: "昨日は図書館で勉強した。本は買わなかった。", question: "Apa yang tidak dilakukan kemarin?", options: ["Belajar", "Membeli buku", "Pergi ke perpustakaan"], answer: 1, explanation: "本は買わなかった menyangkal membeli buku. Kalimat pertama menyatakan belajar di perpustakaan, sehingga jangan menganggap kegiatan belajar ikut disangkal.", reviewStepId: "ta-story-v1" },
    { id: "ta-use-v1", kind: "practice", subject: "bunpou", title: "Catat tiga kejadian kemarin", sourceIds: ["yokubi-past", "yokubi-negative-past", "yokubi-polite"], prompt: "Tulis dua kegiatan yang kamu lakukan kemarin dan satu yang tidak dilakukan. Pilih ragam biasa atau sopan, lalu ucapkan cerita itu. Boleh memakai kejadian rekaan.", example: "昨日は家で勉強した。本を読んだ。テレビは見なかった。", translation: "Kemarin saya belajar di rumah. Saya membaca buku. Saya tidak menonton televisi.", checks: ["Saya memberi petunjuk waktu dan memeriksa kelompok kata kerja.", "Saya memakai なかった atau ませんでした untuk kegiatan yang tidak terjadi.", "Saya menjaga ragam dan dapat mengubah cerita ke ragam yang lain."] },
  ],
};

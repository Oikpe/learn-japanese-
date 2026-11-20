import type { CourseChapter, CourseStep, QuizStep, StudySection } from "./course-types.ts";

type Lesson = { section: StudySection; question: Omit<QuizStep, "id" | "kind" | "subject" | "title" | "reviewStepId"> };

const lessons: Record<string, Lesson> = {
  "n4-hobby": {
    section: {
      title: "Dua kegiatan oleh satu orang",
      body: ["Ambil bentuk ます, lepaskan ます, lalu tambahkan ながら. Kegiatan utama berada di akhir kalimat."],
      examples: [{ japanese: "音楽を聞きながら、夕飯を作ります。", translation: "Saya menyiapkan makan malam sambil mendengarkan musik.", note: "聞きます menjadi 聞きながら. Memasak dan mendengarkan berlangsung bersamaan." }],
    },
    question: {
      passage: "妹は歌いながら歩いています。",
      question: "Apa yang dilakukan adik sebagai kegiatan utama?",
      options: ["Bernyanyi sebelum berjalan","Berjalan sambil bernyanyi","Berjalan sesudah bernyanyi"], answer: 1,
      explanation: "歩いています mengakhiri kalimat. 歌いながら menyertai kegiatan berjalan. Kedua kegiatan dilakukan adik pada waktu yang sama.",
    },
  },
  "n4-medicine": {
    section: {
      title: "Meminta seseorang menahan diri",
      body: ["Mulai dari bentuk negatif biasa. Tambahkan でください untuk meminta lawan bicara menghindari suatu tindakan."],
      examples: [{ japanese: "教室で写真を撮らないでください。", translation: "Tolong jangan mengambil foto di kelas.", note: "撮る menjadi 撮らない. Di sini ないでください menyatakan permintaan kepada orang yang membaca." }],
    },
    question: {
      passage: "入口の前に自転車を置かないでください。",
      question: "Tindakan mana yang memenuhi permintaan pada papan ini?",
      options: ["Meletakkan sepeda tepat di pintu masuk","Meninggalkan sepeda di pintu sebentar","Mencari tempat parkir selain di depan pintu"], answer: 2,
      explanation: "入口の前に membatasi lokasi. 置かないでください meminta pengendara menjaga area itu tetap bebas dari sepeda.",
    },
  },
  "n4-recycling": {
    section: {
      title: "Menentukan batas waktu",
      body: ["Pasangkan penunjuk waktu dengan tindakannya. までに dipakai untuk sesuatu yang harus selesai sebelum atau tepat pada batas itu."],
      examples: [{ japanese: "金曜日までに申込書を出してください。", translation: "Serahkan formulir paling lambat hari Jumat.", note: "Menyerahkan formulir cukup dilakukan sekali. Bandingkan dengan 金曜日まで待ちます, menunggu sampai Jumat." }],
    },
    question: {
      passage: "受付は四時までです。三時までに番号を取ってください。",
      question: "Pukul 15.30 kamu belum mengambil nomor. Batas mana yang sudah lewat?",
      options: ["Batas mengambil nomor","Jam tutup loket","Kedua batas sekaligus"], answer: 0,
      explanation: "三時までに berlaku untuk mengambil nomor. Loket masih buka sampai pukul empat, tetapi batas mengambil nomor sudah lewat.",
    },
  },
  "n4-train": {
    section: {
      title: "Memisahkan penyebab dari akibat",
      body: ["Baca klausa sebelum ので sebagai alasan. Baca klausa sesudahnya untuk menemukan apa yang benar-benar terjadi."],
      examples: [{ japanese: "雨が降ったので、窓を閉めました。", translation: "Karena hujan turun, saya menutup jendela.", note: "降った adalah peristiwa yang sudah terjadi. Menutup jendela adalah tanggapan penutur." }],
    },
    question: {
      passage: "バスが来なかったので、駅まで歩きました。明日は自転車で行きます。",
      question: "Bagaimana penutur pergi ke stasiun saat bus tidak datang?",
      options: ["Naik sepeda","Berjalan kaki","Menunggu bus berikutnya"], answer: 1,
      explanation: "歩きました adalah akibat bus tidak datang. 自転車 berada pada kalimat dengan 明日, sehingga bersepeda baru menjadi rencana besok.",
    },
  },
  "n4-reservation": {
    section: {
      title: "Siapa membantu siapa?",
      body: ["Pada Aに Vてもらう, penutur atau subjek menerima bantuan. Partikel に dapat menunjukkan orang yang melakukan tindakan itu."],
      examples: [{ japanese: "私は店員さんに地図を描いてもらいました。", translation: "Petugas toko menggambarkan peta untuk saya.", note: "店員さんに menunjukkan pelaku 描く. 私 adalah orang yang menerima bantuan." }],
    },
    question: {
      passage: "私は姉に受付の時間を調べてもらいました。",
      question: "Siapa yang memeriksa jam pelayanan?",
      options: ["Penutur untuk kakaknya","Petugas untuk kakaknya","Kakak untuk penutur"], answer: 2,
      explanation: "姉に menunjuk kakak sebagai pelaku 調べる. てもらいました menempatkan penutur sebagai penerima bantuan.",
    },
  },
  "n3-remote": {
    section: {
      title: "Membaca aturan dan pengecualiannya",
      body: ["Tandai keputusan bersama dengan ことになった. Lalu cari ただし dan periksa kelompok atau hari yang dikecualikan."],
      examples: [{ japanese: "金曜日は私服で働けることになった。ただし、受付では制服を着る。", translation: "Kini pegawai boleh berpakaian bebas pada Jumat. Petugas resepsionis tetap memakai seragam.", note: "Izin pada kalimat pertama luas. ただし membatasi izin itu untuk tugas di resepsionis." }],
    },
    question: {
      passage: "来月から会議はオンラインで行うことになった。ただし、新人研修は会議室で行う。",
      question: "Di mana pegawai baru mengikuti pelatihan bulan depan?",
      options: ["Di ruang rapat","Secara daring dari rumah","Di mana saja sesuai pilihan"], answer: 0,
      explanation: "ただし mengawali ketentuan khusus untuk 新人研修. Keputusan rapat daring tetap berlaku bagi rapat yang disebut di kalimat pertama.",
    },
  },
  "n3-museum": {
    section: {
      title: "Memilih aturan sesuai kondisi",
      body: ["Baca kata sebelum なら untuk menetapkan situasinya. Satu pengumuman bisa memiliki syarat berbeda menurut hari atau jenis pengunjung."],
      examples: [{ japanese: "午前中なら、予約なしで見学できます。", translation: "Kalau datang sebelum siang, Anda bisa berkunjung tanpa reservasi.", note: "午前中 membatasi waktu berlakunya izin. Kalimat ini belum memberi aturan untuk sore hari." }],
    },
    question: {
      passage: "学生なら入場は無料です。ただし、特別展を見るには別の券が要ります。",
      question: "Apa yang masih diperlukan mahasiswa yang ingin melihat pameran khusus?",
      options: ["Biaya masuk biasa saja","Tiket terpisah","Reservasi pagi hari"], answer: 1,
      explanation: "学生なら menetapkan kondisi untuk tiket masuk umum. 特別展 dan 別の券 menambahkan syarat khusus bagi pengunjung pameran.",
    },
  },
  "n3-delivery": {
    section: {
      title: "Menelusuri tindakan yang dilewati",
      body: ["Ganti ない pada bentuk negatif dengan ずに. Ingat bentuk khusus する menjadi せずに. Tindakan sesudahnya tetap dilakukan."],
      examples: [{ japanese: "返事を待たずに、窓口へ行きました。", translation: "Saya pergi ke loket tanpa menunggu balasan.", note: "待たずに meniadakan kegiatan menunggu. Pergi ke loket adalah peristiwa yang terjadi." }],
    },
    question: {
      passage: "担当者は袋を開けずに、送り主の名前を確認した。",
      question: "Apa yang diketahui petugas dari tindakan yang disebutkan?",
      options: ["Isi kantong setelah dibuka","Nama penerima dari isi kantong","Nama pengirim dengan kantong tetap tertutup"], answer: 2,
      explanation: "開けずに berarti petugas melewatkan tindakan membuka. Objek 確認した ialah 送り主の名前, nama pengirim.",
    },
  },
  "n3-volunteer": {
    section: {
      title: "Menemukan manfaat kedua",
      body: ["Baca Aだけでなく sampai ke kata yang diberi も. Kedua unsur masuk dalam pernyataan, meskipun salah satunya baru muncul di akhir."],
      examples: [{ japanese: "この会では料理だけでなく、買い物の仕方も習える。", translation: "Di perkumpulan ini kita bisa belajar memasak dan cara berbelanja.", note: "買い物の仕方 adalah keterampilan tambahan yang ditandai も." }],
    },
    question: {
      passage: "図書室では本を借りられるだけでなく、地域の歴史について相談もできる。",
      question: "Layanan tambahan apa yang disebut setelah peminjaman buku?",
      options: ["Berkonsultasi tentang sejarah setempat","Membeli buku sejarah","Mendaftarkan bangunan bersejarah"], answer: 0,
      explanation: "相談もできる menambahkan layanan konsultasi. 地域の歴史について menentukan topik yang bisa ditanyakan.",
    },
  },
  "n3-forecast": {
    section: {
      title: "Membedakan sumber kabar dan keputusan",
      body: ["Cari siapa atau apa yang disebut sebelum によると. Setelah mendapat informasi, penutur bisa membuat keputusan sendiri dengan ことにした."],
      examples: [{ japanese: "放送によると、午後は雪だそうだ。そこで早めに帰ることにした。", translation: "Menurut siaran, sore ini akan turun salju. Saya lalu memutuskan pulang lebih awal.", note: "Siaran memberi kabar cuaca. Keputusan pulang berada pada kalimat berikutnya." }],
    },
    question: {
      passage: "駅の案内によると、次の電車は三十分後だそうだ。二人は歩いて帰ることにした。",
      question: "Informasi mana yang berasal dari pengumuman stasiun?",
      options: ["Kedua orang harus pulang berjalan kaki","Kereta berikutnya tiba setengah jam lagi","Semua kereta hari itu dibatalkan"], answer: 1,
      explanation: "駅の案内によると mengantar kabar tentang kereta berikutnya. 歩いて帰ることにした adalah keputusan kedua orang sesudah menerima kabar.",
    },
  },
  "n2-transport": {
    section: {
      title: "Memisahkan keuntungan dari keberatan",
      body: ["Tandai fakta yang diakui sebelum ものの. Bagian sesudahnya menyebut masalah yang masih harus diperhitungkan ketika menilai usulan."],
      examples: [{ japanese: "新路線は便利になったものの、終電は早い。", translation: "Rute baru memang memudahkan perjalanan, tetapi kereta terakhir berangkat lebih awal.", note: "Penulis menerima manfaat rute itu sekaligus menunjukkan batas manfaatnya bagi penumpang malam." }],
    },
    question: {
      passage: "窓口の予約制で待ち時間は減ったものの、急な相談には対応しづらくなった。",
      question: "Evaluasi mana yang mencakup kedua sisi perubahan?",
      options: ["Waktu tunggu lebih lama karena konsultasi mendadak","Reservasi memudahkan semua jenis konsultasi","Antrean lebih singkat, tetapi konsultasi mendadak lebih sulit"], answer: 2,
      explanation: "減ったものの mengakui perbaikan waktu tunggu. Klausa 急な相談には menyebut kelompok kebutuhan yang kurang terlayani.",
    },
  },
  "n2-repair": {
    section: {
      title: "Mengikuti dua perubahan",
      body: ["Temukan perubahan sebelum につれて. Kemudian cari besaran atau kebiasaan kedua yang ikut berubah. Baca arah masing-masing dari kata kerjanya."],
      examples: [{ japanese: "利用者が増えるにつれて、空席が少なくなった。", translation: "Seiring bertambahnya pengguna, kursi kosong makin sedikit.", note: "増える dan 少なくなる bergerak ke arah berbeda, meskipun perubahannya berlangsung beriringan." }],
    },
    question: {
      passage: "修理の経験を重ねるにつれて、一人で直せる品物の種類が増えた。",
      question: "Apa yang bertambah seiring pengalaman?",
      options: ["Ragam barang yang bisa diperbaiki sendiri","Jumlah barang yang harus diganti","Jumlah orang yang membantu"], answer: 0,
      explanation: "Yang meningkat adalah 品物の種類. 一人で直せる menerangkan jenis barang itu, sehingga kalimat menyoroti cakupan keterampilan.",
    },
  },
  "n2-survey": {
    section: {
      title: "Menentukan siapa yang diwakili angka",
      body: ["Garisbawahi kelompok asal setiap angka. にすぎない membatasi bobot suatu bukti. Periksa apakah kesimpulan meluas melampaui kelompok tersebut."],
      examples: [{ japanese: "回答者の八割が満足したが、回答者は十人にすぎない。", translation: "Delapan puluh persen responden puas, tetapi yang menjawab hanya sepuluh orang.", note: "十人にすぎない menyoroti sedikitnya jawaban. Angka persentase memerlukan keterangan tentang responden." }],
    },
    question: {
      passage: "百店に聞いたが、答えたのは二十店にすぎない。その半数が延長営業を望んだ。",
      question: "Berapa toko yang secara eksplisit menginginkan jam buka lebih panjang?",
      options: ["Lima puluh toko","Sepuluh toko","Dua puluh toko"], answer: 1,
      explanation: "その半数 merujuk pada dua puluh toko yang menjawab. Setengahnya sepuluh. Sikap delapan puluh toko lain belum diketahui.",
    },
  },
  "n2-training": {
    section: {
      title: "Menemukan syarat bagi hasil",
      body: ["Vてこそ menekankan tindakan yang dipandang penting agar hasil dapat muncul. Bedakan persiapan yang membantu dan tindakan yang ditekankan."],
      examples: [{ japanese: "道具は使ってこそ、その良さがわかる。", translation: "Kelebihan alat itu baru terasa ketika kita menggunakannya.", note: "使ってこそ menempatkan pengalaman memakai alat sebagai dasar penilaian." }],
    },
    question: {
      passage: "記録は集めるだけでは足りない。現場の人と読み直してこそ、改善に役立つ。",
      question: "Langkah apa yang ditekankan agar catatan membantu perbaikan?",
      options: ["Menambah jumlah catatan","Memindahkan arsip ke kantor pusat","Menelaah ulang catatan bersama petugas lapangan"], answer: 2,
      explanation: "集めるだけでは足りない menyatakan pengumpulan saja belum cukup. 読み直してこそ menandai langkah yang memberi catatan itu kegunaan.",
    },
  },
  "n2-tourism": {
    section: {
      title: "Membaca dampak dari dua posisi",
      body: ["Cari satu perubahan yang dibahas sebelum dan sesudah 反面. Catat siapa yang menerima manfaat dan siapa yang menanggung akibatnya."],
      examples: [{ japanese: "夜間営業は客に便利な反面、店員には負担が大きい。", translation: "Jam buka malam memudahkan pelanggan, tetapi memberatkan pegawai.", note: "客に dan 店員には memberi dua titik pandang terhadap jam buka yang sama." }],
    },
    question: {
      passage: "広場での催しは店の売上を伸ばす反面、近所の人には夜の音が気になるという。",
      question: "Usulan mana yang menangani keberatan warga sambil mempertahankan manfaat acara?",
      options: ["Mengakhiri acara sebelum larut malam","Memindahkan semua toko keluar kota","Mengadakan lebih banyak acara tengah malam"], answer: 0,
      explanation: "Keberatan yang disebut berkaitan dengan 夜の音. Mengubah jam selesai dapat mengurangi gangguan sambil tetap memberi kesempatan toko berjualan.",
    },
  },
  "n1-metrics": {
    section: {
      title: "Melacak saat alat menggantikan tujuan",
      body: ["Tentukan tujuan awal, indikator yang dipakai, dan apa yang dikorbankan demi indikator itu. あまり menghubungkan perhatian berlebihan dengan akibatnya."],
      examples: [{ japanese: "返事の速さを重んじるあまり、相談の中身を読み落とした。", translation: "Karena terlalu mengutamakan kecepatan membalas, petugas melewatkan inti konsultasi.", note: "Kecepatan berguna, tetapi akibat di bagian akhir menunjukkan titik ketika ukuran itu merugikan pelayanan." }],
    },
    question: {
      passage: "図書館は貸出数を増やすあまり、利用は少なくても地域史に欠かせない資料を棚から外した。",
      question: "Bukti mana yang paling langsung mendukung kritik terhadap kebijakan itu?",
      options: ["Jumlah pinjaman bisa dihitung tiap hari","Bahan penting bagi sejarah lokal tersisih karena jarang dipinjam","Perpustakaan mempunyai rak yang terbatas"], answer: 1,
      explanation: "地域史に欠かせない memberi nilai yang luput dari 貸出数. Menghapus bahan itu memperlihatkan benturan antara indikator dan fungsi perpustakaan.",
    },
  },
  "n1-archive": {
    section: {
      title: "Menemukan definisi yang dipertahankan",
      body: ["Ketika penulis memakai にほかならない, baca frasa sebelumnya sebagai identifikasi yang ditegaskan. Uji definisi itu dengan contoh yang memenuhi sebagian syarat saja."],
      examples: [{ japanese: "継承とは、次の人が使える状態を整えることにほかならない。", translation: "Mewariskan sesuatu berarti menyiapkannya agar dapat dipakai orang berikutnya.", note: "Yang ditegaskan sesudah 継承とは ialah kondisi bagi pengguna selanjutnya. Sekadar menyerahkan benda belum menjawab soal keterpakaian." }],
    },
    question: {
      passage: "記録の共有とは、ファイルを配ることではなく、判断の経緯を他者がたどれるようにすることにほかならない。",
      question: "Tindakan mana yang paling memenuhi definisi penulis?",
      options: ["Menggandakan berkas ke banyak folder","Membatasi akses pada pembuat keputusan","Mencatat alasan beserta alternatif yang dipertimbangkan"], answer: 2,
      explanation: "判断の経緯をたどれる mengharuskan orang lain bisa mengikuti proses pengambilan keputusan. Alasan dan alternatif memberi jejak yang dibutuhkan.",
    },
  },
  "n1-consensus": {
    section: {
      title: "Menguji lompatan dari pengamatan ke kesimpulan",
      body: ["Pisahkan fakta A dari kesimpulan B pada AからといってBとは限らない. Cari keadaan lain yang sesuai dengan A tetapi membuat B diragukan."],
      examples: [{ japanese: "苦情がないからといって、利用者が満足しているとは限らない。", translation: "Ketiadaan keluhan belum cukup untuk menyimpulkan pengguna puas.", note: "Kalau saluran pengaduan sulit ditemukan, pengguna yang kecewa pun mungkin tetap diam." }],
    },
    question: {
      passage: "説明会に全員が出席したからといって、案が支持されたとは言えない。",
      question: "Temuan mana yang paling memperjelas keberatan penulis?",
      options: ["Kehadiran wajib dan peserta belum diminta menyatakan sikap","Ruang pertemuan cukup luas untuk semua peserta","Peserta datang sebelum acara dimulai"], answer: 0,
      explanation: "Kehadiran wajib dapat menjelaskan 全員が出席した tanpa mengandaikan dukungan. Untuk menilai 支持, diperlukan bukti tentang sikap peserta.",
    },
  },
  "n1-expertise": {
    section: {
      title: "Menentukan syarat yang masih kurang",
      body: ["Pola ～ば済むというものでもない mempertanyakan kecukupan suatu tindakan. Cari tuntutan tambahan yang tetap harus dipenuhi agar tindakan itu berhasil."],
      examples: [{ japanese: "説明は短くすれば済むというものでもない。判断に必要な条件は残したい。", translation: "Mempersingkat penjelasan saja belum cukup. Syarat yang diperlukan untuk mengambil keputusan tetap perlu disertakan.", note: "Kalimat kedua menunjukkan apa yang bisa hilang jika penulis hanya mengejar keringkasan." }],
    },
    question: {
      passage: "注意書きは易しい語に直せば済むというものでもない。どの場合に危険が生じるかを示す必要がある。",
      question: "Revisi mana yang menjawab kedua tuntutan penulis?",
      options: ["Mengganti istilah teknis lalu menghapus semua syarat","Memakai kata sehari-hari dan menyebut keadaan yang berbahaya","Menambah daftar istilah teknis tanpa contoh keadaan"], answer: 1,
      explanation: "易しい語 membantu pembacaan. どの場合に meminta keterangan situasi. Revisi perlu menjaga keduanya agar pembaca tahu kapan peringatan berlaku.",
    },
  },
  "n1-public-space": {
    section: {
      title: "Menguji syarat formal melalui pengalaman pengguna",
      body: ["Andaikan A benar saat membaca Aとしても. Lalu periksa mengapa A masih belum menjamin kesimpulan yang dibahas penulis."],
      examples: [{ japanese: "入口が広いとしても、そこまでの道に段差があれば入りづらい。", translation: "Sekalipun pintunya lebar, perbedaan tinggi di jalan menuju pintu dapat menyulitkan orang masuk.", note: "Lokasi hambatan berpindah dari pintu ke jalur kedatangan. Pengalaman masuk mencakup keduanya." }],
    },
    question: {
      passage: "会議の傍聴が認められたとしても、開催時刻が毎回平日の昼なら、参加できる人は限られる。",
      question: "Perubahan mana yang paling langsung menguji hambatan yang disoroti?",
      options: ["Mengulang pengumuman bahwa semua orang boleh hadir","Menambah kursi pada pertemuan siang","Mencoba jam pertemuan berbeda dan melihat siapa yang kini dapat hadir"], answer: 2,
      explanation: "Konsesi mengakui izin hadir. Hambatan yang tersisa ialah 開催時刻. Mengubah jam dan memeriksa partisipasi memberi bukti tentang akses nyata.",
    },
  },
};

export function teachContextPattern(chapter: CourseChapter): CourseChapter {
  const lesson = lessons[chapter.id];
  if (!lesson) return chapter;
  const transfer: QuizStep = { id: "transfer-v1", kind: "quiz", subject: "dokkai", title: "Coba pada teks baru", reviewStepId: "pattern", ...lesson.question };
  return { ...chapter, minutes: chapter.minutes + 5, steps: chapter.steps.flatMap<CourseStep>(step => {
    if (step.id === "pattern" && step.kind === "study") return [{ ...step, body: [step.body[0]], sections: [lesson.section] }];
    if (step.id === "grammar-check" && step.kind === "quiz") return [{ ...step, reviewStepId: "pattern" }, transfer];
    if (step.kind === "quiz") return [{ ...step, reviewStepId: "pattern" }];
    return [step];
  }) };
}

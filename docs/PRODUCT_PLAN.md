# Rencana produk LearnJapanese

Versi 0.3, 20 Oktober 2026. Lima gambar referensi awal sudah ditinjau; profil belajar dan arah visual final masih perlu dilengkapi. Temuan visual dan dampaknya pada susunan aplikasi dicatat di [tinjauan referensi](REFERENCE_REVIEW.md).

## 1. Tujuan

Menyediakan tempat belajar pribadi yang menghubungkan pemahaman, ingatan, percakapan, dan tulisan. Materi dapat berkembang mengikuti kemampuan dan minat pengguna, dengan biaya operasional yang bisa dikendalikan.

Satu contoh alur utuh: menemukan kata dalam video, memahami kalimatnya, menyimpan kata beserta konteksnya, mengulanginya, lalu memakai kata tersebut saat berbicara atau menulis.

## 2. Kebutuhan yang sudah dikonfirmasi

- Digunakan pribadi dengan pengalaman yang baik di desktop dan iPad serta responsif di ponsel.
- Interaktif, nyaman, dan ringan; navigasi harus mudah dipahami.
- Memiliki progres, materi yang dapat diperbarui, percakapan dua arah, tugas, dan PR.
- Mencakup bahasa keseharian serta pembelajaran terstruktur.
- Video memiliki teks Jepang, bantuan baca, romaji, terjemahan Indonesia, dan penjelasan kata/kalimat.
- Tulisan tangan dapat dibuat langsung, dipilih, dan diperiksa; iPad menjadi perangkat utama untuk latihan ini.
- Integrasi OpenAI menggunakan API key dari akun pribadi pengguna nanti.
- Prinsip dari repo anti-slop menjadi masukan dalam desain dan peninjauan.
- Fitur dapat bertambah tanpa menghapus riwayat pembelajaran.
- Referensi yang tersedia mewakili sebagian ide. Susunan dan fitur diperbaiki bertahap berdasarkan kebutuhan serta pengalaman pemakaian.

## 3. Profil yang masih perlu dilengkapi

| Pertanyaan | Status | Pengaruh |
| --- | --- | --- |
| Kemampuan kana, kanji, dan percakapan saat ini | Belum dijawab | Titik awal dan tes penempatan |
| Tujuan utama: keseharian, video, kerja, atau JLPT | Belum dijawab | Pemilihan topik dan jenis tugas |
| Waktu belajar harian | Belum dijawab | Beban review dan materi baru |
| Minat: makanan, perjalanan, anime, gim, pekerjaan, lainnya | Belum dijawab | Tema contoh dan percakapan |
| Model iPad, versi iPadOS, dan stylus yang dipakai | Belum diuji | Kenyamanan serta dukungan input |
| Sumber video utama: file lokal atau tautan | Belum dijawab | Urutan pengembangan media |
| Batas pengeluaran AI bulanan | Belum ditentukan | Kuota dan fitur AI aktif |
| Preferensi visual dan gambar referensi | ExampleImg1–5 tersedia; arah final belum dipilih | Ruang video, huruf, dan lima bidang belajar sudah memiliki rujukan |

Contoh kurikulum pemula di bawah adalah bahan diskusi. Pengguna yang sudah menguasainya dapat melewati bagian tersebut melalui penempatan awal.

## 4. Alur belajar harian

1. Buka halaman Hari ini untuk melanjutkan aktivitas terakhir dan melihat review yang jatuh tempo.
2. Ulangi materi lama sesuai waktu yang tersedia.
3. Kerjakan satu tujuan kecil, misalnya memesan makanan atau menjelaskan kegiatan kemarin.
4. Gunakan materi dalam latihan aktif: mendengar, mengetik, berbicara, atau menulis tangan.
5. Lihat koreksi yang menjelaskan sebabnya, lalu coba lagi tanpa membuka jawaban.
6. Simpan kata dan kesalahan yang relevan; aplikasi menyesuaikan latihan selanjutnya.

Contoh sesi 30 menit untuk ilustrasi: review 5 menit, materi 8 menit, praktik 10 menit, dan PR/koreksi 7 menit. Durasi ini belum menjadi preferensi pengguna.

## 5. Cakupan pembelajaran

| Bidang | Isi | Latihan aktif |
| --- | --- | --- |
| Hiragana dan katakana | Bunyi, bentuk, dakuten, kombinasi kecil, vokal panjang, sokuon | Dengar lalu tulis, bedakan karakter mirip |
| Kanji | Makna, komponen, urutan goresan, bacaan dalam kata | Tulis dari ingatan, baca kata dalam kalimat |
| Goi / kotoba | Kosakata, kolokasi, situasi pemakaian | Mengingat arti dan menghasilkan kata dari konteks |
| Bunpou / 文法 | Tata bahasa, partikel, susunan kalimat, konjugasi | Susun kalimat, perbaiki kesalahan, buat jawaban sendiri |
| Choukai / 聴解 | Menyimak percakapan dan audio | Dikte, pertanyaan pemahaman, pengulangan potongan |
| Dokkai / 読解 | Membaca dialog, pesan, dan bacaan bertahap | Cari informasi, jelaskan maksud, ringkas isi |
| Kaiwa / 会話 | Percakapan dua arah dan strategi merespons | Bermain peran, tanya balik, ungkapkan kebutuhan |
| Sakubun / 作文 | Menulis kalimat dan paragraf | Jurnal, pesan singkat, tulisan dari instruksi |
| Pelafalan dan ragam bahasa | Mora, ritme, bentuk sopan/kasual, konteks sosial | Tirukan audio, pilih ungkapan yang sesuai |

### Lima jalur belajar inti dari ExampleImg5

Tambahan pengguna melalui [ExampleImg5](ExampleImg5.png) menegaskan lima bidang yang perlu dapat dipelajari secara khusus:

| Jalur | Fokus latihan | Bukti perkembangan |
| --- | --- | --- |
| Vocabulary / Goi | Mengingat dan menggunakan kosakata dalam konteks | Recall tertunda dan penggunaan dalam jawaban sendiri |
| Grammar / Bunpou | Partikel, pola kalimat, serta konjugasi | Memilih, membentuk, dan menjelaskan pemakaian pola |
| Kanji | Makna, bacaan dalam kata, serta tulisan | Membaca kata dan menulis karakter dari ingatan |
| Reading / Dokkai | Memahami kalimat dan bacaan bertahap | Menjawab pertanyaan isi serta menemukan informasi |
| Listening / Choukai | Memahami audio dan percakapan | Menjawab pemahaman audio dengan tingkat bantuan yang tercatat |

Setiap jalur memiliki materi, latihan, PR, review kesalahan, dan progres tersendiri. Jalur dapat dihubungkan dalam latihan campuran serta persiapan ujian sesuai target pengguna. Tulisan “Fast Track” pada referensi menjadi masukan untuk fokus belajar; durasi dan kecepatan kemajuan ditentukan dari kemampuan serta waktu yang tersedia.

Kelima jalur ini melengkapi percakapan dua arah, tulisan tangan iPad, dan pembelajaran lewat video yang sudah direncanakan.

Istilah yang dimaksud pengguna kemungkinan adalah bunpou, yaitu tata bahasa. Materi juga perlu menghubungkan keterampilan tersebut agar kata yang dikenali dapat dipakai secara aktif.

Dasar kurikulum yang diusulkan adalah tujuan praktis berbentuk “mampu melakukan...”, sejalan dengan pendekatan Can-do yang dijelaskan [Japan Foundation](https://www.jpf.go.jp/jft-basic/id/support/index.html). Jalur JLPT menjadi filter tambahan jika dibutuhkan; label ujian dan kemampuan komunikasi tidak diasumsikan setara.

Urutan awal yang diusulkan:

- Fondasi: kana, bunyi, salam, angka, waktu, dan kalimat dasar.
- Keseharian awal: perkenalan, belanja, makanan, tempat, rutinitas, serta pertanyaan sederhana.
- Pengembangan: kegiatan lampau, keinginan, permintaan, izin, alasan, dan rencana.
- Kelanjutan: bacaan dan percakapan yang lebih panjang, ragam bahasa, serta topik sesuai minat.

Materi pemula menuju N5 menjadi cakupan awal jika relevan; cakupan lanjutan dikembangkan bertahap setelah fondasi produk dan konten terbukti berguna.

## 6. Modul yang diusulkan

| Modul | Fungsi utama | Hubungan dengan modul lain |
| --- | --- | --- |
| Hari ini | Rencana harian, lanjutkan sesi, PR terdekat | Mengambil aktivitas dari seluruh modul |
| Belajar | Jalur materi, tata bahasa, bacaan, audio, dan contoh | Mengirim latihan ke review dan praktik |
| Review | Pengulangan terjadwal sesuai riwayat ingatan | Menggunakan kata, kalimat, kanji, dan kesalahan |
| Praktik | Percakapan, menulis, dikte, susun kalimat, dan PR | Menghasilkan bukti kemampuan dan koreksi |
| Pustaka | Video, bacaan, kamus, dan koleksi pribadi | Menjadi sumber materi kontekstual |
| Progres | Perkembangan per keterampilan dan evaluasi | Menjelaskan perubahan rencana belajar |

Kamus dapat dibuka dari kata pada berbagai halaman. Progres tersedia dari ringkasan Hari ini; tidak semua modul harus menjadi tab navigasi utama.

## 7. Video dan pembahasan kalimat

### Pengalaman pengguna

- Tambahkan video lokal serta subtitle Jepang SRT/VTT pada versi awal fitur media.
- Putar video dengan teks Jepang dan furigana. Romaji serta terjemahan Indonesia dapat dinyalakan terpisah.
- Ketuk kata untuk melihat bacaan, arti yang sesuai konteks, bentuk kamus, jenis kata, dan contoh.
- Pilih potongan atau kalimat untuk membuka hubungan partikel, struktur, serta perubahan bentuk katanya.
- Ulangi satu baris, perlambat pemutaran tanpa mengubah nada jika didukung, dan gunakan mode jeda setelah kalimat.
- Simpan kata atau kalimat ke koleksi dan review, lengkap dengan sumber serta timestamp.
- Sembunyikan bantuan untuk latihan menyimak; munculkan kembali setelah menjawab.
- Koreksi subtitle atau bacaan yang keliru dan simpan koreksinya.

Contoh materi buatan untuk menjelaskan interaksi:

> 私は昨日コンビニでおにぎりを買いました。
>
> Watashi wa kinou konbini de onigiri o kaimashita.
>
> Saya kemarin membeli onigiri di minimarket.

Ketika memilih 買いました, panel menunjukkan 買う sebagai bentuk kamus, bacaan かう, dan perubahan 買う → 買い → 買います → 買いました. Penjelasannya menyebut bentuk sopan lampau dan kaitannya dengan 昨日.

Ketika memilih kalimat, panel menjelaskan 私 sebagai topik dengan は, 昨日 sebagai keterangan waktu, で sebagai penanda lokasi kegiatan, dan を sebagai penanda objek. Pengguna kemudian bisa membuat versi kalimat sendiri.

Furigana ditempatkan pada kata yang tepat. Kanji tidak selalu memiliki satu bacaan tetap; kata gabungan dan konteks harus diperhitungkan. Romaji membantu pemula dan dapat dikurangi sesuai pilihan pengguna.

### Perkembangan fitur media

1. File lokal + subtitle Jepang: pemutar, segmentasi, penjelasan, dan simpan kosakata.
2. Video tanpa subtitle: transkripsi audio melalui proses latar, pemeriksaan hasil, lalu terjemahan Indonesia.
3. Tautan sumber yang didukung: pemutaran dan subtitle mengikuti izin serta kemampuan platform sumber.

Tautan YouTube tidak menjamin subtitle bisa diambil. Endpoint unduh caption resmi memerlukan izin mengedit video, sebagaimana dijelaskan [dokumentasi YouTube](https://developers.google.com/youtube/data/reference/rest/v3/captions/download). Rancangan menyediakan impor subtitle terpisah.

## 8. Menulis langsung di iPad

### Mode latihan

- Menjiplak bentuk dengan urutan goresan sebagai bantuan.
- Menyalin karakter atau kata dengan contoh di samping.
- Menulis dari romaji, bunyi, atau arti tanpa menampilkan bentuk Jepang dahulu.
- Menulis kalimat dari instruksi atau dikte.
- Menulis bebas untuk jurnal dan PR setelah mode karakter stabil.

Contoh instruksi: “Tulis sakana menggunakan hiragana.” Area jawaban menampilkan kisi latihan dan ruang menulis; jawaban さかな baru diperlihatkan saat diminta atau setelah penilaian.

### Alat dan koreksi

- Input stylus, sentuh, atau mouse; undo/redo, penghapus, dan hapus halaman dengan konfirmasi yang sesuai.
- Dua alat yang jelas: Tulis dan Pilih. Alat Pilih memungkinkan lasso/seleksi goresan untuk memindahkan atau meminta koreksi bagian tertentu.
- Highlight goresan yang perlu ditinjau dan overlay contoh yang dapat dinyalakan atau disembunyikan.
- Simpan goresan asli supaya tulisan dapat dibuka dan dicoba ulang.
- Penilaian karakter bertahap: jumlah, urutan, arah, dan kemiripan bentuk goresan berdasarkan data referensi yang tersedia.
- Umpan balik menyebut bagian yang perlu diperbaiki dan memberi kesempatan mencoba ulang.

Kandidat sumber goresan: [AnimCJK](https://github.com/parsimonhi/animCJK) untuk hiragana/katakana dan [KanjiVG](https://kanjivg.tagaini.net/) untuk kanji. Rencana tampilan mencakup nomor goresan, arah, kisi, animasi bertahap, dan bantuan menjiplak. Cakupan karakter serta variasi tulisan diperiksa sebelum aset diintegrasikan; sumber audio ditentukan terpisah. Rincian sumber dan pemeriksaan cakupan dicatat dalam [rencana teknis](TECHNICAL_PLAN.md#9-sumber-data-dan-pembaruan).

Kemiripan dengan template adalah petunjuk, bukan keputusan mutlak bahwa tulisan manusia salah. Pengenalan tulisan satu kalimat dan koreksi bahasa menjadi tahap terpisah. Jika pengenalan ragu, pengguna memperbaiki teks hasil pengenalan sebelum penilaian tata bahasa.

Uji kenyamanan stylus, pencegahan scroll saat menulis, seleksi, orientasi layar, dan perubahan ukuran canvas langsung pada iPad pengguna. Kemampuan palm rejection penuh tidak diasumsikan tersedia di web.

## 9. Percakapan dua arah

- Tutor memberikan satu tugas atau pertanyaan yang sesuai level, lalu menunggu jawaban pengguna.
- Skenario: memesan makanan, membeli barang, menanyakan arah, berkenalan, membuat janji, dan topik minat pribadi.
- Mode koreksi langsung untuk latihan bentuk, serta koreksi setelah percakapan untuk melatih kelancaran.
- Koreksi membedakan kesalahan makna, tata bahasa, dan pilihan yang lebih alami atau lebih sopan.
- Petunjuk diberikan bertahap sebelum jawaban lengkap.
- Ringkasan sesi berisi ungkapan berguna, kesalahan berulang, dan latihan tindak lanjut.
- Mulai dengan teks. Lanjutkan ke rekam-kirim-dengar; percakapan suara langsung menjadi pengembangan berikutnya.
- Pengguna mengendalikan informasi profil yang disimpan dan dapat menghapus riwayat.

Teks hasil transkripsi suara belum membuktikan kualitas pelafalan. Penilaian pelafalan khusus memerlukan evaluasi audio yang memang sesuai untuk tugas tersebut.

## 10. Kosakata, review, dan catatan kesalahan

- Satu entri menyimpan bentuk Jepang, bacaan, arti Indonesia, contoh, konteks sumber, dan catatan pribadi.
- Arti kamus dipisahkan dari arti yang dipilih untuk konteks tertentu.
- Simpan kata yang sama dari beberapa sumber tanpa membuat kartu duplikat yang tidak diperlukan.
- Review melatih pengenalan dan produksi: Jepang ke arti, arti ke Jepang, isi bagian kosong, mendengar, serta menulis.
- Jadwal pengulangan mengikuti hasil recall dan waktu latihan. Algoritma dipilih dari implementasi SRS yang terawat saat tahap ini dibangun.
- Jawaban yang dibantu petunjuk dibedakan dari jawaban mandiri.
- Batas kata baru menjaga antrean review tetap sesuai waktu pengguna.
- Catatan kesalahan menghubungkan masalah berulang dengan contoh, pembahasan, dan latihan ulang.
- Impor/ekspor kosakata menggunakan format terbuka setelah data inti stabil.

## 11. Materi yang terus berkembang

Sediakan pilihan siklus empat hari atau tujuh hari. Pada akhir siklus, sistem meninjau hasil belajar dan menawarkan paket berikutnya.

Contoh siklus empat hari:

| Hari | Fokus |
| --- | --- |
| 1 | Kenalkan tujuan, ungkapan, dan pola kalimat |
| 2 | Latihan menyimak, membaca, dan review |
| 3 | Percakapan atau tulisan memakai materi tersebut |
| 4 | PR, uji recall tertunda, dan evaluasi beban belajar |

Materi baru ditawarkan berdasarkan kemampuan, prasyarat, minat, serta review yang menumpuk. Kalender menentukan kapan evaluasi terjadi; hasil belajar menentukan apa yang layak dipelajari berikutnya.

Setiap paket memiliki tujuan, prasyarat, materi, contoh, latihan aktif, PR, rubrik, sumber, dan versi. Materi inti disiapkan serta diperiksa; AI dapat membantu membuat variasi latihan dan konteks personal.

Paket dapat dibuat tanpa AI. Jika AI atau internet tidak tersedia, sistem tetap menyediakan materi tersimpan. Pembaruan kamus dan pembaruan kurikulum memiliki proses terpisah.

## 12. Tugas dan PR

- Tugas singkat: tulis beberapa ungkapan, jawab dikte, atau ubah bentuk kalimat.
- Tugas kontekstual: buat dialog membeli makanan, ceritakan hari ini, atau pahami potongan video.
- Pengumpulan melalui teks, goresan tulisan, atau rekaman suara sesuai tipe tugas.
- Rubrik menilai tujuan yang jelas, misalnya pemakaian partikel dan bentuk lampau, dengan contoh perbaikan.
- Jawaban terbuka dapat memiliki beberapa bentuk yang benar; hindari hanya mencocokkan satu string.
- Pengguna dapat merevisi tugas setelah koreksi dan membandingkan percobaan sebelumnya.
- Tenggat dan pengingat bersifat pilihan; tugas yang tertunda dapat dijadwalkan ulang.

## 13. Progres yang berguna

- Ringkasan harian dan mingguan, waktu belajar aktif, review yang selesai, serta tujuan yang sudah dibuktikan.
- Progres tersendiri untuk lima jalur inti: Goi, Bunpou, Kanji, Dokkai, dan Choukai; ditambah membaca kana, percakapan, dan menulis.
- Status materi: diperkenalkan, pernah berhasil, perlu diulang, dan stabil setelah beberapa pengujian tertunda.
- Bedakan menyelesaikan materi, mengenali jawaban, dan menghasilkan jawaban sendiri.
- Tampilkan area yang memerlukan latihan berikutnya dan alasan rekomendasinya.
- Progres didasarkan pada percobaan nyata; penilaian tutor AI diberi konteks dan dapat ditinjau pengguna.
- Streak bersifat tambahan. Hari yang terlewat tidak menghapus hasil belajar.
- Riwayat tetap tersimpan ketika materi direvisi; perubahan paket tidak mengubah hasil lama secara diam-diam.

## 14. Tahapan implementasi

| Tahap | Cakupan | Kriteria selesai |
| --- | --- | --- |
| 0. Brief dan uji interaksi | Profil, referensi visual, wireframe, percobaan canvas iPad | Arah produk jelas dan menulis nyaman pada perangkat pengguna |
| 1. Kebiasaan belajar inti | Akses pribadi, Hari ini, materi awal, kosakata, review, progres, latihan tulis dasar | Satu sesi belajar dapat selesai dan hasilnya tersimpan lintas perangkat |
| 2. Belajar dari video | Video lokal + SRT/VTT Jepang, teks dengan bantuan baca, pembahasan kata/kalimat, simpan kata | Satu video dapat dipelajari dan kata masuk ke jadwal review |
| 3. Tutor dan adaptasi | Tutor teks, koreksi kalimat, PR, catatan kesalahan, paket empat/tujuh hari | Percakapan dan PR memengaruhi rekomendasi belajar berikutnya |
| 4. Media dan tulisan lanjutan | Transkripsi, latihan suara, seleksi goresan lanjutan, pengenalan tulisan bebas | Hasil pengenalan dapat diperiksa, dikoreksi, dan dipakai dalam latihan |
| 5. Penyempurnaan personal | Offline terpilih, ekspor, rekomendasi lebih baik, fitur sesuai pemakaian | Pengembangan mengikuti kebutuhan yang terbukti selama penggunaan |

Setiap tahap diuji sebelum cakupannya diperluas. Urutan tahap video dan tutor dapat ditukar jika pengguna memiliki prioritas yang lebih kuat. Ini urutan dependensi dan manfaat, belum estimasi tanggal pengerjaan.

## 15. Ukuran keberhasilan awal

- Pengguna dapat menentukan kegiatan hari ini tanpa menelusuri banyak menu.
- Kata dari video dapat dipakai kembali dalam latihan aktif.
- Menulis di iPad tidak kehilangan goresan saat berpindah aktivitas atau memutar layar.
- Kesalahan yang berulang menghasilkan latihan ulang yang relevan.
- Materi dapat bertambah tanpa reset progres.
- Aktivitas inti tetap berguna saat fitur AI dimatikan.
- Pengguna dapat melihat serta membatasi pemakaian AI dan mengekspor data belajarnya.

Target performa, akurasi pengenalan, dan hasil pembelajaran perlu diukur pada tahap terkait. Prototipe v0.1 kini tersedia untuk sebagian alur; cakupan implementasi serta pengujiannya dicatat di [README](../README.md) dan [catatan validasi](VALIDATION.md).

## 16. Pengembangan dan perbaikan bertahap

Referensi baru dapat ditambahkan kapan saja. Setiap masukan dicatat sebagai kebutuhan yang dikonfirmasi pengguna, usulan untuk dicoba, atau pengembangan berikutnya. Gambar dari satu fitur tidak dianggap menentukan seluruh aplikasi.

Satu iterasi berfokus pada satu alur yang dapat dicoba dari awal sampai selesai. Setelah dicoba, catat bagian yang membingungkan, langkah yang terlalu banyak, kebutuhan yang belum tertangani, dan hasil perbaikannya. Riwayat serta materi pengguna dipertahankan saat susunan halaman berubah.

Iterasi wireframe pertama mencakup Hari ini, belajar dari satu potongan video sampai menyimpan kata, serta memilih satu huruf sampai mencoba menulis. Kurikulum, tutor, review, progres, dan PR tetap menjadi bagian dari cakupan produk meskipun belum terlihat dalam gambar referensi.

# Eksplorasi UX dan tampilan

Status: usulan UX dengan tampilan awal prototipe v0.1 yang dapat dicoba. Implementasi menggunakan warna kertas hangat, aksen hijau, dan ruang tulis lapang berdasarkan referensi yang tersedia. Identitas serta detail tampilan dapat diperbaiki dari umpan balik pengguna.

## Referensi lokal yang sudah ditinjau

ExampleImg1 menunjukkan video dan pembahasan kalimat dengan furigana, romaji, terjemahan, serta penanda pada potongan teks. ExampleImg2 dan ExampleImg3 menunjukkan susunan video di kiri dan transkrip di kanan pada layar mendatar. ExampleImg4 menunjukkan tabel kana dan panel detail karakter dengan panduan goresan serta tombol audio.

ExampleImg5 menambahkan penekanan pada lima bidang: Goi, Bunpou, Kanji, Dokkai, dan Choukai. Di Belajar, pengguna dapat masuk ke tiap bidang untuk melihat materi, latihan, serta progresnya. Kelompok ini juga dapat digunakan untuk menyaring PR dan latihan campuran.

Temuan, batas pengamatan screenshot, dan prioritas penerapannya tersedia di [tinjauan referensi](REFERENCE_REVIEW.md). Gambar ini membantu merancang ruang video dan huruf. Pilihan tampilan aplikasi secara menyeluruh tetap dikembangkan bersama pengguna.

## Prinsip dari referensi anti-slop

[Repo anti-slop](https://github.com/miqdadbadjuber/anti-slop) menekankan bahwa filter kualitas tetap memerlukan arah desain. Prinsip yang diambil sebagai masukan: keputusan visual punya tujuan, kontrol berfungsi, angka memiliki bukti, dan pengalaman tetap baik saat kosong, memuat, gagal, atau dipakai dengan keyboard. Bentuk kartu, gradien, dan teknik visual lain dinilai berdasarkan kegunaannya.

Implikasi untuk produk ini: komposisi halaman mengikuti kegiatan belajar yang sedang dilakukan. Arah visual dikembangkan dari preferensi, gambar referensi, serta pengalaman mencoba prototipe. Dokumen ini tetap menjadi bahan iterasi; hasil pemeriksaan implementasi dicatat dalam [catatan validasi](VALIDATION.md).

## Tiga arah untuk dipilih

| Arah | Karakter | Cocok jika |
| --- | --- | --- |
| Buku belajar modern | Tenang, tipografi nyaman, ruang tulis lapang, pembahasan tersusun | Fokus membaca dan menulis panjang |
| Aplikasi belajar | Warna lebih terasa, respons interaksi singkat, penanda latihan jelas | Membutuhkan suasana belajar yang lebih bermain |
| Studio belajar | Kontrol lebih padat, panel video dan pembahasan berdampingan | Sering bekerja dengan video dan banyak catatan |

Arah dapat digabung secara terbatas setelah ada referensi. Misalnya ketenangan buku untuk materi dan kepadatan studio untuk video. Ornamen Jepang, maskot, logo, dan ilustrasi belum menjadi kebutuhan yang diputuskan.

## Navigasi yang diusulkan

Navigasi utama berisi lima tujuan: Hari ini, Belajar, Review, Praktik, dan Pustaka. Progres dibuka dari ringkasan Hari ini atau menu profil. Pengaturan berada pada lokasi tetap.

- Desktop: navigasi samping ringkas, judul halaman jelas, dan panel pembahasan saat diperlukan.
- iPad: navigasi menyesuaikan ruang; area tulis tetap dominan ketika berlatih.
- Ponsel: lima tujuan utama di bagian bawah dengan label teks yang terlihat.
- Masuk dari kata/video menuju kamus tidak memindahkan pengguna dari aktivitas asal.
- Kembali dari pembahasan mempertahankan posisi video, scroll, dan jawaban yang belum dikirim.
- Setelah fitur bertambah, tempatkan menurut kegiatan pengguna dan evaluasi kembali kepadatan menu.

Ini hipotesis navigasi untuk diuji pada wireframe, bukan jumlah menu yang harus dipertahankan tanpa evaluasi.

## Komposisi halaman

### Hari ini

Urutan informasi: lanjutkan aktivitas terakhir, satu ajakan belajar utama, review yang jatuh tempo, PR terdekat, lalu ringkasan progres. Jumlah dan isi mengikuti data nyata pengguna.

Contoh label tindakan: “Lanjutkan latihan partikel”, “Ulangi kata yang jatuh tempo”, dan “Perbaiki tulisan terakhir”. Halaman pertama langsung membantu memulai sesi belajar.

### Materi

Satu kolom baca utama dengan teks Jepang yang lapang. Audio, bantuan baca, serta penjelasan berada dekat contoh terkait. Latihan dapat dibuka di tempat dan hasilnya tersimpan sebelum pindah materi.

Untuk huruf, sediakan tabel hiragana/katakana yang dapat difilter per kelompok. Memilih karakter membuka detail dengan bentuk besar, bacaan, audio, serta arah dan urutan goresan. Dari detail yang sama, pengguna dapat beralih ke latihan menjiplak, menyalin, dan menulis dari ingatan.

### Video

Pada layar lebar, video dan teks aktif berada dekat satu sama lain; daftar transkrip dan pembahasan mendapat ruang tersendiri. Pada ponsel, pembahasan menjadi panel bawah yang dapat ditutup tanpa kehilangan posisi pemutaran.

Pengguna dapat memilih “ketuk kata” atau “pilih teks”. Tindakan memilih teks tidak langsung dianggap sebagai perintah membuka kamus; seleksi bawaan browser tetap dapat digunakan.

Pisahkan tampilan Tonton, Baca, dan Latihan sesuai tugas. Teks Jepang tetap menjadi jangkar, sementara furigana, romaji, dan terjemahan memiliki pengaturan tersendiri. Pengguna dapat mengunci tampilan kalimat yang sedang dipelajari; kontrol Ikuti video mengembalikan transkrip ke posisi pemutaran.

Pada iPad mendatar, uji video dan transkrip berdampingan seperti ExampleImg2–3. Panel penjelasan menggunakan ruang transkrip atau dibuka sesuai kebutuhan agar teks tetap terbaca. Pada layar tegak, urutkan video, kalimat aktif, dan transkrip; kontrol utama tetap dekat pemutar. Perubahan orientasi mempertahankan posisi pemutaran dan kata yang dipilih.

### Menulis

Instruksi berada di atas, alat di tepi, dan canvas menggunakan sebagian besar ruang. Koreksi muncul setelah pengguna memilih Periksa. Bantuan goresan dan jawaban memiliki kontrol terpisah agar latihan recall tetap bermakna.

Alat Tulis dan Pilih punya status aktif yang jelas. Seret untuk menggeser goresan hanya aktif pada mode Pilih. Putaran layar dan perubahan panel mempertahankan koordinat tulisan melalui penyimpanan goresan yang tidak terikat ukuran piksel tampilan.

### Percakapan

Tampilkan skenario dan tujuan singkat. Pesan tutor menjaga giliran bicara agar pengguna mendapat ruang menjawab. Hasil koreksi dapat dilipat supaya riwayat percakapan tetap mudah diikuti.

## Teks Jepang dan aksesibilitas

- Gunakan penandaan bahasa yang benar untuk teks Indonesia dan Jepang serta ruby untuk furigana.
- Uji keterbacaan kanji, tanda baca Jepang, dan furigana pada ukuran kecil dan pembesaran layar.
- Pilih font berdasarkan keterbacaan serta biaya unduh; periksa font Jepang bawaan perangkat dahulu.
- Romaji, furigana, dan terjemahan memiliki sakelar terpisah dan mengingat preferensi pengguna.
- Informasi benar/salah memiliki teks atau bentuk pendamping warna.
- Kontrol penting dapat dijangkau keyboard; fokus terlihat dan panel dapat ditutup dengan Escape.
- Tindakan geser dan lasso memiliki alternatif yang sesuai untuk pengguna sentuh atau keyboard.
- Hormati preferensi pengurangan animasi. Gerak dipakai untuk menunjukkan perubahan yang perlu dipahami.
- Semua label, bantuan, dan pesan kegagalan menggunakan bahasa Indonesia yang jelas.

## Keadaan yang perlu dirancang

| Keadaan | Respons yang diharapkan |
| --- | --- |
| Belum ada riwayat | Jelaskan satu langkah pertama yang dapat dilakukan |
| Belum ada video | Tawarkan tambah video/subtitle dengan format yang didukung |
| Sedang menyimpan | Tunjukkan status dekat aktivitas terkait tanpa menghalangi |
| Offline | Jelaskan data yang tersimpan di perangkat dan yang belum tersinkron |
| API key belum dipasang | Fitur inti tersedia; fitur AI menjelaskan kebutuhan pengaturannya |
| Batas AI tercapai | Pertahankan jawaban pengguna dan tawarkan latihan tersimpan |
| Subtitle/OCR meragukan | Pengguna dapat memperbaiki hasil sebelum penilaian |
| Proses video gagal | Tampilkan tahap yang gagal dan pilihan mencoba ulang |
| Review menumpuk | Tawarkan sesi pendek dan kurangi materi baru |

## Pemeriksaan desain saat UI tersedia

Evaluasi satu sesi nyata pada desktop, ponsel, iPad tegak, dan iPad mendatar. Periksa jalur mulai belajar, simpan kata, review, menulis, koreksi, serta kembali ke aktivitas semula.

Catat apa yang sudah diuji dan apa yang belum: keterbacaan, pembesaran teks, keyboard, target sentuh, keadaan gagal, perubahan orientasi, dan biaya unduh awal. Hasil pengujian menjadi dasar revisi sebelum tampilan disebut siap dipakai.

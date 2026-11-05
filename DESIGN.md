# Arah desain LearnJapanese

Catatan pengguna, 29 Oktober 2026: hasil UI revisi 0.9 masih terasa terlalu generik dan susunan materi belum jelas. Arah di bawah menjadi konteks implementasi yang perlu dievaluasi ulang terhadap gambar referensi pengguna; bukan tanda bahwa komponen dan komposisi saat ini sudah disetujui. Pekerjaan berikutnya mengikuti [aturan anti-slop proyek](docs/ANTI_SLOP.md). Instalasi aturan belum mengubah tampilan aplikasi.

Revisi 0.10, 4 November 2026: ruang belajar dengan satu bab berikutnya yang jelas, teks Jepang dominan, serta alat pendukung yang mudah dijangkau. Perapihan melanjutkan pekerjaan 30–31 Oktober. Bukti dan batas pemeriksaan ada di [docs/EVALUATION_10.md](docs/EVALUATION_10.md); evaluasi ini bukan persetujuan desain oleh pengguna. Referensi Hourly Kana/video dan riset platform sebelumnya ada di [docs/UI_REDESIGN_09.md](docs/UI_REDESIGN_09.md).

Design Read: ruang belajar bahasa Jepang untuk pelajar berbahasa Indonesia, dengan permukaan kertas terang, coral untuk tindakan belajar, dan biru kehijauan untuk audio. ENERGY 2 / RHYTHM 2 / MOTION 1.

## Sistem visual

- Kertas putih, latar `#f8f9f7`, tinta `#29332f`. Coral `#b9324c` untuk aksi utama dan status navigasi; biru kehijauan `#225d65` untuk audio. Hijau `#296545` menandai keberhasilan bersama teks. Teks pendukung `#5e6862`; batas kontrol `#7b867e` dibedakan dari garis pemisah dekoratif `#dce1dc`.
- Tipografi kontrol dan heading memakai system sans; huruf Jepang tetap HTML agar dapat dipilih, dibaca, diberi furigana, dan dikoreksi. Tanpa ketergantungan unduhan font.
- Radius mengikuti fungsi: 3–4 px pada kisi huruf, 8 px pada kontrol, 12–16 px pada ruang aktivitas/dialog. Bayangan hanya pada lapisan dialog. Feedback hover/press pendek; reduced motion tetap dihormati. Outline keyboard terlihat.
- Ikon SVG orisinal 24×24, garis membulat, ukuran konsisten. Glyph Jepang adalah aksen pada materi; tombol penting berlabel.
- Ilustrasi kartu kana dan pratinjau transkrip dibuat dengan HTML/CSS. Sampul sumber berupa tipografi aplikasi, bukan sampul media asli. Foto profil/statistik/materi fiktif tidak digunakan.

## Susunan dan interaksi

- Desktop: sidebar dua kelompok dan konten utama. Ponsel: Hari ini, Jalur, Materi, Review, Lainnya. Semua alat tetap terjangkau dari menu pencarian tujuan; shortcut Ctrl/Cmd+K.
- Beranda: bab yang belum selesai, bidang materi, lalu latihan singkat. Kata pilihan dan latihan gambar dapat dibuka saat diperlukan. Rencana menit bukan catatan waktu belajar yang telah dilakukan. Bab yang sudah selesai mengarahkan saran ke bab berikutnya; aktivitas lama tetap dapat diulang.
- Materi tetap memakai layout sesuai pekerjaan: kisi kana, indeks kamus, langkah pembaca bab, flashcard, buku tulis, serta pemutar/transkrip. Tidak menyamakan seluruh fitur menjadi kartu yang identik.
- Jelajah: koleksi sumber yang dapat dicari, difilter, dan disimpan. Sumber luar dibuka di tab baru dengan penanda. Kategori/tingkat milik penyedia tidak dipetakan sembarangan ke JLPT.
- Video: pemutar gelap dan transkrip terang, kata bisa diperiksa, percakapan bisa diulang, romaji/terjemahan bisa disembunyikan. Pengaturan transkripsi dan koreksi tetap dapat ditemukan. Terjemahan pribadi ditulis pengguna, bukan terjemahan otomatis.
- Pergantian halaman tetap melindungi tulisan, transkrip, dan progres bab yang belum berhasil disimpan. Dialog mendukung Escape, fokus, dan pengembalian fokus.
- Sasaran ketuk kata interaktif minimal 44 px, dengan sela antarkata agar pilihan arti dapat dibuka di ponsel. Tautan sumber mendapat tinggi yang sama. Bacaan, arti, dan audio tetap berdekatan seperti referensi contoh2/contoh5; kuis menyembunyikan bantuan yang membocorkan jawaban hingga pembahasan.

## Data, batas, dan struktur

Progres mencatat aktivitas, bukan sertifikasi penguasaan. Koreksi tulisan adalah heuristik geometris. Korpus/materi belum ditinjau pengajar. iPad/Safari/Pencil fisik perlu uji perangkat asli.

API jpdb belum terhubung. Riset mengonfirmasi keberadaan API, bukan endpoint katalog/streaming. Jangan mengarang skor kesulitan atau persentase kata dikenal. Sumber eksternal ditautkan; tidak di-scrape.

`src/app/globals.css` menyimpan token dan mengimpor CSS per fitur di `src/styles/`: `shell`, `dashboard`, `learning`, `writing`, `reference`, `workbooks`, `media`, `roadmap`, `course`, dan `explore`. Aturan diperbaiki di stylesheet pemiliknya; tidak ada `refresh.css` atau lapisan override per revisi. `navigation.ts` menjadi daftar tujuan bersama desktop/ponsel/pencarian. `discovery.ts` memuat metadata sumber terpisah dari UI. Aset, lisensi, ID soal, IndexedDB v1, dan kontrak cadangan lama dipertahankan.

Validasi layout mencakup 320, 390, 768, 1024, dan 1440 px, termasuk modal/kamus/tulisan. Screenshot perlu diperiksa setelah perubahan, selain pemeriksaan overflow otomatis.

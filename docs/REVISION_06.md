# Revisi 0.6 — Roadmap sebagai ruang belajar mandiri

24 Oktober 2026. Melanjutkan data kurikulum yang disiapkan pada 22 Oktober. Perubahan lokal; belum commit, push, atau deploy.

## Perilaku baru

Roadmap membuka modul, bab, dan langkah belajar di `#roadmap`. Tombol bab tidak lagi mengalihkan ke Belajar atau Bank latihan. Setiap modul menjelaskan bekal yang disarankan; semua bab dapat dipilih tanpa penguncian. Bab aktif dan langkah terakhir dilanjutkan setelah reload.

Tersedia **14 modul, 37 bab, dan 201 langkah**: 9 bab Fondasi, 8 N5, serta masing-masing 5 N4–N1. Fondasi mencakup kelompok hiragana, variasi bunyi, dan katakana. Tiga bab pengantar N5 mendahului lima konteks sehari-hari. Dua puluh lima teks konteks lama digunakan kembali dengan bekal kata Indonesia, panduan kanji, penjelasan pola, kuis, soal menyimak berbeda dari membaca, dan tugas penggunaan.

- Materi: penjelasan, kata/bacaan/arti, audio, contoh interaktif, dan panduan goresan. Ruang menulis dapat dibuka di dalam Roadmap; goresan tetap memakai penyimpanan dan perlindungan draf yang sudah ada.
- Kuis: pilihan sebelum diperiksa, hasil pemeriksaan, dan bantuan tersimpan. Jawaban salah atau belum diperiksa tidak menuntaskan langkah baru. Mengulang latihan tidak menghapus penyelesaian sebelumnya.
- Menyimak: memakai `useLearning().speak`. Flag `listened` mencatat audio berhasil **mulai** diputar, bukan bukti didengar sampai akhir. Tanpa audio, pengguna dapat memilih bantuan teks; penggunaan bantuan dicatat dan ditampilkan. Teks soal tidak terbuka otomatis sebelum menjawab kecuali bantuan dipilih.
- Praktik: catatan disimpan otomatis, maksimal 4.000 karakter. Tugas baru dapat dicatat selesai setelah ada isi; tulisan bebas belum dinilai otomatis. Memulihkan cadangan saat catatan terbuka memperbarui isi yang terlihat.
- Penyimpanan: status menunggu/berhasil/gagal, tombol coba kembali, dan perlindungan meninggalkan draf gagal. Penyelesaian baru muncul setelah transaksi berhasil. Menulis cepat tetap memakai antrean transaksi provider.
- Checklist refleksi, rencana durasi, 48 ungkapan, koleksi, review, workbook, dan video tetap tersedia. Checklist lama dipisah dari hitungan penyelesaian bab.

## Data dan kompatibilitas

`LearningState.course` opsional; versi state dan IndexedDB tetap 1. Posisi aktif, `completedSteps`, `responses`, dan `notes` masuk cadangan JSON serta snapshot akun lewat alur yang sudah ada. Validator bersama membatasi ID, ukuran koleksi/catatan, pilihan numerik, boolean, duplikasi, dan key berbahaya. ID arsip yang tidak terdapat dalam katalog tetap dipertahankan; bab yang hilang tidak menyebabkan crash.

Latihan membaca dan pola lama diakui hanya melalui `sourceLessonId` yang cocok. Satu latihan lama tidak menuntaskan seluruh bab. Menyimak lama tidak diakui otomatis karena pertanyaannya berbeda. Penyelesaian latihan membaca/pola baru juga masuk `completedLessons` dengan ID lama yang sesuai.

## Cakupan dan sumber

Jalur ini belum merupakan silabus resmi lengkap. N4–N1 adalah latihan konteks terpilih; pengantar konjugasi N4 dan cakupan tata bahasa yang lebih luas masih perlu ditambah. Penyelesaian kegiatan tidak membuktikan penguasaan level atau menjamin kelulusan. Materi belum ditinjau pengajar; JF/CEFR tidak dipetakan langsung ke JLPT.

Rujukan primer diperiksa kembali pada 24 Oktober: [pendekatan Irodori](https://www.irodori.jpf.go.jp/en/about.html), [topik Irodori Starter](https://www.irodori.jpf.go.jp/en/starter/pdf.html), dan [deskripsi kemampuan JLPT](https://www.jlpt.jp/e/about/levelsummary.html). Materi aplikasi menggunakan teks orisinal, bukan salinan buku tersebut.

## Pemeriksaan

Lihat [VALIDATION.md](VALIDATION.md) untuk hasil tes akhir dan artefak. Konfigurasi Playwright produksi kini mengganti `webServer` dari konfigurasi dasar melalui object spread; pemanggilan `defineConfig(base, overrides)` sebelumnya menggabungkan dua server sehingga server dev ikut dijalankan. Hasil produksi tetap diuji pada port 3002. Teardown Windows masih dapat tertahan dan memerlukan penghentian hanya PID server pengujian yang terverifikasi.

Tidak ada pengujian layanan Supabase/Vercel live, audit pengajar, uji Safari/iPad fisik, atau pengunduhan ulang model suara/transkripsi besar pada revisi ini.

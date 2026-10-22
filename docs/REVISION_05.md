# Revisi 0.5 — perlindungan progres sebelum perluasan materi

22 Oktober 2026. Pengguna meminta membaca `FUTURE_UPDATES_DISCUSSION.md` dan mengizinkan penerapan usulan yang sesuai. Tahap ini menerapkan fondasi kompatibilitas progres dan katalog workbook; cakupan empat kebutuhan tetap dicatat terpisah di dokumen diskusi.

## Perubahan

- Checklist roadmap dan 48 ungkapan memakai ID yang ditulis pada masing-masing entri. Nilai ID yang sudah terbit dipertahankan persis, termasuk awalan `corpus-` pada koleksi/review ungkapan. Mengubah urutan atau menyisipkan entri tidak lagi menghitung ulang identitasnya. Jangan memakai ulang ID lama untuk materi lain.
- Jumlah checkpoint dihitung dari daftar materi. Cadangan menerima ID checklist lama serta ID deskriptif baru seperti `N3-reading-summary`. ID deskriptif yang tidak lagi muncul di katalog tetap disimpan, sehingga arsip progres tidak dibuang hanya karena materi dipindah/dihapus.
- Percobaan workbook baru menyimpan salinan kelompok soal, nomor, kunci, tingkat, edisi, URL sumber, dan checksum PDF saat dimulai. Koreksi katalog berikutnya berlaku untuk percobaan baru; draf yang sudah dimulai memakai salinan kuncinya sendiri. Hasil menampilkan skor/total yang tersimpan.
- Pilihan bagian workbook tersimpan dengan ID kelompok. Setelah reload dan membuka workbook yang sama, draf kembali ke bagian terakhir yang berhasil disimpan.
- Draf lama tanpa versi kunci tetap terbaca. UI menjelaskan keterbatasan tersebut dan menyediakan tombol **Lanjutkan dengan edisi tersedia** setelah pengguna mencocokkan nomor soal. Jawaban dan waktu mulai dipertahankan; kunci saat ini baru dilekatkan ketika tombol dipilih. Aplikasi tidak mengklaim bisa mengetahui versi asli draf yang dahulu tidak dicatat.
- IndexedDB dan impor/ekspor JSON maupun payload cadangan akun memakai validator isi progres yang sama. Data lokal tidak valid ditolak sebelum ditampilkan sebagai progres aktif, dan penulisan dinonaktifkan agar data asli tidak tertimpa state kosong.
- Pilihan edisi workbook berasal dari `workbooks.json`, dengan keadaan kosong jika tingkat tertentu belum memiliki workbook. Teks membedakan tahun penerbitan workbook dari tahun ujian. Katalog nyata masih 10 workbook edisi 2012/2018; edisi 2030 hanya fixture pengujian dan tidak disertakan pada data publik.

## Format dan kompatibilitas

`LearningState.version` dan versi IndexedDB tetap `1`; pembaruan ini menambahkan field opsional `ExamAttempt.workbook` dan `ExamAttempt.activeGroupId`. Tidak ada penghapusan database, penggantian nama database, migrasi ID, atau perubahan tabel Supabase. Cadangan versi lama tetap dapat dipulihkan.

Revisi aplikasi (0.5), checksum materi (`Workbook.sha256`), dan versi skema progres (`LearningState.version`) memiliki fungsi berbeda. Menambah materi tidak otomatis berarti menaikkan versi skema. Jika format wajib berubah nanti, buat migrasi dan fixture lama tersendiri sebelum mengubah versi.

Fixture `tests/fixtures/published-material-ids.json` mengunci hubungan ID–isi dari revisi 0.4. Penambahan baru memakai ID permanen yang belum pernah digunakan; perubahan substansial pada arti materi perlu kebijakan pemetaan/arsip yang eksplisit.

Rollback ke source 0.4 masih dapat membaca field dasar versi 1, tetapi kode lama tidak menerapkan perlindungan salinan kunci dan tidak mengenali ID checklist deskriptif baru. Jangan menganggap rollback source mengembalikan seluruh perilaku kompatibilitas. Materi baru dengan ID deskriptif belum ditambahkan pada rilis ini.

## Audit kelanjutan aktivitas

| Aktivitas | Yang pulih dari penyimpanan | Yang belum pulih otomatis |
| --- | --- | --- |
| Workbook | Jawaban, waktu mulai, hasil, salinan kunci untuk percobaan baru, bagian terakhir | Pilihan yang transaksinya belum selesai; pilihan workbook pada halaman kembali ke edisi terbaru saat reload |
| Pelajaran | Aktivitas jawaban yang diperiksa dan ID pelajaran yang ditandai selesai | Dialog terbuka, pilihan yang belum diperiksa, posisi membaca |
| Tulisan | Percobaan/cell yang sudah ditekan **Simpan latihan** | Goresan setelah penyimpanan terakhir; peringatan keluar bukan autosave |
| Review | Rating dan jadwal yang berhasil disimpan | Posisi kartu terbuka dan hitungan sesi di memori; antrean dibentuk ulang dari jadwal |
| Video | Media/transkrip yang berhasil disimpan pada database media; impor subtitle/hasil transkripsi memicu penyimpanan | Koreksi manual sebelum **Simpan video & transkrip**, posisi pemutar dan pilihan sesi |

PDF/audio workbook tetap berada di situs penerbit. Salinan kunci lokal tidak membekukan isi dokumen eksternal. Workbook yang dihapus dari katalog belum memiliki tampilan arsip mandiri, walaupun attempt dan snapshot-nya tetap disimpan.

Snapshot Supabase tetap manual. Pengujian kompatibilitas parser payload bukan pengujian dua perangkat atau database Supabase nyata. Video tidak ikut snapshot akun maupun JSON progres. Penggantian domain/browser/profil tetap menggunakan penyimpanan berbeda.

## Verifikasi

Jalankan `npm run deploy:check` untuk TypeScript, aset bacaan lokal, tes unit, build produksi, dan seluruh E2E Chromium. Tes baru mengubah kunci dan urutan kelompok saat halaman dimuat ulang; skor tetap mengikuti snapshot. Fixture progres lama membuktikan checklist, ungkapan, interval review, dan jawaban draf tetap dipertahankan. Data bersarang tidak valid diuji langsung di IndexedDB agar tidak tertimpa.

Hasil eksekusi dicatat pada [VALIDATION.md](VALIDATION.md). Tidak menguji ulang model audio besar, akurasi subtitle, atau layanan produksi pada revisi ini.

## Kelanjutan empat kebutuhan

1. **Progres:** dasar ID dan workbook diterapkan. Autosave draf pelajaran/tulisan, posisi media/review, pemberitahuan versi baru, konflik multi-tab/perangkat, dan migrasi lintas versi masih memerlukan tahap berikutnya.
2. **Subtitle:** belum mengganti model. Evaluasi memerlukan klip bermasalah dan teks acuan; keputusan lokal/server, biaya, serta pengiriman audio belum dibuat.
3. **Kurikulum:** belum menambah bab. Tahap berikutnya memverifikasi rujukan dan memetakan materi yang ada ke tujuan, prasyarat, pelajaran, dan evaluasi dengan ID permanen.
4. **JLPT:** pemilih katalog dan penjelasan sumber diperbaiki. Belum menambah sumber, edisi, atau soal; perlu verifikasi sumber primer dan inventaris kekosongan sebelum impor.

# Lanjutkan dari sini

Workspace `D:\LearnJapanese`. Next.js 16.4.2 / React 19 / TypeScript / Node 22.x. Antarmuka Indonesia; korpus impor masih Inggris. Baca `AGENTS.md`, `DESIGN.md`, dan `docs/EVALUATION_03.md`. Panduan Next yang terpasang memakai ekstensi `.md` pada `node_modules/next/dist/docs/`.

## Kelanjutan future updates — 22 Oktober 2026, revisi 0.5

Baca **[docs/FUTURE_UPDATES_DISCUSSION.md](docs/FUTURE_UPDATES_DISCUSSION.md)** dan **[docs/REVISION_05.md](docs/REVISION_05.md)**. Pengguna kini mengizinkan penerapan usulan yang sesuai. Tahap pertama mempertahankan ID checklist/ungkapan sebagai ID permanen, menyimpan salinan kunci dan bagian terakhir workbook, menyamakan validasi IndexedDB/JSON/payload akun, dan mengambil pilihan edisi dari katalog. ID serta format progres versi 1 lama dipertahankan; tidak ada reset atau migrasi database.

Model transkripsi, peta kurikulum lengkap, tambahan soal/sumber JLPT, dan autosync belum diterapkan. Koleksi tetap 10 workbook edisi 2012/2018. Draf workbook lama tanpa kunci tersimpan memerlukan pencocokan PDF melalui tombol **Lanjutkan dengan edisi tersedia**; versi aslinya tidak ditebak. Audit draf fitur lain dan batas rollback ada di revisi 0.5. Hasil pemeriksaan terbaru ada di `docs/VALIDATION.md`. Perubahan lokal belum di-commit, di-push, atau di-deploy.

Validasi revisi 0.5: **36 unit, 29 E2E produksi, TypeScript, dan build lulus** lewat `npm run deploy:check` (exit 0). Enam E2E terarah juga lulus. Runner Windows sempat tertahan ketika menutup server pengujian; proses Next milik pengujian dihentikan secara terarah dan kedua runner kemudian selesai normal. Screenshot workbook desktop/ponsel telah diperiksa.

Status layanan terbaru dari percakapan: pengguna sudah melakukan update Vercel, menjalankan SQL Supabase, membuat pengguna Auth, mengisi URL/publishable key pada Vercel sebagai **Config** untuk variabel `NEXT_PUBLIC_`, dan melakukan redeploy. Pengguna melaporkan **“Cadangan akun berhasil disimpan”**. Koneksi penyimpanan ini berhasil menurut UI aplikasi; database/dashboard belum diperiksa langsung oleh agent. Supabase tetap snapshot manual, belum autosync; video tetap lokal. Ini memperbarui catatan lama yang belum mengetahui konfigurasi layanan pengguna.

## Checkpoint implementasi — 21 Oktober 2026, revisi 0.4

Persiapan update Vercel: pengguna menyatakan website sudah pernah di-deploy. Remote lokal adalah `https://github.com/Oikpe/learn-japanese-.git`, branch `main`; jangan lagi menganggap belum ada remote atau deployment. URL/proyek Vercel dan koneksi branch produksi belum terverifikasi pada sesi ini. Panduan update proyek lama ada di `docs/UPDATE_VERCEL.md`.

`prebuild` sekarang menjalankan `assets:readings` dan tes unit, sehingga Vercel menyiapkan aset romaji otomatis sebelum `next build`. `npm run deploy:check` menjalankan TypeScript dan pemeriksaan produksi (build + seluruh E2E melalui `playwright.production.config.ts`, port 3002). Konfigurasi produksi ikut ZIP backup source. Pemeriksaan ini tidak melakukan commit, push, atau deployment.

Hasil persiapan: TypeScript, 32 tes unit, build produksi, dan 25 E2E pada hasil produksi lulus. Tes review menunggu hasil simpan sebelum reload; konteks sentuh menggunakan base URL konfigurasi, sehingga tidak lagi menuju server dev saat menguji produksi. Source terbaru dicadangkan di `backups/`; pengguna dapat mengikuti langkah commit/push pada panduan update untuk memublikasikannya ke proyek Vercel lama.

Permintaan terakhir melanjutkan pekerjaan Astra yang terputus: penjelasan transkrip/biaya, romaji, koreksi sinkronisasi, roadmap, dan tambahan ungkapan/tips. Pekerjaan Astra tetap ada; sesi lanjutan menyelesaikan pemeriksaan dan perbaikannya. Baca `docs/REVISION_04.md` untuk rincian dan batas fitur, serta `docs/VALIDATION.md` untuk hasil tes terbaru.

Tersedia `#roadmap` dengan enam tahap kana–N1, checklist persisten, rencana waktu, dan tautan ke materi/bank latihan sesuai tahap. Tab Ungkapan & tips berisi 48 ungkapan asli lengkap dengan bacaan, arti Indonesia, contoh, tips, audio, kuis, dan simpan ke review. Ditambahkan tautan buku kosakata Indonesia Marugoto serta audio daftar kata Irodori.

Romaji lokal sudah terhubung ke `JapaneseText`: `public/workers/readings.js`, `src/lib/readings.ts`, dan `RomajiLine`. Aset sekitar 18,1 MB beserta lisensi sudah tersedia di `public/vendor/readings`; regenerasi dengan `npm run assets:readings`. Bacaan dimuat saat teks mendekati layar; E2E harus menggulir ke teks sebelum menunggu romajinya.

Video memakai `useCueClock` dan `CueTimingEditor`: pembaruan mengikuti jam media, edit waktu tiap bagian, dan ekspor VTT dengan offset. Impor/transkripsi baru mereset offset ke nol. Mengganti transkrip yang lebih pendek tidak lagi mengakses caption di luar indeks; kecepatan terpilih diterapkan ulang saat media berganti.

**Jangan mengklaim timestamp/penyorotan kata sudah tersedia.** Whisper tetap memakai `return_timestamps: true` per potongan, bukan `'word'`. Sorotan mengikuti potongan ucapan, yang dapat berisi lebih dari satu kalimat. Peningkatan clock tidak memperbaiki akurasi timestamp model. Tidak ada biaya API dalam implementasi lokal ini; komputasi/unduhan tetap diperlukan. Pekerjaan lanjutan bila diminta: alignment kata dengan model yang mendukungnya dan uji bahasa Jepang nyata.

Tes unit materi sekarang menerima konjugasi melalui bentuk dasar Kuromoji. Checkbox yang tersimpan asinkron diuji dengan klik + tunggu checked, bukan asumsi perubahan langsung sebelum IndexedDB selesai. Hasil akhir revisi 0.4: **32 tes unit, 25 E2E Chromium, TypeScript, dan build produksi lulus**. Model besar tidak diuji ulang; batas akurasinya tetap seperti revisi 0.3. Enam gambar evaluasi di stage tetap utuh. Server dev pada port 3000 digunakan untuk evaluasi lokal. Cadangan source terbaru dibuat dengan `npm run backup:source` di `backups/`; progres browser harus diekspor terpisah.

## Prioritas pengguna dan pekerjaan terbaru

Evaluasi pengguna meminta perombakan tampilan, audio/kosakata di materi, video/transkrip, mnemonik seperti gambar, dan cakupan N5–N1 dari beberapa sumber sejak 2010. Permintaan ini menggantikan catatan lama yang menunda video sebelum deployment.

Implementasi revisi 0.3 selesai secara lokal: jurnal dan daftar materi, korpus 7.811 kosakata/2.383 kanji/526 grammar, seluruh panduan KanjiVG, 25 teks Indonesia dengan 75 variasi latihan, 506 tautan resmi, 10 workbook/1.001 kunci dengan penilaian mentah, teks interaktif, mnemonik tersimpan, review empat rating, Kokoro lokal, serta unggah video/Whisper/SRT/VTT/sinkronisasi/loop/koreksi/simpan/ekspor.

Pemeriksaan terakhir: TypeScript, 27 unit dan 21 E2E Chromium serta build lulus. Audio lokal benar-benar diputar (24 kHz, RMS nonnol) pada browser tanpa suara Jepang OS. Whisper Base menghasilkan transkrip dari rekaman Jepang nyata; hasilnya masih bisa keliru. Lihat `artifacts/*-qa.json` dan `docs/EVALUATION_03.md`; jangan mengklaim akurasi bahasa tervalidasi guru.

## Menjalankan

```powershell
npm ci
npm run dev
npm run check
npm run test:e2e
```

Server pengembangan berjalan pada port 3000 dan dibiarkan untuk evaluasi pengguna. Data lokal disertakan di `public/data/`; pembaruan jaringan terpisah: `npm run assets:curriculum`. Pemeriksaan model besar terpisah: `npm run verify:media`, `npm run verify:audio`; skrip media memakai fixture rekaman di `references/workbooks/` hasil importer sumber tambahan. Jangan mengunduh model pada semua tes rutin.

## Data, atribusi, dan rahasia

Progres tetap kompatibel dengan IndexedDB `learn-japanese`, store `learning`, key `state`, version 1. Field opsional baru: `mnemonics`, `examAttempts`, `roadmap`. Validasi JSON ada di `src/lib/backup.ts`; file lama tetap terbaca. Jangan menghapus/migrasi data pengguna secara destruktif.

Video/transkrip menggunakan database terpisah `learn-japanese-media`, store `sessions`; menyimpan Blob media. Video tidak ikut backup JSON atau snapshot Supabase. Pengguna bisa mengunduh transkrip VTT. Pergantian halaman melindungi perubahan video yang belum disimpan.

OpenJLPT commit `0d1d3410bec90bd4098a7c72de820543cb4f707c`, lisensi CC BY-SA 4.0 dengan atribusi JMdict/KANJIDIC2/Waller/Tatoeba. KanjiVG commit `70a0b7a`, SVG asli dan JSON CC BY-SA 3.0. Kana AnimCJK tetap LGPL. Pertahankan lisensi, manifest, dan atribusi. Dokumen/rekaman resmi ditautkan, bukan disalin sebagai konten publik aplikasi.

Kokoro/Whisper dimuat melalui Worker. Siapkan suara lokal melalui Pengaturan audio; unduhan pertama besar. Aset G2P Kokoro dari jsDelivr, model dari Hugging Face. Keduanya tidak memerlukan API key. Root `overrides` pada package.json memperbaiki dependensi transitif Node yang tidak digunakan pada jalur browser; audit terakhir nol temuan.

## Batas dan konfigurasi lanjutan

Pengguna sudah memiliki deployment Vercel; identitas proyek dan konfigurasi Supabase pada layanan belum diperiksa dari sesi ini. SDK, Auth, snapshot manual, dan SQL RLS sudah ada dari tahap sebelumnya; tidak ada autosync, penyimpanan cloud video, atau uji dua akun live. Ikuti `docs/DEPLOYMENT.md`; hanya publishable/anon key boleh ada di browser. Jangan memasukkan service-role/secret/password ke chat/source.

Belum semua definisi diterjemahkan ke Indonesia; materi asli belum diperiksa pengajar. Level komunitas tidak menjamin kelengkapan atau kelulusan JLPT. Segmentasi kata terkonjugasi masih terbatas. Video lokal maksimal 15 menit/250 MB; belum ada impor URL YouTube, terjemahan Indonesia otomatis, atau timestamp kata. Safari/iPad/Pencil fisik belum diuji. Koreksi tulisan tetap heuristik, bukan OCR.

Enam gambar evaluasi yang sudah di-stage adalah milik pengguna. Jangan mengubah stage atau menghapusnya. Tidak membuat commit, branch, atau deployment tanpa permintaan.

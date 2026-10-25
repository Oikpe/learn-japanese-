# Lanjutkan dari sini

Workspace `D:\LearnJapanese`. Next.js 16.4.2 / React 19 / TypeScript / Node 22.x. Antarmuka Indonesia; korpus impor masih Inggris. Baca `AGENTS.md`, `DESIGN.md`, dan `docs/EVALUATION_03.md`. Panduan Next yang terpasang memakai ekstensi `.md` pada `node_modules/next/dist/docs/`.

## Persiapan update website — revisi 0.8

Pengguna meminta menyiapkan versi saat ini untuk update website lama dan meminta langkah demi langkah; pengayaan N4–N1 tetap ditunda. [docs/UPDATE_VERCEL.md](docs/UPDATE_VERCEL.md) diperbarui ke revisi 0.8, termasuk commit/push GitHub → proyek Vercel lama, ciri versi baru, dan verifikasi progres. Branch lokal `main`, remote `https://github.com/Oikpe/learn-japanese-.git`, commit sebelum persiapan `915f432`.

Sebanyak 5.295 berkas kode/data/tes/konfigurasi dibandingkan dengan ZIP hasil validasi 25 Oktober: tidak berubah dan tidak ada file tambahan. Hasil 44 unit / 42 E2E / TypeScript / build tetap berlaku; tidak dijalankan ulang untuk perubahan dokumentasi. Konfigurasi build/ignore sesuai, tidak ada SQL atau API key baru yang diperlukan. Source tetap lokal; belum ada commit, push, atau deployment oleh agent. Pengguna akan mengikuti panduan. Dashboard Vercel dan deployment live belum diperiksa.

## Implementasi terbaru — kegiatan harian dan bentuk ない/た, revisi 0.8

**Selesai lokal, 25 Oktober 2026.** Pengguna meminta melanjutkan sesi terputus dan mengonfirmasi **kedua pekerjaan**: menuntaskan pemeriksaan pengayaan revisi 0.7 serta menambahkan kegiatan harian dan bentuk ない/た, dengan hasil akhir rapi. Baca [docs/REVISION_08.md](docs/REVISION_08.md) dan [docs/VALIDATION.md](docs/VALIDATION.md).

Katalog sekarang **14 modul / 40 bab / 222 langkah inti + 180 soal opsional**. Ada 9 bab Fondasi, 11 N5, dan masing-masing 5 N4–N1. Kegiatan harian mendapat pendalaman partikel, waktu, empat akhir sopan, dan dialog. Dua bab baru: `n5-nai-form` dan `n5-ta-form`. Urutan modul ketiga N5: **て → ない → た → akhir pekan**. Ketiga bank baru masing-masing 30 soal termasuk enam audio; total enam bank dan 36 soal audio opsional. Bentuk pilihan ganda, bantuan teks, pembahasan, remedial, dan catatan memakai UI/kontrak simpan yang sudah ada.

File baru: `course-daily-enrichment.ts`, `course-negative.ts`, `course-past.ts`, `course-questions-daily.ts`, `course-questions-nai.ts`, `course-questions-ta.ts`; integrasi di `course.ts` dan `course-references.ts`. Delapan rujukan konsep Yokubi tambahan diperiksa dengan atribusi CC BY 4.0; tidak mengimpor kutipan media pihak ketiga. Materi tetap draf berbantuan AI, belum ditinjau pengajar. N5 belum lengkap; adjektiva dan fungsi lanjutan menjadi kemungkinan kelanjutan, N4–N1 belum diperluas pada sesi ini.

**ID/opsi lama dipertahankan; jangan reset database.** Kegiatan harian lama tetap memiliki ID `words/pattern/check/listening/use`; pendalaman baru `daily-workshop-v1` membuat penyelesaian lama tampil 5/6 dengan catatan/jawaban tetap utuh. Bab baru masing-masing enam langkah inti. ID soal baru `extra-v1-daily-*`, `extra-v1-nai-*`, `extra-v1-ta-*`. Fixture `published-course.json` ditambah 103 entri tanpa mengganti yang lama; kini seluruh 402 langkah inti+opsional tercakup. Skema progres tetap v1 dan bank tidak menjadi syarat bab selesai.

**Validasi akhir: `npm run deploy:check` exit 0 — 44/44 unit, 42/42 E2E Chromium produksi, TypeScript, dan build lulus.** Log: `artifacts/revision8-validation.log`. Tiga E2E baru memeriksa pemulihan kegiatan harian lama, penyelesaian ない dan lanjut た, bantuan/soal tersimpan, remedial, serta tabel/sumber pada 320/390/768/1440 px. Screenshot ponsel/desktop diperiksa. Pemeriksaan lengkap dijalankan di luar sandbox agar penutupan server Windows selesai normal; tidak memerlukan penghentian manual pada run final.

Log lama bernama `enrichment-validation-final.log` **bukan hasil lulus penuh**: masih satu tes tampilan gagal saat menggulir sebelum pergantian soal selesai. Perbaikan penantian judul/status sudah tersimpan saat sesi dilanjutkan; seluruh pengayaan awal sekarang ikut lulus pada run final revisi 0.8. Teks cakupan yang rusak menjadi `?` juga diperbaiki dan hitungan cakupan diselaraskan dengan katalog.

Tidak ada commit/push/deploy. Semua perubahan 0.6–0.8 tetap di working tree. Handoff, README, dan catatan revisi tersimpan. ZIP source dibuat melalui `npm run backup:source` di `backups/`; progres browser dan video harus dicadangkan terpisah. Hasil tes tidak membuktikan akurasi pelafalan, tinjauan pengajar, layanan cloud live, atau dukungan iPad/Safari fisik.

Preview produksi revisi 0.8 berjalan di `http://127.0.0.1:3000/#roadmap` pada akhir sesi (exec session 74437). Jika proses sudah berhenti, jalankan `npm start` untuk build yang ada atau `npm run dev` untuk mengembangkan. Catatan preview di bagian riwayat adalah kondisi sesi lama.

## Riwayat — pengayaan materi tahap awal, revisi 0.7

Pengguna meminta **“baca HANDOFF.md dan lanjutkan pengayaan materi cuy.”** Pengayaan sekarang sudah diterapkan secara lokal. Baca **[docs/REVISION_07.md](docs/REVISION_07.md)**; catatan diskusi 24 Oktober di bawah merupakan riwayat, bukan larangan atas implementasi yang diminta pada sesi ini.

Prioritas awal Fondasi–N5: dua bab lama diperdalam (kana kecil/bunyi panjang dan perkenalan), ditambah bab baru bentuk て. Total **14 modul / 38 bab / 209 langkah inti + 90 soal opsional** (30 per bab diperkaya, termasuk 18 soal audio). Penjelasan Indonesia berbagian, tabel aturan, contoh terbimbing, perbandingan/kesalahan umum, dialog, dan pembahasan pilihan benar/salah sudah tersedia. Bank dapat dilipat, difilter per topik/belum diperiksa/perlu diulang, dan mengarahkan kembali ke materi terkait.

Rujukan baru: Yokubi (konsep grammar; CC BY 4.0, atribusi per materi) dan IMABI (tautan pendalaman; tidak mengimpor/menterjemahkan halaman). Contoh/dialog/soal dibuat untuk aplikasi. Sumber kandidat lain belum diimpor. Materi tetap draf berbantuan AI dan belum ditinjau pengajar. N4–N1 belum diperkaya pada tahap ini; bentuk ない/た dan cakupan lebih luas masih menjadi kelanjutan.

Data baru: `course-enrichment.ts`, `course-practice-bank.ts`, `course-questions-intro.ts`, `course-questions-te.ts`, `course-references.ts`. `StudyStep.sections` mendukung contoh/tabel; `CourseChapter.practiceBank` menyimpan soal opsional. `allChapterSteps` dipakai untuk posisi/keanggotaan; hitungan selesai bab hanya langkah inti. Skema progres tetap v1. Posisi bank, jawaban, bantuan, dan catatan memakai kontrak simpan/retry yang sama.

**Pertahankan ID dan urutan opsi.** Semua soal lama tidak diubah; ID soal tambahan `extra-v1-…` permanen. Jika makna soal/kunci/opsi berubah, terbitkan ID revisi baru. Fixture `tests/fixtures/published-course.json` mengunci kontrak lama dan soal baru. Bab yang pernah selesai dapat menampilkan satu langkah pendalaman tambahan tanpa kehilangan progres lama. Jangan mereset IndexedDB.

Validasi sesi ini belum tuntas ketika terputus: `artifacts/enrichment-validation-final.log` masih mencatat satu E2E gagal. Penyelesaiannya ada pada revisi 0.8 di atas dan `docs/VALIDATION.md`. Tidak ada commit/push/deploy. Perubahan revisi 0.6 sebelumnya tetap berada di working tree dan dipertahankan.

## Riwayat — riset pengayaan materi, diskusi saja, 24 Oktober 2026

**Baca [docs/ROADMAP_CONTENT_RESEARCH_HANDOFF.md](docs/ROADMAP_CONTENT_RESEARCH_HANDOFF.md) terlebih dahulu.** Setelah implementasi alur roadmap, pengguna menilai penjelasan masih sangat minim dan sumber terlalu terbatas. Pengguna meminta riset komunitas/proyek tambahan untuk memperkaya materi dan kumpulan soal, dengan instruksi eksplisit **“kita diskusikan dulu jangan di benerin dulu”**. Riset sudah dibahas; belum ada persetujuan menerapkan pengayaan konten. Permintaan paling baru hanya menyimpan handoff karena sisa token kurang dari 10%. Jangan menganggap permintaan handoff sebagai izin implementasi.

Dokumen baru menyimpan shortlist sumber beserta URL/izin/batasnya, temuan penarikan latihan Genki, usulan format bab dan 30–50 soal per bab (belum disetujui), peta kode dan keterbatasan skema soal/progres saat ini, serta langkah melanjutkan diskusi. Tidak ada materi/soal baru diimpor pada tahap riset. Implementasi revisi 0.6 di bawah tetap menjadi keadaan kode terakhir; hasil tesnya adalah hasil sesi implementasi, tidak dijalankan ulang untuk perubahan dokumentasi ini.

## Implementasi terakhir — Roadmap mandiri, revisi 0.6, 24 Oktober 2026

Pengguna meminta melanjutkan handoff 22 Oktober. Perombakan alur selesai secara lokal: Roadmap memiliki indeks tingkat/modul/bab dan pembaca pelajaran sendiri. **14 modul / 37 bab / 201 langkah** memuat materi, kata/arti/audio, panduan goresan, kuis, menyimak dengan bantuan teks opsional, dan catatan praktik otomatis. Kegiatan bab tetap di `#roadmap`; dialog menulis memakai penyimpanan dan perlindungan goresan yang sudah ada.

**Baca [docs/ROADMAP_REBUILD_HANDOFF.md](docs/ROADMAP_REBUILD_HANDOFF.md) dan [docs/REVISION_06.md](docs/REVISION_06.md).** Validator `course` dipakai IndexedDB/JSON/payload akun; cadangan lama tetap diterima, ID arsip dipertahankan, skema tetap v1. Jawaban/draf, bantuan, posisi, dan catatan pulih setelah reload. Penyelesaian menunggu transaksi berhasil; kegagalan memiliki retry. Checklist/refleksi dan review lama utuh. N4–N1 masih latihan konteks terpilih, bukan silabus lengkap; pengantar konjugasi dan perluasan materi tetap gap.

Validasi akhir: `npm run deploy:check` exit 0; **41 unit, 36 E2E Chromium produksi, TypeScript, dan build lulus**. Screenshot indeks/pembaca desktop dan ponsel diperiksa. Tes awal radio diperbaiki dengan klik + tunggu transaksi. Konfigurasi produksi diperbaiki agar tidak ikut menjalankan server dev. Teardown Windows masih tertahan; hanya PID server tes yang terverifikasi dihentikan setelah semua tes selesai.

Preview **hasil produksi terbaru** berjalan di `http://127.0.0.1:3000/#roadmap` pada akhir sesi (exec session 41627). Tidak ada commit/push/deploy. Commit dasar perombakan tetap `915f432`; catatan revisi di bawah adalah riwayat. Log validasi akhir: `artifacts/roadmap-validation.log`.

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

Progres tetap kompatibel dengan IndexedDB `learn-japanese`, store `learning`, key `state`, version 1. Field opsional baru: `mnemonics`, `examAttempts`, `roadmap`, `course`. Validasi JSON ada di `src/lib/backup.ts`; file lama tetap terbaca. Jangan menghapus/migrasi data pengguna secara destruktif.

Video/transkrip menggunakan database terpisah `learn-japanese-media`, store `sessions`; menyimpan Blob media. Video tidak ikut backup JSON atau snapshot Supabase. Pengguna bisa mengunduh transkrip VTT. Pergantian halaman melindungi perubahan video yang belum disimpan.

OpenJLPT commit `0d1d3410bec90bd4098a7c72de820543cb4f707c`, lisensi CC BY-SA 4.0 dengan atribusi JMdict/KANJIDIC2/Waller/Tatoeba. KanjiVG commit `70a0b7a`, SVG asli dan JSON CC BY-SA 3.0. Kana AnimCJK tetap LGPL. Pertahankan lisensi, manifest, dan atribusi. Dokumen/rekaman resmi ditautkan, bukan disalin sebagai konten publik aplikasi.

Kokoro/Whisper dimuat melalui Worker. Siapkan suara lokal melalui Pengaturan audio; unduhan pertama besar. Aset G2P Kokoro dari jsDelivr, model dari Hugging Face. Keduanya tidak memerlukan API key. Root `overrides` pada package.json memperbaiki dependensi transitif Node yang tidak digunakan pada jalur browser; audit terakhir nol temuan.

## Batas dan konfigurasi lanjutan

Pengguna sudah memiliki deployment Vercel; identitas proyek dan konfigurasi Supabase pada layanan belum diperiksa dari sesi ini. SDK, Auth, snapshot manual, dan SQL RLS sudah ada dari tahap sebelumnya; tidak ada autosync, penyimpanan cloud video, atau uji dua akun live. Ikuti `docs/DEPLOYMENT.md`; hanya publishable/anon key boleh ada di browser. Jangan memasukkan service-role/secret/password ke chat/source.

Belum semua definisi diterjemahkan ke Indonesia; materi asli belum diperiksa pengajar. Level komunitas tidak menjamin kelengkapan atau kelulusan JLPT. Segmentasi kata terkonjugasi masih terbatas. Video lokal maksimal 15 menit/250 MB; belum ada impor URL YouTube, terjemahan Indonesia otomatis, atau timestamp kata. Safari/iPad/Pencil fisik belum diuji. Koreksi tulisan tetap heuristik, bukan OCR.

Enam gambar evaluasi yang sudah di-stage adalah milik pengguna. Jangan mengubah stage atau menghapusnya. Tidak membuat commit, branch, atau deployment tanpa permintaan.

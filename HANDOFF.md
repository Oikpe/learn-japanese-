q# Lanjutkan dari sini

Workspace `D:\LearnJapanese`. Next.js 16.4.6 / React 19 / TypeScript / Node 22.x. Antarmuka Indonesia; korpus impor masih Inggris. Baca `AGENTS.md`, `DESIGN.md`, dan `docs/EVALUATION_03.md`. Panduan Next yang terpasang memakai ekstensi `.md` pada `node_modules/next/dist/docs/`.

## 18 November 2026 · Pembersihan sebelum evaluasi materi

Pembersihan menghapus 422 berkas (290,45 MiB), termasuk output lama `next dev`, cache Turbopack, jejak Playwright dari tes lama, log lokal, dan komponen `VocabularyPicture` yang sudah tidak memiliki pemanggil. Aturan CSS miliknya ikut dibersihkan. Ilustrasi kedai tetap digunakan oleh `LearningScene` pada halaman Hari ini.

Dari 41 screenshot yang dihapus, 26 berasal dari audit sementara `audit10-*.png` dan 15 merupakan salinan revisi 11 yang identik menurut SHA-256 dengan gambar revisi 12. Jika screenshot revisi 11 tidak ada di path lama, ganti awalan `revision11-` dengan `revision12-` dan gunakan nama layar serta lebar yang sama. Seluruh 66 screenshot, laporan JSON, dan log final revisi 12 tersedia untuk evaluasi berikutnya. Referensi desain pengguna dan ZIP cadangan tetap ada.

Setelah pembersihan, TypeScript dan 53 tes unit lulus. Pada preview produksi yang sedang berjalan di port 3019, latihan gambar dibuka melalui halaman Hari ini dan ilustrasi kedai berhasil dimuat pada 1400 × 933 px. Suite E2E penuh terakhir tercatat pada bagian revisi 12 di bawah. Tahap berikutnya sesuai permintaan pengguna adalah evaluasi dan penambahan materi.

## 18 November 2026 · Materi N4–N1 dan keterbacaan tulisan

Revisi lokal ini melanjutkan [pekerjaan 0.11](docs/REVISION_11.md) yang sudah ada di working tree. Fondasi dan N5 sudah memiliki halaman bertahap serta pemulihan posisi per bab. Bagian 5 November dan sebelumnya di bawah merupakan riwayat. Prioritas pengguna sekarang adalah urutan materi, kejelasan soal hingga N1, keterbacaan tulisan, dan latihan panjang.

### Roadmap dan soal

- Katalog aktual berisi 14 modul, 40 bab, 242 langkah inti, dan 180 soal opsional. Semua 20 bab N4–N1 memperoleh contoh terpandu dan satu soal yang memakai teks baru. N4 melatih instruksi dan perubahan rencana. N3 menelusuri syarat, pengecualian dan sumber kabar. N2 membandingkan dampak dan batas bukti. N1 menguji definisi, asumsi, dan kesimpulan. Ini rangkaian konteks terpilih. Kelengkapan silabus JLPT dan akurasi materi masih memerlukan peninjauan pengajar.
- Mulai dari `src/lib/course-advanced-contexts.ts`, `course.ts`, `src/components/roadmap-page.tsx`, dan `course-reader.tsx`. Contoh untuk dicoba di preview adalah **N2 → Membaca hasil survei → Pahami pola → Coba pada teks baru**. Siswa menentukan jumlah toko dari kelompok responden yang benar dan dapat kembali ke penjelasan. Terjemahan teks soal tersedia setelah jawaban diperiksa apabila soal mempunyai terjemahan.
- Setiap bab lanjutan memperoleh soal inti `transfer-v1` dan tambahan estimasi lima menit. Penyelesaian lama dapat terbaca 6/7. Jawaban, catatan, posisi, dan urutan opsi sebelumnya dipertahankan. Fixture `tests/fixtures/published-course.json` hanya mendapat 20 entri baru.

### Menulis

- **Menulis → Paragraf** menawarkan tiga teks. Teks sendiri mendukung 1–80 karakter Jepang. Latihan baru di atas 20 karakter langsung menggunakan kertas bergaris. Teks lebih pendek dapat dibuka di kertas bergaris lewat tombol sebelum menulis karakter pertama, jika terdiri dari beberapa karakter. Buku kotak, jiplak, dan latihan satu huruf masih tersedia. Pada kertas bergaris, satu kanvas menampung hingga lima karakter per baris dengan penanda posisi di atasnya. Latihan mendukung urungkan, ulangi, simpan, buka kembali, dan unduh PNG.
- **Baca tulisan saya** bekerja pada tinta tunggal maupun beberapa baris. Worker menerima koordinat tinta, membaca setiap posisi, dan mengembalikan huruf atau status ragu/kosong. Perbandingan terhadap target baru dilakukan di UI. Jumlah cocok dihitung dari posisi terisi yang karakternya didukung. Penilaian geometri dan urutan goresan tetap dapat diakses tersendiri.
- Pengenal lokal Kanji Canvas memakai 2.213 pola kanji dan 144 contoh kana dari commit `a9214105f156def3b96930e5fcf10b7652b7a1f7`. Kode, model, dan lisensi MIT di `public/vendor/kanjicanvas/`, worker di `public/workers/read-writing.js`. `scripts/prepare-kana-recognition.mjs` menghasilkan pola kana dari folder hiragana/katakana pada checkout upstream tersebut. Berkas pola kanji sekitar 6,7 MB dan diminta saat menekan tombol baca. Tinta diproses di perangkat. Tanda baca dan sebagian kana kecil berada di luar kamus. Bentuk mirip masih dapat tertukar. Belum ada ukuran akurasi atas tulisan banyak orang.
- `line-notebook.tsx` dan `ink-reading.tsx` di `src/components/writing/` memuat UI baru. `writing-lines.ts` mengelompokkan tinta berdasarkan posisi horizontal untuk dibaca. Koordinat baris asli disimpan melalui field opsional `WritingAttempt.lines` di backup v1. Buku kotak lama tetap dapat dibuka. Tidak ada reset atau migrasi data.

### Pemeriksaan dan titik lanjut

Uji awal pada ponsel menangkap pergeseran bidang tulis ketika tombol ganti kertas menghilang setelah goresan pertama. Tombol sekarang tetap menempati tempat yang sama selama menulis. Run final `npm run deploy:check` keluar dengan kode 0. TypeScript, build, 53 tes unit dan 58 E2E Chromium produksi lulus. Audit UI final keluar dengan kode 0 untuk 66 keadaan pada enam lebar layar, tanpa overflow halaman, pelanggaran ambang kontras teks atau ukuran kontrol yang diperiksa, maupun error browser. Lihat `artifacts/revision12-validated.log`, `artifacts/revision12-ui-validated.log`, dan `artifacts/revision12-ui.json`.

Delivery Gate untuk bagian yang diubah:

1. **Hard Gate.** Audit mengukur lebar halaman, target kontrol, kontras teks, dan error browser. Detail di `artifacts/revision12-ui.json`. Strip navigasi langkah dan tabel materi memiliki gulir internal pada layar sempit.
2. **Purpose-Gate.** Indeks menampilkan tujuan khusus bab lanjutan. Contoh Jepang, arti Indonesia, dan pembahasan berdampingan mengikuti referensi `contoh2.jpeg`. Pembanding goresan mengikuti peran gambar `contoh3.jpeg`. Kertas bergaris dipakai untuk menulis lintas posisi.
3. **Liveliness.** Pilihan pada soal memicu pembahasan dan tautan belajar ulang. Uji tinta mencakup urutan goresan berbeda, huruf yang berbeda dari target, posisi kosong, dan coretan pada sampel terbatas. E2E mencakup gagal memuat pengenal, mencoba lagi, mengoreksi tinta, serta membuka halaman tersimpan.
4. **Craftsmanship & Quality Locks.** Tangkapan layar indeks N2, contoh, pembahasan, kertas bergaris, buku kotak, dan rincian bacaan ada di `artifacts/revision12-*.png`. Pemeriksaan Chromium memakai lebar 320, 390, 600, 768, 1024, dan 1440 px. Fokus rincian bacaan diperiksa dengan keyboard. Safari, Pencil fisik, serta akurasi untuk variasi tulisan pengguna masih perlu diuji.

Preview lokal di http://127.0.0.1:3019/#roadmap dan http://127.0.0.1:3019/#practice selama server hidup. Belum ada commit, push, atau deployment dari sesi ini. Fitur video membawa perubahan lokal sesi 0.11. Gejala masalah video terbaru belum dijelaskan. Saat pengguna membahasnya, mulai dari langkah reproduksi, hasil yang diharapkan, serta contoh cue/timestamp bila terkait subtitle. Untuk penilaian tulisan selanjutnya, bandingkan keluaran mesin dengan bacaan manusia pada sampel tulisan beberapa orang, terutama huruf mirip dan karakter yang berdekatan di batas posisi.

## Titik lanjut revisi 0.10, 5 November 2026

Pengguna meminta mengingat pekerjaan terakhir, melanjutkan sampai siap/dites, lalu deploy dan mengajarkan langkahnya. Revisi 0.10 sudah selesai lokal pada sesi sebelumnya. Sesi ini tidak mengubah source aplikasi atau materi; pemeriksaan produksi dijalankan ulang dan [panduan update Vercel](docs/UPDATE_VERCEL.md) diperbarui dari revisi 0.8 ke 0.10.

**Validasi final: `npm run deploy:check` exit 0, 47/47 unit, 51/51 E2E Chromium produksi, TypeScript, dan build lulus.** Log `artifacts/deploy-check-20261105-final.log`. Run awal sandbox tertahan saat teardown Windows; server tes PID 12020 diverifikasi/dihentikan, lalu run final di luar sandbox selesai normal. Rincian lingkup dan Delivery Gate dokumentasi ada di [VALIDATION.md](docs/VALIDATION.md). Audit visual manual tetap hasil 4 November; tidak diperiksa ulang pada sesi dokumentasi ini.

Remote GitHub `https://github.com/Oikpe/learn-japanese-.git`, branch `main`, telah diperiksa secara live dan masih menunjuk `780ae2a` sebelum update. Source disiapkan untuk commit lokal; periksa `git log -1 --oneline` serta `git status --short` untuk hasilnya. **Push dan deployment belum dilakukan.** Jalur berikutnya: pastikan proyek Vercel lama terhubung ke repository tersebut dengan production branch `main`, backup progres dari domain lama, lalu push commit terbaru dan tunggu deployment commit yang sama berstatus Ready.

Link website/proyek Vercel lama sudah diminta lewat pertanyaan kepada pengguna dan belum tersedia saat catatan ini ditulis. Konektor/CLI Vercel tidak tersedia. Computer Use dihentikan runtime karena URL Chrome tidak dapat dipastikan; jangan menyatakan dashboard atau deployment telah diperiksa. Tidak ada perubahan SQL/key yang diperlukan. Progres browser dan video tidak masuk ZIP source; unduh JSON serta simpan video/VTT secara terpisah.

## Revisi 0.10 selesai lokal, 4 November 2026

Pengguna meminta melanjutkan sesi yang terlupa/terputus. Handoff sebelumnya berhenti pada pemasangan anti-slop 29 Oktober, tetapi source, `docs/EVALUATION_10.md`, dan artefak menunjukkan perapihan serta audit lanjutan sampai 31 Oktober. Pekerjaan tersebut sudah dituntaskan. Baca [evaluasi 0.10 dan Delivery Gate](docs/EVALUATION_10.md) serta [validasi terbaru](docs/VALIDATION.md). Bagian 0.9 dan pemasangan skill di bawah adalah riwayat, bukan keadaan pekerjaan terakhir.

Yang dipulihkan dan diperiksa: beranda menyarankan bab yang belum selesai; pembaca menampilkan posisi serta bekal modul; contoh konteks memakai terjemahan yang sesuai; kuis kamus menyembunyikan bacaan/arti sampai pembahasan; bantuan menyimak tetap tercatat; status gagal/kosong dan retry katalog/video tersedia. Navigasi, fokus, dan CSS per fitur dari sesi sebelumnya dipertahankan.

Penuntasan sesi ini memperbesar sasaran kata/tautan sumber/header ponsel menjadi minimal 44 px. Tabel pembaca memakai lebar minimum 440 px dalam area gulir yang dapat difokuskan agar contoh Jepang tidak pecah berlebihan pada 320 px; petunjuk geser muncul pada ponsel sempit. Skrip audit lama salah memilih bab pengganti; `scripts/qa-ui.mjs` sekarang wajib memeriksa bab ない yang benar. Jalankan lewat `npm run verify:ui` dengan server aktif; `AUDIT_BASE_URL` opsional. Dokumentasi desain, README, dan peta implementasi diselaraskan dengan source.

**Hasil final `npm run deploy:check`: exit 0, 47 unit / 51 E2E Chromium produksi / TypeScript / build lulus.** Log `artifacts/revision10-validation.log`. Tes video sempat gagal menunggu romaji setelah reload; kini menggulir ke baris yang diperiksa dan menunggu pemuatan, lulus tiga kali terarah serta suite lengkap. Log kegagalan antara dipertahankan; bukan hasil final. Run awal tertahan saat teardown Windows dan server tes yang terverifikasi dihentikan; run final di luar sandbox selesai normal.

Audit visual: 98 keadaan pada 320/390/600/768/900/1024/1440 px, nol overflow halaman, pelanggaran kontras teks terukur, target kontrol audit terlalu kecil, atau error browser. Screenshot dan pasangan warna ada di `artifacts/revision10-*.png` dan `revision10-ui.json`. Bukti tambahan `revision10-details.json` mencakup fokus/gulir tabel, akses footer, Escape, dan teks dialog kamus 200%. Empat blok Delivery Gate beserta batas cakupan tercatat di evaluasi. Ini hasil pemeriksaan agent, **bukan persetujuan desain pengguna**.

Katalog tetap 14 modul / 40 bab / 222 langkah inti + 180 soal opsional. ID, urutan opsi, fixture terbit, progres v1, dan database media dipertahankan; tidak ada reset. Materi N4–N1 belum diperkaya. Uji zoom browser menyeluruh, keyboard layar/iPad/Safari/Pencil fisik, model audio besar, serta Supabase/Vercel live belum dilakukan pada sesi ini.

Tidak ada commit/push/deploy. Seluruh perubahan lokal lama tetap ada, termasuk `q` pada baris pertama file ini dan gambar referensi pengguna. Preview produksi terakhir berjalan di `http://127.0.0.1:3000` (exec session 36661); jika berhenti jalankan `npm start`. Jangan memakai hasil tes lama untuk perubahan baru. Kelanjutan berikutnya mengikuti evaluasi pengguna terhadap tampilan ini; pengayaan N5 (misalnya adjektiva) dan perluasan N4–N1 masih pekerjaan terpisah.

## Aturan kerja terbaru: anti-slop, 29 Oktober 2026

Pengguna menilai komponen UI masih mengandung AI slop dan susunan materi belum rapi/jelas, meskipun referensi sudah tersedia. Pengguna meminta memasang semua aturan dari `miqdadbadjuber/anti-slop` dan menerapkannya untuk pekerjaan ke depan. Penilaian ini memperbarui status revisi 0.9: hasil tes fungsional tidak berarti desain telah disetujui.

Enam skill versi `3.2.24`, commit `3005235d030b4793146ad9afe8d01045efd90e1d`, sudah dipasang utuh di `.agents/skills/`. `AGENTS.md` memuat pointer serta default proyek `during`; instruksi terbaru pengguna tetap didahulukan. Baca [docs/ANTI_SLOP.md](docs/ANTI_SLOP.md) untuk aturan komponen, struktur kode, susunan materi, verifikasi, dan pembaruan. Skill `antislop-code` hanya mengatur komentar, sehingga standar arsitektur dan materi dicatat terpisah sebagai aturan proyek.

Instalasi ini mengubah aturan kerja dan dokumentasi. Source aplikasi, CSS, materi, dependensi, serta progres tidak diubah pada sesi pemasangan. UI lama belum diaudit ulang atau dinyatakan lolos Delivery Gate; perapihan tampilan dan materi masih pekerjaan berikutnya. Saat mengerjakannya, lihat langsung referensi pengguna dan catat bukti visual, alur belajar, interaksi, serta kompatibilitas progres. Jangan menganggap hasil tes revisi sebelumnya sebagai validasi perubahan baru.

Verifikasi instalasi lulus: enam skill, 16 hash berkas sesuai manifest, pointer/path/tautan valid, blok Next.js utuh, file dapat dilacak Git, dan self-test pemeriksa kontras lulus untuk sembilan pasangan referensi. Build dan tes aplikasi tidak dijalankan pada sesi instalasi ini.

## Implementasi terbaru — perombakan UI, revisi 0.9, 26 Oktober 2026

Pengguna mendahulukan perombakan UI/ikon/navigasi sebelum melanjutkan pengayaan materi. Sembilan JPEG dalam `docsforevaluateUI+Icon+Features/` sudah diperiksa. Baca [docs/UI_REDESIGN_09.md](docs/UI_REDESIGN_09.md) untuk pemetaan tiap referensi, pembanding platform, batas API jpdb, dan peta kode.

UI baru memakai coral/biru/hijau/ungu, ikon membulat, sidebar berkelompok, lima tombol navigasi ponsel, dan pencarian tujuan melalui Ctrl/Cmd+K. Beranda melanjutkan bab nyata dan menampilkan aktivitas tersimpan. `#explore` berisi delapan koleksi sumber eksternal, filter/pencarian/favorit. Studio video memiliki sebelumnya/berikutnya/ulang dan terjemahan pribadi per bagian. Kana, kamus, roadmap, pembaca bab, dan mnemonik diselaraskan.

`savedResourceIds` adalah field opsional LearningState v1; validator menerima backup lama dan dipakai penyimpanan lokal/JSON/cloud. Terjemahan memakai `Cue.translation` dan tetap berada di database media terpisah. Tidak ada ID materi/opsi soal/database yang di-reset. Pengayaan materi belum dilanjutkan; cakupan 0.8 tetap berlaku.

**jpdb:** public API terkonfirmasi di changelog resmi, tetapi dokumentasi endpoint/akses belum berhasil diverifikasi. Tidak ada integrasi live, API key, scraping katalog, streaming anime, atau pembaca manga internal. Jelajah memakai tautan kurasi dan penanda situs penyedia. Jangan menyebutnya katalog jpdb yang sudah terhubung. Gambar video pengguna adalah acuan desain; identitas aplikasinya tidak diasumsikan.

Hasil akhir `npm run deploy:check` exit 0: **46 unit / 47 E2E Chromium produksi / TypeScript / build lulus**. Rincian di [docs/VALIDATION.md](docs/VALIDATION.md), log `artifacts/revision9-validation.log`, screenshot `artifacts/refresh-*.png`. Lima E2E baru mencakup navigasi ponsel/keyboard, favorit, kelanjutan bab, transkrip, dan viewport. Tidak ada commit/push/deploy oleh agent. Perubahan awal pengguna di baris pertama handoff serta folder referensi dipertahankan.

Preview produksi terbaru berjalan di `http://localhost:3000` pada akhir sesi (exec session 51949); `#explore` membuka Jelajah. Server telah dimulai ulang setelah build final. Jika berhenti, jalankan `npm start` atau `npm run dev` untuk pengembangan.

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

Untuk evaluasi lokal, pengguna meminta agar server dan pemeriksaan terkait langsung dijalankan tanpa konfirmasi ulang. Preferensi ini berlaku untuk workspace LearnJapanese.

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

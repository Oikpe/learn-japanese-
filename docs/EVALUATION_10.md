# Evaluasi UI dan pemulihan progres, revisi 0.10

Status: selesai lokal pada 4 November 2026, melanjutkan pekerjaan 31 Oktober. Dokumen ini mencatat perubahan dan bukti pemeriksaan lokal, bukan persetujuan desain pengguna atau peninjauan materi oleh pengajar.

## Titik lanjut yang ditemukan

HEAD `780ae2a`; pekerjaan revisi 0.9 serta pemasangan enam skill anti-slop masih di working tree. Handoff berhenti pada 29 Oktober, tetapi source dan artefak menunjukkan pekerjaan lanjutan pada 30 Oktober sampai 31 Oktober pukul 00.08. `artifacts/ui-before-home-*.png` merekam beranda sebelum perapihan; `artifacts/recovery-before-*.png` merekam sembilan halaman sesudah sebagian perapihan. Nama `before` pada kelompok kedua bukan baseline revisi 0.9.

Perubahan yang diwarisi mencakup beranda dengan bab nyata, daftar tujuan bersama, pemisahan CSS per fitur, label formulir, fokus setelah navigasi, dan pemuatan kamus saat diperlukan. Perubahan ini dipertahankan dan diperiksa ulang. Belum ada hasil validasi akhir untuk source tersebut ketika sesi ini dimulai.

Baseline sesi ini: TypeScript dan 46 tes unit lulus. E2E dev menghasilkan 36 lulus / 11 gagal. Kegagalan mencakup ekspektasi teks lama dan pemilihan tahap saat indeks disembunyikan oleh pembaca. Setiap tes diperbarui setelah perilaku terkait diperiksa; jumlah pemeriksaan perilaku tidak dikurangi.

## Design Read

Ruang belajar bahasa Jepang untuk pelajar berbahasa Indonesia; huruf, bacaan, dan contoh menjadi fokus, dengan coral untuk aksi belajar dan biru kehijauan untuk audio. ENERGY 2 / RHYTHM 2 / MOTION 1. Arah berasal dari `DESIGN.md` dan sembilan JPEG pengguna yang tercatat diperiksa pada tahap 31 Oktober. Pada 4 November, contoh2, contoh5, contoh6, dan referensi video kedua dibuka ulang untuk lingkup yang dituntaskan.

| Referensi | Keputusan yang diperiksa |
| --- | --- |
| contoh1 | Tujuan sumber harus jelas; angka hanya berasal dari progres atau katalog. |
| contoh2 | Kalimat, arti, bacaan, dan audio berdekatan; jawaban kuis tidak bocor melalui kamus. |
| contoh3, contoh4 | Kanji dan komponennya tetap dapat diperiksa; pengingat pribadi dibedakan dari etimologi. |
| contoh5 | Teks Jepang dominan pada detail kata; aksi simpan dan audio mudah ditemukan. |
| contoh6, contoh7 | Satu langkah belajar berikutnya; rencana menit dibedakan dari waktu belajar aktual. |
| dua contoh video | Pemutar, kalimat aktif, dan kontrol ulang berhubungan; status penyimpanan dan koreksi mudah dibaca. |

Kertas terang dipertahankan untuk kesinambungan membaca dan ruang menulis. Tidak menambahkan tema baru. System sans menjaga huruf Indonesia/Jepang tanpa unduhan font; serif Jepang digunakan pada glyph belajar. Bayangan dibatasi pada lapisan dialog; garis dan jarak memisahkan isi. Kartu dipakai untuk satu aktivitas utama, bukan sebagai bentuk semua bagian. Goresan dapat diputar pengguna; transisi non-esensial mengikuti reduced motion.

## Temuan yang ditangani

1. Dokumentasi tertinggal dari source, termasuk rujukan `refresh.css` yang tidak ada. Simpan peta cakupan dan handoff baru agar sesi berikutnya tidak mengulang investigasi.
2. Beranda dapat terus menawarkan bab yang sudah selesai. Satukan pemilihan kelanjutan dengan status langkah inti, sambil menjaga opsi mengulang bab dan progres lama.
3. Pembaca bab belum menampilkan bekal modul; contoh pada bab konteks memakai petunjuk sebagai nilai terjemahan. Tampilkan posisi/prasyarat dan pasangkan teks contoh dengan terjemahan yang sudah tersedia.
4. Kuis kamus memakai teks interaktif dengan romaji, sehingga bacaan/arti dapat terbuka sebelum jawaban diperiksa. Pisahkan tampilan soal dari pembahasan; sediakan bantuan menyimak yang dinyatakan jelas.
5. Status muat/gagal pada mnemonik, daftar video, dan sumber workbook belum lengkap. Lengkapi pesan dan tombol coba lagi sesuai sumber kegagalannya.
6. Pemeriksaan visual dan kontras belum mencakup dialog, isi bab panjang, serta kondisi selain halaman awal. Tambahkan bukti dan catat pengecualian perangkat/layanan yang belum diperiksa.

## Penuntasan 4 November

- Sasaran kata interaktif kini minimal 44 × 44 px, dengan sela 4 px antartombol. Tautan sumber dalam contoh, workbook, dan rujukan bab memiliki tinggi minimal 44 px. Header ponsel mendapat koreksi tinggi tautan nama aplikasi dari sekitar 42,9 menjadi 44 px.
- Pemeriksaan gambar tabel pada 320 px menemukan kolom contoh terlalu sempit meskipun halaman tidak overflow. Lebar minimum tabel kini 440 px di dalam area gulir yang dapat difokuskan; petunjuk geser muncul pada ponsel sempit. Kata Jepang tetap terbaca, dan tabel dapat digeser dengan keyboard tanpa menggeser halaman.
- CSS diperbaiki pada pemiliknya: `globals.css`, `reference.css`, `course.css`, dan `shell.css`. Tidak menambahkan stylesheet revisi atau dependensi.
- `scripts/qa-ui.mjs` dan `npm run verify:ui` menyimpan pemeriksaan yang sebelumnya hanya berada di folder artefak. Skrip memeriksa sembilan halaman, pembaca bab, dialog kana/kata/pengaturan, dan detail kata pada tujuh lebar. Error console, overflow halaman, kontras teks, atau sasaran ketuk terlalu kecil membuat proses gagal.
- Audit lama mencari judul bab ない yang salah dan diam-diam membuka bab perkenalan. Pengganti tersebut dihapus; audit sekarang wajib membuka `Bentuk ない: menyangkal dan meminta jangan`, memilih `Peta bentuk ない dan pengecualian`, dan membuka sumbernya. Screenshot menunggu romaji selesai dimuat.
- Tes pemulihan video menggulir ke baris romaji yang diperiksa dan menunggu pemuatan kamus setelah reload, sesuai pemuatan saat terlihat. Assertion bacaan, timestamp, offset, kecepatan, dan ekspor tetap dipertahankan.
- `DESIGN.md`, `README.md`, `HANDOFF.md`, dan catatan validasi diselaraskan dengan source. Rujukan stylesheet yang tidak ada serta label navigasi lama diperbaiki.

## Peta implementasi

| Lingkup | Berkas utama | Perilaku yang diperiksa |
| --- | --- | --- |
| Beranda dan kelanjutan bab | `today-page.tsx`, `course-progress.ts`, `dashboard.css` | Saran beralih setelah langkah inti selesai; ID arsip dan catatan tetap ada. |
| Jalur belajar | `roadmap-page.tsx`, `course-reader.tsx`, `course-context.ts`, `course.css` | Posisi tingkat/modul/bab, bekal modul, inti/opsional, contoh dengan terjemahan yang sesuai. |
| Navigasi | `learning-app.tsx`, `navigation-menu.tsx`, `navigation.ts`, `shell.css` | Semua tujuan dapat dibuka; pencarian keyboard dan pengembalian fokus. |
| Kamus dan latihan | `curriculum-browser.tsx`, `lesson-dialog.tsx`, `japanese-text.tsx`, `reference.css` | Kuis bacaan tidak membocorkan romaji/arti; bantuan menyimak tetap tercatat meskipun disembunyikan. |
| Muat dan coba lagi | `corpus-provider.tsx`, `mnemonic-tree.tsx`, `test-bank-page.tsx`, `video-page.tsx` | Muat/gagal/kosong dibedakan; katalog dan daftar video dapat dicoba lagi. |
| Regresi progres | `tests/course.test.ts`, `tests/e2e/audit-recovery.spec.ts`, suite E2E lama | Backup JSON/IndexedDB, retry simpan, tulisan, catatan, workbook, review, dan video. |
| Pemeriksaan visual | `scripts/qa-ui.mjs` | 320, 390, 600, 768, 900, 1024, dan 1440 px; screenshot dan pengukuran DOM. |

Nama komponen pada tabel berada di `src/components/`, aturan domain di `src/lib/`, dan stylesheet di `src/styles/`.

## Cakupan dan bukti visual

`artifacts/revision10-ui.json` mencatat **98 keadaan layar, nol overflow halaman, nol pelanggaran kontras teks yang diperiksa, nol sasaran tombol/tautan/select/summary di bawah 44 px, dan nol error browser**. Laporan menyimpan pasangan warna serta rasio terukur. Teks nonaktif dan SVG dikecualikan dari pengukuran teks; indikator kontrol diperiksa terpisah. Daftar langkah bab dapat digulir mendatar di wadahnya pada ponsel; ini bukan overflow halaman.

Screenshot `artifacts/revision10-{layar}-{lebar}.png` dibuat pada ketujuh lebar. Dialog diambil sebatas viewport agar ukuran teks tetap dapat dinilai. Screenshot halaman penuh dapat menampilkan navigasi fixed di tengah gambar panjang; pemeriksaan viewport dan bagian bawah halaman digunakan untuk memastikan konten tetap terjangkau. Gambar beranda ponsel/desktop, pembaca ない, tabel, detail kata/furigana, fokus kata, kana, dan pengaturan tablet diperiksa langsung.

Warna kontrol diukur dengan `.agents/skills/antislop-human/contrast-check.py`: batas `#7b867e` terhadap putih **3,78:1** (untuk batas kontrol, bukan teks); fokus/audio `#225d65` terhadap latar `#f8f9f7` **7,05:1**; putih terhadap coral `#b9324c` **5,80:1**. Tidak ada klaim skor Lighthouse atau Core Web Vitals.

`artifacts/revision10-details.json` mencatat pemeriksaan tambahan: fokus tabel dengan outline 3 px, akses tombol footer di atas navigasi ponsel, Escape yang mengembalikan fokus, dan teks dialog kamus yang diperbesar 200% melalui CSS pada viewport 390 px tanpa overflow mendatar. Ini uji pembesaran teks pada dialog yang diubah, bukan uji zoom browser menyeluruh.

## Hasil teknis

`npm run deploy:check` selesai dengan **exit 0: 47 tes unit, 51 E2E Chromium produksi, TypeScript, dan build lulus**. Log final: `artifacts/revision10-validation.log`. Empat E2E pemulihan yang diwarisi dari sesi terputus ikut lulus; pengujian lama tetap mencakup seluruh kontrak progres. Fixture `tests/fixtures/published-course.json` tidak diubah pada penuntasan ini.

Run awal sandbox tertahan setelah semua tes selesai. PID 30304 diverifikasi sebagai `next start` port 3002 lalu dihentikan secara terarah; runner keluar 0. Run produksi berikutnya memakai izin di luar sandbox dan menutup server normal. Satu run antara gagal pada penantian romaji setelah reload; lognya disimpan sebagai `artifacts/revision10-romaji-timing-failure.log`. Perbaikan tes lulus tiga kali berturut-turut (`revision10-romaji-check.log`) dan ikut lulus pada run lengkap final. Tidak ada assertion atau cakupan perilaku yang dibuang.

## Delivery Gate

Status berikut berlaku untuk perubahan revisi 0.10 pada Chromium dan keadaan yang tercantum di atas. Perangkat/layanan di luar cakupan tetap mengikuti bagian batas pemeriksaan.

### 1. Hard Gate

| Aturan | Hasil dan bukti |
| --- | --- |
| R-02 | PASS: pencarian em dash pada komponen, CSS, dan app tidak menemukan pemakaian; teks baru berupa label tindakan dan petunjuk tabel. |
| R-03 | PASS: 98 keadaan pada tujuh lebar tanpa overflow halaman; tabel memiliki area gulir sendiri dan contoh tetap terbaca pada 320 px. |
| R-17 | PASS: angka bab/langkah berasal dari katalog dan progres; rencana menit diberi keterangan perkiraan. |
| R-18 | PASS: tidak ada testimoni atau profil pelanggan rekaan. |
| R-23 | PASS: melanjutkan arah dan aset proyek yang sudah ada; tidak membuat logo, avatar, sumber, atau struktur navigasi baru. |
| R-24 | PASS: tujuan navigasi diuji pada `design-refresh.spec.ts`; footer dapat membuka dialog sumber. |
| R-25 | PASS: nol kegagalan pasangan warna teks yang terukur pada laporan UI; tombol utama 5,80:1. |
| R-26 | PASS: navigasi, kata, sumber, kuis/bantuan, retry, dan kontrol simpan memiliki perilaku; diuji melalui suite E2E dan inspeksi sumber. |
| R-27 | PASS: `audit-recovery.spec.ts` memeriksa error/retry katalog dan penyimpanan video; hasil kosong dan bantuan tanpa suara dapat digunakan. |
| R-28 | PASS: tidak menambahkan FAQ. |
| R-32 | PASS: Tab/Enter/Escape, fokus menu/dialog, kata interaktif, serta panah keyboard pada tabel diperiksa; outline 3 px. |
| R-33 | PASS: perubahan ada langsung pada TSX/CSS; skrip audit membaca aplikasi dan menghasilkan bukti. |
| R-34 | PASS: hanya tema terang yang tersedia; tidak ada toggle dengan mode rusak. |
| R-35 | PASS: build dan 51 E2E produksi lulus, dilengkapi screenshot serta klik kontrol yang diubah. |
| R-36 | PASS: tidak menambahkan klaim keamanan, kecepatan, pelanggan, atau akurasi bahasa; angka validasi berasal dari log. |
| R-37 | PASS: Design Read dan dial tertulis sebelum perubahan, bersumber dari arah proyek dan gambar pengguna. |
| R-38 | PASS: bab, contoh, sumber, dan progres berasal dari data aplikasi; tidak ada isi realistis rekaan baru. |
| R-39 | PASS: kontrol native dan berlabel, pointer/fokus/active tersedia, bidang memakai label, dan reduced motion diterapkan; target ketuk audit minimal 44 px. |
| R-40 | PASS: perubahan tidak menambahkan media atau skrip eksternal; area glyph/video memiliki ukuran, font sistem, dan tidak ada angka performa tanpa pengukuran. |

### 2. Purpose-Gate

| Aturan | Hasil dan alasan |
| --- | --- |
| R-01 | PASS: warna datar menunjukkan aksi, audio, dan status; tidak menambahkan gradient atau glow. |
| R-04 | PASS: glyph kana/kanji menunjukkan bidang belajar; ikon speaker membuka audio, ikon alat tetap berlabel. |
| R-06 | PASS: system sans untuk antarmuka/bacaan tanpa unduhan font; serif Jepang untuk bentuk huruf yang dipelajari. |
| R-07 | PASS: garis bantu hanya berada di ruang goresan; halaman baca tidak diberi kisi dekoratif. |
| R-08 | PASS: panah menunjukkan langkah berikutnya, kembali ke indeks, atau sumber luar. |
| R-09 | PASS: label tingkat dan status berasal dari materi/progres; tidak ada badge promosi. |
| R-10 | PASS: permukaan solid; tidak ada glassmorphism pada lapisan yang diubah. |
| R-12 | PASS: bayangan menandai dialog yang berada di atas halaman; materi dipisahkan garis dan jarak. |
| R-13 | PASS: tidak ada glow berulang. |
| R-14 | PASS: satu aktivitas utama pada beranda, daftar untuk bab, tabel untuk pola, kisi untuk kana. |
| R-19 | PASS: MOTION 1; transisi kontrol singkat, tanpa animasi dekoratif berulang. |
| R-22 | PASS: tidak menambahkan ilustrasi generik; glyph beranda berasal dari bab yang ditawarkan. |

### 3. Liveliness

| Pemeriksaan | Hasil dan bukti |
| --- | --- |
| Dial eksplisit | PASS: ENERGY 2 / RHYTHM 2 / MOTION 1 pada Design Read dan `DESIGN.md`. |
| Sesuai dial | PASS: aksi coral terlihat, komposisi berbeda menurut tugas, transisi terbatas pada kontrol. |
| Fokus layar | PASS: bab berikutnya pada beranda; penjelasan/contoh pada pembaca; kata atau glyph pada dialog. |
| Jarak sebagai struktur | PASS: jarak antarbab/bagian lebih besar daripada jarak contoh dengan arti/audio. |
| Aksen disengaja | PASS: coral pada tindakan dan posisi aktif; biru kehijauan membedakan audio. |
| Ciri produk | PASS: glyph Jepang, furigana, arti, dan audio menjadi isi utama; tidak bergantung pada dekorasi logo. |
| Design Read lebih dahulu | PASS: arahnya dicatat sebelum perbaikan sumber pada sesi lanjutan. |

### 4. Craftsmanship & Quality Locks

| Aturan | Hasil dan bukti |
| --- | --- |
| C-1 | PASS: alasan warna, tipografi, ruang, tabel, dan target ketuk tercatat di dokumen ini serta `DESIGN.md`. |
| C-2 | PASS: kontrol yang diubah memiliki aksi dan status; kegagalan simpan tidak diberi sukses palsu. |
| C-3 | PASS: susunan mengikuti belajar, membaca, menjawab, dan mengulang; tidak menambahkan bagian pengisi. |
| C-4 | PASS: layout, keyboard, muat/gagal/kosong, dan pemulihan diuji pada cakupan Chromium yang dinyatakan. |
| C-5 | PASS: hasil tes, kontras, dan jumlah materi memiliki sumber yang dapat diperiksa. |
| R-05 | PASS: daftar bab, pembaca, tabel, dan dialog mengikuti isi; tidak memakai susunan hero dengan kartu fitur seragam. |
| R-11 | PASS: radius kisi, kontrol, dan ruang aktivitas berbeda sesuai fungsi. |
| R-15 | PASS: label seperti `Lanjutkan bab`, `Muat ulang materi`, dan `Tutup detail` menyebut tindakan. |
| R-16 | PASS: pencarian buzzword pada komponen yang diubah tidak menemukan klaim pemasaran generik. |
| R-20 | PASS: karakter utama adalah materi Jepang dan pasangannya dengan bacaan/arti, terlihat pada screenshot pembaca/kana/kamus. |
| R-21 | PASS: tema kertas terang mengikuti ruang baca/tulis pada arah pengguna; tidak menambahkan tema yang belum diuji. |
| R-29 | PASS: coral dan biru kehijauan sebagai warna utama, hijau untuk keberhasilan, selain warna netral. |
| R-30 | PASS: referensi dipakai untuk hierarki glyph, audio, dan aksi; struktur produk tetap mengikuti fitur aplikasi sendiri. |
| R-31 | PASS: keputusan besar memiliki alasan tertulis; ukuran tabel dipilih agar kata Jepang tetap terbaca. |

Checklist skill pendamping: UI diperiksa melalui komposisi/screenshot dan perilaku; copy melalui label nyata serta klaim bersumber; layoutmobile melalui tujuh lebar, sasaran ketuk, dan footer; human melalui kontras, keyboard, status, dan pembesaran teks dialog. Uji zoom browser penuh serta keyboard layar perangkat asli belum dilakukan. Komentar yang dipertahankan menjelaskan kontrak bacaan, atribusi, atau perilaku non-obvious; tidak ada komentar dekoratif baru.

## Batas pemeriksaan

Pengujian memakai Chromium desktop dan emulasi ukuran/sentuhan. Zoom browser, keyboard layar iOS, Safari/iPad/Pencil fisik, layanan Supabase/Vercel live, serta model audio/transkripsi besar belum diperiksa ulang. Layout sempit sudah diperiksa hingga 320 px; itu tidak menggantikan uji perangkat atau sertifikasi WCAG menyeluruh. Audio fixture memeriksa alur, bukan mutu pelafalan.

Katalog tetap 14 modul, 40 bab, 222 langkah inti, dan 180 soal opsional. Tidak menambah pengayaan N4–N1, integrasi jpdb, atau terjemahan otomatis. Materi masih draf berbantuan AI; contoh/terjemahan konteks memakai sumber internal yang sudah ada. Verifikasi bahasa oleh pengajar tetap diperlukan.

Kontrak tetap: IndexedDB progres versi 1, database media terpisah, ID bab/langkah/soal, urutan opsi, fixture terbit, dan perubahan lokal pengguna. Tidak ada reset database, commit, push, atau deployment.

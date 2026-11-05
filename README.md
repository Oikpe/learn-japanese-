# LearnJapanese

Rancangan aplikasi belajar bahasa Jepang pribadi untuk desktop, ponsel, dan iPad.

Aturan kerja agent: seluruh skill [anti-slop](https://github.com/miqdadbadjuber/anti-slop) versi `3.2.24` terpasang lokal di `.agents/skills/` dan diarahkan melalui [AGENTS.md](AGENTS.md). [Panduan proyek](docs/ANTI_SLOP.md) mencakup UI, teks, aksesibilitas, mobile, komentar kode, struktur implementasi, dan susunan materi. Perapihan lanjutan revisi 0.10 memiliki bukti pemeriksaan tersendiri; hasil tes tidak berarti desain telah disetujui pengguna.

Status: revisi 0.10, 4 November 2026, penuntasan perapihan UI, alur bab, dan pemulihan progres secara lokal. Aplikasi menggunakan Next.js 16.4.2, React 19, dan TypeScript. Lihat [evaluasi dan bukti terbaru](docs/EVALUATION_10.md), [pengayaan N5 sebelumnya](docs/REVISION_08.md), [cakupan data](docs/EVALUATION_03.md), serta [hasil pemeriksaan](docs/VALIDATION.md).

Beranda menawarkan bab yang belum selesai, pintasan bidang, serta latihan singkat. Pembaca bab menunjukkan posisi dan bekal modul. Navigasi ponsel memakai lima tombol; menu Lainnya dan Ctrl/Cmd+K membuka pencarian tujuan. **Jelajah** menyediakan delapan koleksi sumber video/audio, manga, anime, dan bacaan dengan filter, pencarian, serta favorit yang ikut cadangan progres. Sumber dibuka di situs penyedia; integrasi API jpdb dan streaming belum tersedia. Studio video mendukung navigasi percakapan dan terjemahan pribadi per bagian, tersimpan bersama video lokal.

## Menjalankan aplikasi

**Ingin deploy sekarang?** Ikuti [panduan Vercel dan Supabase](docs/DEPLOYMENT.md). Database tidak wajib untuk deployment awal. Untuk melanjutkan sesi berikutnya, mulai dari [HANDOFF.md](HANDOFF.md).

**Memperbarui website yang sudah online?** Ikuti [panduan update proyek Vercel lama](docs/UPDATE_VERCEL.md). Jalankan `npm run deploy:check` untuk menguji hasil build produksi sebelum commit dan push. Build menyiapkan aset romaji dan menjalankan tes unit secara otomatis.

Gunakan Node.js 22.18 atau lebih baru. Dari folder proyek:

```powershell
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Dependency dan data kana sudah dipasang pada workspace saat implementasi pertama; cukup jalankan `npm run dev` untuk mencoba kembali.

Untuk iPad, sambungkan ke jaringan yang sama dengan komputer dan buka `http://ALAMAT-IP-KOMPUTER:3000`. Alamat IPv4 dapat dilihat melalui `ipconfig`. Komputer dan server perlu tetap menyala. Firewall atau isolasi jaringan Wi-Fi dapat memengaruhi akses; pengaturan firewall tidak diubah aplikasi ini.

Untuk menjalankan hasil build produksi:

```powershell
npm run build
npm start
```

## Fitur yang sudah berjalan

- Hari ini: jurnal materi berikutnya, antrean review, indeks N5–N1, progres nyata, dan latihan kedai yang dapat dibuka.
- Roadmap: 14 modul / 40 bab / 222 langkah inti dalam enam tahap kana–N1, ditambah 180 soal opsional pada enam bab Fondasi–N5. Pengayaan mencakup bunyi kana, perkenalan, kegiatan harian, serta bentuk て・ない・た. Materi bertahap, tabel pola, dialog, contoh/audio, pembahasan, sumber per materi, filter kesalahan, serta catatan otomatis berada dalam bab; posisi dan jawaban dapat dilanjutkan setelah reload. N4–N1 berisi latihan konteks terpilih, belum silabus lengkap. Checklist refleksi, rencana harian, dan 48 ungkapan dengan arti Indonesia/tips/kuis/review tetap tersedia.
- Belajar: hiragana dan katakana dasar, dakuten/handakuten, kana kecil, panduan nomor/panah goresan, dan animasi menulis.
- Praktik: huruf, kata, enam kalimat, dan teks sendiri hingga 80 karakter; canvas sentuhan/pena/mouse, jiplak/salin/ingatan, undo/redo per kotak, simpan parsial dan lanjutkan.
- Koreksi geometris: bentuk/panjang, arah, urutan, titik mulai/akhir, goresan hilang/tambahan, toleransi, dan sorotan tinta asli.
- Korpus N5–N1: 7.811 kosakata, 2.383 kanji, 526 pola bahasa, contoh kalimat, pencarian, dan latihan berbasis daftar. Definisi impor berbahasa Inggris.
- Pelajaran Indonesia: 25 teks dengan 75 variasi membaca/menyimak/tata bahasa, ditambah lima materi pengantar.
- Pustaka dan teks Jepang interaktif: arti kata, kana/romaji, speaker, simpan konteks ke review, pohon kanji, dan catatan mnemonik pribadi.
- Review: empat rating dengan interval nyata, audio, konteks, dan mnemonik yang tetap tersimpan.
- Audio: suara Jepang sistem atau Kokoro lokal; model diunduh setelah memilih persiapan. Tidak membutuhkan API key.
- Video: unggah berkas, transkripsi Jepang lokal, SRT/VTT, sorotan potongan ucapan mengikuti jam media, seek/loop, kecepatan, offset, koreksi teks/waktu tiap bagian, simpan, dan ekspor VTT dengan offset. Belum menyorot kata demi kata.
- Romaji otomatis: bantuan bacaan pada teks Jepang interaktif/transkrip memakai Kuromoji dan WanaKana lokal; mengikuti preferensi romaji. Aset kamus sekitar 18 MB dimuat saat diperlukan, dan nama/bacaan ambigu bisa keliru.
- Bank latihan: 506 tautan sumber dari JLPT/J.TEST/JFT-Basic/Irodori. Sepuluh workbook resmi 2012/2018 memiliki 1.001 kunci numerik, lembar jawaban, waktu, dan skor mentah yang tersimpan.
- Pengaturan: nama, rencana waktu, bantuan romaji, ekspor/pulihkan JSON dengan validasi dan konfirmasi.
- Supabase opsional: login Email/Password, simpan/muat snapshot akun secara manual, SQL RLS per user, dan pemeriksaan revisi untuk konflik antarperangkat. Perlu konfigurasi proyek sendiri; bukan autosync.

## Penyimpanan dan batas versi awal

Data otomatis disimpan melalui IndexedDB pada browser perangkat ini. Data localhost dan domain Vercel terpisah. Ekspor dan pulihkan JSON melalui Pengaturan untuk memindahkan progres. Bila Supabase diaktifkan, gunakan Simpan progres ke akun pada perangkat sumber, lalu Muat progres dari akun pada perangkat tujuan. Sinkron otomatis/realtime belum tersedia. Menghapus data browser dapat menghapus progres lokal; jangan mengandalkan cache sebagai satu-satunya cadangan.

Pemeriksaan tulisan membandingkan geometri dengan satu contoh. Ini bukan OCR, belum dikalibrasi pada tulisan nyata, dan belum menilai tome/hane/harai secara khusus. Karakter di luar koleksi panduan bisa ditulis dan disimpan tanpa penilaian otomatis. Lasso dan pengenalan kalimat bebas belum tersedia. Pengujian otomatis belum menggantikan pengujian Apple Pencil pada iPad asli.

Akun cloud opsional sudah disiapkan; deployment live dan pengujian database nyata masih memerlukan proyek/kredensial pengguna. Video disimpan pada IndexedDB media terpisah dan tidak ikut snapshot/JSON progres; unduh VTT sebagai cadangan transkrip. Autosync, cloud media, tutor percakapan, serta service worker belum tersedia. Transkripsi dibatasi 15 menit per klip/250 MB dan perlu koreksi; terjemahan video Indonesia otomatis belum ada. Aplikasi belum dipublikasikan ke hosting dari sesi ini.

## Pengujian

```powershell
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Jika Chromium Playwright belum tersedia pada mesin lain, jalankan `npx playwright install chromium` terlebih dahulu. Pengujian E2E dapat memakai server yang sudah aktif di port 3000 atau menjalankan server pengembangan sendiri.

Untuk memeriksa tampilan hasil produksi, jalankan `npm run build`, `npm start`, lalu `npm run verify:ui` di terminal lain. Audit membuka browser pengujian terpisah, memeriksa 98 keadaan layar pada tujuh lebar, dan menulis screenshot serta laporan ke `artifacts/revision10-ui.json`. URL server dapat diganti melalui `AUDIT_BASE_URL`. Audit ini melengkapi `npm run deploy:check`; pemeriksaan visual tetap dilakukan dari screenshot.

Screenshot dihasilkan oleh pengujian pada folder `artifacts`. Detail hasil verifikasi dan batasnya dicatat dalam [catatan validasi](docs/VALIDATION.md).

## Data panduan huruf

Panduan bersumber dari [AnimCJK](https://github.com/parsimonhi/animCJK), dipatok ke commit `3e1253b341cc7be14c3540bb3c045e6163557777`. Sebanyak 177 SVG kana diimpor; tampilan aplikasi mengajarkan subset sesuai kelompok yang tersedia. Berkas asli, teks lisensi, dan manifest dipertahankan dalam `public/data/kana/source`, `public/licenses/animcjk`, dan `public/data/kana/manifest.json`.

Untuk membuat ulang hasil ekstraksi: `npm run assets:kana`. Importer memakai berkas sumber lokal yang sudah tersedia; pengunduhan awal memerlukan jaringan. SVG kana menggunakan opsi LGPL-3.0-or-later sesuai pemberitahuan sumber. Nomor, panah, pengelompokan goresan, serta renderer merupakan bagian adaptasi aplikasi.

Sebanyak 2.383 kanji dari [KanjiVG](https://github.com/KanjiVG/kanjivg) diimpor pada commit `70a0b7ae0c18ceb5cb358274b029cce0234a43bc`. JSON turunan berlisensi CC BY-SA 3.0; sumber SVG, atribusi, dan lisensi tersedia pada `public/data/kanji` dan `public/licenses/kanjivg`. Importer: `node scripts/import-kanji.mjs`. Korpus N5–N1 memakai OpenJLPT/JMdict/KANJIDIC2/Tatoeba dengan atribusi per sumber pada `public/data/curriculum/NOTICE.md`. Perbarui seluruh data dengan `npm run assets:curriculum` (memerlukan jaringan).

## Dokumen

- [Deploy Vercel dan konfigurasi Supabase](docs/DEPLOYMENT.md).
- [Update seluruh perubahan pada proyek Vercel yang sudah ada](docs/UPDATE_VERCEL.md).
- [Serah-terima untuk sesi berikutnya](HANDOFF.md).
- [Roadmap, romaji, waktu subtitle, dan penjelasan biaya](docs/REVISION_04.md).
- [Revisi desain, struktur, dan riset komunitas](docs/REVISION_02.md).
- [Arah desain dan alasan keputusan](DESIGN.md).
- [Rencana produk dan pembelajaran](docs/PRODUCT_PLAN.md): fitur, kurikulum, personalisasi, dan urutan pengerjaan.
- [Eksplorasi pengalaman dan tampilan](docs/UX_EXPLORATION.md): navigasi, interaksi iPad, dan penerapan prinsip anti-slop.
- [Tinjauan lima gambar referensi](docs/REFERENCE_REVIEW.md): temuan dari ExampleImg1–5, susunan halaman, dan prioritas perbaikan bertahap.
- [Rencana teknis dan integrasi AI](docs/TECHNICAL_PLAN.md): stack, sinkronisasi, media, API key, dan pengendalian biaya.
- [Cara menambahkan gambar referensi](references/README.md).

## API key nanti

Template `.env.example` hanya berisi nama variabel. Saat integrasi mulai dibuat, isi `OPENAI_API_KEY` di `.env.local` pada mesin yang menjalankan server. Untuk hosting, gunakan pengaturan environment/secrets pada server.

Jangan mengirim key melalui chat. File `.env.local` diabaikan oleh Git. Pengaturan ini baru persiapan; belum ada kode yang membaca key atau memanggil API.

## Cadangan source

Jalankan `npm run backup:source` di Windows. ZIP disimpan pada `backups/`, tanpa `.env.local`, dependency, hasil build, atau metadata akun. Cadangan source tidak menyertakan progres browser; ekspor JSON progres secara terpisah. Git remote mengarah ke `Oikpe/learn-japanese-`; gunakan proyek Vercel lama untuk update sesuai [panduan](docs/UPDATE_VERCEL.md).

## Langkah berikutnya

Uji alur menulis pada iPad asli dan perbaiki pengalaman berdasarkan pemakaian. Tahap berikutnya dapat memperkuat penyimpanan lintas perangkat, memperluas pembahasan Indonesia, dan menambahkan alignment kata pada pemutar video yang sudah tersedia.

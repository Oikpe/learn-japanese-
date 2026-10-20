# LearnJapanese

Rancangan aplikasi belajar bahasa Jepang pribadi untuk desktop, ponsel, dan iPad.

Status: prototipe lokal revisi 0.2, 20 Oktober 2026. Aplikasi menggunakan Next.js 16, React 19, dan TypeScript. Rancangan produk v0.3 tetap menjadi acuan pengembangan berikutnya.

## Menjalankan aplikasi

**Ingin deploy sekarang?** Ikuti [panduan Vercel dan Supabase](docs/DEPLOYMENT.md). Database tidak wajib untuk deployment awal. Untuk melanjutkan sesi berikutnya, mulai dari [HANDOFF.md](HANDOFF.md).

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

- Hari ini: adegan kedai interaktif, uraian kata/partikel, rencana aktivitas, progres nyata, serta riwayat tujuh hari.
- Belajar: hiragana dan katakana dasar, dakuten/handakuten, kana kecil, panduan nomor/panah goresan, dan animasi menulis.
- Praktik: huruf, kata, enam kalimat, dan teks sendiri hingga 80 karakter; canvas sentuhan/pena/mouse, jiplak/salin/ingatan, undo/redo per kotak, simpan parsial dan lanjutkan.
- Koreksi geometris: bentuk/panjang, arah, urutan, titik mulai/akhir, goresan hilang/tambahan, toleransi, dan sorotan tinta asli.
- Lima materi pengantar untuk Goi, Bunpou, Kanji, Dokkai, dan Choukai, masing-masing dengan penjelasan dan latihan.
- Pustaka: dua belas contoh kosakata, tambah kata sendiri, pencarian, dan penyimpanan ke antrean review.
- Review: buka jawaban, nilai recall, dan jadwal pengulangan sederhana.
- Pengaturan: nama, rencana waktu, bantuan romaji, ekspor/pulihkan JSON dengan validasi dan konfirmasi.
- Supabase opsional: login Email/Password, simpan/muat snapshot akun secara manual, SQL RLS per user, dan pemeriksaan revisi untuk konflik antarperangkat. Perlu konfigurasi proyek sendiri; bukan autosync.

## Penyimpanan dan batas versi awal

Data otomatis disimpan melalui IndexedDB pada browser perangkat ini. Data localhost dan domain Vercel terpisah. Ekspor dan pulihkan JSON melalui Pengaturan untuk memindahkan progres. Bila Supabase diaktifkan, gunakan Simpan progres ke akun pada perangkat sumber, lalu Muat progres dari akun pada perangkat tujuan. Sinkron otomatis/realtime belum tersedia. Menghapus data browser dapat menghapus progres lokal; jangan mengandalkan cache sebagai satu-satunya cadangan.

Pemeriksaan tulisan membandingkan geometri dengan satu contoh. Ini bukan OCR, belum dikalibrasi pada tulisan nyata, dan belum menilai tome/hane/harai secara khusus. Karakter di luar koleksi panduan bisa ditulis dan disimpan tanpa penilaian otomatis. Lasso dan pengenalan kalimat bebas belum tersedia. Suara memakai mesin pembaca bawaan perangkat dan memerlukan suara Jepang yang tersedia. Pengujian otomatis belum menggantikan pengujian Apple Pencil pada iPad asli.

Akun cloud opsional sudah disiapkan; deployment live dan pengujian database nyata masih memerlukan proyek/kredensial pengguna. Autosync, pemutar video/subtitle, tutor AI, PR, penyesuaian materi, serta service worker menjadi tahap berikutnya. Aplikasi belum dipublikasikan ke hosting dari sesi ini.

## Pengujian

```powershell
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Jika Chromium Playwright belum tersedia pada mesin lain, jalankan `npx playwright install chromium` terlebih dahulu. Pengujian E2E dapat memakai server yang sudah aktif di port 3000 atau menjalankan server pengembangan sendiri.

Screenshot dihasilkan oleh pengujian pada folder `artifacts`. Detail hasil verifikasi dan batasnya dicatat dalam [catatan validasi](docs/VALIDATION.md).

## Data panduan huruf

Panduan bersumber dari [AnimCJK](https://github.com/parsimonhi/animCJK), dipatok ke commit `3e1253b341cc7be14c3540bb3c045e6163557777`. Sebanyak 177 SVG kana diimpor; tampilan aplikasi mengajarkan subset sesuai kelompok yang tersedia. Berkas asli, teks lisensi, dan manifest dipertahankan dalam `public/data/kana/source`, `public/licenses/animcjk`, dan `public/data/kana/manifest.json`.

Untuk membuat ulang hasil ekstraksi: `npm run assets:kana`. Importer memakai berkas sumber lokal yang sudah tersedia; pengunduhan awal memerlukan jaringan. SVG kana menggunakan opsi LGPL-3.0-or-later sesuai pemberitahuan sumber. Nomor, panah, pengelompokan goresan, serta renderer merupakan bagian adaptasi aplikasi.

Sebanyak 36 kanji dari [KanjiVG](https://github.com/KanjiVG/kanjivg) diimpor pada commit `70a0b7ae0c18ceb5cb358274b029cce0234a43bc`. JSON turunan berlisensi CC BY-SA 3.0; sumber SVG, atribusi, dan lisensi tersedia pada `public/data/kanji` dan `public/licenses/kanjivg`. Importer: `node scripts/import-kanji.mjs`. Kamus besar belum diimpor.

## Dokumen

- [Deploy Vercel dan konfigurasi Supabase](docs/DEPLOYMENT.md).
- [Serah-terima untuk sesi berikutnya](HANDOFF.md).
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

Jalankan `npm run backup:source` di Windows. ZIP disimpan pada `backups/`, tanpa `.env.local`, dependency, hasil build, atau metadata akun. Cadangan source tidak menyertakan progres browser; ekspor JSON progres secara terpisah. Upload source ke repository private untuk versi online yang dapat dilanjutkan. Folder ini belum otomatis terhubung ke GitHub/Vercel.

## Langkah berikutnya

Uji alur menulis pada iPad asli, lengkapi profil dan tujuan belajar, lalu perbaiki pengalaman berdasarkan pemakaian. Tahap berikutnya memperkuat penyimpanan dengan akun serta memulai pemutar video/transkrip interaktif sesuai prioritas pengguna.

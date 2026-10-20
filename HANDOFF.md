# Lanjutkan dari sini

Workspace: `D:\LearnJapanese`. Aplikasi Next.js 16.4.2 / React 19 / TypeScript, bahasa antarmuka Indonesia. Baca `AGENTS.md`, `DESIGN.md`, dan `docs/DEPLOYMENT.md` terlebih dahulu.

## Prioritas aktif

Tahap pertama harus bisa di-deploy ke Vercel, memiliki cadangan progres/source, dan persiapan Supabase opsional. Jangan menambah video/tutor AI sebelum deploy dasar terverifikasi. Jangan klaim deployment atau sinkronisasi live berhasil tanpa kredensial dan pengujian nyata.

## Menjalankan dan memeriksa

```powershell
npm ci
npm run dev
npm run check
npm run test:e2e
npm run backup:source
```

Dev berjalan pada port 3000. Jangan mematikan server pada akhir pekerjaan bila pengguna masih membutuhkannya. `npm run build` tidak menjalankan server publik.

Verifikasi terakhir tahap deploy: TypeScript, 18 tes unit, 16 tes E2E Chromium, serta build produksi lulus. Belum merupakan bukti deployment Vercel atau integrasi Supabase live.

## Yang sudah ada

- Beranda dengan ilustrasi kedai interaktif, pecahan kalimat, progres nyata.
- Kana, lima bidang belajar (Goi, Bunpou, Kanji, Dokkai, Choukai), kosakata pribadi, review sederhana.
- Buku tulis huruf/kata/kalimat, teks sendiri hingga 80 karakter, undo/redo per kotak, simpan parsial.
- Koreksi geometris bentuk, arah, urutan, panjang, dan ujung jalur. Ini bukan OCR atau penilaian tome/hane/harai yang tervalidasi.
- 177 aset kana AnimCJK dan 36 kanji KanjiVG, sumber/lisensi dipertahankan. Jangan menghapus atribusi.
- Desain, riset komunitas, serta batas verifikasi: `docs/REVISION_02.md`.
- `vercel.json`, Node 22.x, serta `npm run check` untuk persiapan deploy.
- Ekspor dan pemulihan JSON tervalidasi. Supabase opsional: Email/Password Auth, snapshot cloud manual, RLS per pemilik, pemeriksaan revisi agar menolak overwrite usang.

## Data dan rahasia

Progres awal ada di IndexedDB browser, database `learn-japanese`, store `learning`, key `state`. Jangan menghapus/migrasi data secara destruktif. Data localhost dan Vercel berbeda origin. Pindahkan lewat backup JSON.

`.env.example` hanya nama variabel. Jangan memasukkan API key/password pengguna ke chat, source, backup, atau commit. OpenAI belum dipanggil aplikasi. Supabase harus memakai Auth + RLS; jangan menggunakan service-role key pada browser.

## Keterbatasan

Safari/Apple Pencil fisik belum diuji. Materi masih pengantar, belum ditinjau guru. Belum ada video/subtitle, akun server SSR, PR, kurikulum adaptif, service worker, atau AI dua arah. Cloud belum autosync/realtime. Proyek Supabase dan akses Vercel belum diberikan, sehingga deployment live, migrasi database, login nyata, serta uji RLS dua akun belum dijalankan. Panduan tersedia pada `docs/DEPLOYMENT.md`.

Snapshot manual dipilih sebagai tahap pertama untuk menghindari penggantian progres lokal/antarperangkat tanpa persetujuan. Jangan menyebutnya autosync. Implementasi cloud berada di `src/components/cloud-backup.tsx`; SQL di `supabase/migrations/202610200001_learning_backups.sql`; validasi impor di `src/lib/backup.ts`.

## Menyimpan source

`npm run backup:source` membuat ZIP pada `backups/`, terpisah dari backup progres browser. Folder ini belum dihubungkan otomatis ke remote Git atau Vercel. Upload ke repository private dan import di Vercel sesuai panduan deploy. Tidak membuat commit atau branch tanpa permintaan pengguna.

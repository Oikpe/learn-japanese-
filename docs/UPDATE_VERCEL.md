# Memperbarui proyek Vercel yang sudah online

Kandidat 20 November 2026 mencakup beranda dengan contoh dari bab aktif, materi bertahap sampai N1, latihan menulis paragraf, pengenalan tulisan lokal, serta perubahan video dan subtitle. Katalog berisi 14 modul, 40 bab, 242 langkah inti, dan 180 soal opsional. [Evaluasi beranda dan alur pertama](REVIEW_2026-11-20.md)

Pada 20 November, `npm run deploy:check` selesai dengan kode 0. TypeScript, 53 tes unit, build produksi Next.js 16.4.6, dan 59 tes Chromium pada hasil build lulus. Ulangi pemeriksaan jika source aplikasi atau dependensi berubah. [Catatan validasi](VALIDATION.md)

Commit dasar di lokal dan GitHub pada saat persiapan adalah `50b4640` pada branch `main`. Untuk memakai domain yang sama, gunakan proyek Vercel lama yang terhubung ke repositori `Oikpe/learn-japanese-`. Periksa koneksi proyek dan domain di dashboard saat publikasi.

## Persiapan yang sudah dibuat

- `npm run build` otomatis menyiapkan 17 aset romaji melalui `prebuild`, kemudian menjalankan tes unit sebelum membangun Next.js. Kamus berasal dari dependency yang terkunci pada `package-lock.json`, sehingga tidak perlu diunduh dari situs tambahan saat build.
- `npm run deploy:check` menjalankan TypeScript, persiapan aset, tes unit, build produksi, dan seluruh E2E terhadap `next start` pada port 3002. Server pengembangan port 3000 tidak digunakan untuk pemeriksaan ini.
- Konfigurasi Vercel tetap Next.js, Node 22.x, Install Command `npm ci`, Build Command `npm run build`, dan Output Directory bawaan framework.
- Source menyertakan data materi dan panduan lokal di `public/data`, worker di `src/workers`/`public/workers`, serta atribusi/lisensi. Model Whisper/Kokoro dimuat di browser saat digunakan dan tidak dibundel sebagai berkas model besar pada server aplikasi.
- Tidak ada perubahan SQL Supabase atau versi database untuk update ini. Progres lokal tetap versi 1; favorit Jelajah memakai field opsional `savedResourceIds`. Backup lama tetap diterima. Terjemahan transkrip pribadi tersimpan bersama video pada database media terpisah. Pertahankan variabel Supabase yang sudah aktif di proyek Vercel lama; tidak perlu API key baru.

## Cara update melalui GitHub → Vercel

1. Buka **proyek Vercel yang sudah dipakai**. Pada Settings → Git pastikan repository-nya `Oikpe/learn-japanese-`. Pada Settings → Environments → Production → Branch Tracking pastikan branch produksi adalah `main`. Bila memakai branch lain, sesuaikan tujuan push dengan branch tersebut.
2. Dari website produksi lama, buka Pengaturan → Unduh cadangan JSON untuk menyimpan progres sebelum update. Video berada pada database media terpisah; simpan berkas video aslinya dan unduh VTT untuk cadangan transkrip.
3. Buka PowerShell/Terminal pada folder proyek. Jalankan perintah satu per satu:

```powershell
Set-Location D:\LearnJapanese
git status --short
```

4. Periksa isi kandidat yang sudah disiapkan di staging. Saat siap menerbitkan, buat commit dan kirim ke branch produksi.

```powershell
git diff --cached --stat
git commit -m "Update guided study, handwriting practice, and the learning home"
git push origin main
```

Kandidat mencakup materi dan tes baru, fixture soal, `package-lock.json`, worker `public/workers/read-writing.js`, serta pengenal, pola, dan lisensi di `public/vendor/kanjicanvas/`. Jika commit rilis sudah dibuat, lanjutkan dari langkah push.

`.gitignore` mengecualikan `.env.local`, `node_modules`, `.next`, `.vercel`, isi referensi unduhan, artefak tes, dan ZIP backup. Pemeriksaan nama file yang akan masuk Git hanya menemukan `.env.example` untuk pola `.env*`; tidak membaca atau menyalin nilai rahasia. Jika salah satu perintah gagal, berhenti pada langkah itu dan periksa error sebelum melanjutkan. Jangan memakai force push bila push ditolak.

Setelah push, cocokkan hasil `git log -1 --oneline` dengan commit pada branch `main` dan pada deployment Vercel. [Repositori GitHub](https://github.com/Oikpe/learn-japanese-)

5. Di Vercel → Deployments, tunggu deployment dari **commit baru**, environment **Production**, menjadi **Ready**. Buka domain produksi yang sama dan lakukan pemeriksaan di bawah. Push ke branch produksi yang terhubung memicu deployment otomatis; tidak perlu membuat proyek baru. Alur ini mengikuti [dokumentasi integrasi Git Vercel](https://vercel.com/docs/git).

**Tombol Redeploy pada deployment lama tidak mengunggah perubahan yang masih ada di komputer.** Unggah source terbaru melalui commit/push terlebih dahulu. Redeploy membangun ulang deployment yang dipilih, misalnya setelah mengganti environment variables atau pengaturan build. Lihat [pengelolaan deployment Vercel](https://vercel.com/docs/deployments/managing-deployments).

## Bila sebelumnya memakai Vercel CLI

Gunakan source terbaru dari folder ini atau ekstrak ZIP source terbaru dari `backups/` ke folder terpisah. `package.json`, `public`, `src`, `scripts`, dan `tests` harus berada pada root yang sama. Jangan mengunggah ZIP sebagai source aplikasi.

```powershell
Set-Location D:\LearnJapanese
npm run deploy:check
npx vercel login
npx vercel link
```

Pada `vercel link`, pilih akun/tim yang benar dan jawab bahwa proyek **sudah ada**, lalu pilih proyek Vercel lama. Setelah identitas proyek benar:

```powershell
npx vercel --prod
```

Perintah ini membuat deployment produksi dari source lokal dan memperbarui domain proyek yang ditautkan. Integrasi GitHub lebih nyaman untuk update rutin karena mencatat commit yang sedang online. Jangan memasukkan token rahasia ke argumen command.

Untuk source yang masih sama dengan hasil validasi terakhir di [VALIDATION.md](VALIDATION.md), langkah `npm run deploy:check` di atas boleh dilewati. Pilih satu jalur deployment: GitHub atau CLI; tidak perlu menjalankan keduanya untuk update yang sama.

## Pengaturan dan data pengguna

- Perubahan ini tidak membutuhkan API key baru. Jika Supabase sudah aktif, pertahankan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` yang sudah ada pada Environment Variables proyek. Jangan menyalin `.env.local` ke GitHub.
- Pada domain dan browser yang sama, update source ini tetap menggunakan IndexedDB yang sama. Domain Preview berbeda memiliki penyimpanan lokal sendiri, sehingga progres kosong pada Preview tidak membuktikan progres domain produksi hilang.
- Memulihkan JSON atau snapshot akun **mengganti** progres lokal. Saat update normal pada domain lama, tidak perlu memulihkan data jika progres masih tampil dengan benar.
- Jika versi lama sudah menggunakan Supabase, tidak perlu menjalankan ulang migrasi hanya untuk update ini. Progres Roadmap masuk snapshot JSON akun melalui format yang sudah ada. Panduan setup cloud pertama kali ada di [DEPLOYMENT.md](DEPLOYMENT.md).
- Bab N4–N1 yang enam langkahnya pernah diselesaikan dapat menampilkan 6/7. Langkah ketujuh adalah latihan “Coba pada teks baru”.

## Pemeriksaan setelah Ready

1. Buka domain produksi lama pada browser/profil yang biasa dipakai, kemudian reload. Periksa bahwa deployment yang aktif memakai commit baru dan environment Production.
2. Di **Hari ini**, buka **Periksa arti**. Pada bab fondasi pertama, あか berarti warna merah. Untuk profil yang sudah belajar, contoh mengikuti bab aktif. Pilih **Lanjutkan bab** dan periksa posisi bacaan setelah reload.
3. Buka **Jalur belajar → N2 → Membaca hasil survei → Coba pada teks baru**. Di **Menulis → Paragraf**, buka buku, tulis, lalu coba **Baca tulisan saya** untuk memeriksa pemuatan model lokal di domain produksi.
4. Pilih satu soal tambahan, isi jawaban, periksa, lalu tunggu **Progres tersimpan di perangkat ini.** Reload. Soal, jawaban, dan hasil harus pulih. Untuk soal menyimak, audio atau bantuan teks diperlukan sebelum pemeriksaan.
5. Periksa catatan Roadmap, checklist lama, kata tersimpan, jadwal review, tulisan, dan workbook lama. Tidak perlu memulihkan cadangan jika progres sudah benar. Jika akun dipakai, coba **Simpan progres ke akun** setelah memastikan progres lokal yang terlihat sudah benar; sinkronisasi tetap manual.

Bila build gagal, buka Build Logs deployment commit baru. Cari kesalahan pertama setelah proses install/prebuild/build. Bila source baru belum tampak, periksa commit pada deployment, branch produksi, dan domain yang dibuka. Deployment lama dapat dipulihkan melalui Rollback bila diperlukan; rollback source tidak memulihkan snapshot progres yang pernah diganti pengguna.

## Rujukan resmi

- [Deployment dari Git dan production branch](https://vercel.com/docs/git).
- [Mengelola deployment dan Redeploy](https://vercel.com/docs/deployments/managing-deployments).
- [Vercel CLI dan opsi produksi](https://vercel.com/docs/cli/deploy).

Hasil pengujian di atas berasal dari build produksi lokal. Saat publikasi, catat ID commit dan domain yang menerima deployment. [Catatan proyek](../HANDOFF.md)

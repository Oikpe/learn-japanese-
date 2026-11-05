# Memperbarui proyek Vercel yang sudah online

Panduan update revisi 0.10, diperbarui 5 November 2026. Update ini membawa perapihan beranda dan pembaca bab, navigasi ponsel serta pencarian tujuan, Jelajah dengan favorit sumber, kontrol transkrip video, dan perbaikan bantuan menyimak serta pemulihan kegagalan simpan/muat. Katalog tetap **14 modul / 40 bab / 222 langkah inti + 180 soal opsional**. N4–N1 belum diperkaya dan materi belum ditinjau pengajar. Rincian perubahan serta audit visual ada di [EVALUATION_10.md](EVALUATION_10.md).

Pemeriksaan revisi 0.10 pada 4 November lulus: **TypeScript, 47 tes unit, build produksi, dan 51 E2E produksi**, `npm run deploy:check` exit 0. Hasil pemeriksaan ulang sebelum deployment dicatat di [VALIDATION.md](VALIDATION.md). Jika kode berubah setelah pemeriksaan terakhir, jalankan `npm run deploy:check` lagi sebelum push.

Workspace memiliki remote `https://github.com/Oikpe/learn-japanese-.git` dan branch `main`. Pemeriksaan `git ls-remote` pada 5 November menemukan commit remote `780ae2a`, sama dengan HEAD lokal sebelum persiapan ini. Hubungan proyek/branch pada dashboard Vercel belum terverifikasi; gunakan **proyek Vercel lama** untuk mempertahankan domainnya.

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

4. Masukkan seluruh perubahan revisi ini, termasuk source, tes, fixture ID, dan dokumentasi, ke commit:

```powershell
git add -A
git diff --cached --stat
git commit -m "Refine study navigation and recovery for revision 0.10"
git push origin main
```

Jalankan satu perintah hingga selesai sebelum melanjutkan. `git add -A` biasanya tidak mengeluarkan pesan; `git diff --cached --stat` menampilkan ringkasan perubahan; `git commit` menghasilkan ID commit; `git push` mengunggah commit tersebut. Pastikan daftar mencakup `explore-page.tsx`, `navigation-menu.tsx`, `src/lib/discovery.ts`, `src/lib/navigation.ts`, stylesheet per fitur, tes, `.agents/skills/`, serta dokumentasi. File baru berstatus `??` juga harus masuk agar build dari GitHub sama dengan source lokal. Jika agent sudah membuat commit untuk update ini, cukup periksa `git log -1 --oneline` dan `git status --short`, lalu lanjutkan push commit tersebut.

`.gitignore` mengecualikan `.env.local`, `node_modules`, `.next`, `.vercel`, isi referensi unduhan, artefak tes, dan ZIP backup. Pemeriksaan nama file yang akan masuk Git hanya menemukan `.env.example` untuk pola `.env*`; tidak membaca atau menyalin nilai rahasia. Jika salah satu perintah gagal, berhenti pada langkah itu dan periksa error sebelum melanjutkan. Jangan memakai force push bila push ditolak.

Setelah push, jalankan `git log -1 --oneline`. Buka [repository GitHub Oikpe/learn-japanese-](https://github.com/Oikpe/learn-japanese-), pilih branch `main`, dan pastikan commit terbaru sama dengan hasil terminal. Commit dasar sebelum update UI ini adalah `780ae2a`; deployment update harus memakai ID commit baru.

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
- Penambahan langkah pendalaman dapat membuat bab lama menampilkan 5/6 meskipun lima langkah lama pernah selesai. Jawaban dan catatan lama tetap tersimpan; satu langkah baru perlu dibaca untuk melengkapinya. Ini bukan reset progres.

## Pemeriksaan setelah Ready

1. Buka domain produksi lama pada browser/profil yang biasa dipakai, kemudian reload. Periksa bahwa deployment yang aktif memakai commit baru dan environment Production.
2. Dari beranda buka bab yang disarankan. Posisi tingkat/modul/bab harus terlihat pada pembaca. Buka menu ponsel atau tekan Ctrl+K pada desktop, lalu pilih **Jelajah**. Coba filter dan favorit satu sumber; reload dan pastikan favorit tetap ada. Fitur ini membedakan update UI dari versi sebelumnya.
3. Buka **Roadmap → N5**, termasuk **Bentuk ない: menyangkal dan meminta jangan**. Pada layar sempit, tabel pola dapat digeser di dalam area tabel. Bank **Latihan tambahan · 30 soal** tetap tersedia. Katalog tetap 40 bab dan 180 soal opsional.
4. Pilih satu soal tambahan, isi jawaban, periksa, lalu tunggu **Progres tersimpan di perangkat ini.** Reload. Soal, jawaban, dan hasil harus pulih. Untuk soal menyimak, audio atau bantuan teks diperlukan sebelum pemeriksaan.
5. Periksa catatan Roadmap, checklist lama, kata tersimpan, jadwal review, tulisan, dan workbook lama. Tidak perlu memulihkan cadangan jika progres sudah benar. Jika akun dipakai, coba **Simpan progres ke akun** setelah memastikan progres lokal yang terlihat sudah benar; sinkronisasi tetap manual.

Bila build gagal, buka Build Logs deployment commit baru. Cari kesalahan pertama setelah proses install/prebuild/build. Bila source baru belum tampak, periksa commit pada deployment, branch produksi, dan domain yang dibuka. Deployment lama dapat dipulihkan melalui Rollback bila diperlukan; rollback source tidak memulihkan snapshot progres yang pernah diganti pengguna.

## Rujukan resmi

- [Deployment dari Git dan production branch](https://vercel.com/docs/git).
- [Mengelola deployment dan Redeploy](https://vercel.com/docs/deployments/managing-deployments).
- [Vercel CLI dan opsi produksi](https://vercel.com/docs/cli/deploy).

Dokumentasi Git/production branch dan pengelolaan deployment diperiksa kembali pada 5 November 2026. Remote GitHub dapat dibaca, tetapi akses browser berhenti karena runtime tidak dapat memastikan URL Chrome. Dashboard, domain produksi, dan status deployment live belum terverifikasi. Status commit/push terbaru dicatat di [HANDOFF.md](../HANDOFF.md).

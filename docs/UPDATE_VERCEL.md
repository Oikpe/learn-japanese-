# Memperbarui proyek Vercel yang sudah online

Panduan update revisi 0.5, 22 Oktober 2026. Perubahan terbaru melindungi ID checklist/ungkapan, menyimpan salinan kunci dan bagian terakhir workbook, menyamakan validasi progres, dan membaca pilihan edisi dari katalog. Korpus dan fitur revisi 0.4 tetap disertakan. Belum ada model subtitle, kurikulum lengkap, atau edisi JLPT tambahan.

Pemeriksaan revisi 0.5 sudah lulus: TypeScript, 36 tes unit, build produksi, dan 29 E2E produksi. Jika source aplikasi belum berubah sejak pemeriksaan ini, tidak perlu mengulang seluruh tes hanya untuk commit dan push. Jalankan kembali pemeriksaan ketika ada perubahan kode berikutnya.

Workspace sudah memiliki remote `https://github.com/Oikpe/learn-japanese-.git` dan branch `main`. Pengguna menyatakan aplikasi sudah pernah di-deploy. Hubungan proyek/branch pada dashboard Vercel belum diperiksa dari sesi ini; gunakan **proyek Vercel lama** untuk mempertahankan domainnya.

## Persiapan yang sudah dibuat

- `npm run build` otomatis menyiapkan 17 aset romaji melalui `prebuild`, kemudian menjalankan tes unit sebelum membangun Next.js. Kamus berasal dari dependency yang terkunci pada `package-lock.json`, sehingga tidak perlu diunduh dari situs tambahan saat build.
- `npm run deploy:check` menjalankan TypeScript, persiapan aset, tes unit, build produksi, dan seluruh E2E terhadap `next start` pada port 3002. Server pengembangan port 3000 tidak digunakan untuk pemeriksaan ini.
- Konfigurasi Vercel tetap Next.js, Node 22.x, Install Command `npm ci`, Build Command `npm run build`, dan Output Directory bawaan framework.
- Source menyertakan data materi dan panduan lokal di `public/data`, worker di `src/workers`/`public/workers`, serta atribusi/lisensi. Model Whisper/Kokoro dimuat di browser saat digunakan dan tidak dibundel sebagai berkas model besar pada server aplikasi.
- Tidak ada perubahan skema database untuk update roadmap/romaji ini. Progres lokal tetap memakai database/key versi 1 dengan field opsional baru. Variabel Supabase yang sudah aktif di proyek Vercel lama tetap digunakan.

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
git commit -m "Protect learning progress and version workbook attempts"
git push origin main
```

Jalankan satu perintah hingga selesai sebelum melanjutkan. `git add -A` biasanya tidak mengeluarkan pesan; `git diff --cached --stat` menampilkan daftar/ringkasan perubahan; `git commit` menghasilkan ID commit; `git push` mengunggah commit tersebut. Gambar evaluasi `docs/conditionrecent1.png` yang sebelumnya sudah di-stage ikut tercatat. `.gitignore` mengecualikan `.env.local`, `node_modules`, `.next`, `.vercel`, `references`, artefak tes, dan ZIP backup. Jika salah satu langkah gagal, tangani error sebelum lanjut. Jangan memakai force push bila push ditolak.

Setelah push, jalankan `git log -1 --oneline`. Buka repository GitHub `Oikpe/learn-japanese-`, pilih branch `main`, dan pastikan commit terbaru sama dengan hasil terminal. Commit `78b528e` adalah versi sebelumnya; deployment terbaru harus memakai commit revisi baru.

5. Di Vercel → Deployments, tunggu deployment dari **commit baru** menjadi **Ready**. Buka domain produksi yang sama dan lakukan pemeriksaan di bawah. Push ke branch produksi yang terhubung memicu deployment otomatis; tidak perlu membuat proyek baru.

**Tombol Redeploy pada deployment lama tidak mengunggah perubahan yang masih ada di komputer.** Unggah source terbaru melalui commit/push terlebih dahulu. Redeploy berguna untuk membangun ulang deployment pilihan, misalnya setelah mengganti environment variables atau pengaturan build.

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

## Pengaturan dan data pengguna

- Perubahan ini tidak membutuhkan API key baru. Jika Supabase sudah aktif, pertahankan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` yang sudah ada pada Environment Variables proyek. Jangan menyalin `.env.local` ke GitHub.
- Pada domain dan browser yang sama, update source ini tetap menggunakan IndexedDB yang sama. Domain Preview berbeda memiliki penyimpanan lokal sendiri, sehingga progres kosong pada Preview tidak membuktikan progres domain produksi hilang.
- Memulihkan JSON atau snapshot akun **mengganti** progres lokal. Saat update normal pada domain lama, tidak perlu memulihkan data jika progres masih tampil dengan benar.
- Jika versi lama sudah menggunakan Supabase, tidak perlu menjalankan ulang migrasi hanya untuk fitur roadmap/romaji. Panduan setup cloud pertama kali ada di [DEPLOYMENT.md](DEPLOYMENT.md).

## Pemeriksaan setelah Ready

1. Buka domain produksi lama pada browser/profil yang biasa dipakai, kemudian reload. Periksa bahwa deployment yang aktif memakai commit baru dan environment Production.
2. Buka **Bank latihan → Workbook JLPT**. Cari keterangan **Koleksi aplikasi untuk N5: 2 edisi workbook** serta penjelasan bahwa tahun workbook adalah tahun penerbitan. Angka tetap dua; revisi ini belum menambah edisi.
3. Pada workbook tanpa draf aktif, pilih **Mulai lembar jawaban**, isi satu jawaban, lalu pilih **Bagian berikutnya**. Tunggu penyimpanan selesai, reload, dan buka tingkat/edisi yang sama. Jawaban dan bagian terakhir harus pulih. Halaman kembali memilih N5/edisi terbaru saat reload, sehingga edisi lain perlu dipilih ulang.
4. Draf lama menampilkan penjelasan **Draf lama belum menyimpan versi kunci**. Cocokkan nomor soal dengan PDF lalu pilih **Lanjutkan dengan edisi tersedia** bila ingin meneruskannya. Jawaban lama tetap dipertahankan.
5. Periksa checklist Roadmap, kata tersimpan, jadwal review, tulisan tersimpan, dan hasil workbook lama. Tidak perlu memuat ulang cadangan jika progres sudah benar.

Bila build gagal, buka Build Logs deployment commit baru. Cari kesalahan pertama setelah proses install/prebuild/build. Bila source baru belum tampak, periksa commit pada deployment, branch produksi, dan domain yang dibuka. Deployment lama dapat dipulihkan melalui Rollback bila diperlukan; rollback source tidak memulihkan snapshot progres yang pernah diganti pengguna.

## Rujukan resmi

- [Deployment dari Git dan production branch](https://vercel.com/docs/git).
- [Mengelola deployment dan Redeploy](https://vercel.com/docs/deployments/managing-deployments).
- [Vercel CLI dan opsi produksi](https://vercel.com/docs/cli/deploy).

Dokumentasi Git/production branch dan pengelolaan deployment diperiksa kembali pada 22 Oktober 2026.

# Roadmap sebagai ruang kurikulum — implementasi lokal selesai

> **Pembaruan 25 Oktober 2026:** pengayaan tahap awal sudah diterapkan atas permintaan baru pengguna. Lihat [REVISION_07.md](REVISION_07.md): 38 bab / 209 langkah inti + 90 soal opsional. Bagian berikut menyimpan riwayat perombakan alur revisi 0.6.

> **Konteks terbaru 24 Oktober 2026:** pengguna meminta memperdalam materi dan memperluas sumber/soal, tetapi secara eksplisit meminta diskusi terlebih dahulu tanpa implementasi. Baca [ROADMAP_CONTENT_RESEARCH_HANDOFF.md](ROADMAP_CONTENT_RESEARCH_HANDOFF.md) sebelum melanjutkan pekerjaan. Dokumen ini menjelaskan implementasi alur yang sudah ada, bukan persetujuan atas tahap pengayaan konten.

**Status 24 Oktober 2026:** pengguna meminta membaca handoff dan melanjutkan. Data/helper yang dipause 22 Oktober dilanjutkan sampai UI, penyimpanan, validasi, dan pemeriksaan produksi. Belum commit/push/deploy. Lihat [REVISION_06.md](REVISION_06.md) dan [VALIDATION.md](VALIDATION.md).

## Maksud pengguna

Roadmap lama membingungkan karena tombol tiap tingkat mengarahkan ke tab fitur berbeda. Pengguna meminta modul/bab/pelajaran berurutan, materi dan latihan langsung di Roadmap, serta rujukan kurikulum jelas. Pause sebelumnya karena kuota pengguna, bukan implementasi selesai; instruksi melanjutkan 24 Oktober mencabut pause itu.

## Yang tersedia

- Indeks enam tingkat dengan **14 modul / 37 bab / 201 langkah**, prasyarat yang disarankan, dan semua bab bebas dipilih.
- 9 bab Fondasi, 3 pengantar N5, serta 25 bab dari konteks orisinal lama. Total N5 8 bab; N4–N1 masing-masing 5.
- Pembaca penjelasan Indonesia, kata, audio, panduan kana/kanji, kuis, menyimak, dan catatan penggunaan. Dialog menulis dibuka tanpa berpindah halaman.
- Posisi, jawaban sebelum diperiksa, hasil, audio/bantuan teks, dan catatan tersimpan. Jawaban salah tidak menuntaskan langkah baru. Tugas penggunaan perlu catatan dan pemeriksaan mandiri; bukan penilaian otomatis.
- Status simpan/retry, perlindungan draf gagal/goresan, dan pemulihan catatan saat cadangan dimuat ketika pelajaran masih terbuka.
- Checklist refleksi, rencana durasi, dan Ungkapan & tips dipertahankan. Tautan Hari ini membuka Roadmap.

## Lokasi implementasi

- `src/lib/course-types.ts`, `course-foundation.ts`, `course-intro.ts`, `course-context.ts`, `course.ts`: data yang diteruskan dari sesi sebelumnya. ID permanen; konteks berasal dari `context-lessons.ts`.
- `src/lib/course-progress.ts`: helper murni navigasi/progres/syarat selesai/pengakuan latihan lama.
- `src/lib/types.ts`: `CourseResponse`, `CourseChapterProgress`, `CourseProgress`, field opsional `LearningState.course`.
- `src/lib/backup.ts`: validator bersama IndexedDB/JSON/payload akun. Batas 1.000 bab, 200 entri per koleksi langkah, ID 120 karakter, catatan 4.000 karakter. ID arsip diterima; key berbahaya ditolak. Impor JSON tetap maksimal 8 MB.
- `src/components/roadmap-page.tsx`: indeks; `course-reader.tsx`: materi/kuis/praktik; `use-course-save.ts`: status/retry/perlindungan draf.
- `src/components/learning-app.tsx`: dialog menulis/perlindungan hash; `today-page.tsx`: akses melanjutkan.
- `src/styles/course.css`: tampilan indeks/pembaca responsif. CSS ungkapan/video/rencana tetap di `roadmap.css`.
- `tests/course.test.ts`, `tests/e2e/course.spec.ts`: data, backup, progres, penyimpanan gagal, pemulihan, tulisan, layout. Tes roadmap lama disesuaikan; regresi ungkapan/video tetap ada.

## Kontrak progres

LearningState dan IndexedDB tetap versi 1 (`learn-japanese` / `learning` / `state`). Field `course` opsional:

```ts
{
  active?: { chapterId: string; stepId: string };
  chapters: Record<string, {
    completedSteps: string[];
    responses: Record<string, {
      choice?: number; checked?: boolean; listened?: boolean; assisted?: boolean;
    }>;
    notes: Record<string, string>;
  }>;
}
```

Cadangan lama tidak memerlukan migrasi. ID arsip tidak dikenal tetap disimpan. Hanya langkah membaca/pola dengan `sourceLessonId` cocok yang diakui dari Belajar, bukan seluruh bab. Soal menyimak baru berbeda sehingga progres menyimak lama tidak diakui otomatis. Mengulang soal tidak menghapus penyelesaian sebelumnya. `listened` berarti audio berhasil mulai diputar; bukan bukti seluruh audio didengar.

## Validasi dan lingkungan

- `npm run deploy:check` exit 0: **41 unit, 36 E2E produksi, TypeScript, dan build lulus**. Log: `artifacts/roadmap-validation.log`.
- Screenshot indeks/pembaca 1440 dan 390 px diperiksa. Overflow diuji juga pada 320 dan 768 px.
- Konfigurasi Playwright produksi memakai object spread agar tidak menggabungkan server dev. Windows masih dapat menahan teardown; hanya PID Next tes terverifikasi dihentikan setelah semua kasus selesai.
- Preview produksi terbaru di `http://127.0.0.1:3000/#roadmap` pada akhir sesi (exec session 41627). Periksa lagi apakah server masih hidup saat sesi berikutnya.
- Branch tetap `main`, commit dasar `915f432`. Tidak ada commit/push/deploy atau perubahan stage. Data browser pengguna asli tidak dimigrasi; E2E memakai konteks browser tes.

## Batas dan kelanjutan konten

Fondasi–N5 merupakan pengantar. **N4–N1 masih latihan konteks terpilih, belum silabus lengkap.** Pengantar konjugasi N4, cakupan tata bahasa, tambahan bab, dan tinjauan pengajar menjadi kelanjutan bila diminta. Pertahankan ID terbit saat menambah/mengurutkan materi. Jangan mengklaim sertifikasi, jaminan lulus, atau kesetaraan langsung JF/CEFR dengan JLPT.

Akun tetap snapshot manual, bukan autosync; layanan live/konflik dua perangkat belum diuji pada revisi ini. Model suara/transkripsi besar tidak diuji ulang. Safari/iPad/Pencil fisik belum diperiksa.

Rujukan diperiksa kembali 24 Oktober: [Irodori Can-do](https://www.irodori.jpf.go.jp/en/about.html), [Irodori Starter](https://www.irodori.jpf.go.jp/en/starter/pdf.html), [kemampuan JLPT](https://www.jlpt.jp/e/about/levelsummary.html). Riset awal 22 Oktober juga mencakup [Marugoto](https://marugoto.jpf.go.jp/en/about/). Teks aplikasi orisinal, bukan salinan buku.

# Handoff pengayaan materi roadmap — riset dan diskusi

> **Pembaruan 25 Oktober 2026:** pengguna kini meminta melanjutkan pengayaan. Tahap awal Fondasi–N5 sudah diterapkan; baca [REVISION_07.md](REVISION_07.md) dan bagian terbaru [HANDOFF.md](../HANDOFF.md). Batas “diskusi saja” di bawah mencatat keadaan 24 Oktober dan telah digantikan permintaan baru. Kandidat sumber yang belum dipakai tetap berstatus riset.

Tanggal: 24 Oktober 2026. Workspace: `D:\LearnJapanese`. Bahasa komunikasi dan materi utama: Indonesia.

## 1. Instruksi terbaru pengguna dan batas pekerjaan

Urutan percakapan yang penting:

1. Pengguna meminta membaca handoff dan melanjutkan perombakan roadmap. Implementasi alur revisi 0.6 selesai secara lokal; rincian ada di bagian 3.
2. Setelah melihat hasilnya, pengguna berkata:

   > ok permasalahan yang saya lihat lagi adalah ketersediaan materi dalam roadmap, sangat minim sekali penjelasan dan juga sumber yang dipakai sangat terbatas, apakah ada solusi untuk itu? kita diskusikan dulu jangan di benerin dulu, saya ingin kamu mencari tahu community-community underrated yang menyediakan sumber-sumber materi tambahan yang bisa kita pakai dalam roadmap dan di buat menjadi materi yang lebih menarik dan terkumpul banyak soal-soal nya.

3. Assistant melakukan riset web dan menyampaikan shortlist serta rancangan pengayaan, belum mengubah kode atau mengimpor konten.
4. Pengguna kemudian meminta:

   > buat handoff nya, token saya tersisa kurang dari 10%, agar next model bisa read the context + implementation nya

**Status: pembahasan pengayaan belum disepakati. Permintaan handoff hanya mengizinkan dokumentasi. Jangan langsung mengimplementasikan daftar sumber, target soal, atau tiga bab percontohan.** Instruksi diskusi ini lebih baru daripada izin implementasi roadmap sebelumnya. Jika pengguna berikutnya secara jelas meminta menerapkan usulan, lanjutkan sesuai ruang lingkup instruksi itu; jangan meminta izin yang sama berulang kali.

Tujuan pengguna: penjelasan yang mendalam, sumber lebih beragam, materi menarik, dan banyak soal yang terkumpul di roadmap. Tidak cukup hanya menambah tautan atau jumlah langkah. Istilah “underrated” dipakai sebagai kurasi proyek komunitas/pengajar yang relevan, bukan klaim peringkat popularitas terukur.

## 2. Urutan baca untuk model berikutnya

1. `AGENTS.md` dan dokumen ini.
2. `HANDOFF.md` untuk konteks produk, data, audio/video, akun, dan deployment.
3. `docs/ROADMAP_REBUILD_HANDOFF.md` untuk kontrak implementasi roadmap.
4. `docs/REVISION_06.md` dan `docs/VALIDATION.md` untuk perilaku dan bukti pengujian.
5. Sebelum menulis kode Next.js, baca panduan relevan di `node_modules/next/dist/docs/`, sesuai `AGENTS.md`. Versi terpasang 16.4.2; jangan mengandalkan asumsi versi lama. Panduan lokal menggunakan `.md`, misalnya `01-app/01-getting-started/05-server-and-client-components.md`, `01-app/03-api-reference/01-directives/use-client.md`, dan `01-app/01-getting-started/11-css.md`.

Tidak perlu mengulang riset dari nol; gunakan URL dan hasil di bawah, lalu verifikasi kembali bagian yang akan benar-benar dipakai. Riset ini memeriksa halaman publik, bukan masuk ke Discord privat atau menghubungi pembuatnya.

## 3. Implementasi yang sudah ada, bukan rencana

- Roadmap mandiri di `#roadmap`: indeks tingkat/modul/bab serta pembaca materi, kosakata/audio, panduan goresan, kuis, menyimak dengan bantuan teks opsional, dan catatan praktik. Dialog menulis tetap di halaman roadmap.
- **14 modul / 37 bab / 201 langkah**: 9 bab Fondasi, 8 N5 (3 pengantar + 5 konteks), masing-masing 5 bab N4–N1. Ada 25 konteks orisinal lama yang digunakan kembali.
- N4–N1 masih konteks terpilih, bukan silabus lengkap. Banyak langkah tidak berarti penjelasan sudah mendalam. Pengantar konjugasi dan perluasan cakupan masih gap.
- Posisi aktif, pilihan kuis sebelum diperiksa, hasil, status bantuan/audio, dan catatan disimpan; kegagalan transaksi mempunyai retry serta perlindungan draf.
- Checklist/refleksi, rencana belajar, ungkapan, review, workbook, dan video lama dipertahankan.
- `LearningState.course` opsional; IndexedDB `learn-japanese` / store `learning` / key `state`, versi 1. Cadangan JSON lama dan snapshot akun tetap didukung. Supabase masih snapshot manual, bukan autosync.
- Korpus impor produk sudah memiliki 7.811 kosakata / 2.383 kanji / 526 grammar; banyak definisi Inggris. Ada 506 tautan sumber resmi dan 10 workbook edisi 2012/2018 dengan 1.001 kunci. Koleksi itu tidak identik dengan penjelasan dan soal terintegrasi di roadmap.
- OpenJLPT/EDRDG/Tatoeba sudah muncul dalam asal korpus lama; jangan mempresentasikan semuanya sebagai penemuan baru.
- `COURSE_SOURCES` saat ini hanya tiga rujukan global: Irodori Can-do, Irodori Starter, dan deskripsi kemampuan JLPT. Belum ada pemetaan sumber/lisensi per langkah.

### Peta file dan batas teknis pengayaan

| File | Peran dan hal yang perlu diperhatikan |
| --- | --- |
| `src/lib/course-types.ts` | `CourseStep` hanya union `study`, `quiz`, `practice`. `study` punya `body: string[]`, kata, kana/kanji, satu contoh dan terjemahan opsional. `quiz` satu pertanyaan pilihan ganda, `options`, indeks `answer`, satu `explanation`, teks/terjemahan dan `audioFirst` opsional. `practice` prompt, contoh, terjemahan, daftar pemeriksaan. |
| `src/lib/course-foundation.ts`, `course-intro.ts` | Materi fondasi dan pengantar N5. |
| `src/lib/course-context.ts`, `context-lessons.ts` | Mengubah konteks lama menjadi bab beserta kuis grammar/membaca/menyimak dan praktik. `sourceLessonId` menghubungkan progres latihan lama. |
| `src/lib/course.ts` | Katalog modul, urutan bab, agregasi data, `chaptersForStage`, dan tiga `COURSE_SOURCES`. |
| `src/lib/course-progress.ts` | `chapterRecord`, `stepCompleted`, `completedSteps`, `resumeStep`, `openCourseStep`, `changeChapter`, `saveResponse`, `finishCourseStep`. |
| `src/lib/types.ts` | `CourseResponse`, `CourseChapterProgress`, `CourseProgress`, field opsional `LearningState.course`. |
| `src/lib/backup.ts` | Validator bersama data IndexedDB/JSON/payload akun; jangan hanya menambah field pada TypeScript tanpa memperbarui validasi. |
| `src/components/roadmap-page.tsx` | Indeks dan pemilihan bab/langkah. |
| `src/components/course-reader.tsx` | Penyajian materi, pilihan ganda, audio, dan catatan praktik. Belum ada renderer khusus susun kalimat, isian otomatis, atau penilaian tulisan bebas. |
| `src/components/use-course-save.ts` | Status simpan, retry, dan perlindungan draf. |
| `src/components/learning-app.tsx`, `today-page.tsx` | Dialog menulis/perlindungan navigasi dan tautan melanjutkan dari Hari ini. |
| `src/styles/course.css`, `src/app/globals.css` | Tampilan responsif roadmap dan impor gaya. |
| `tests/course.test.ts`, `tests/e2e/course.spec.ts` | Data, progres, backup, retry, pemulihan, tulisan, dan layout. Regresi juga menyentuh `roadmap.spec.ts` dan `update-safety.spec.ts`. |

Kontrak progres sekarang:

```ts
course?: {
  active?: { chapterId: string; stepId: string };
  chapters: Record<string, {
    completedSteps: string[];
    responses: Record<string, {
      choice?: number;
      checked?: boolean;
      listened?: boolean;
      assisted?: boolean;
    }>;
    notes: Record<string, string>;
  }>;
}
```

- ID langkah berada dalam bab; tidak semuanya unik secara global. Pertahankan pasangan ID bab/langkah yang sudah terbit. ID arsip tidak dikenal harus tetap bertahan dalam backup.
- Validator: maksimal 1.000 bab, 200 entri per koleksi langkah, ID 120 karakter, catatan 4.000 karakter; impor JSON maksimal 8 MB. Key berbahaya ditolak.
- Kuis baru selesai sesudah diperiksa, jawabannya benar, dan syarat audio/bantuan dipenuhi. `listened` hanya berarti audio berhasil mulai diputar. Praktik perlu catatan; belum dinilai otomatis.
- Pengakuan progres Belajar lama hanya untuk langkah dengan `sourceLessonId` sesuai; satu latihan lama tidak menyelesaikan seluruh bab. Menyimak lama tidak otomatis diakui karena soal berbeda. Mengulang tidak menghapus penyelesaian lama.
- **Bank soal 30–50 per bab, beberapa bentuk jawaban, remedial, dan versi konten belum diimplementasikan.** Respons saat ini menyimpan indeks pilihan. Jika soal/opsi berubah atau diacak, perlu rancangan identitas/versi yang menjaga arti jawaban tersimpan. Jangan menukar urutan opsi sambil mempertahankan respons lama tanpa penanganan. Mekanisme snapshot kunci workbook tidak otomatis berlaku untuk course.

## 4. Hasil riset sumber — diperiksa 24 Oktober 2026

Sumber berikut merupakan kandidat. Ada yang bisa diadaptasi dengan syarat lisensi, ada yang hanya direkomendasikan sebagai rujukan/latihan eksternal. Akses gratis tidak otomatis memberikan izin menerbitkan ulang. Belum ada impor, terjemahan massal, unduhan corpus baru, atau audit seluruh isinya.

### A. Yokubi — prioritas bahan grammar dasar

- Situs: https://yoku.bi/
- Komunitas/repo: https://github.com/Morgawr/yokubi
- Lisensi repo: https://github.com/Morgawr/yokubi/blob/main/LICENSE — **CC BY 4.0**.
- FAQ: https://yoku.bi/FAQ.html
- Panduan grammar untuk pemula dengan kontribusi GitHub/Discord; penerus Sakubi. Materi terstruktur dari anatomi kalimat sampai berbagai pola, tetapi FAQ menyebut gaya penjelasannya ringkas dan menuntut usaha aktif pembaca. Jangan menganggap siap menjadi buku ajar Indonesia yang mendalam tanpa pengembangan.
- Cocok untuk adaptasi penjelasan orisinal proyek dengan atribusi, tautan lisensi, dan catatan perubahan. FAQ mengatakan banyak contoh berasal dari media Jepang; hak atas kutipan pihak ketiga tidak otomatis menjadi CC BY. Periksa atau ganti contoh dengan kalimat orisinal.
- Sakubi memakai CC0; **jangan menyebut Yokubi CC0** karena proyek penerus memakai CC BY 4.0.

### B. IMABI — prioritas rujukan kedalaman dan nuansa

- https://imabi.org/
- https://imabi.org/table-of-contents-%E7%9B%AE%E6%AC%A1/
- Ratusan pelajaran dari pemula hingga lanjut/klasik; ada Discord dan masukan penutur asli dalam pengembangan/proofreading. Cocok untuk alasan pemakaian, pengecualian, perbandingan pola, dan materi lanjutan.
- Belum ditemukan izin terbuka untuk menyalin/menterjemahkan secara massal. Gunakan sebagai referensi untuk penjelasan Indonesia yang disusun mandiri dan tautan pendalaman, atau izin khusus jika ingin mereproduksi karya.
- Gunakan domain **imabi.org**. Hasil pencarian `imabi.com` dengan Terms of Use adalah situs berbeda, bukan dasar izin proyek ini.

### C. Tadoku no Hiroba — prioritas bacaan dan bahan penyusunan soal

- https://tadoku.info/
- Ketentuan, penulis, dan tujuan: https://tadoku.info/tadokutoha/
- Koleksi: https://tadoku.info/stories/chottostories/
- Homepage menampilkan **191 cerita gratis** saat diperiksa, dengan pembaruan 23 Oktober 2026. Ini jumlah cerita yang dinyatakan situs, bukan hitungan paket soal yang sudah tersedia atau audit semua karya.
- Kontributor mencakup pengajar Jepang, mahasiswa, ilustrator, dan pembaca audio. Banyak bacaan untuk transisi sesudah dasar ke menengah; situs menyebut sekitar N3. Jangan menyamakan langsung JLPT dengan CEFR.
- Bacaan aslinya umumnya sengaja tanpa pertanyaan untuk extensive reading. Situs secara eksplisit mengizinkan adaptasi dan menambahkan pertanyaan, tes membaca, serta shadowing di bawah lisensi masing-masing karya. Cantumkan sumber; sebagian besar karya memiliki batas penggunaan komersial/penjualan. Periksa penanda CC setiap judul sebelum distribusi.
- Sebagian cerita memiliki audio; tidak semua. Pembaruan 20 Oktober 2026 menyebut tambahan audio AI pada tiga cerita, sehingga jangan mengklaim seluruh audio direkam manusia.
- Kandidat untuk bacaan menarik, kosakata dalam konteks, pertanyaan detail/inferensi/urutan kejadian, dan latihan penggunaan. Tetap sediakan opsi membaca santai agar setiap cerita tidak wajib menjadi tes.
- Ini `tadoku.info`, bukan otomatis sama dengan organisasi/situs `tadoku.org`.

### D. Hanabira — kandidat perluasan setelah audit

- Kode aplikasi: https://github.com/tristcoil/hanabira.org
- **Repo konten yang relevan:** https://github.com/tristcoil/hanabira.org-japanese-content
- Lisensi konten: https://github.com/tristcoil/hanabira.org-japanese-content/blob/main/LICENSE — **CC BY 4.0**, sesuai README dan LICENSE yang diperiksa langsung.
- Ada JSON grammar N5–N1 serta markdown dan contoh kalimat. README mencatat proofreading, tetapi mutu bahasa, asal contoh, dan kelengkapan silabus belum diaudit secara independen.
- Nama beberapa berkas kalimat merujuk buku; asal dan hak materi pihak ketiga tetap perlu diperiksa. Lisensi repo saja bukan bukti semua kutipan eksternal boleh disalin.
- Pisahkan lisensi kode MIT dan konten CC BY. Halaman pemasaran/subdomain dapat menyatakan hal berbeda; jangan menggeneralisasi lisensi seluruh layanan dari satu repo. Audio tidak otomatis termasuk dalam repo publik.

### E. Japanese Language Stack Exchange — miskonsepsi dan pembahasan

- https://japanese.stackexchange.com/
- Lisensi: https://japanese.stackexchange.com/help/licensing
- Contoh topik: https://japanese.stackexchange.com/questions/22/whats-the-difference-between-wa-%E3%81%AF-and-ga-%E3%81%8C
- Cocok untuk mengidentifikasi pertanyaan pelajar, perbedaan pola, dan alasan jawaban. Bukan silabus siap impor atau bank ujian yang seluruh jawabannya pasti benar.
- Kontribusi publik CC BY-SA; versi tergantung tanggal revisi (2.5 / 3.0 / 4.0). Jika diadaptasi, catat penulis, tautan jawaban/revisi, lisensi, perubahan, dan kewajiban share-alike. Kurasi kualitas jawaban dan konteksnya.

### F. WaniKani Book Clubs — kegiatan membaca dan diskusi

- https://community.wanikani.com/t/joining-the-absolute-beginner-book-club-preparation-and-first-reading-experience-expectations/62469
- Komunitas membaca dengan persiapan, jadwal, pembahasan grammar, dan bantuan kosakata. “Absolute beginner” berarti baru mulai membaca materi asli, bukan belum belajar bahasa sama sekali.
- Berguna untuk inspirasi kegiatan membaca mingguan dan tautan diskusi. Hak buku/manga terpisah dari forum. Belum diverifikasi izin untuk mengimpor spreadsheet atau tulisan forum massal.

### G. JOSHU — latihan buatan pengajar/mahasiswa UT Austin

- https://www.laits.utexas.edu/japanese/joshu/
- https://laits.utexas.edu/japanese/joshu/grammar.php
- Kana, kanji, kosakata, grammar, membaca, menyimak, dan games. Homepage menyebut keterlibatan pengajar dalam penyusunan/proofreading latihan.
- Kandidat tautan latihan tambahan dan referensi bentuk aktivitas. Izin menerbitkan ulang belum diverifikasi. Situs lama, sebagian referensi sebelum 2010; jangan klaim semua materi baru atau semua fitur interaktif sudah diuji bekerja.

### H. PDXOpen — materi akademik terbuka, bukan forum komunitas

- https://pdxscholar.library.pdx.edu/pdxopen/22/
- Seri tiga buku **Beginning Japanese for Professionals** oleh Emiko Konomi, Portland State University. Halaman Book 3 menghubungkan Book 1/2 dan menyediakan teks, versi editable, dialog audio, drills, homework, dan kuis.
- Berfokus kehidupan/pekerjaan bagi pemula, mencakup banyak pola dasar N5/N4. Penjelasan buku memang ringkas; gunakan rujukan lain untuk pendalaman.
- Lisensi buku **CC BY-NC 4.0**. Kandidat adaptasi nonkomersial dengan atribusi; periksa ketentuan aset yang dipakai. Penggunaan pada produk berbayar/komersial perlu dievaluasi, bukan dianggap otomatis diizinkan karena file gratis.

### Temuan yang menggugurkan atau membatasi kandidat

- **Seth Clydesdale / Genki Study Resources:** https://sethclydesdale.github.io/genki-study-resources/ menyatakan semua latihan dihapus atas permintaan The Japan Times. Assistant sempat menyebutnya sebagai kandidat dalam update riset lalu mengoreksinya secara eksplisit. Jangan merekomendasikan sebagai bank soal aktif atau mengambil mirror. Beberapa pembuat kuis kustom tetap ada. Kode MIT tidak memberikan hak atas latihan buku.
- Repo https://github.com/SethClydesdale/genki-study-resources menyebut proyek mandiri “Kantan Japanese” sedang dikembangkan; belum diverifikasi sebagai koleksi yang sudah siap dipakai.
- Hima-no-Nihongo: https://hima-no-nihongo.com/about/ mengizinkan penggunaan tertentu di kelas tetapi melarang distribusi elektronik ulang. Tidak cocok untuk impor langsung konten web.
- Maggie Sensei (https://maggiesensei.com/) ditemukan sebagai rujukan tambahan untuk nuansa dan bahasa percakapan; izin adaptasi massal belum diverifikasi, bukan prioritas shortlist final.
- Renshuu ditemukan sebagai pelengkap eksternal latihan/daftar komunitas; tidak ada lisensi terbuka bank soalnya yang sudah diverifikasi.
- Hasil awal Bunko Commons tidak cocok dengan deskripsi dataset yang dicari; dikeluarkan. Jangan mengulang klaim koleksi terbuka dari snippet yang tidak cocok dengan halaman asli.

## 5. Usulan yang sudah disampaikan — belum menjadi keputusan pengguna

Gabungkan bahan sumber menjadi pelajaran Indonesia yang tetap terpadu di roadmap. Format bab yang diusulkan:

1. Tujuan penggunaan, cara membentuk pola, kapan dipakai, dan batasnya.
2. Contoh terbimbing dengan arti dan penjelasan bagian kalimat.
3. Perbandingan bentuk mirip serta kesalahan umum.
4. Dialog atau cerita pendek dalam situasi yang masuk akal.
5. Latihan beragam dengan pembahasan jawaban benar/salah.
6. Latihan penguat yang relevan dengan kesalahan pelajar.

Contoh pembahasan: bab bentuk て bisa dipecah menjadi pembentukan, pengecualian, penggunaan untuk urutan kegiatan, serta permintaan, lalu dialog dan latihan. Ini baru contoh desain, belum materi/soal yang ditulis atau disetujui.

**Target usulan 30–50 soal per bab** sebagai kumpulan latihan, bukan semuanya wajib dalam satu sesi. Belum ada hitungan stok soal siap pakai untuk mencapai target tersebut. Jangan mengklaim ribuan soal sudah tersedia atau menjumlahkan cerita sebagai soal.

Jenis yang diusulkan: mengenali makna, isian, menyusun kalimat, memperbaiki kesalahan, membaca, dan menyimak jika audio tersedia. Dukungan UI/data saat ini belum mencakup semuanya. Soal perlu menguji keterampilan berbeda, memiliki jawaban yang jelas serta pembahasan, dan tidak sekadar mengganti nama pada kalimat sama. AI boleh membantu draf; kealamian, ambiguitas, tingkat kesulitan, dan kunci tetap perlu diperiksa. Belum ada tinjauan guru/penutur asli atas materi aplikasi.

Prioritas rekomendasi terakhir: **Yokubi untuk adaptasi dasar, IMABI untuk kedalaman, Tadoku no Hiroba untuk bacaan, PDXOpen untuk dialog/latihan praktis.** Hanabira kandidat perluasan setelah audit.

Assistant menyarankan **tiga bab percontohan untuk dibahas** (fondasi, grammar dasar, membaca menengah) sebagai standar sebelum perluasan. Pengguna belum memilih bab, belum menyetujui target soal, dan belum meminta implementasinya.

## 6. Cara melanjutkan setelah handoff

- Mulai dari konteks diskusi terakhir, bukan ulang perombakan UI. Bila pengguna hanya berkata “baca handoff”, pahami status ini dan lanjutkan pembahasan; jangan otomatis mengimpor semua sumber.
- Persoalan yang masih perlu diputuskan: kedalaman/format bab, prioritas tingkat, sumber yang dipilih, penggunaan konten nonkomersial jika ada rencana monetisasi, dan ukuran tahap awal. Jangan menanyakan semuanya sekaligus bila belum diperlukan.
- Jika pengguna meminta implementasi, periksa sampel sumber/izin yang benar-benar dipilih, petakan materi ke tujuan belajar, dan susun contoh bab konkret. Catat provenance per materi/soal (URL, pencipta, lisensi, adaptasi, tanggal/revisi, status pemeriksaan) sesuai rancangan yang disepakati.
- Perluasan tipe soal dan versi jawaban harus menjaga progres lama; lihat batas di bagian 3. Jangan reset IndexedDB atau menghapus ID lama.
- Uji perubahan yang dilakukan secara proporsional: integritas data/sumber, jawaban, validasi backup dan kompatibilitas progres, alur belajar/simpan/retry, serta tampilan. Tes perangkat lunak tidak menggantikan pemeriksaan kebenaran bahasa.
- Tidak ada instruksi menghubungi komunitas, mengirim email, membeli buku, commit, push, atau deploy pada tahap riset/handoff.

## 7. Status kerja, verifikasi, dan lingkungan terakhir

- Branch `main`, HEAD **`915f432` — Protect learning progress and version workbook attempts**, dikonfirmasi ketika membuat handoff ini.
- Perubahan revisi 0.6 masih di working tree, banyak file baru belum tracked. Jangan discard atau menganggap perubahan pengguna sebagai sampah. `git diff --cached --stat` kosong pada pengecekan handoff ini; catatan enam gambar staged dalam dokumen lama bersifat historis, bukan hasil status terkini. Jangan mengubah stage.
- Validasi **sebelum riset konten**: `npm run deploy:check` exit 0, **41 unit + 36 E2E Chromium produksi + TypeScript + build lulus**. Log `artifacts/roadmap-validation.log`. Screenshot indeks/pembaca 390/1440 px diperiksa; overflow 320/390/768/1440 px diuji.
- Playwright produksi port 3002 memakai object spread untuk mengganti konfigurasi server dasar. Windows pernah menahan teardown; hanya PID server tes terverifikasi dihentikan setelah seluruh tes lulus. Jangan membunuh semua proses Node.
- Preview produksi terakhir dilaporkan di `http://127.0.0.1:3000/#roadmap` (exec session 41627). Kelangsungan proses belum diperiksa pada pembuatan handoff; cek sebelum menjalankan server baru.
- Sesi handoff hanya mengubah dokumentasi: `HANDOFF.md`, catatan pengarah pada `docs/ROADMAP_REBUILD_HANDOFF.md`, dan dokumen ini. Tidak menjalankan ulang build/E2E karena tidak ada perubahan aplikasi.
- Tidak ada commit/push/deploy atau impor materi hasil riset. Pemeriksaan link/status layanan live, model audio/transkripsi besar, dan Safari/iPad fisik tidak dijalankan ulang.

Perintah pemeriksaan bila nanti mengubah aplikasi: `npm run typecheck`, `npm test`, dan sesuai kebutuhan `npm run deploy:check` (build + E2E produksi, bukan deployment). Jangan menjalankan `assets:curriculum` atau mengunduh model hanya untuk membaca handoff.

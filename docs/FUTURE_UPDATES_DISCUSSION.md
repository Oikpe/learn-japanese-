# Diskusi update berikutnya — progres, transkripsi, kurikulum, dan latihan JLPT

Tanggal: 21 Oktober 2026. Status: catatan kebutuhan dan bahan diskusi untuk agent berikutnya.

> Pembaruan 22 Oktober 2026: pengguna meminta membaca dokumen ini dan mengizinkan penerapan usulan yang sesuai. Tahap pertama telah diterapkan secara lokal: ID checklist/ungkapan permanen dengan nilai lama, salinan kunci dan posisi bagian workbook, validasi progres yang konsisten, serta pemilih edisi dari katalog. Baca [REVISION_05.md](REVISION_05.md) untuk hasil, audit draf, dan batas kompatibilitas. Model transkripsi, kurikulum lengkap, serta tambahan soal/sumber belum diterapkan. Bagian di bawah tetap menjadi catatan diskusi tanggal 21, termasuk batas izin pada percakapan saat itu.

## Instruksi pengguna dan batas pekerjaan

Pengguna meminta pencatatan empat perhatian untuk **update selanjutnya**. Pada percakapan ini pengguna hanya ingin berdiskusi dan membuat dokumen `.md`, belum meminta implementasi fitur, penggantian model, penambahan materi, atau deployment baru.

Empat perhatian pengguna:

1. Bagaimana progres dan aktivitas belajar yang sedang berjalan dipertahankan ketika aplikasi mendapat update fitur atau materi?
2. Subtitle hasil video kurang akurat dibanding ucapan asli; perlu mengevaluasi model transkripsi lain.
3. Materi yang tersusun dalam roadmap masih terasa sedikit; perlu disusun menjadi jalur kurikulum yang lebih lengkap.
4. Latihan JLPT yang terlihat hanya edisi 2012 dan 2018; pengguna ingin sumber dan latihan diperluas serta asalnya diperjelas.

Jadikan dokumen ini konteks saat pengguna meminta kelanjutan. Pilihan teknis dan kriteria di bawah adalah usulan untuk dibahas, bukan fitur yang sudah aktif atau keputusan yang sudah disetujui. Jangan memakai catatan ini sebagai perintah otomatis untuk mengubah aplikasi sekarang.

## Konteks aplikasi yang sudah berjalan

- Website sudah di-deploy pengguna ke Vercel. Commit update `78b528e` tercatat pada `main`/`origin/main` saat pemeriksaan sebelumnya; domain produksi belum diperiksa langsung oleh agent.
- Pengguna sudah menjalankan SQL Supabase, membuat pengguna Auth, mengisi URL dan publishable key di Vercel, lalu melakukan redeploy.
- Pengguna melaporkan pesan **“Cadangan akun berhasil disimpan”** pada website. Kode menampilkan pesan tersebut setelah Supabase mengembalikan revisi penyimpanan yang valid. Agent belum memeriksa database atau dashboard Supabase secara langsung.
- Penyimpanan otomatis sehari-hari masih lokal di browser. Supabase menyediakan **simpan/muat snapshot manual**, belum autosync atau penggabungan progres antarperangkat. Login saja tidak mengunggah progres.
- Video dan transkrip berada pada database media lokal terpisah; keduanya tidak ikut JSON progres atau snapshot Supabase.
- Pengguna membutuhkan panduan operasional yang konkret, satu tahap per layar. Pada sesi koneksi, istilah file SQL, environment, dan environment variable sempat membingungkan. Saat membantu konfigurasi berikutnya, sebutkan tombol/kolom dan hasil yang diharapkan dengan jelas.

## 1. Menjaga progres ketika ada update

### Kondisi saat ini

Progres tersimpan di IndexedDB `learn-japanese`, store `learning`, key `state`, dengan versi database dan `LearningState.version` sama-sama `1`. Data mencakup aktivitas, riwayat tulisan, koleksi kata, jadwal review, pelajaran selesai, preferensi, mnemonik, hasil/draf workbook, dan checklist roadmap.

Pada domain, browser, dan profil yang sama, deployment source tidak dengan sendirinya menghapus IndexedDB. Ini tidak menjamin semua aktivitas yang **belum disimpan** akan pulih setelah reload. Ketahanan draf dan posisi belajar perlu diaudit per fitur. Domain Preview atau localhost mempunyai penyimpanan berbeda dari domain produksi.

Cadangan cloud menggunakan tabel `learning_backups`, payload JSON, dan pemeriksaan revisi untuk menolak penyimpanan dari snapshot usang. Memuat cadangan mengganti progres lokal; belum ada merge otomatis. Keberhasilan satu kali penyimpanan tidak membuktikan seluruh skenario dua perangkat atau perubahan skema sudah diuji.

### Arah yang perlu dibahas

- Tetapkan perilaku update saat pengguna sedang mengerjakan soal, menulis, menonton/mengoreksi video, atau meninjau kartu. Tentukan apa yang disimpan sebagai draf dan bagian mana yang dapat dilanjutkan setelah reload.
- Pertahankan identitas materi yang sudah direferensikan progres. Hindari mengubah ID hanya karena bab dipindah, daftar diurutkan ulang, atau materi baru disisipkan.
- Audit ID berbasis posisi: checklist roadmap sekarang memakai `${stage}-${index}`; ungkapan memakai `phrase-${packId}-${index}`. Menyisipkan atau mengurutkan ulang entri berisiko mengaitkan progres dengan materi berbeda. Tentukan ID permanen dan pemetaan data lama sebelum restrukturisasi.
- Pisahkan konsep versi aplikasi, versi materi, dan versi skema progres. Update materi biasa tidak harus memaksa reset atau migrasi seluruh progres.
- Jika skema perlu berubah, siapkan migrasi yang mempertahankan data lama dan bisa dicoba ulang tanpa menggandakan data. Validasi JSON, IndexedDB, dan snapshot Supabase harus konsisten.
- Saat materi baru ditambahkan, pelajaran lama yang selesai tetap tercatat. Jelaskan penambahan materi pada perhitungan progres; misalnya “12 materi selesai, 3 materi baru” agar perubahan persentase tidak tampak seperti kehilangan hasil belajar.
- Untuk materi yang direvisi, dihapus, atau dipecah, tentukan apakah status lama dipetakan, diarsipkan, atau ditandai perlu ditinjau. Jangan diam-diam menghapus riwayat.
- Simpan konteks versi soal/kunci untuk attempt workbook. Perubahan kunci atau susunan soal perlu kebijakan yang jelas agar hasil lama dan draf aktif tidak berubah makna.
- Pertimbangkan pemberitahuan versi baru yang memberi kesempatan menyimpan dan melanjutkan. Hindari reload otomatis ketika pekerjaan masih aktif.
- Bedakan kebutuhan menjaga progres saat deployment dari permintaan autosync. Pengguna belum menetapkan bahwa keduanya harus dikerjakan sekaligus.

### Contoh hasil yang diharapkan

Pengguna sedang di tengah pelajaran ketika materi baru diterbitkan. Setelah melanjutkan atau memuat ulang, jawaban/draf yang sudah disimpan, pelajaran selesai, koleksi, interval review, dan tulisan tetap tersedia. Bab baru muncul sebagai materi baru tanpa menghapus hasil lama.

Sebelum rilis yang mengubah struktur, uji memakai contoh progres versi lama: update pada domain sama, pemulihan JSON, snapshot akun lama, draf workbook, perubahan ID, serta konflik dua perangkat. Rollback source juga perlu diperiksa jika format data sudah berubah; rollback kode saja belum tentu memulihkan format data.

File awal: `src/lib/types.ts`, `src/lib/storage.ts`, `src/lib/learning.ts`, `src/lib/backup.ts`, `src/components/learning-store.tsx`, `src/components/cloud-backup.tsx`, `src/lib/media-storage.ts`, dan `supabase/migrations/202610200001_learning_backups.sql`.

## 2. Akurasi subtitle dan pilihan model video

### Keluhan pengguna dan kondisi saat ini

Pengguna sudah mencoba video dan menilai ucapan asli tidak cukup cocok dengan output subtitle. Ini umpan balik pemakaian nyata, walaupun klip serta transkrip acuan belum tersedia dalam diskusi ini.

Implementasi memakai Whisper Tiny/Base melalui Transformers.js di Worker browser. Model default Base, bahasa Jepang, `task: transcribe`, `dtype: q8`, perangkat WASM, potongan audio 30 detik, overlap 5 detik, dan timestamp per potongan ucapan (`return_timestamps: true`). Batas pemrosesan saat ini 15 menit/250 MB.

Pembacaan jam media dan editor waktu sudah diperbaiki pada revisi 0.4. Keduanya membantu penayangan subtitle, tetapi tidak memperbaiki kata yang salah dikenali. Penyorotan kata demi kata belum tersedia. Romaji dibuat oleh mesin bacaan terpisah, sehingga salah bacaan romaji harus dibedakan dari salah transkripsi Jepang.

### Evaluasi yang dibutuhkan sebelum memilih pengganti

- Gunakan klip Jepang yang mewakili masalah pengguna dan teks acuan yang diperiksa manusia. Minta contoh saat evaluasi benar-benar dimulai, bukan sekarang.
- Bedakan empat masalah: kata Jepang salah dikenali, timestamp meleset, potongan terlalu panjang, dan bacaan romaji keliru. Solusinya tidak selalu mengganti model yang sama.
- Bandingkan model saat ini dengan kandidat lain memakai klip yang sama. Periksa nama, angka, partikel, ujaran santai, pergantian pembicara, musik latar, serta bagian hening.
- Periksa juga ekstraksi audio, sample rate, pemotongan/overlap, dan opsi decoding. Jangan menganggap semua kesalahan pasti berasal dari ukuran model.
- Catat ketepatan teks, batas waktu, waktu unduh/proses, ukuran model, pemakaian memori, serta kelayakan di perangkat pengguna.
- Bahas pilihan pemrosesan lokal, server/API, atau kombinasi. Belum ada penyedia, model baru, biaya per menit, API key, anggaran, atau pengunggahan video ke pihak luar yang diputuskan.
- Tentukan apakah target berikutnya akurasi teks, segmentasi kalimat, alignment kata, atau beberapa hal sekaligus. Ketepatan teks dan ketepatan timestamp perlu dinilai terpisah.
- Bila transkripsi ulang diterapkan, pertahankan transkrip dan koreksi lama sampai hasil baru dapat dibandingkan dan dipilih pengguna.

Tes SRT/VTT deterministik membuktikan perilaku pemutar, bukan akurasi pengenalan suara. Uji Whisper nyata revisi 0.3 membuktikan model berjalan; itu tidak menggantikan evaluasi kualitas pada video pengguna. Jangan mengklaim kandidat lebih akurat tanpa perbandingan audio nyata.

File awal: `src/workers/transcribe.ts`, `src/lib/audio-decode.ts`, `src/components/video-page.tsx`, `src/components/use-cue-clock.ts`, `src/lib/subtitles.ts`, dan `scripts/qa-media.mjs`.

## 3. Roadmap yang mengikuti kurikulum

### Keluhan pengguna dan kondisi saat ini

Roadmap terasa masih sedikit materi yang disusun. Saat ini roadmap mempunyai enam tahap: Fondasi, N5, N4, N3, N2, dan N1, masing-masing tiga checkpoint refleksi, fokus kemampuan, rencana harian, serta tautan menuju bidang belajar.

Korpus yang sudah tersedia lebih besar: 7.811 kosakata, 2.383 kanji, dan 526 pola bahasa. Ada 25 teks konteks dengan 75 variasi latihan, serta 48 ungkapan. Banyaknya entri kamus tidak otomatis menjadi rangkaian pelajaran yang jelas; 75 variasi latihan juga bukan 75 teks yang berbeda. Kebutuhan pengguna adalah menyusun perjalanan belajar yang lebih lengkap.

### Arah yang perlu dibahas

- Susun tingkat → modul → bab → pelajaran, dengan prasyarat, tujuan kemampuan, dan urutan yang jelas. Tentukan kurikulum rujukan sebelum mengklaim susunan “sesuai kurikulum”.
- Petakan materi yang sudah ada ke setiap bab terlebih dahulu, lalu identifikasi kekosongan isi. Jangan hanya menambah checklist atau menggandakan entri untuk memperbesar angka.
- Hubungkan kosakata, kanji, tata bahasa, membaca, menyimak, dan latihan penggunaan dalam konteks yang saling mendukung.
- Tunjukkan apa yang dipelajari berikutnya, latihan penguatan, evaluasi akhir bab, dan materi yang perlu diulang. Persentase serta jumlah materi harus berasal dari pemetaan yang benar-benar tersedia.
- Pertimbangkan jalur pemula dan penempatan pengguna yang sudah belajar. Mekanisme penempatan/kelulusan bab belum diputuskan.
- Pertahankan pembahasan Indonesia, contoh Jepang, bantuan bacaan/romaji yang bisa dikurangi bertahap, serta latihan pemakaian bahasa. Jangan menganggap seluruh definisi korpus sudah diterjemahkan.
- Gunakan ID bab/pelajaran permanen dan rencana pemetaan checklist lama sebelum merombak roadmap; kaitkan pekerjaan ini dengan perlindungan progres pada bagian 1.

Rujukan yang sudah dipakai tercatat pada `src/lib/roadmap.ts`: gambaran kemampuan JLPT, tujuan Can-do Irodori, dan pendekatan komunikasi Marugoto. Tingkat JF/CEFR dan JLPT tidak otomatis setara; daftar tingkat kosakata komunitas juga bukan silabus resmi yang lengkap. Verifikasi kembali rujukan saat penyusunan kurikulum dimulai.

File awal: `src/lib/roadmap.ts`, `src/components/roadmap-page.tsx`, `src/lib/context-lessons.ts`, `src/lib/phrase-packs.ts`, `src/lib/content.ts`, dan `src/lib/curriculum.ts`.

## 4. Memperluas latihan JLPT dan memperjelas sumber

### Asal materi yang sudah ada

Pemeriksaan pada diskusi ini memakai berkas lokal dan catatan implementasi; tidak menjalankan pencarian atau pemeriksaan tautan baru.

| Bagian | Sumber/cakupan yang ada | Makna jumlahnya |
| --- | --- | --- |
| Workbook JLPT yang bisa dinilai | Official Practice Workbook edisi 2012 dan 2018, N5–N1 | 10 workbook, 1.001 kunci jawaban numerik |
| Tautan workbook JLPT | Situs resmi JLPT/Japan Foundation/JEES | 116 tautan: 70 PDF dan 46 audio, bukan 116 ujian lengkap |
| J.TEST | Bacaan bulanan, latihan bulanan, dan contoh ujian di situs J.TEST | 131 + 114 + 3 tautan; format dan tingkat J.TEST berbeda dari JLPT |
| Irodori | Starter, Elementary 1, Elementary 2 dari Japan Foundation | 49 + 46 + 46 tautan materi; bukan kumpulan ujian JLPT |
| JFT-Basic | Contoh interaktif dari Japan Foundation | 1 tautan; ujian berbeda dari JLPT |
| Latihan aplikasi | Teks/konteks serta latihan dari korpus aplikasi | Bukan soal resmi JLPT yang diklaim berasal dari suatu tahun ujian |

Total indeks saat ini **506 tautan sumber**. Keluhan tentang pilihan workbook yang hanya 2012/2018 sesuai dengan UI: pilihan tahun workbook memang masih ditulis khusus untuk dua edisi tersebut. Banyaknya tautan sumber lain tidak menyelesaikan kebutuhan menambah latihan JLPT yang bisa dikerjakan dan diperiksa di aplikasi.

Sumber awal dan jejak impor tersedia pada:

- `public/data/curriculum/resources.json`: daftar sumber, URL, format, tahun, serta metadata pemeriksaan.
- `public/data/curriculum/workbooks.json`: metadata workbook, sumber PDF kunci, checksum, kelompok soal, dan kunci numerik.
- `public/data/curriculum/manifest.json` serta `NOTICE.md`: asal dan atribusi data. Korpus kosakata/kanji/grammar berasal dari OpenJLPT dan sumber hulu; ini berbeda dari sumber soal ujian.
- `scripts/import-curriculum.mjs`, `scripts/import-extra-sources.mjs`, dan `scripts/import-workbooks.mjs`: cara sumber dikumpulkan.
- [Evaluasi 0.3](EVALUATION_03.md): rincian jumlah, sumber primer, rentang tahun, dan batas implementasi.

Halaman sumber yang sudah dicatat sebelumnya: [workbook JLPT resmi](https://www.jlpt.jp/e/samples/sampleindex.html), [contoh soal JLPT resmi](https://www.jlpt.jp/e/samples/forlearners.html), [bacaan J.TEST](https://j-test.jp/wadai), [latihan J.TEST](https://j-test.jp/page_id2066), [contoh J.TEST](https://j-test.jp/newj-sample), [JFT-Basic](https://www.jpf.go.jp/jft-basic/e/), dan [Irodori](https://www.irodori.jpf.go.jp/en/).

### Arah perluasan

- Telusuri sumber tambahan dan tahun/edisi yang tersedia ketika pekerjaan dilanjutkan. Data lokal hanya berisi dua edisi; jangan menyimpulkan bahwa sumber lain pasti tidak ada, atau menjanjikan arsip soal resmi untuk setiap tahun sebelum memverifikasi.
- Pertahankan konteks permintaan terdahulu yang memprioritaskan sumber sejak 2010. Bedakan tahun penerbitan buku, tahun ujian asal, dan tanggal pembaruan halaman.
- Buat inventaris cakupan N5–N1 dan bidang soal. Perluasan harus menambah variasi latihan yang berguna, bukan hanya jumlah URL atau salinan dokumen yang sama.
- Catat penerbit, URL asal, tahun/edisi, tingkat, jenis dokumen, ketersediaan audio/kunci, dan ketentuan penggunaan. Utamakan sumber penerbit dan pertahankan atribusi; tentukan apakah konten dapat disertakan atau cukup ditautkan.
- Beri label jelas untuk soal resmi, latihan pihak ketiga, latihan asli aplikasi, dan ujian lain. J.TEST/JFT tidak boleh ditampilkan seolah-olah paket JLPT dengan tingkat yang identik.
- Tentukan pengalaman latihan yang diinginkan: lembar jawaban yang berdampingan dengan PDF sumber, soal interaktif dengan pembahasan, latihan per bidang, atau simulasi. Pengguna belum menetapkan format akhir.
- Bila buku yang tersedia secara resmi tetap terbatas, bahas latihan orisinal dengan variasi setara keterampilan dan pembahasan Indonesia. Jangan melabeli soal buatan sebagai soal resmi atau soal tahun tertentu.
- Ganti pilihan tahun yang ditulis khusus 2012/2018 dengan indeks sumber yang dapat berkembang saat koleksi diperluas. Simpan riwayat dan draf workbook lama menggunakan ID/versi yang konsisten.

Keberhasilan pemeriksaan HTTP lama tidak membuktikan semua tautan masih aktif sekarang. Jumlah benar aplikasi adalah skor mentah; penambahan soal tidak otomatis menghasilkan penilaian berskala JLPT resmi.

## Urutan usulan dan hal yang belum diputuskan

Usulan awal: sepakati perlindungan progres sebelum mengubah identitas/struktur materi; evaluasi video pada contoh nyata; susun peta kurikulum; lalu perluas bank latihan berdasarkan inventaris kekosongan. Urutan dan pembagian rilis perlu dibahas lagi dengan pengguna.

Belum ada keputusan tentang skema progres baru, autosync, model/pemasok transkripsi, biaya API, silabus rinci, jumlah bab/soal, sumber baru yang akan diimpor, atau jadwal rilis. Tidak ada klaim bahwa empat kebutuhan ini sudah selesai diimplementasikan.

Saat percakapan dilanjutkan, mulai dengan menjelaskan rancangan yang konkret dan dampaknya pada progres lama. Baca [HANDOFF.md](../HANDOFF.md), dokumen ini, serta panduan Next.js yang terpasang sebelum menulis kode.

# Perombakan UI, navigasi, dan ruang jelajah — 26 Oktober 2026

## Dasar keputusan

Pengguna meminta mendahulukan perombakan UI/ikon/navigasi sebelum melanjutkan pengayaan materi. Sembilan JPEG di `docsforevaluateUI+Icon+Features/` diperiksa satu per satu, bukan hanya memakai deskripsi nama berkas.

| Referensi lokal | Yang terlihat | Penerapan |
| --- | --- | --- |
| `contoh1.jpeg` | Tautan kamus, statistik, warna per fungsi, kartu dengan dasar bayangan | Navigasi berkelompok, warna fungsi, kartu aktivitas aktual dan sumber eksternal |
| `contoh2.jpeg` | Kalimat, audio, kana/romaji/arti, penanda grammar | Teks interaktif dan audio yang sudah ada dibuat lebih menonjol; detail kata diberi hierarki visual |
| `contoh3.jpeg`–`contoh4.jpeg` | Komponen kanji dan goresan dengan aksi belajar | Kartu mnemonik, radikal, panduan, dan detail kamus diperjelas. Tidak mengarang dekomposisi/etimologi yang tidak ada dalam data |
| `contoh5.jpeg` | Kata utama sangat besar, label tingkat, audio, arti | Kartu kata pilihan dan detail kosakata dengan fokus pada teks Jepang |
| `contoh6.jpeg` | Ritme belajar, jam tenang, tombol berbidang | Rencana menit yang sudah tersimpan ditampilkan jelas. Penjadwalan notifikasi belum diimplementasikan |
| `contoh7.jpeg` | Rencana mingguan dan satu aksi memulai yang jelas | CTA melanjutkan bab yang nyata, riwayat tujuh hari berdasarkan aktivitas, pintasan bidang belajar |
| `contohfeature+uifeaturevideo1.jpeg`–`contohfeature+uifeaturevideo2.jpeg` | Pemutar gelap, bacaan, terjemahan, kata aktif, loop | Pemutar bernuansa gelap, transkrip aktif coral, sebelumnya/berikutnya/ulang, terjemahan pribadi per bagian |

Kedua gambar video adalah referensi tampilan pengguna; identitas aplikasinya tidak diasumsikan sebagai Hourly Kana atau jpdb. Tidak ada gambar/karakter/video dari referensi yang dipublikasikan ulang sebagai aset aplikasi.

## Pembanding yang diteliti

- [Hourly Kana — deskripsi resmi pengembang di Google Play](https://play.google.com/store/apps/details?id=com.radish.kana): sesi kata pendek, flashcard, kuis, latihan kana/grammar, pengingat dan quiet hours. Pelajaran desain: satu aktivitas jelas, kontrol mudah ditekan, konteks dekat dengan kata. Detail visual terutama dari JPEG pengguna.
- [Hourly Kana — App Store](https://apps.apple.com/us/app/hourly-kana-learn-japanese/id6780309160): kata, bacaan, contoh, latihan, dan koleksi saling terhubung. Tidak menjadikan fitur native/widget sebagai janji fitur web.
- [Satori Reader](https://www.satorireader.com/features): arti sesuai konteks, anotasi kalimat, kontrol bacaan, audio, dan kartu dari cerita. Diadaptasi sebagai alur kata → konteks → simpan → review; konten/rekaman Satori tidak disalin.
- [MaruMori](https://knowledge.marumori.io/): jalur belajar dan SRS sebagai kegiatan terkait. Struktur roadmap tetap memakai konten dan progres aplikasi kita sendiri.
- [jpdb](https://jpdb.io/): belajar dari deck media, statistik kosakata, dan memilih materi berdasarkan kesulitan. Menginspirasi halaman Jelajah, bukan klaim bahwa semua judul/deck tersedia di aplikasi kita.

## Jawaban tentang API jpdb

Keberadaan public API terkonfirmasi di [changelog resmi](https://jpdb.io/changelog), termasuk parsing, vocabulary fields, perubahan representasi posisi token, dan endpoint review/terjemahan. Namun dokumentasi endpoint dan persyaratan akses aktual **belum berhasil diverifikasi** dalam sesi ini. URL `/api` mengembalikan JSON `not_found`; percobaan halaman dokumentasi dari alat web tidak menghasilkan dokumentasi yang dapat dibaca. Jangan memakai percobaan URL ini sebagai endpoint integrasi.

API yang ada tidak dengan sendirinya membuktikan adanya endpoint katalog lengkap, manga, video streaming, atau izin menyalin seluruh database. [Daftar anime](https://jpdb.io/anime-difficulty-list), [novel](https://jpdb.io/novel-difficulty-list), dan [live action](https://jpdb.io/live-action-difficulty-list) menjelaskan statistik dan kesulitan; bukan distribusi media. [Ketentuan jpdb](https://jpdb.io/terms-of-use) melarang scraping. Tidak ada scraper, API key, proxy, koneksi akun, atau sinkronisasi jpdb yang dipasang pada revisi ini.

Langkah integrasi berikutnya: peroleh dokumentasi resmi yang dapat diakses dari akun/developer jpdb, pastikan endpoint dan izin yang sesuai, lalu uji dengan kredensial pengguna melalui pengaturan lokal yang aman. Kandidat pertama adalah parsing teks dan kosakata; katalog media dan streaming harus diverifikasi tersendiri. Jangan mengubah progres lokal berdasarkan respons API yang belum tervalidasi.

## Hasil implementasi

- Shell putih dengan coral sebagai aksi utama; biru untuk audio, hijau untuk aktivitas, ungu untuk review/jelajah. Ikon SVG 24 px dengan ujung membulat; label teks tetap tersedia.
- Beranda baru: bab berikut/terakhir, progres bab nyata, empat bidang belajar, rutinitas, kata pilihan, tujuh hari aktivitas, indeks tingkat, dan pintasan imersi.
- Sidebar membagi kegiatan harian dan eksplorasi. Ponsel memakai lima tujuan (empat tautan + Lainnya), bukan delapan item dalam dua baris. Pencarian tujuan tersedia lewat tombol dan Ctrl/Cmd+K; dialog mendukung Escape/focus return.
- `#explore`: delapan koleksi sumber, filter jenis, pencarian, favorit persisten, empty state, dan tautan sumber yang jelas. Ini kurasi koleksi, **bukan delapan video yang di-host aplikasi**. Level penyedia tidak disetarakan dengan JLPT.
- Sumber: [Erin](https://www.erin.jpf.go.jp/en/), [Japanese in Anime & Manga](https://anime-manga.jp/), [Tadoku](https://tadoku.org/japanese/free-books/), tiga indeks jpdb di atas, [Satori Reader](https://www.satorireader.com/), dan [Irodori Starter](https://www.irodori.jpf.go.jp/en/starter/pdf.html). Sumber dibuka di tab baru; gambar sampul berupa tipografi buatan aplikasi, bukan sampul karya asli.
- Video: sebelumnya/berikutnya/ulang kalimat, terjemahan pribadi yang dapat diedit/disembunyikan dan tersimpan dengan sesi, serta tautan kembali ke Jelajah. VTT tetap mengekspor teks Jepang. ASR masih per potongan; belum alignment/sorotan kata per timestamp atau terjemahan otomatis.
- Kana, roadmap, pembaca bab, review, kamus, contoh, dialog, dan mnemonik mendapat bahasa visual yang sama.

## Kontrak data dan batas

`LearningState.version` tetap 1; field opsional `savedResourceIds` menyimpan favorit. Validator dipakai bersama oleh IndexedDB/JSON/cloud; menerima arsip ID yang valid, menolak duplikat, nilai non-string, dan daftar berlebihan. Cadangan lama tanpa field ini tetap berlaku. Tidak ada ID materi, urutan pilihan soal, atau database yang di-reset.

Terjemahan pribadi menggunakan field opsional `Cue.translation` yang sudah ada. Video/transkrip tetap dalam database media terpisah, tidak ikut backup progres JSON/Supabase. Favorit sumber ikut backup progres. Korpus dan silabus tidak ditambah pada revisi UI; N4–N1 tetap latihan konteks terpilih, bukan kursus lengkap.

Belum diterapkan: sinkronisasi jpdb, impor katalog judul otomatis, streaming pihak ketiga, pembaca manga internal/OCR, reminder latar belakang, widget OS, penilaian penguasaan dari angka aktivitas, dan timestamp per kata.

## Peta perubahan

- `src/components/learning-app.tsx`, `navigation-menu.tsx`, `src/lib/navigation.ts`: shell dan navigasi.
- `src/components/today-page.tsx`: beranda dan kelanjutan bab.
- `src/components/explore-page.tsx`, `src/lib/discovery.ts`: katalog kurasi dan favorit.
- `src/components/video-page.tsx`: kontrol percakapan dan terjemahan pribadi.
- `src/components/icon.tsx`, `src/app/globals.css`, `src/styles/refresh.css`: token dan komponen visual. Stylesheet refresh mengikuti struktur fitur lama agar perilaku belajar tidak ditulis ulang dalam perubahan UI ini.
- `src/lib/types.ts`, `src/lib/backup.ts`: kompatibilitas favorit.
- `tests/discovery.test.ts`, `tests/e2e/design-refresh.spec.ts`: kontrak backup, navigasi, filter, simpanan, kelanjutan bab, perlindungan draf video, dan viewport.

Hasil validasi akhir dicatat di `docs/VALIDATION.md`. Belum ada commit/push/deploy.

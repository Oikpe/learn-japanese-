# Evaluasi 03 — materi, video, audio, dan ruang belajar

20 Oktober 2026. Implementasi lokal di `D:\LearnJapanese`; belum dipublikasikan atau dihubungkan ke proyek Supabase pengguna.

## Perubahan yang bisa dicoba

- Beranda memakai susunan jurnal belajar: materi berikutnya, review, indeks N5–N1, dan akses ke video/bank latihan. Ilustrasi kedai menjadi latihan tambahan yang dapat dibuka. Tabel, daftar, dan teks Jepang menggantikan deretan kartu dekoratif.
- Semua tingkat dapat dipilih di Belajar, Pustaka, dan Bank latihan. Data dimuat per tingkat dengan pencarian dan halaman hasil, bukan seluruh contoh dimasukkan ke JavaScript awal.
- Teks Jepang pada pelajaran, contoh kamus, review, dan transkrip dapat diketuk untuk membuka kata, bacaan, arti, speaker, simpan konteks, dan mnemonik. Bentuk yang tidak cocok dengan kamus diberi penjelasan, tanpa mengarang definisi.
- Pohon mnemonik sesuai referensi `docs/addingevaluationfitur3.png`: kata → kanji penyusun → arti/radikal, disertai catatan pribadi yang tersimpan dan muncul kembali di review. Ini alat mengingat, bukan klaim etimologi.
- Review memiliki empat pilihan Ulang/Sulit/Baik/Mudah dan menampilkan interval yang benar-benar dijadwalkan.
- Speaker tersedia di daftar kata/kanji/pola, detail dan contoh kalimat, teks pelajaran, kana, transkrip, serta review. Suara Jepang perangkat atau Kokoro lokal dapat dipilih. Jika suara sistem tidak tersedia, aplikasi membuka pengaturan audio yang bisa ditindaklanjuti.
- Video: unggah MP4/WebM atau audio, impor SRT/VTT, transkripsi Jepang lokal, sorotan kalimat sesuai waktu, lompat/ulang bagian, kecepatan putar, offset subtitle, koreksi teks, penyimpanan, serta ekspor VTT. Mengetuk kata menghentikan video agar suara tidak bertumpuk.
- Workbook: PDF dan rekaman asli dibuka di penerbit; lembar jawaban digital menyimpan pilihan, waktu mulai, dan hasil skor mentah. Dapat dilanjutkan setelah reload. Kunci baru ditampilkan setelah diselesaikan.

## Data yang benar-benar disertakan

| Tingkat | Kosakata | Kanji + panduan goresan | Tata bahasa |
| --- | ---: | ---: | ---: |
| N5 | 674 | 84 | 81 |
| N4 | 630 | 169 | 98 |
| N3 | 1.659 | 387 | 101 |
| N2 | 1.778 | 398 | 123 |
| N1 | 3.070 | 1.345 | 123 |
| Jumlah | 7.811 | 2.383 | 526 |

OpenJLPT dipatok pada commit `0d1d3410bec90bd4098a7c72de820543cb4f707c`. Metadata hulunya mencatat JMdict/KANJIDIC2 September 2026. Terdapat contoh Tatoeba untuk 7.245 kata; entri tanpa contoh tidak diberi contoh palsu. Atribusi, lisensi, sumber, dan checksum ada di `public/data/curriculum/`. Semua 2.383 panduan KanjiVG beserta SVG asli tersedia lokal, di samping 177 aset kana yang sudah ada.

Terdapat 25 teks konteks asli Indonesia dengan 75 variasi latihan membaca/menyimak/tata bahasa, serta lima materi pengantar lama. Tiga variasi memakai teks yang sama untuk keterampilan berbeda, sehingga tidak dihitung sebagai 75 teks berbeda. Kuis kosakata, bacaan kana, kanji, pola/makna, dan menyimak juga dapat dibuat dari daftar tingkat yang sedang dipilih.

## Beberapa sumber, PDF lama, dan ujian lain

Rentang tahun ditafsirkan sebagai **2010 atau lebih baru**, sesuai permintaan agar tidak terlalu lama. Buku JLPT resmi menggunakan edisi 2012/2018; sumber J.TEST yang berhasil diindeks berasal dari 2015–2026. Tahun seri Irodori 2020 tidak dianggap tanggal revisi tiap PDF. Halaman JFT-Basic yang tidak menyatakan tanggal diberi keterangan tahun tidak dinyatakan.

| Sumber | Isi indeks |
| --- | ---: |
| JLPT resmi 2012/2018 | 70 PDF + 46 rekaman MP3 |
| Irodori Starter | 49 PDF |
| Irodori Elementary 1 | 46 PDF |
| Irodori Elementary 2 | 46 PDF |
| J.TEST membaca bulanan | 131 PDF |
| J.TEST latihan bulanan | 114 PDF |
| J.TEST contoh ujian | 3 PDF |
| JFT-Basic | 1 alur contoh interaktif |
| Total | 506 tautan |

Semua 506 tautan lolos pemeriksaan HTTP saat pengerjaan, dengan tipe respons PDF/MP3/HTML yang sesuai. Ini pemeriksaan saat itu, bukan jaminan situs luar tidak akan berubah. Indeks tersedia di `resources.json`, termasuk tanggal dan status pemeriksaan. Kunci numerik 10 workbook berjumlah 1.001 jawaban; PDF sumber dan checksum dicatat pada `workbooks.json`.

Sumber primer:

- [OpenJLPT](https://github.com/evanclan/OpenJLPT), [NOTICE](https://github.com/evanclan/OpenJLPT/blob/main/NOTICE.md), [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html), [KANJIDIC2](https://www.edrdg.org/wiki/KANJIDIC_Project.html), [Tatoeba](https://tatoeba.org/).
- [Workbook resmi JLPT](https://www.jlpt.jp/e/samples/sampleindex.html) dan [contoh soal resmi](https://www.jlpt.jp/e/samples/forlearners.html).
- [J.TEST bacaan bulanan](https://j-test.jp/wadai), [latihan bulanan](https://j-test.jp/page_id2066), dan [contoh ujian 2019](https://j-test.jp/newj-sample).
- [JFT-Basic](https://www.jpf.go.jp/jft-basic/e/) dan [contoh interaktif](https://www.jpf.go.jp/jft-basic/sample/q01.html).
- [Irodori Starter](https://www.irodori.jpf.go.jp/starter/pdf.html), [Elementary 1](https://www.irodori.jpf.go.jp/elementary01/pdf.html), [Elementary 2](https://www.irodori.jpf.go.jp/elementary02/pdf.html).
- [KanjiVG](https://github.com/KanjiVG/kanjivg), [Kokoro JS JP](https://github.com/nerosui/kokoro-js-jp), [Whisper Base ONNX](https://huggingface.co/onnx-community/whisper-base).

Korpus terbuka disertakan dengan lisensinya. Dokumen ujian dan rekaman yang hak penggunaannya dibatasi tetap ditautkan ke penerbit; teks ujian tidak disalin massal ke aplikasi. PDF kunci dan klip audio pengujian hanya tersimpan di `references/` yang diabaikan Git. Indeks tautan, kunci numerik, dan korpus terbuka adalah jenis data yang berbeda dan dilabeli di aplikasi.

## Memperbarui data

`npm run assets:curriculum` menjalankan impor korpus, sumber tambahan, kunci workbook, panduan KanjiVG, dan pemeriksaan tautan. Memerlukan jaringan; impor mempertahankan asal data dan lisensi. Skrip juga dapat dijalankan satu per satu di `scripts/import-*.mjs`. Pembaruan belum dijadwalkan otomatis.

## Verifikasi dan batasnya

TypeScript, build produksi, 27 tes unit dan 21 tes E2E Chromium lulus. E2E mencakup semua tingkat/sumber, simpan kata dan mnemonik, review empat interval, workbook dan skor setelah reload, subtitle tidak valid, sinkronisasi/offset/koreksi media, ekspor VTT, serta lebar 320/390/768/1024/1440 px. Tes tulisan dan cadangan lama tetap berjalan.

`scripts/qa-audio.mjs` menjalankan model suara sungguhan pada browser tanpa suara Jepang sistem. Hasil uji: keluaran 24 kHz, 5,125 detik, RMS sekitar 0,089, tanpa error halaman. Ini bukti audio dihasilkan dan diputar, bukan penilaian pelafalan oleh pengajar. `scripts/qa-media.mjs` membuat video WebM 15 detik dengan trek audio Jepang nyata, lalu menguji unggah, ekstraksi audio, Whisper Base, dan transkrip. Hasilnya lima bagian bertanda waktu, tanpa error halaman. Uji ini terpisah dari tes subtitle deterministik; model tidak diganti respons tiruan. Beberapa kata hasil pengenalan memang keliru dan tetap perlu dikoreksi pengguna.

Artefak pengujian ada di `artifacts/`: beranda desktop/ponsel, materi N1, video/transkrip, pengaturan suara lokal, serta `audio-qa.json` dan `media-qa.json`. Folder ini tidak dimasukkan ke Git. Audit dependensi sesudah penyesuaian versi transitif melaporkan nol kerentanan saat diperiksa.

Batas yang masih nyata:

- Definisi/catatan korpus impor masih Inggris. Pembahasan Indonesia tersedia untuk latihan konteks, belum untuk seluruh 526 referensi tata bahasa.
- Level kosakata/kanji adalah perkiraan komunitas. Jumlah ini bukan klaim seluruh isi potensial JLPT atau jaminan kelulusan. Latihan asli belum ditinjau pengajar.
- Pemecahan kata memakai segmentasi browser dan pencocokan kamus. Bentuk terkonjugasi, nama diri, dan kata di luar indeks dapat belum cocok.
- Transkripsi lokal maksimal 15 menit per klip, berkas maksimal 250 MB. Model pertama perlu diunduh; perangkat lemah dapat lambat atau kekurangan memori. Suara latar dan pengucapan berpengaruh; hasil bisa salah. Offset dan teks bisa dikoreksi. Belum ada impor URL YouTube, terjemahan video Indonesia otomatis, atau penanda waktu per suku kata.
- JSON progres mencakup mnemonik, koleksi, dan workbook; berkas video/transkrip disimpan pada database media terpisah. Ekspor VTT untuk cadangan transkrip. Supabase yang sudah tersedia masih berupa snapshot progres manual, belum penyimpanan video atau autosync.
- Belum diuji pada Safari/iPad/Pencil fisik. Pemeriksaan tulisan tetap heuristik geometri, bukan OCR atau pengganti guru.

## Supabase yang perlu dikonfigurasi pengguna

Data materi publik sudah berupa aset server dan tidak memerlukan database pribadi. Untuk progres lintas perangkat, isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, jalankan SQL RLS yang sudah tersedia, lalu uji login/simpan/muat sesuai `docs/DEPLOYMENT.md`. Jangan mengirim secret/service-role key ke chat atau menaruhnya di browser. Media lintas perangkat membutuhkan bucket privat dan kebijakan akses tambahan; alur itu belum diimplementasikan atau diklaim aktif.


# Revisi desain dan tulisan

20 Oktober 2026. Prototipe lokal revisi 0.2.

## Audit yang ditindaklanjuti

1. Palet krem-hijau dan ritme kartu seragam: diganti tinta/indigo dengan materi visual sebagai fokus.
2. Halaman didominasi teks: ditambahkan adegan kedai interaktif, contoh visual kosakata, serta pecahan kata/partikel.
3. Ikon pustaka, undo, dan redo mendekati batas SVG: jalur serta viewBox diperbaiki.
4. JSX shell, beranda, pustaka, dan praktik sulit dibaca: ditulis dalam blok terstruktur; detail kana, progres, dan atribusi dipisah.
5. Canvas satu huruf: pilihan kata, enam kalimat, dan teks Jepang sendiri hingga 80 karakter.
6. Koreksi hanya menghitung: sekarang membandingkan jalur, panjang, arah, pasangan urutan, dan titik mulai/akhir.
7. Progres huruf mengabaikan kalimat: sekarang menghitung karakter pada kotak yang berisi tinta.

## Riset dan keputusan

Pengalaman forum bersifat anekdotal, bukan bukti efektivitas atau standar tunggal. Keputusan berikut merupakan interpretasi kebutuhan untuk aplikasi ini.

- [Anti-slop core](https://github.com/miqdadbadjuber/anti-slop/blob/main/antislop.md), UI, human, layoutmobile, code, dan copywriting: tujuan visual, fungsi, kondisi gagal, konsistensi, serta bukti uji. Modul `antislop-code` berfokus pada komentar, bukan resep arsitektur; pemisahan kode di sini menindaklanjuti permintaan pengguna dan masalah implementasi.
- [WaniKani: Ringotan](https://community.wanikani.com/t/ringotan-free-app-for-learning-how-to-write-kanji/51702?page=3): sebagian peserta tidak menyukai penggantian tinta dengan bentuk komputer. Keputusan: pertahankan tinta asli, sorot goresan pilihan, pisahkan panduan.
- [WaniKani: writing practice](https://community.wanikani.com/t/resources-for-kanji-writing-practice/41080): peserta membahas toleransi arah, urutan, dan posisi. Keputusan: pilihan Longgar/Sedang/Ketat.
- [Bunpro: handwriting app suggestions](https://community.bunpro.jp/t/handwriting-app-suggestions/177604): thread mencari kata/kalimat berkanji, bukan pengulangan kana saja. Keputusan: notebook multikarakter dan preset sehari-hari.
- [Bunpro: output practice](https://community.bunpro.jp/t/what-to-use-for-output-writing-practice/135370): peserta menyarankan memodifikasi kalimat contoh. Keputusan: teks sendiri tersedia, tanpa klaim koreksi tata bahasa bebas.
- [Reddit: handwriting feedback](https://www.reddit.com/r/LearnJapanese/comments/1dn5nt8): diskusi membedakan pemeriksaan posisi/arah dari penilaian ujung goresan. Keputusan: jangan mengklaim telah menilai tome/hane/harai hanya dari jarak jalur.
- [KanjiVG](https://github.com/KanjiVG/kanjivg): sumber primer 36 kanji pada commit `70a0b7ae0c18ceb5cb358274b029cce0234a43bc`. SVG asli, atribusi Ulrich Apel, dan CC BY-SA 3.0 disertakan. JSON turunan tetap berlisensi sama.
- [AnimCJK](https://github.com/parsimonhi/animCJK): sumber primer kana yang sudah diimpor, bukan satu-satunya rujukan fitur belajar.

## Cara koreksi bekerja

Jalur SVG disampel melalui geometri browser dan dinormalisasi ke koordinat kotak 0–1. Tinta di-resample berdasarkan panjang lintasan. Mesin mencari pasangan jalur, membandingkan arah maju/balik, panjang, posisi ujung, dan penyimpangan bentuk. Pasangan yang berbeda urutan serta goresan hilang/tambahan diberi penjelasan.

Ambang toleransi masih heuristik, belum dikalibrasi pada kumpulan tulisan nyata. Satu bentuk referensi tidak mencakup semua variasi tulisan Jepang yang sah. Ini bukan OCR, persentase penguasaan, atau pengganti guru; tome, hane, dan harai belum dinilai khusus.

Tiap kotak dapat ditulis langsung. Undo/redo dan bersihkan hanya memengaruhi kotak aktif. Simpan parsial dan lanjutkan setelah reload tersedia. Data lama satu huruf tetap terbaca. Karakter tanpa panduan tetap bisa ditulis dan disimpan; pemeriksaan dinonaktifkan dengan penjelasan.

## Verifikasi

Perintah: `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build`.

Hasil akhir: TypeScript lulus, 15 tes unit lulus, 14 tes E2E lulus, dan build produksi berhasil. Server pengembangan dibiarkan berjalan di port 3000 agar dapat langsung dipakai.

Tes matematika mencakup salah bentuk dengan jumlah sama, arah terbalik, urutan tertukar, variasi kecil, toleransi, tinta kosong, serta semua karakter preset. E2E meliputi alur lama, hotspot, pecahan kalimat, simpan ke review, notebook, undo/redo lokal, reload, karakter tanpa panduan, keyboard, reduced motion, dan layout 320–1440 px.

Screenshot: `artifacts/today-desktop.png`, `artifacts/today-phone.png`, `artifacts/sentence-1024.png`, `artifacts/sentence-768.png`, `artifacts/sentence-390.png`.

Pasangan warna inti diperiksa dengan rumus luminansi WCAG: teks utama/putih 13.59:1; teks sekunder/putih 5.63:1; teks sekunder/abu 5.20:1; teks sekunder/indigo muda 4.91:1; putih/tombol 10.49:1; label navigasi/latar gelap 7.97:1; merah/latar peringatan 5.03:1; batas input/putih 3.41:1. Fokus/putih 4.36:1 dan fokus/navigasi gelap 3.25:1. Ini bukan sertifikasi aksesibilitas menyeluruh.

## Delivery gate sesuai cakupan

- Hard gate: alur utama diuji; statistik berasal dari data; key tidak dipakai; kegagalan penyimpanan dan panduan ditampilkan; fitur masa depan tidak dibuat sebagai navigasi palsu.
- Purpose gate: alasan warna, font, kisi, ilustrasi, ikon, dan gerak dicatat pada `DESIGN.md`.
- Liveliness: adegan terhubung ke kosakata dan tata bahasa; gerak menunjukkan urutan tulisan atau pergantian pilihan.
- Craftsmanship: source dipisah menurut tanggung jawab; regresi data lama diperiksa; screenshot desktop, ponsel, dan notebook tablet ditinjau.

Tidak memberi stempel lulus seluruh 38 aturan untuk semua kemungkinan keadaan. Audit pembaca layar menyeluruh, keyboard virtual Safari, validasi pengajar, dan Apple Pencil fisik tetap belum dilakukan.

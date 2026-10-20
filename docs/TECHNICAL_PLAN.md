# Rencana teknis dan AI

Status: arsitektur target dengan prototipe lokal v0.1 yang sudah diimplementasikan. Next.js, React, TypeScript, IndexedDB, canvas, dan aset kana sudah aktif. PostgreSQL/Supabase, autentikasi, proses terjadwal, serta integrasi API masih merupakan rencana tahap berikutnya. Cakupan aplikasi saat ini tersedia di [README](../README.md).

## 1. Stack yang diusulkan

| Bagian | Rekomendasi awal | Alasan |
| --- | --- | --- |
| Aplikasi | Next.js + React + TypeScript | UI interaktif dan endpoint server dalam satu proyek |
| Tampilan | CSS dengan token desain dan komponen seperlunya | Mempertahankan arah visual serta membatasi dependency |
| Data | PostgreSQL melalui Supabase | Data terstruktur, autentikasi, dan pengaturan akses per pengguna |
| Tulisan | Canvas + Pointer Events, data goresan terpisah | Mendukung manipulasi dan pemeriksaan urutan goresan |
| Penyimpanan perangkat | IndexedDB | Draf tulisan, cache materi terpilih, dan antrean sinkronisasi |
| AI | OpenAI melalui endpoint server | Key tetap di server, dengan pengaturan model dan pemakaian terpusat |
| Instalasi perangkat | PWA bertahap | Akses seperti aplikasi dan offline pada fitur yang ditetapkan |
| Pemrosesan media | Pekerjaan latar terpisah bila dibutuhkan | Transkripsi dan ekstraksi audio memiliki durasi serta kebutuhan berbeda dari halaman web |

Ini pilihan praktis untuk kebutuhan yang diketahui. Versi dependency diputuskan saat scaffold, dicatat pada lockfile, dan diuji bersama.

[Dokumentasi Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components) menjelaskan pemisahan bagian server dan bagian interaktif di browser. Usulan aplikasinya: halaman materi memakai sedikit JavaScript, sementara canvas, pemutar, dan tutor dimuat ketika digunakan.

## 2. Akses pribadi dan penyimpanan

- Satu akun pemilik, pendaftaran umum ditutup, serta pemeriksaan sesi untuk data dan endpoint berbayar.
- Data belajar dimiliki pengguna dan dilindungi dengan kebijakan akses database; [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) mendukung pembatasan baris berdasarkan identitas pengguna.
- Data media yang diunggah ditempatkan pada penyimpanan privat dengan akses terbatas waktu jika diperlukan.
- Video lokal dapat diputar dari perangkat tanpa mengunggah seluruh videonya. Saat memakai transkripsi cloud, bagian audio yang diproses perlu dikirim ke layanan tersebut dan dijelaskan dalam alur pengguna.
- Definisikan ekspor, penghapusan, serta backup data sebelum mengandalkan aplikasi untuk riwayat jangka panjang.

Hosting masih perlu dipilih. Akses iPad dan desktop di luar jaringan lokal memerlukan server yang dapat dijangkau melalui HTTPS. Server pada PC sendiri lebih bergantung pada kondisi PC serta jaringan; hosting memiliki batas dan kemungkinan biaya yang perlu dicek saat pemilihan.

## 3. Tempat API key pribadi

Template yang sudah disediakan:

```dotenv
OPENAI_API_KEY=
```

Saat implementasi integrasi dimulai, isi key pada `.env.local` di mesin server. Pada hosting, pasang sebagai secret/environment variable melalui pengaturan layanan hosting. Gunakan key dari project API milik akun pribadi yang ingin dipakai untuk aplikasi ini.

Alur panggilan yang direncanakan:

```text
Browser / iPad
    -> endpoint aplikasi: periksa sesi, input, dan batas pemakaian
    -> OpenAI API memakai key dari server
    -> hasil terstruktur dan catatan pemakaian
    -> tampilan pengguna
```

Jangan memasukkan key ke kode browser, variabel berawalan `NEXT_PUBLIC_`, localStorage, pesan chat, atau repo. Halaman pengaturan cukup menampilkan status koneksi dan pemakaian. Dokumentasi resmi meminta key dirahasiakan dan dimuat dari environment atau pengelola secret di server: [API authentication](https://developers.openai.com/api/reference/overview).

Jalur yang direncanakan adalah API key. Penggunaannya mengikuti billing API; kuota langganan ChatGPT tidak boleh diasumsikan sebagai saldo API. [Dokumentasi pricing OpenAI](https://learn.chatgpt.com/docs/pricing?codex-pricing-plans=individual) membedakan harga token API dan penggunaan langganan. Belum ada key yang dipasang atau biaya yang dikeluarkan oleh persiapan ini.

## 4. Pembagian pekerjaan AI

| Tugas | Pendekatan awal |
| --- | --- |
| Arti dasar, bacaan, dan bentuk kamus | Data kamus + analisis bahasa Jepang |
| Jadwal review dan ringkasan progres | Aturan serta data percobaan pengguna |
| Menyimpan atau menggambar goresan | Logika lokal di browser |
| Penjelasan kalimat kontekstual | Kamus/analisis dahulu, AI bila diperlukan |
| Percakapan dan koreksi jawaban terbuka | AI dengan level, tujuan, serta rubrik yang jelas |
| Variasi latihan | Template yang diperiksa, AI sebagai tambahan |
| Audio tanpa subtitle | Transkripsi, pemeriksaan, kemudian terjemahan |
| Tulisan bebas | Pengenalan teks terpisah dari pemeriksaan bahasa |

Model dipilih sesuai kemampuan dan harga saat fitur dibangun; nama model tidak dibekukan dalam UI. Fitur inti tetap tersedia saat AI dinonaktifkan.

Rencana pengendalian biaya: batas harian/bulanan di aplikasi, jumlah permintaan dan output per sesi, konfirmasi sebelum proses media yang besar, cache penjelasan berulang, serta pencatatan pemakaian per fitur. Estimasi biaya menggunakan harga model yang berlaku, bukan angka tetap dalam dokumen ini. Permintaan yang sedang berjalan juga perlu diperhitungkan saat menegakkan batas.

## 5. Pipeline video dan bahasa

1. Pilih video serta subtitle Jepang, atau mulai pekerjaan transkripsi jika subtitle tidak ada.
2. Validasi format dan durasi; ekstraksi audio dilakukan oleh proses yang sesuai ketika dibutuhkan.
3. Bentuk segmen bertimestamp yang tetap merujuk pada teks asli.
4. Analisis kata, bentuk kamus, dan konjugasi; hubungkan ke kamus.
5. Bentuk bacaan/furigana dan romaji dengan konteks serta pilihan koreksi pengguna.
6. Buat terjemahan Indonesia per konteks kalimat dan simpan hasilnya.
7. Tampilkan sesuai posisi video; penjelasan mendalam diminta ketika diperlukan.

Segmen kalimat menjadi target sinkronisasi awal. Highlight setiap kata tepat mengikuti audio memerlukan informasi waktu kata atau alignment tambahan dan tidak dijanjikan dari semua model transkripsi.

Untuk mendukung interaksi yang dirujuk ExampleImg1–3, bedakan status kalimat mengikuti pemutaran, teks yang sedang dipilih, dan kata yang disimpan pengguna. Simpan hubungan rentang teks asli, hasil segmentasi, bacaan, dan arti kontekstual agar seleksi tetap merujuk pada potongan yang benar. Saat subtitle dikoreksi, perbarui hubungan tersebut dengan tetap mempertahankan referensi sumbernya.

Pelacakan transkrip dapat dikunci ketika pengguna membaca kalimat lain. Pengaturan bantuan baca berlaku pada tampilan; menyembunyikan romaji tidak mengubah teks sumber atau isi kartu review.

Endpoint audio translation OpenAI yang didokumentasikan menghasilkan bahasa Inggris. Untuk kebutuhan Indonesia, gunakan transkripsi bahasa sumber lalu terjemahan teks ke Indonesia sebagai langkah terpisah: [panduan speech-to-text](https://developers.openai.com/api/docs/guides/speech-to-text).

Pekerjaan media memiliki status antre, berjalan, selesai, gagal, dan dibatalkan, dengan kemampuan melanjutkan atau mencoba ulang secara terkontrol. File besar tidak diasumsikan selesai dalam satu request web. Batas file, durasi, format, dan kebijakan penyimpanan ditentukan setelah uji hosting serta perangkat.

## 6. Tulisan dan evaluasi

Simpan urutan stroke beserta titik koordinat yang dinormalisasi, waktu, dan tekanan jika perangkat menyediakan. Canvas menjadi tampilan dari data tersebut. Model ini memungkinkan undo, seleksi, pemindahan, penyesuaian ukuran, dan replay.

Penilaian bertahap dimulai dari karakter terarah yang memiliki contoh goresan. Gunakan toleransi bentuk, posisi, dan arah yang dievaluasi pada tulisan nyata. Pada mode tulisan bebas, tampilkan hasil pengenalan untuk dikonfirmasi sebelum koreksi bahasa.

Kemampuan input stylus, pencegahan scroll, dan perilaku browser perlu diuji langsung. PWA tidak diasumsikan memiliki semua kemampuan aplikasi iPad native.

## 7. Progres langsung dan sinkronisasi

- Setelah jawaban disimpan, progres diperbarui langsung pada halaman yang sama dan dikonfirmasi server.
- Antarperangkat dapat menggunakan pembaruan saat kembali aktif dan kanal realtime untuk perubahan penting.
- Setiap percobaan/review memiliki ID unik agar pengiriman ulang tidak dihitung dua kali.
- Hasil belajar disimpan sebagai riwayat; ringkasan dapat dihitung ulang dari data tersebut.
- Saat offline, antrekan aktivitas yang didukung dan tampilkan status belum tersinkron.
- Konflik perubahan catatan diselesaikan berdasarkan versi; riwayat percobaan tidak ditimpa.
- Pada komputer bersama, logout membersihkan cache pribadi sesuai kebijakan aplikasi.

Realtime tampilan, sinkronisasi antarperangkat, dan pembaruan materi adalah tiga kebutuhan terpisah. Sinkronisasi tidak otomatis membuat materi baru, dan PWA tidak otomatis berarti semua fitur berjalan offline.

Siklus empat/tujuh hari dapat diperiksa saat aplikasi dibuka. Jika pengguna ingin paket disiapkan walaupun aplikasi tertutup, tambahkan scheduler pada server yang tersedia. Satu ID siklus mencegah pembuatan paket berulang ketika beberapa perangkat dibuka bersamaan.

## 8. Bentuk data konseptual

| Kelompok | Data pokok |
| --- | --- |
| Profil | Level, tujuan, minat, waktu, zona waktu, bantuan baca, batas AI |
| Kurikulum | Tujuan, prasyarat, lesson, versi, sumber, latihan |
| Kosakata | Entri kamus, arti kontekstual, contoh, koleksi pengguna |
| Aktivitas | Percobaan, bantuan yang dipakai, hasil, waktu |
| Review | Item belajar, keadaan ingatan, jadwal, riwayat hasil |
| Media | Sumber, metadata, segmen, timestamp, koreksi |
| Tulisan | Prompt, goresan, hasil pengenalan, umpan balik |
| Praktik | Skenario, percakapan, PR, pengumpulan, revisi |
| Personalisasi | Kesalahan berulang, siklus, rekomendasi, alasan |
| Operasional | Pekerjaan latar, pemakaian AI, status sinkronisasi |

Ini kelompok kebutuhan, belum skema tabel final. Materi memiliki ID stabil dan versi agar pembaruan tidak memutus riwayat pengguna.

## 9. Sumber data dan pembaruan

- Kurikulum: tujuan Can-do sebagai rujukan; materi sendiri ditulis serta ditinjau, dan sumber dicatat.
- Kamus: pertimbangkan JMdict/KANJIDIC sesuai cakupan dan bahasa yang tersedia. Jangan mengasumsikan seluruh entri memiliki arti Indonesia.
- Arti Indonesia hasil terjemahan tambahan diberi asal dan dapat diperbaiki.
- Goresan kanji: pertimbangkan KanjiVG; catat versi dan atribusi pada aplikasi.
- Goresan hiragana/katakana: kandidat utama AnimCJK, khususnya folder `svgsJaKana`; periksa cakupan dan lisensi aset yang dipilih.
- Kamus dan materi diimpor sebagai versi baru setelah validasi; jangan menimpa catatan pribadi.

Rujukan lisensi harus mengikuti dataset yang benar-benar dipakai. Halaman [EDRDG](https://www.edrdg.org/edrdg/licence.html) mencantumkan CC BY-SA 4.0 untuk berkas kamus yang dicakup; [KanjiVG](https://kanjivg.tagaini.net/) mencantumkan CC BY-SA 3.0. Catat atribusi serta kewajiban distribusi data turunan ketika aset tersebut diintegrasikan. Pada prototipe v0.1, SVG kana AnimCJK sudah diimpor; kamus dan data KanjiVG belum diimpor.

### Rencana sumber panduan huruf

| Kebutuhan | Sumber | Status |
| --- | --- | --- |
| Bentuk dan animasi goresan kana | [AnimCJK / svgsJaKana](https://github.com/parsimonhi/animCJK/tree/master/svgsJaKana) | 177 SVG diimpor pada commit `3e1253b341cc7be14c3540bb3c045e6163557777`; semua karakter yang diajarkan aplikasi memiliki data goresan, diverifikasi tes otomatis |
| Struktur dan urutan goresan kanji | [KanjiVG](https://kanjivg.tagaini.net/svg-format.html) | Kandidat utama; pilih dan uji karakter sesuai tahap materi |
| Referensi tampilan nomor serta panah | [NHK WORLD-JAPAN](https://www3.nhk.or.jp/nhkworld/lesson/en/letters/hiragana.html), asal ExampleImg4 menurut pengguna | Rujukan visual; halaman belum berhasil diakses melalui alat penelusuran dan aset belum diunduh |

[Pemberitahuan lisensi AnimCJK](https://github.com/parsimonhi/animCJK/blob/master/licenses/COPYING.txt) membedakan SVG umum di bawah Arphic Public License dan opsi LGPL versi 3 atau lebih baru untuk SVG kana. Catat lisensi per berkas saat mengintegrasikan aset; jangan menganggap seluruh repo memiliki satu lisensi yang sama.

Sebelum impor aset, petakan kebutuhan materi ke daftar karakter: kana dasar, dakuten/handakuten, kana kecil, kombinasi bunyi, serta kanji yang diajarkan. Kombinasi beberapa kana ditampilkan dari karakter penyusunnya. Jumlah berkas dalam dataset tidak otomatis membuktikan seluruh materi sudah tercakup.

Rencana renderer menggunakan data SVG untuk menampilkan bentuk, nomor urutan, panah arah, kisi, animasi per goresan, dan bantuan menjiplak. Nomor/panah yang ditambahkan aplikasi perlu diperiksa keterbacaan serta posisinya. Muat aset karakter yang diperlukan agar halaman tetap ringan.

Pemeriksaan tulisan memakai data goresan yang sesuai dan toleransi yang diuji pada input pengguna. Sumber grafik belum menentukan sumber audio maupun akurasi koreksi. Simpan asal, versi/commit, lisensi, atribusi, serta modifikasi setiap aset ketika proses impor mulai dibuat.

## 10. Validasi saat implementasi

Prioritaskan pengujian pada jalur yang berisiko kehilangan data atau memberi hasil belajar salah: jadwal review, simpan ulang yang tidak menduplikasi hasil, batas akses akun, timestamp subtitle, penyimpanan stroke, serta batas pemakaian AI.

Uji UI dengan kata dan kalimat Jepang yang nyata, teks panjang, kata dengan beberapa bacaan, kegagalan jaringan, putaran iPad, dan sesi yang terputus. Ukur pemuatan dan respons input pada perangkat pengguna sebelum menambah efek atau dependency.

Keputusan yang belum final: hosting, batas biaya, model AI, pustaka segmentasi Jepang, algoritma SRS, cakupan offline, dan metode pengenalan tulisan bebas. Pilih berdasarkan uji kecil pada tahap terkait.

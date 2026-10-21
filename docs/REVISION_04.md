# Revisi 0.4 — roadmap, romaji, dan waktu subtitle

21 Oktober 2026. Melanjutkan perubahan Astra yang sudah tersimpan di workspace. Berkas lama, korpus, serta enam gambar evaluasi yang di-stage dipertahankan. Tidak membuat commit atau deployment.

## Fitur yang bisa dicoba

- Buka `#roadmap`: enam tahap Fondasi → N5 → N4 → N3 → N2 → N1, tujuan kemampuan, fokus materi, checklist refleksi yang tersimpan, catatan aktivitas nyata, dan rencana belajar sesuai durasi. Tombol materi/bank latihan membuka tingkat yang dipilih.
- Tab **Ungkapan & tips** berisi enam paket, masing-masing delapan ungkapan: meminta penjelasan, memesan/membayar, perjalanan, percakapan, pekerjaan, serta argumen. Tersedia bacaan kana, romaji, arti Indonesia, contoh, tips penggunaan, audio sintetis, pencarian, kuis, dan simpan konteks ke review.
- Romaji otomatis tampil di bawah teks Jepang interaktif, termasuk caption/transkrip video, mengikuti pengaturan **Tampilkan romaji**. Kuromoji menganalisis bacaan kanji dan partikel; WanaKana mengubah bacaan menjadi huruf Latin. Pemuatan menunggu teks mendekati layar untuk mengurangi pekerjaan awal. Nama dan bacaan ambigu tetap bisa salah.
- Pemutar membaca posisi media setiap frame selama pemutaran, memperbarui sorotan hanya ketika bagian aktif berubah. Seek, pause, kecepatan, jeda antarsubtitle, dan offset tetap memakai waktu media yang sama.
- **Koreksi** pada baris transkrip memungkinkan pengubahan teks dan waktu mulai/selesai sampai milidetik. Posisi pemutar bisa diambil sebagai batas waktu. Form menolak rentang terbalik, tumpang tindih dengan tetangga, dan waktu melewati durasi media.
- Ekspor VTT memasukkan offset. Impor subtitle dan transkripsi baru mengembalikan offset ke nol, sehingga hasil ekspor tidak digeser dua kali saat diimpor kembali.

## Perbaikan pada sesi lanjutan

Tes materi sebelumnya menuntut bentuk kamus muncul persis dalam contoh. Tes sekarang juga memeriksa bentuk dasar hasil analisis morfologi: misalnya 間に合う di dalam 間に合います dan 踏まえる di dalam 踏まえて. Contoh alami tetap dipertahankan. Romaji 実は dikoreksi menjadi `jitsu wa`; tips 往復 membedakan vokal panjang おう dari ふく.

Tes browser sebelumnya menunggu bacaan yang masih di luar layar dan memeriksa checkbox sebelum penyimpanan IndexedDB selesai. Tes sekarang menggulir ke teks yang perlu dibaca dan menunggu status tersimpan. Kamus romaji sungguhan digunakan, tanpa respons tiruan.

Pemutar juga diperbaiki agar tidak mengakses indeks caption lama ketika transkrip diganti dengan daftar yang lebih pendek; kecepatan pilihan tetap diterapkan ketika media diganti. Penyelesaian penyimpanan tidak menghapus tanda perubahan jika pengguna sudah menyunting versi yang lebih baru.

## Cara kerja dan biaya

Kode `src/workers/transcribe.ts` memakai Whisper Tiny/Base melalui Transformers.js di browser, dengan `return_timestamps: true`, bahasa Jepang, audio per potongan 30 detik dan overlap 5 detik. Output adalah teks serta perkiraan waktu per potongan ucapan. Potongan ini tidak selalu sama dengan satu kalimat dan tidak mengidentifikasi pembicara.

Pembaruan layar yang lebih rapat mengurangi jeda tampilan, tetapi tidak memperbaiki timestamp yang keliru. Offset menggeser semua bagian; editor batas waktu mengoreksi satu bagian. Speaker membacakan teks dengan suara sintetis, sedangkan tombol putar/ulang memakai audio asli video.

Video rekaman cukup ditranskripsi sekali dan disimpan, lalu highlight mengikuti waktu pemutar pada setiap pemutaran. Implementasi lokal ini tidak memanggil layanan transkripsi berbayar dan tidak mengunggah video. Unduhan model, kuota jaringan, RAM, CPU, dan waktu pemrosesan tetap diperlukan.

**Penyorotan kata demi kata belum diimplementasikan.** Transformers.js mendokumentasikan `return_timestamps: 'word'`, tetapi implementasi sekarang memakai waktu per potongan. Tahap berikutnya memerlukan model/keluaran yang mendukung alignment, pengujian timestamp bahasa Jepang, dan UI penyorotan kata. Ini dapat diproses lokal sekali; API/server berbayar merupakan pilihan implementasi, bukan syarat untuk menampilkan highlight. Transkripsi siaran langsung dari mikrofon juga belum tersedia.

## Sumber

Diperiksa pada sesi ini:

- [Transformers.js: timestamp potongan dan kata](https://huggingface.co/docs/transformers.js/api/pipelines#automaticspeechrecognitionpipeline).
- [JLPT: gambaran kemampuan N5–N1](https://www.jlpt.jp/e/about/levelsummary.html).
- [Irodori: belajar mandiri dengan audio dan pengulangan](https://www.irodori.jpf.go.jp/en/faq.html).
- [Marugoto: tujuan komunikasi Can-do](https://marugoto.jpf.go.jp/en/teacher/feature/).
- [Marugoto Starter: buku kosakata Indonesia dan audio](https://marugoto.jpf.go.jp/en/download/starter_c/).
- [Irodori Starter: audio daftar kosakata per pelajaran](https://www.irodori.jpf.go.jp/en/wordlists/audio/starter_01.html).

Contoh dan penjelasan 48 ungkapan adalah materi asli aplikasi. Rujukan mendasari pendekatan belajar, bukan klaim bahwa setiap entri merupakan salinan atau daftar resmi JLPT. Paket N5–N1 merupakan saran urutan latihan. Belum ada peninjauan pengajar.

## Aset dan penyimpanan

`public/vendor/readings/` berisi 17 aset lokal sekitar 18,1 MB, termasuk kamus serta lisensi Kuromoji/IPADIC/WanaKana. Buat ulang dari paket terpasang dengan `npm run assets:readings`. Worker berada di `public/workers/readings.js`; pengelolaan permintaan/cache di `src/lib/readings.ts`.

Roadmap disimpan sebagai field opsional `LearningState.roadmap`; backup JSON lama tetap valid. Pengaturan durasi/romaji memakai preferensi yang sudah ada. Video dan transkrip tetap berada di IndexedDB media terpisah, di luar JSON progres dan snapshot Supabase.

## Verifikasi

Hasil pemeriksaan lengkap dicatat di `docs/VALIDATION.md`. Screenshot berada di `artifacts/revision4-*`. Tes sinkronisasi memakai audio WAV dengan waktu subtitle yang diketahui dan pemutaran sungguhan pada kecepatan 0,5×. Ini memverifikasi jam media/antarmuka, bukan akurasi pengenalan suara Whisper. Uji model besar revisi 0.3 tidak dijalankan ulang karena worker transkripsi dan modelnya tidak diubah. Safari/iPad fisik belum diuji.

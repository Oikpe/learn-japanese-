# Video dan pembacaan tulisan, 14 November 2026

Status: riset dan rancangan integrasi. Tidak ada layanan berbayar diaktifkan, API key ditambahkan, model besar diunduh, atau video/tulisan dikirim keluar. Pertanyaan preferensi cloud diajukan dalam sesi; belum ada jawaban ketika catatan dibuat.

## Temuan kode

- `src/workers/transcribe.ts`: Whisper Tiny/Base ONNX, WASM satu thread, bahasa Japanese, tugas transcribe, timestamp per segmen, chunk 30 detik dengan overlap 5 detik. Model berjalan di perangkat. Memindahkannya ke Worker menghindari pemblokiran UI tetapi tetap memakai CPU/RAM laptop.
- `src/components/video-page.tsx`: tidak ada penerjemah Indonesia otomatis. `Cue.translation` diisi manual. Revisi ini mempertahankan isi terjemahan, menandainya perlu ditinjau saat teks Jepang berubah, dan menyembunyikan hasil lama dari pemutaran sampai diperiksa.
- `use-cue-clock.ts` dan `cue-timing-editor.tsx`: mengatur pemutaran dan koreksi waktu, bukan memperbaiki teks yang salah dikenali.
- `handwriting.ts`: perbandingan bentuk, arah dan urutan terhadap satu target. Target sudah diketahui sehingga hasil ini tidak membuktikan sistem bisa membaca huruf tanpa diberi jawabannya. Tidak mengubah hasil itu menjadi skor kebenaran.
- `writing-pad.tsx`: banyak karakter sudah didukung melalui `WritingCell[]`, tetapi pintu masuk mengutamakan satu huruf. Revisi ini mengutamakan paragraf, mempertahankan batas 80 karakter dan tinta lama, serta menambahkan ekspor PNG tanpa bentuk jiplakan.

## Kandidat yang layak diuji

| Kebutuhan | Kandidat | Alasan dan batas |
| --- | --- | --- |
| Audio Jepang menjadi transkrip | Groq `whisper-large-v3` | Kandidat utama untuk pembandingan mutu. Proses di server penyedia. Dokumen menyarankannya untuk transkripsi multibahasa yang sensitif terhadap kesalahan. Belum diuji pada video pengguna. |
| Alternatif biaya lebih rendah | Groq `whisper-large-v3-turbo` | Kandidat pembanding. Harga publik $0,04 per jam audio, dibanding $0,111 untuk large-v3; kira-kira $0,01 dan $0,02775 untuk 15 menit, di luar biaya lain. Bukan bukti akurasi bahasa Jepang. |
| Jepang ke Indonesia | Google Cloud Translation NMT | Mendukung `ja` dan `id`. Terjemahkan teks Jepang yang sudah diperiksa; jangan mengandalkan endpoint audio translation Whisper yang menghasilkan Inggris. Bandingkan kualitas terjemahan konteks pada sampel sebelum memilih. |
| Membaca tulisan Jepang | Google Cloud Vision `DOCUMENT_TEXT_DETECTION` | Mendukung tulisan tangan skrip Jpan. Kirim gambar tinta tanpa contoh/label target, lalu tampilkan hasil bacaan. Belum membuktikan akurasi tulisan pengguna atau kualitas bentuk huruf. |

Sumber primer diperiksa:

- [Groq speech to text](https://console.groq.com/docs/speech-to-text): model, harga, timestamp, batas file dan minimum tagihan 10 detik. Unggah maksimum 25 MB pada free tier / 100 MB dev tier; batas attachment 25 MB. Kuota gratis bukan janji gratis tanpa batas.
- [Pilihan model Translation](https://docs.cloud.google.com/translate/docs/advanced/compare-models), [bahasa yang didukung](https://docs.cloud.google.com/translate/docs/languages).
- [Cloud Vision handwriting](https://docs.cloud.google.com/vision/docs/handwriting), [dukungan skrip Jepang](https://docs.cloud.google.com/vision/docs/languages).

## Alur yang disarankan

1. Video diunggah sekali setelah pengguna memilih pemrosesan cloud. Backend autentikasi, batas ukuran/durasi, rate limit dan anggaran diperlukan sebelum endpoint publik diaktifkan. API key hanya di server. Jangan membuka proxy API berbayar tanpa pembatasan.
2. Ekstraksi audio dan inferensi berat dilakukan di backend/job worker, bukan transcode seluruh video di laptop. Unggahan besar memerlukan object storage/job, bukan menganggap satu request fungsi Vercel cukup.
3. Cache transkrip berdasarkan hash media, bahasa, model dan revisi pipeline. Simpan timestamp serta teks mentah. Jangan menimpa koreksi pengguna saat mengulang proses.
4. Pengguna memeriksa teks Jepang sambil mendengarkan suara asli. Terjemahan mengikuti kalimat/kelompok percakapan, menyimpan ID cue dan konteks, tidak diterjemahkan kata per kata. Saat sumber berubah, batalkan status terjemahan yang sudah disetujui.
5. Untuk menulis, OCR membaca tinta tanpa target. Tampilkan hasil bacaan dan bagian yang tidak terbaca. Bandingkan hasil dengan target memakai jarak edit karakter setelah kebijakan normalisasi yang eksplisit. Nilai kecocokan teks harus terpisah dari bentuk/urutan goresan; jangan mengklaim angka itu nilai pengajar atau probabilitas tulisan benar.

## Pembandingan sebelum aktivasi

Gunakan beberapa cuplikan singkat: percakapan jelas, musik latar, nama diri, angka, dan dua penutur. Sediakan transkrip rujukan manual; ukur kesalahan karakter Jepang, jeda/timestamp dan kesalahan makna terjemahan. Simpan biaya dan waktu aktual. Jangan memakai WER umum penyedia sebagai akurasi video pengguna.

Untuk tulisan, uji huruf mirip, tanda bunyi, tulisan rapi/kurang rapi, kosong, coretan, kata, dan beberapa kalimat. Target tidak boleh dimasukkan ke permintaan OCR. Coretan atau respons kosong harus menghasilkan tidak terbaca, bukan angka bagus. OCR gagal tidak boleh menghilangkan tinta atau membuat latihan tidak bisa disimpan.

Integrasi cloud, OCR nyata, penilaian ketepatan, halaman menulis bebas tanpa kotak, dan pengujian video pengguna masih pekerjaan berikutnya. Tidak ada klaim fitur tersebut sudah selesai.

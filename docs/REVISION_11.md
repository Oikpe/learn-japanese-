# Revisi 0.11: susunan materi dan kelanjutan course

14 November 2026. Permintaan pengguna: rapikan bundle Fondasi/N5 dahulu, beri pemisahan materi sebelum pertanyaan, sesuaikan waktu belajar, simpan posisi dan tawarkan membaca ulang. Video, model hemat perangkat dan penilaian tulisan juga dievaluasi. Catatan 0.10 adalah hasil teknis sebelumnya, bukan persetujuan desain pengguna.

## Perubahan

- Katalog tetap 14 modul / 40 bab / 222 langkah inti dan 180 soal opsional. ID dan urutan opsi terbit dipertahankan. Pembagian halaman berada di `course-delivery.ts`, terpisah dari identitas langkah/progres.
- Fondasi: pengantar bunyi, kelompok kana menurut baris (maksimal lima), gabungan kata, kemudian latihan. Baris Y/W/ん tidak dicampur dengan baris berikutnya hanya untuk memenuhi lima kotak.
- Pendalaman lama yang panjang tampil per bagian. Contoh utuh tampil setelah bagian penjelasan pada materi berbagian. Pembaca menunjukkan Pelajari, Latihan & pembahasan, Simak & bahas, atau Terapkan. Bank tambahan tetap opsional dan tidak masuk syarat selesai.
- N5: modul Kalimat pertama → Bentuk kata kerja → Membaca situasi sehari-hari. Lima bab konteks mendapat 12 bagian penjelasan: awal/akhir jadwal, peserta dan objek, 好き, alasan から, sifat い, harga, posisi の, keberadaan, ajakan, sifat lampau dan penanda waktu. Contoh ditulis untuk aplikasi, tidak menyalin buku sumber. N5 tetap pengantar, belum lengkap atau ditinjau pengajar. N4–N1 belum diperluas.
- Jadwal per course: menit per sesi dan hari per minggu disimpan setelah pengguna menekan Simpan jadwal. Materi tersisa dibagi ke sesi berdasarkan estimasi waktu, menyisihkan sekitar 20% untuk mengulang. Durasi pendek memperbanyak sesi; tidak membuang bab/soal. Angka minggu adalah estimasi paket tersedia, bukan waktu pasti menguasai JLPT. Belum ada target tanggal selesai atau penjadwalan adaptif berbasis kemampuan.
- Posisi disimpan per bab, penanda terakhir per tingkat, dan pilihan indeks/pembaca. Membuka situs tanpa hash memulihkan tujuan terakhir melalui localStorage; tautan eksplisit tetap diutamakan. Penanda materi ikut backup JSON/cloud; tujuan navigasi lokal tidak ikut backup.
- Saat membuka kembali materi yang sudah bergerak dari awal, dialog menawarkan lanjut posisi terakhir atau baca dari awal bab. Membaca ulang tidak menghapus jawaban/catatan/penyelesaian. Tombol retry tersedia jika simpan gagal, termasuk di dalam dialog.
- Indeks menghapus aim generik, pengulangan goal tiap baris dan paragraf pembuka. Tujuan dan prasyarat tetap tersedia di detail bab agar tidak menghilangkan konteks belajar.
- Menulis mengutamakan paragraf/kata/kalimat; latihan satu huruf tetap tersedia. Preset paragraf tiga kalimat, teks sendiri maksimal 80 karakter, dan unduh PNG tinta tanpa jiplakan. Ini masih buku kotak per karakter, belum halaman bebas tanpa kotak, OCR, atau skor ketepatan.
- Video: koreksi teks Jepang menandai terjemahan lama untuk ditinjau dan menyembunyikannya saat pemutaran. Isi manual tetap disimpan. Tidak ada klaim peningkatan akurasi model pada revisi ini.

## Penelusuran kode

[Inventaris 99 file source](REVISION_11_FILE_MAP.md) memisahkan fitur terkait dan pendukung. Pemeriksaan mendalam mencakup katalog/course-foundation/intro/context/enrichment/daily/negative/past, fixture soal terbit, reader, roadmap, today, navigasi shell, use-course-save, types, storage/backup, writing-pad/ink-canvas/assessment/prompts/handwriting, video/transcribe/subtitles/media-storage/cue timing, dan tes terkait. Korpus/kunci/aset diperiksa melalui tes integritas yang sudah ada. Inventaris bukan klaim setiap baris dari 99 file mendapat audit semantik.

Pembagian tanggung jawab baru: `course-delivery.ts` untuk halaman, `course-plan.ts` untuk pembagian sesi, `course-n5-context-support.ts` untuk penjelasan, `components/course-plan.tsx` untuk formulir, dan `writing-export.ts` untuk hasil tinta. Tidak ada reset IndexedDB atau penggantian data lama.

## Model dan pekerjaan yang belum selesai

Baca [riset model video/tulisan](MEDIA_MODEL_RESEARCH_11.md). Kandidat: Whisper Large V3/Turbo di Groq, Google Translation NMT Jepang–Indonesia, dan Cloud Vision OCR Jepang. Belum ada integrasi atau pembandingan pada media pengguna. Akurasi terjemahan dan penilaian tulisan belum terselesaikan. Layanan cloud perlu keputusan penyedia/anggaran, konfigurasi server dan uji sampel; tidak mengunduh model besar di laptop.

## Design Read dan alasan komposisi

Arah dari `DESIGN.md`: ruang belajar terang, coral untuk aksi belajar, teal untuk audio; ENERGY 2 / RHYTHM 2 / MOTION 1. Referensi `contoh2.jpeg` diperiksa langsung: contoh Jepang, bacaan, arti dan audio berdekatan. Adaptasinya pada materi tetap menggunakan teks HTML dan audio terpisah; bukan gambar teks.

Indeks memakai daftar berurutan karena bab punya prasyarat. Pembaca memberi satu bagian utama; tabel untuk hubungan pola, buku kotak untuk latihan bentuk. Dialog hanya untuk keputusan lanjut/ulang. Warna coral menandai aksi/posisi; permukaan putih membedakan area baca. Tidak menambah ilustrasi, ikon, gradien, font eksternal, animasi dekoratif, atau dependensi. Panah lama tetap pada perpindahan langkah; tombol baru memakai label tindakan.

## Bukti pemeriksaan

Catatan hasil final ditambahkan setelah seluruh pemeriksaan selesai. Artefak sesi:

- `artifacts/revision11-production.log`: TypeScript, unit, build dan E2E produksi.
- `artifacts/revision11-ui.json` / `.log`: audit terarah pada 36 keadaan, 320/390/600/768/1024/1440 px. Screenshot `revision11-{index,kana-page,resume,n5-table,writing-index,notebook}-*.png`.
  Saat pembersihan setelah revisi 12, 15 screenshot identik disimpan hanya dengan awalan `revision12-`. Nama layar dan lebar di akhir nama file tetap sama.
- Tes baru `course-delivery.test.ts` dan `e2e/course-delivery.spec.ts`: penanda tiap tingkat, backup, pengelompokan sesi, halaman materi, pop-up, navigasi terakhir, dan unduh tinta.
- Tes lama diperbarui untuk memilih halaman/jenis latihan dan tujuan beranda secara eksplisit. Tidak menghapus pemeriksaan progres atau jawaban. Log percobaan sebelum perbaikan tetap disimpan dan bukan hasil final.

Pemeriksaan belum mencakup Safari/iPad/Pencil fisik, keyboard layar perangkat asli, peninjauan guru, OCR, model transkripsi/terjemahan cloud, layanan akun live, maupun deployment.

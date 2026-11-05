# Anti-slop untuk LearnJapanese

Pengguna meminta pemasangan seluruh aturan anti-slop pada 29 Oktober 2026 karena komponen UI masih terasa generik dan susunan materi belum jelas. Aturan ini berlaku untuk perubahan berikutnya. Pemasangan ini belum merombak UI atau mengurutkan ulang materi yang sudah ada.

## Instalasi

Sumber: [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop/tree/3005235d030b4793146ad9afe8d01045efd90e1d), versi `3.2.24`, commit `3005235d030b4793146ad9afe8d01045efd90e1d`.

Enam folder skill upstream dipasang utuh melalui helper `skill-installer` Codex ke `.agents/skills/`: `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, dan `antislop-code`. Referensi aksesibilitas/performa, pemeriksa kontras, dan lisensi referensi ikut disalin. Ini instalasi aturan agent lokal proyek; aplikasi tidak membutuhkan paket npm anti-slop.

[AGENTS.md](../AGENTS.md) menjadi pintu masuk setiap sesi. Default proyek `during` menerapkan permintaan pengguna agar aturan dipakai sepanjang pengerjaan. Kebijakan ini disimpan di proyek; preferensi global tidak diubah. File skill upstream dipertahankan tanpa modifikasi agar dapat dibandingkan dengan sumbernya.

Lisensi utama berada di [third-party/anti-slop/LICENSE.txt](third-party/anti-slop/LICENSE.txt). [Manifest instalasi](third-party/anti-slop/manifest.json) mencatat commit dan SHA-256 tiap file. Simpan `.agents/skills/`, pointer `AGENTS.md`, lisensi, dan manifest bersama source proyek agar instalasi ikut saat proyek dipindahkan.

## UI dan komponen

Sebelum mengubah layar, tentukan aktivitas utama pengguna, materi yang harus terlihat, dan aksi berikutnya. Baca `DESIGN.md`, buka referensi gambar yang terkait, lalu catat bagian yang diadaptasi beserta alasannya. Jangan menganggap palet atau ikon yang mirip referensi berarti komposisi sudah sesuai.

- Pilih bentuk komponen berdasarkan isi: daftar berurutan untuk bab, tabel untuk perbandingan pola, area baca untuk penjelasan, kisi untuk kana, dan pemutar dengan transkrip untuk video. Kartu digunakan bila pengelompokan atau interaksinya memang membutuhkan batas visual.
- Tetapkan satu fokus utama per layar. Bedakan aksi utama, bantuan, dan informasi pendukung lewat ukuran, posisi, jarak, serta kontras. Warna, badge, ikon, bayangan, dan animasi harus menjelaskan fungsi atau hierarki.
- Ikuti arah visual pengguna. Perbaikan anti-slop tetap menjaga karakter aplikasi belajar Jepang; jumlah dekorasi bukan ukuran kualitas.
- Teks Jepang, bacaan, arti, contoh, dan tombol audio harus mudah dipasangkan secara visual. Pertahankan teks sebagai HTML dan kemampuan seleksi, furigana, serta akses keyboard.
- Tulis label berdasarkan tindakan nyata, misalnya `Lanjutkan bab`, `Dengarkan contoh`, atau `Ulangi soal salah`. Status penyimpanan dan kegagalan harus menyebutkan apa yang terjadi dan langkah pemulihannya.
- Perlakukan ponsel sebagai susunan yang dirancang sendiri. Prioritaskan materi dan aksi belajar; uji tabel, furigana, dialog, keyboard layar, dan kontrol audio pada ruang sempit.

Catat Design Read dan nilai ENERGY / RHYTHM / MOTION dari arah pengguna sebelum implementasi UI. Catat alasan keputusan besar dan bukti hasilnya dalam dokumen perubahan, bukan sebagai komentar dekoratif di source.

## Susunan materi

Aturan ini adalah tambahan khusus LearnJapanese. Repo upstream tidak menyediakan silabus bahasa Jepang atau standar pedagogi untuk aplikasi ini.

Susun jalur sebagai tingkat → modul → bab → langkah belajar. Bedakan jalur utama dari kamus, review, bank soal opsional, serta sumber eksternal. Pengguna harus bisa mengetahui posisinya, apa yang dipelajari sekarang, dan apa yang dilakukan setelahnya.

Untuk setiap bab baru atau yang dirapikan:

1. Nyatakan hasil belajar yang spesifik dan prasyaratnya. Pastikan konsep yang diperlukan sudah diperkenalkan atau memiliki tautan penjelasan.
2. Urutkan pengantar konteks, penjelasan konsep, contoh terbimbing, latihan, pembahasan, lalu tindak lanjut. Sesuaikan jumlah langkah dengan kesulitan materi; jangan memaksakan jumlah kartu atau langkah yang sama pada setiap bab.
3. Jelaskan satu konsep utama per bagian. Untuk pola baru, sertakan bentuk, makna, kapan dipakai, contoh Jepang dengan bacaan dan arti Indonesia, serta batas penggunaan atau kesalahan yang relevan.
4. Hubungkan latihan dengan konsep yang sudah dijelaskan. Berikan alasan jawaban benar dan distraktor yang salah, lalu arahkan pengulangan ke materi terkait. Tampilkan bantuan teks audio sebagai bantuan yang bisa dipilih.
5. Pisahkan materi inti dan pendalaman opsional. Beri label cakupan yang jujur: latihan konteks terpilih tidak boleh disebut silabus N4 sampai N1 lengkap.
6. Cantumkan sumber, atribusi, dan status peninjauan. Verifikasi klaim bahasa pada sumber yang sesuai; jangan menganggap aturan anti-slop memvalidasi akurasi materi. Contoh buatan aplikasi perlu ditandai dalam catatan sumber.

Perapihan urutan tidak boleh merusak progres. Pertahankan ID bab/langkah/soal dan urutan opsi yang sudah terbit. Jika makna soal, kunci, atau opsi berubah, gunakan ID revisi baru sesuai kontrak proyek. Periksa `tests/fixtures/published-course.json` serta pemulihan cadangan lama.

## Struktur kode

`antislop-code` upstream mengatur kebersihan komentar. Aturan berikut melengkapi struktur implementasi proyek:

- Baca panduan Next.js yang terpasang sebelum menulis kode terkait. Gunakan API versi proyek, lalu ikuti pola fitur yang sudah ada jika masih sesuai kebutuhan.
- Pisahkan data materi, aturan domain, akses penyimpanan, dan tampilan sesuai tanggung jawab. Komponen tidak boleh menyimpan salinan katalog, perhitungan progres, atau validasi cadangan yang sudah memiliki sumber bersama.
- Pecah komponen ketika ada tanggung jawab atau interaksi yang jelas. Hindari satu komponen yang menangani semua fitur maupun abstraksi generik dengan banyak flag yang hanya dipakai sekali.
- Gunakan tipe yang mewakili keadaan nyata. Validasi data pada batas impor, penyimpanan, atau layanan luar. Tangani kegagalan simpan dengan status dan pemulihan yang dapat dipakai pengguna; jangan menelan error atau menandai selesai sebelum transaksi berhasil.
- Edit source fitur secara langsung. Konsolidasikan aturan CSS yang disentuh pada lokasi yang tepat; hindari menumpuk override yang saling melawan atau menambahkan stylesheet baru untuk setiap revisi.
- Komentar menjelaskan alasan, kontrak, atau keterbatasan yang tidak terlihat dari kode. Pertahankan catatan lisensi, edge case, dan kompatibilitas; buang narasi langkah dan komentar yang hanya mengulang nama fungsi.
- Tambahkan dependensi bila kebutuhan nyata tidak layak dipenuhi oleh yang sudah ada. Jangan menambah kerangka, generator, atau konfigurasi hanya agar perubahan terlihat lebih besar.
- Uji perilaku yang berisiko: progres tersimpan, pemulihan backup, jawaban soal, navigasi, dan interaksi yang berubah. Tes yang sekadar menyalin implementasi tidak membuktikan kualitas.

## Pemeriksaan hasil

Jalankan Delivery Gate upstream untuk lingkup yang dikerjakan. Catat empat blok: Hard Gate, Purpose-Gate, Liveliness, serta Craftsmanship & Quality Locks. Setiap PASS harus memiliki bukti; hal yang belum diperiksa harus disebut belum diperiksa. Jangan menyatakan seluruh aplikasi lolos berdasarkan pemeriksaan satu komponen.

Untuk perubahan UI, buka aplikasi dan bandingkan screenshot dengan referensi yang relevan. Periksa layar pada lebar 320, 390, 768, 1024, dan 1440 px serta titik di antaranya bila layout berubah. Periksa fokus/keyboard, kontras terukur, overflow, teks panjang, status kosong/loading/error, dan seluruh kontrol yang diubah. Catat hasil klik dan error console. Untuk perubahan materi, baca alur bab dari awal sampai latihan dan pembahasan.

Jalankan TypeScript serta tes perilaku yang relevan saat kode berubah. Sebelum menyatakan perubahan siap deployment, ikuti `npm run deploy:check`. Tes teknis yang lulus tidak menggantikan pemeriksaan visual, mutu penjelasan, atau peninjauan pengajar. Untuk instalasi/dokumentasi saja, verifikasi file, versi, lisensi, pointer, dan integritas instalasi; jangan mengklaim telah menjalankan audit UI.

## Memperbarui instalasi

### Verifikasi pemasangan 29 Oktober 2026

- PASS: keenam `SKILL.md` tersedia, versi inti `3.2.24`, dan 16 hash file cocok dengan manifest instalasi lokal.
- PASS: satu pointer anti-slop di `AGENTS.md`, seluruh path skill dan tautan lokal panduan valid, serta blok Next.js sama dengan versi sebelum pemasangan.
- PASS: file instalasi tidak terkena Git ignore; `git diff --check` pada dokumentasi yang diubah tidak menemukan kesalahan whitespace.
- PASS: `python .agents/skills/antislop-human/contrast-check.py --selftest` memeriksa sembilan pasangan warna referensi. Ini memvalidasi helper, bukan kontras UI aplikasi.

Delivery Gate dibatasi pada instalasi dan dokumentasi: Hard Gate diperiksa untuk kejujuran klaim dan integritas berkas; Purpose-Gate serta Liveliness UI tidak berlaku karena tidak ada desain yang dibuat; Craftsmanship diperiksa melalui kelengkapan paket dan pointer. Audit layar, screenshot, build, serta tes aplikasi tidak dijalankan pada pemasangan ini. Tidak ada klaim UI lama lolos gate.

### Prosedur pembaruan

Skill dipatok ke commit di atas; tidak ada pembaruan otomatis. Saat diminta memperbarui, periksa perubahan upstream, pilih satu commit, dan pasang keenam folder dari commit yang sama. Jangan mencampur versi inti dan skill pendamping. Helper Codex menolak menimpa folder yang sudah ada: unduh ke staging terlebih dahulu, bandingkan, lalu ganti hanya folder anti-slop yang dituju.

Perbarui versi/commit pada `AGENTS.md`, dokumen ini, lisensi jika berubah, dan manifest hash setelah instalasi berhasil. Pertahankan kebijakan lokal serta perubahan pengguna. Hindari updater dengan lingkup global ketika permintaan hanya untuk LearnJapanese.

# Arah desain LearnJapanese

Revisi evaluasi 0.3: jurnal belajar yang mendahulukan teks Jepang, daftar materi, dan pekerjaan yang sedang dilakukan. Referensi evaluasi pengguna tersimpan di `docs/`; rincian fungsi dan data ada di `docs/EVALUATION_03.md`.

## Keputusan dan alasan

- Tinta `#262824`, kertas hampir putih, garis abu, dan tombol gelap memberi hirarki lewat teks dan pembatas, dengan sedikit bidang berwarna.
- Merah bata `#a23e2f` menandai navigasi aktif; abu kehijauan tipis menandai kata/kalimat yang sedang diperiksa. Belum ada sakelar tema.
- System font untuk kontrol, Georgia untuk judul jurnal, Mincho untuk materi Jepang. Tidak memerlukan unduhan font.
- Adegan kedai tersedia di dalam disclosure latihan tambahan. Beranda membuka materi berikutnya, bukan gambar dekoratif besar.
- Label Jepang dirender HTML, bukan teks dalam gambar hasil generasi, supaya bisa dikoreksi dan dibaca pembaca layar.
- Nomor gambar menghubungkan lokasi dengan daftar kata. Tidak ada maskot, foto profil fiktif, logo baru, atau statistik contoh.
- Komposisi mengikuti pekerjaan: jurnal dua kolom, indeks bergaris, tabel kamus, lembar jawaban, pemutar/transkrip, serta notebook. Tidak ada grid kartu seragam untuk semua fitur.
- Jarak 24–36 px memisahkan pekerjaan; 8–16 px mengelompokkan kontrol terkait. Bidang tulisan dipisah dari tombol.
- Kisi silang hanya ada pada panduan dan canvas untuk membantu proporsi, bukan latar dekoratif aplikasi.
- Ikon garis siku merupakan alat navigasi/toolbar. Jalur dan viewBox diperbaiki supaya tidak terpotong.
- Gerak menunjukkan urutan tulisan atau perpindahan penjelasan kata. Tidak ada elemen melayang terus-menerus atau video latar.
- `prefers-reduced-motion` mematikan transisi dan membuat jalur panduan langsung terlihat.
- Navigasi desktop di samping; tablet/ponsel memakai delapan tujuan termasuk Roadmap dengan ikon dan label. Kontrol utama tetap berlabel dan footer diberi ruang aman dari navigasi.
- Ponsel menumpuk jurnal dan pemutar/transkrip. Baris kamus menyusun arti di bawah kata, sehingga teks tidak dipotong. Notebook mempertahankan panduan pada layar kecil.

## Batas kejujuran

Progres mencatat aktivitas tersimpan, bukan penguasaan bahasa. Koreksi lokal adalah pemeriksaan geometris, bukan OCR atau guru AI. Ilustrasi diberi label. Materi belum ditinjau pengajar. Safari dan Apple Pencil harus diuji pada perangkat asli sebelum mengklaim dukungan penuh.

## Struktur

- `src/styles`: shell, dashboard, materi, dan tulisan dipisah berdasarkan tanggung jawab.
- `src/components/learning-app.tsx`: navigasi, dialog, koordinasi penyimpanan.
- `src/components/writing`: tinta canvas dan penyajian hasil pemeriksaan.
- `src/lib/handwriting.ts`: matematika murni, tanpa React, DOM, jaringan, atau API AI.
- `src/lib/writing-prompts.ts` dan `src/lib/scenes.ts`: materi terpisah dari layout.
- `scripts/import-kanji.mjs`: impor data dengan commit tetap dan atribusi, tidak menulis ulang source aplikasi.

Hindari komentar yang hanya menceritakan baris kode. Perbaiki penamaan dan batas tanggung jawab terlebih dahulu.

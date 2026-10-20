# Arah desain LearnJapanese

Ruang belajar pribadi dengan materi yang bisa disentuh. ENERGY 2 / RHYTHM 3 / MOTION 2.

## Keputusan dan alasan

- Tinta `#202e48`, putih, dan indigo `#293f67` menjaga keterbacaan materi serta membedakan navigasi dari lembar latihan.
- Merah bata `#b5412d` menandai benda aktif, arah goresan, dan bagian yang perlu dibandingkan; tidak dipasang pada semua elemen.
- Latar abu kebiruan menampung halaman, sedangkan area tinta tetap terang agar perbandingan bentuk konsisten. Belum ada sakelar tema.
- Segoe UI/system untuk kontrol menghindari unduhan font. Mincho pada materi Jepang membedakan contoh bahasa dari instruksi.
- Adegan kedai adalah materi: penanda menunjuk benda yang terlihat, dan kata terhubung ke kalimat serta review.
- Label Jepang dirender HTML, bukan teks dalam gambar hasil generasi, supaya bisa dikoreksi dan dibaca pembaca layar.
- Nomor gambar menghubungkan lokasi dengan daftar kata. Tidak ada maskot, foto profil fiktif, logo baru, atau statistik contoh.
- Komposisi mengikuti pekerjaan: adegan visual, daftar aktivitas, tabel kana, dan lembar tulisan; tidak semuanya dipaksa menjadi kartu identik.
- Jarak 24–36 px memisahkan pekerjaan; 8–16 px mengelompokkan kontrol terkait. Bidang tulisan dipisah dari tombol.
- Kisi silang hanya ada pada panduan dan canvas untuk membantu proporsi, bukan latar dekoratif aplikasi.
- Ikon garis siku merupakan alat navigasi/toolbar. Jalur dan viewBox diperbaiki supaya tidak terpotong.
- Gerak menunjukkan urutan tulisan atau perpindahan penjelasan kata. Tidak ada elemen melayang terus-menerus atau video latar.
- `prefers-reduced-motion` mematikan transisi dan membuat jalur panduan langsung terlihat.
- Navigasi desktop di samping; tablet/ponsel memakai lima tujuan di bawah dengan ruang safe-area. Kontrol utama tetap berlabel.
- Ponsel menumpuk adegan dan penjelasan. Buku tulis memakai dua atau tiga kolom kotak sesuai ruang, dengan panduan yang tetap tersedia di ponsel.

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

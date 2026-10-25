# Pengayaan materi tahap awal — revisi 0.7

Tanggal: 25 Oktober 2026. Permintaan pengguna: **“baca HANDOFF.md dan lanjutkan pengayaan materi cuy.”** Permintaan ini melanjutkan riset 24 Oktober ke implementasi lokal. Prioritas diasumsikan Fondasi–N5 setelah pertanyaan preferensi tidak mendapat jawaban selama pengerjaan.

> Dilanjutkan dan divalidasi bersama [revisi 0.8](REVISION_08.md). Log sesi 0.7 sempat berakhir dengan satu E2E tampilan gagal; hasil akhir yang lulus ada di [VALIDATION.md](VALIDATION.md). Angka di dokumen ini adalah cakupan tahap awal.

## Hasil yang diterapkan

Katalog kini **14 modul / 38 bab / 209 langkah inti**, ditambah **90 soal opsional** pada tiga bab. Angka soal tambahan terpisah dari jumlah langkah inti, dan tidak dihitung sebagai 90 bacaan baru.

| Bab | Pengayaan | Soal opsional |
| --- | --- | ---: |
| `foundation-hira-small-long` | Ketukan/mora, kana kecil vs besar, penahanan っ, ejaan vokal panjang, contoh perbandingan dan cara memeriksa bacaan | 30 |
| `n5-introductions` | Topik/predikat nomina, penghilangan topik yang jelas, negatif/lampau, pertanyaan, ragam sopan, kesalahan umum, dialog dan pembacaan informasi | 30 |
| `n5-te-form` (baru) | Bentuk kamus/kelompok, ichidan/godan/tidak beraturan, tabel perubahan, pengecualian 行く dan godan berakhir る, rangkaian kegiatan, permintaan, dialog pendaftaran | 30 |

Masing-masing bank mempunyai lima kelompok berisi enam soal; enam soal per bab memakai audio terlebih dahulu (18 total). Semua audio dibacakan sistem/Kokoro yang sudah ada, bukan rekaman penutur dari sumber. Bantuan teks tersedia dan tercatat. Tidak ada unduhan model baru untuk pengayaan ini.

Jenis latihan tetap pilihan ganda: pengenalan, isian terarah, memilih koreksi/urutan kalimat, membaca, dan menyimak. Tidak mengklaim tersedia susun kata dengan drag-and-drop atau penilaian tulisan bebas. Pembahasan menjelaskan kunci serta distraktor; tombol **Pelajari lagi** membuka materi terkait.

Pembaca menampilkan bagian berjudul, tabel, contoh Jepang interaktif/audio, terjemahan, dan catatan alasan. Bank dapat dilipat agar materi mudah dibaca pada ponsel, dipilih per topik, dan disaring menjadi semua/belum diperiksa/perlu diulang. Statistik bank menggambarkan **jawaban terakhir**, sedangkan penyelesaian langkah tetap catatan aktivitas yang pernah berhasil. Filter adalah pilihan tampilan sementara, tidak disimpan dalam cadangan.

## Sumber dan hak penggunaan

Sumber diperiksa 25 Oktober 2026, tercatat pada `src/lib/course-references.ts`, dan ditampilkan per materi/soal baru melalui `sourceIds`. Metadata mencatat pencipta sumber, URL, keterangan hak/lisensi, penggunaan, dan tanggal pemeriksaan. `edition` mencatat revisi, pembuat draf, serta batas peninjauan. Ini bukan hasil tinjauan guru atau endorsement sumber.

- [IMABI — Kana Orthography](https://imabi.org/kana-iii-orthography%E3%80%80%E4%BB%AE%E5%90%8D%E9%81%A3%E3%81%84/) dan [Copular Sentences II](https://imabi.org/copular-sentences-ii%E3%80%80%E3%82%B3%E3%83%94%E3%83%A5%E3%83%A9%E6%96%87%EF%BC%88%E4%B8%81%E5%AF%A7%E4%BD%93%EF%BC%89/): rujukan pendalaman. Tidak mengimpor atau menerjemahkan halaman; penjelasan Indonesia dan contoh disusun untuk aplikasi. Izin reproduksi terbuka tidak diklaim.
- Yokubi — [Verbs](https://yoku.bi/Section1/Part1/Lesson4.html), [The て form](https://yoku.bi/Section1/Part1/Lesson10.html), [Requests](https://yoku.bi/Section1/Part1/Lesson12.html). Pencipta: Morgawr dan kontributor; [lisensi repo CC BY 4.0](https://github.com/Morgawr/yokubi/blob/main/LICENSE). Rujukan konsep disusun ulang untuk pelajar Indonesia, dengan contoh/dialog/soal khusus aplikasi. Tidak mengambil kutipan media dari contoh pihak ketiga.

Shortlist riset lain (Tadoku, PDXOpen, Hanabira, JOSHU, komunitas membaca, Stack Exchange) belum diimpor. Tidak menganggap semua sumber penelitian sudah dipakai, dan tidak mengambil latihan Genki yang ditarik.

## Progres dan identitas

- Tidak mengubah versi IndexedDB atau struktur `CourseResponse`; validator JSON/IndexedDB/payload akun yang sama tetap berlaku.
- `practiceBank` adalah data kurikulum opsional. Jawabannya memakai map respons/penyelesaian yang sudah ada, dengan ID baru `extra-v1-…`. Posisi bank dapat dipulihkan melalui `course.active`.
- `allChapterSteps` dipakai untuk mencari posisi dan memeriksa keanggotaan saat menyelesaikan soal. `completedSteps` hanya menghitung `chapter.steps`; bank tidak menjadi syarat bab selesai.
- Semua pasangan ID bab/langkah lama dan arti opsi/kunci lama dipertahankan. Dua bab lama mendapat satu langkah pendalaman baru; bab lama yang dahulu selesai dapat menampilkan 4/5 atau 5/6 tanpa kehilangan penyelesaian sebelumnya.
- ID soal dan urutan pilihan permanen. Jika isi pertanyaan, konteks audio, opsi, atau kunci berubah makna, terbitkan ID `v2` baru; jangan mengubah arti indeks jawaban yang sudah tersimpan. ID arsip tetap diterima validator. Tidak ada pengacakan opsi.
- `tests/fixtures/published-course.json` menyimpan kontrak ID dan soal lama sebelum pengayaan; sesudah itu ditambah kontrak soal v1 baru. Tes membandingkan pertanyaan, opsi, kunci, passage, serta penanda audio. Fixture bukan sumber soal runtime.

## Peta implementasi

- `course-enrichment.ts`: bagian pendalaman dan bab bentuk て; penggabungan dengan bab lama.
- `course-practice-bank.ts`, `course-questions-intro.ts`, `course-questions-te.ts`: 90 soal, pembahasan, kelompok topik, rujukan, dan tujuan remedial.
- `course-references.ts`: katalog sumber.
- `course-types.ts`, `course-progress.ts`, `course.ts`: struktur penyajian, bank opsional, navigasi/progres, dan urutan modul.
- `course-reader.tsx`, `roadmap-page.tsx`, `course.css`: pembaca, bank, sumber, dan cakupan katalog.
- `course-enrichment.test.ts`, `tests/e2e/course-enrichment.spec.ts`: kompatibilitas, integritas data, simpan/pulih, bantuan audio, remedial, dan tampilan.

## Batas dan kelanjutan

Fondasi–N5 masih pengantar; N4–N1 tetap lima konteks terpilih per tingkat. Bab bentuk て bukan seluruh konjugasi: bentuk ない/た, adjektiva, dan fungsi lanjutan masih perlu diperluas. Langkah selanjutnya yang masuk akal adalah memperkaya kegiatan harian dan konjugasi negatif/lampau sebelum memperluas bacaan menengah. Bentuk pedagogis dan jumlah soal tahap ini merupakan keputusan implementasi awal, bukan klaim pengguna telah menetapkan target untuk semua bab.

Belum ada commit/push/deploy. Hasil pemeriksaan akhir dicatat di [VALIDATION.md](VALIDATION.md).

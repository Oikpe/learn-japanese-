# Kegiatan harian dan konjugasi N5 — revisi 0.8

25 Oktober 2026. Pengguna meminta melanjutkan sesi yang terputus, lalu mengonfirmasi kedua pekerjaan: menuntaskan pengayaan sebelumnya dan menambah kegiatan harian serta bentuk ない/た. Perubahan tersedia lokal; belum commit, push, atau deploy.

## Hasil

Roadmap sekarang memuat **14 modul / 40 bab / 222 langkah inti + 180 soal opsional**. Terdiri dari 9 bab Fondasi, 11 N5, dan masing-masing 5 N4–N1. Angka soal tambahan terpisah dari langkah inti.

| Bagian | Materi baru | Latihan tambahan |
| --- | --- | ---: |
| Kegiatan sehari-hari, bab lama `n5-daily-actions` | Objek/tujuan/tempat/sarana/waktu; empat akhir sopan; kebiasaan dan rencana; dialog dan latihan rutinitas | 30 |
| Bentuk ない, bab baru `n5-nai-form` | Ichidan/godan, う → わない, する/来る, ある/いる, ragam biasa/sopan, dan permintaan ないでください | 30 |
| Bentuk た, bab baru `n5-ta-form` | Hubungan て/た dan で/だ, pengecualian 行く, negatif lampau なかった, pasangan sopan, serta cerita pendek | 30 |

Masing-masing bank baru berisi lima topik dengan enam soal per topik, termasuk enam soal menyimak. Total tambahan sesi ini **90 soal, 18 di antaranya audio**. Bersama revisi 0.7, ada enam bank berisi 180 soal dengan 36 soal audio. Audio menggunakan sistem/Kokoro yang sudah tersedia, bukan rekaman baru dari sumber.

Materi disusun dari contoh terbimbing ke perbandingan/kesalahan umum, dialog, kuis inti, lalu catatan praktik. Soal meliputi pengenalan bentuk, isian terarah, koreksi, pemahaman bacaan, dan menyimak. Pembahasan menerangkan kunci dan pilihan lain; **Pelajari lagi** membuka bagian materi yang relevan. Ini tetap pilihan ganda; tulisan bebas belum dinilai otomatis.

Urutan modul N5 ketiga kini **て → ない → た → cerita akhir pekan**. Semua bab tetap bebas dibuka. Bab kegiatan harian berada di modul pertama sebagai bekal partikel dan ragam sopan. Estimasi 35–40 menit adalah untuk kegiatan inti, bukan kewajiban mengerjakan seluruh bank sekaligus.

## Progres yang sudah ada

Tidak ada migrasi atau reset IndexedDB. `LearningState` tetap versi 1; format respons, catatan, dan cadangan tidak berubah. Bank tetap opsional dan tidak menjadi syarat bab selesai.

Bab kegiatan harian mendapat satu langkah baru `daily-workshop-v1`, disisipkan sebelum kuis lama. Pengguna yang dahulu menuntaskan lima langkah akan melihat **5/6**, dengan seluruh jawaban dan catatannya tetap utuh. Membaca pendalaman baru melengkapinya menjadi 6/6. Kedua bab konjugasi baru masing-masing memiliki enam langkah inti.

Semua ID dan makna opsi lama dipertahankan. Soal baru memakai ID permanen `extra-v1-daily-*`, `extra-v1-nai-*`, dan `extra-v1-ta-*`; jangan mengubah makna indeks jawaban setelah dipublikasikan. Fixture `tests/fixtures/published-course.json` ditambah **103 langkah baru** (13 inti dan 90 opsional) tanpa mengganti entri lama. Tes kontrak juga memastikan seluruh bab/langkah saat ini tercakup.

## Rujukan

Konsep diperiksa pada 25 Oktober 2026 melalui Yokubi, Morgawr dan kontributor, [CC BY 4.0 pada repositori sumber](https://github.com/Morgawr/yokubi/blob/main/LICENSE). Metadata atribusi dan penggunaan ditampilkan per materi/soal. Uraian Indonesia, situasi, dialog, dan latihan disusun untuk aplikasi; tidak mengimpor kutipan media pihak ketiga.

- [Negated verbs](https://yoku.bi/Section1/Part1/Lesson7.html): ichidan/godan dan akhiran う → わない.
- [Past verbs](https://yoku.bi/Section1/Part1/Lesson9.html) dan [The て form](https://yoku.bi/Section1/Part1/Lesson10.html): perubahan bunyi dan hubungan pola bentuk.
- [Basic politeness](https://yoku.bi/Section1/Part1/Lesson17.html): ragam biasa/sopan, ます/ません/ました/ませんでした, dan variasi negatif + です.
- [Particles に/へ/から](https://yoku.bi/Section1/Part1/Lesson6.html) dan [The で particle](https://yoku.bi/Section1/Part1/Lesson13.html): fungsi tujuan, waktu, tempat, dan sarana.
- [Irregular verbs](https://yoku.bi/Section1/Part1/Lesson16.html), [Existence with いる/ある](https://yoku.bi/Section1/Part1/Lesson18.html), serta [negative past pada pembahasan い-adjectives](https://yoku.bi/Section1/Part1/Lesson8.html): bentuk khusus dan perubahan ない → なかった.
- [Requests](https://yoku.bi/Section1/Part1/Lesson12.html): perbandingan てください dan ないでください.

Rujukan konsep tidak berarti materi telah disetujui penulis sumber atau ditinjau pengajar. Tahap ini belum menjadi kursus N5 lengkap. Adjektiva, cakupan partikel lebih luas, dan fungsi konjugasi lanjutan masih dapat diperdalam; N4–N1 tetap konteks terpilih.

## Penyelesaian sesi sebelumnya

Log lama `artifacts/enrichment-validation-final.log` ternyata berakhir dengan satu tes tampilan gagal dan belum mencatat penyelesaian runner. Trace menunjukkan tes menggulir elemen sebelum perpindahan soal selesai. Perbaikan yang menunggu judul soal dan status simpan sudah ada di file tes saat sesi dilanjutkan; tiga E2E pengayaan awal lulus ketika dijalankan ulang. Hasil pemeriksaan lengkap sesi ini dicatat di [VALIDATION.md](VALIDATION.md), bukan disimpulkan dari nama log lama.

Teks cakupan Roadmap yang rusak menjadi tanda `?` diperbaiki. Angka bab per tingkat dan total bank di bagian cakupan diambil dari katalog, sehingga sesuai dengan materi yang tampil.

## Peta file

- `course-daily-enrichment.ts`, `course-negative.ts`, `course-past.ts`: pendalaman kegiatan harian dan dua bab baru.
- `course-questions-daily.ts`, `course-questions-nai.ts`, `course-questions-ta.ts`: 90 soal dengan topik, pembahasan, dan tujuan remedial.
- `course.ts`, `course-references.ts`, `roadmap-page.tsx`: urutan katalog, sumber, dan cakupan.
- `course-enrichment.test.ts`, `course.test.ts`, `tests/e2e/course-verbs.spec.ts`: kontrak lama/baru, integritas data, pemulihan progres, urutan bab, audio/bantuan, dan tampilan responsif.

Lihat [VALIDATION.md](VALIDATION.md) untuk hasil pemeriksaan dan artefak. Handoff utama disimpan di [HANDOFF.md](../HANDOFF.md); ZIP source berada di `backups/`. Progres browser dan video lokal tidak termasuk ZIP source.

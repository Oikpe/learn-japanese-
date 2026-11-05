<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## LearnJapanese: aturan kerja proyek

Instruksi pengguna 29 Oktober 2026: terapkan seluruh anti-slop untuk pekerjaan berikutnya, mencakup UI, komponen, teks, struktur kode, dan susunan materi. UI revisi 0.9 masih dinilai terlalu generik dan materi belum rapi. Hasil tes lama bukan persetujuan desain.

- Baca `HANDOFF.md` untuk keadaan terakhir dan `docs/ANTI_SLOP.md` untuk standar kode, materi, serta pemeriksaan sebelum menyerahkan hasil.
- Untuk UI, baca `DESIGN.md` lalu lihat langsung gambar referensi yang relevan di `docsforevaluateUI+Icon+Features/`. `docs/UI_REDESIGN_09.md` adalah catatan interpretasi sebelumnya, bukan pengganti gambar atau bukti pengguna menyetujui hasilnya.
- Pertahankan perubahan lokal pengguna, kontrak penyimpanan, ID materi/soal, urutan opsi yang sudah diterbitkan, dan progres lama. Jangan mereset database untuk memudahkan perombakan.
- Gunakan aturan anti-slop sejak perencanaan sampai verifikasi. Default proyek adalah `during`, sebagai penerapan permintaan pengguna untuk pekerjaan ke depan; tidak perlu menanyakan ulang instalasi, pilihan semua skill, atau mode di setiap tugas. Ini kebijakan lokal proyek, bukan klaim bahwa preferensi global telah disimpan. Instruksi terbaru pengguna tetap didahulukan.
- Saat pengguna meminta audit saja, laporkan temuan tanpa mengubah aplikasi. Saat pengguna meminta perbaikan, kerjakan perbaikan dalam lingkup tersebut. Pertanyaan diperlukan untuk informasi atau keputusan yang benar-benar belum tersedia.
- Instalasi skill tidak berarti UI lama sudah diperbaiki atau lolos Delivery Gate. Laporkan bukti pemeriksaan untuk lingkup yang benar-benar dikerjakan.

<!-- antislop:start -->
## antislop

Sumber: `miqdadbadjuber/anti-slop`, versi `3.2.24`, commit `3005235d030b4793146ad9afe8d01045efd90e1d`. Semua skill dipasang lokal di `.agents/skills/` dan harus ikut version control.

Selalu baca `.agents/skills/antislop/SKILL.md` sebagai aturan inti. Tambahkan skill yang sesuai pekerjaan:

| Pekerjaan | Skill yang dibaca |
| --- | --- |
| UI, komponen, warna, tipografi, layout, performa | `.agents/skills/antislop-ui/SKILL.md` |
| Teks antarmuka, penjelasan materi, dokumentasi | `.agents/skills/antislop-copywriting/SKILL.md` |
| Setiap perubahan UI: semantik, kontras, keyboard, fokus, status | `.agents/skills/antislop-human/SKILL.md` |
| Setiap perubahan layout: desktop, tablet, ponsel | `.agents/skills/antislop-layoutmobile/SKILL.md` |
| Komentar kode | `.agents/skills/antislop-code/SKILL.md` |

Rujukan `antislop.md` di dalam skill berarti `.agents/skills/antislop/SKILL.md` dalam instalasi ini. Baca referensi pendukung dari folder skill terkait bila diperlukan. `antislop-code` hanya mengatur komentar; aturan arsitektur dan susunan materi ada di `docs/ANTI_SLOP.md`.

Ikuti default proyek di atas untuk mode. Terapkan aturan kualitas upstream dan jalankan Delivery Gate empat blok pada hasil UI yang diubah, beserta bukti dan checklist skill terkait. Untuk pekerjaan instalasi/dokumentasi saja, nyatakan pemeriksaan UI tidak berlaku; jangan mengarang PASS atau pengukuran. Catat sumber versi, lisensi, dan verifikasi instalasi sesuai `docs/ANTI_SLOP.md`.
<!-- antislop:end -->

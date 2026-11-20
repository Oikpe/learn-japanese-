# Catatan validasi

## Kandidat deploy 20 November 2026

Pada Windows dengan Node 22.18.0 dan npm 10.9.3, `npm run deploy:check` selesai dengan kode 0. TypeScript lulus, 17 aset bacaan berhasil disiapkan, 53/53 tes unit lulus, dan Next.js 16.4.6 berhasil membangun halaman produksi. Playwright memulai `next start` di port 3002 dan meluluskan 59/59 tes Chromium dalam 1,6 menit. Cakupannya termasuk beranda berdasarkan bab aktif, posisi baca setelah berpindah halaman, catatan dan jawaban lama, pemulihan backup, buku tulis bergaris, serta video dan subtitle.

Simulasi `npm ci --dry-run --offline --no-audit --no-fund` berhasil memeriksa rencana instalasi dari lockfile. Pada saat persiapan, HEAD lokal dan `refs/heads/main` di GitHub sama-sama menunjuk `50b46408fa7b6342ea12ea1f5ca05f037b2b3882`. Pemeriksaan lingkungan Vercel dan domain dilakukan saat publikasi. [Panduan rilis](UPDATE_VERCEL.md)

## Persiapan deployment revisi 0.10, 5 November 2026

- `npm run deploy:check` dijalankan ulang: **exit 0, TypeScript, 47/47 tes unit, build produksi, dan 51/51 E2E Chromium produksi lulus**. Log final `artifacts/deploy-check-20261105-final.log`; suite browser selesai dalam 1,4 menit dan teardown normal di luar sandbox.
- Run pertama juga menyelesaikan 51 kasus tetapi tertahan saat menutup server Windows. PID 12020 diverifikasi sebagai `next start --hostname 127.0.0.1 --port 3002`, dihentikan secara terarah, dan runner keluar 0. Log awal `artifacts/deploy-check-20261105.log` dipertahankan. Tidak mengubah assertion atau source aplikasi untuk meluluskan pemeriksaan.
- Remote GitHub `Oikpe/learn-japanese-`, branch `main`, masih menunjuk `780ae2afd09afbd2b524676fc15ed297965533bb` saat diperiksa dengan `git ls-remote`. Berkas yang akan masuk Git hanya memuat `.env.example` untuk pola nama environment/key/credential; semua nilai pada contoh tersebut kosong.
- Panduan [UPDATE_VERCEL.md](UPDATE_VERCEL.md) diselaraskan dengan revisi 0.10 dan dokumentasi resmi Vercel terkini. Pengaturan build, skema database, variabel Supabase, serta kontrak progres tetap. Domain dan proyek produksi belum terverifikasi; browser runtime menghentikan akses karena URL Chrome tidak dapat dipastikan. Belum ada push atau bukti deployment live.
- Lingkup sesi ini adalah pemeriksaan produksi dan dokumentasi. Tidak ada perubahan UI, materi, atau source aplikasi. Audit visual dan empat blok gate revisi 0.10 tetap merujuk pemeriksaan 4 November di [EVALUATION_10.md](EVALUATION_10.md); tidak mengklaim audit visual manual baru.

Delivery Gate untuk dokumentasi: **Hard Gate PASS**, angka dan status berasal dari log/remote serta batas layanan disebutkan; **Purpose-Gate tidak berlaku** dan **Liveliness tidak berlaku**, karena tidak membuat UI; **Craftsmanship & Quality Locks PASS**, langkah update memakai repository/branch nyata serta membedakan backup source dari progres browser. Checklist copywriting: tindakan spesifik, tanpa angka rekaan, jargon promosi, atau em dash pada teks tambahan.

## Revisi 0.10, penuntasan audit dan pemulihan, 4 November 2026

- `npm run deploy:check`: **exit 0, 47/47 unit, 51/51 E2E Chromium produksi, TypeScript, dan build lulus**. Log final `artifacts/revision10-validation.log`.
- Empat E2E pemulihan memeriksa jawaban kuis kamus yang tidak bocor, status bantuan menyimak, retry katalog, dan retry daftar video. Unit kelanjutan bab memeriksa perpindahan saran setelah selesai, catatan lama, serta ID arsip. Seluruh regresi backup/IndexedDB, workbook, tulisan, review, bab, dan media tetap lulus.
- Satu run antara gagal pada romaji setelah reload video. Tes sekarang menggulir ke baris romaji yang diperiksa, dengan penantian pemuatan yang sama seperti awal sesi. Semua assertion bacaan/waktu/offset/playback/VTT dipertahankan. Tiga pengulangan terarah lulus (`revision10-romaji-check.log`), lalu suite lengkap final lulus. Log gagal: `revision10-romaji-timing-failure.log`.
- `npm run verify:ui`: 98 keadaan layar pada 320/390/600/768/900/1024/1440 px. Nol overflow halaman, pelanggaran kontras teks yang diperiksa, sasaran kontrol audit di bawah 44 px, dan error browser. Bukti `artifacts/revision10-ui.json`, `revision10-ui.log`, serta screenshot `revision10-*.png`. Audit membaca sembilan halaman dan lima keadaan pembaca/dialog/detail; skrip sekarang memeriksa bab ない yang tepat tanpa fallback ke bab lain.
- Pemeriksaan gambar menemukan kolom contoh tabel terlalu sempit pada 320 px meskipun tidak overflow. Lebar minimum 440 px dan area gulir berfokus memperbaiki keterbacaan. Panah keyboard menggeser tabel, outline 3 px terlihat; konten halaman tetap muat. Teks dialog kamus 200% melalui CSS tidak overflow pada 390 px. Footer dapat diklik, Escape mengembalikan fokus. Bukti `revision10-details.json`, `revision10-reader-table-scrolled-320.png`, dan `revision10-word-text200-390.png`.
- Kontras terukur: batas kontrol terhadap putih 3,78:1; fokus/audio terhadap latar 7,05:1; putih/coral 5,80:1. Pengukuran teks mengecualikan kontrol nonaktif dan SVG; ini bukan sertifikasi WCAG seluruh aplikasi. Screenshot beranda, pembaca, tabel, kana, detail kata, fokus, pengaturan, dan video diperiksa langsung.
- Run pertama di sandbox selesai menguji tetapi tertahan saat teardown. PID 30304 diverifikasi sebagai server tes port 3002 dan dihentikan; runner keluar 0. Run final di luar sandbox selesai normal. Peringatan `NO_COLOR`/`FORCE_COLOR` tidak menggagalkan pemeriksaan.
- Materi, ID/urutan opsi, fixture terbit, dan skema progres v1 tetap. Tidak ada pengayaan baru N4–N1, reset database, commit, push, atau deployment. Zoom browser penuh, keyboard layar/iPad/Safari/Pencil fisik, Supabase/Vercel live, dan model audio besar belum diperiksa ulang.

Peta perubahan, alasan desain, checklist skill, serta empat blok Delivery Gate ada di [EVALUATION_10.md](EVALUATION_10.md). Pemeriksaan teknis dan visual ini bukan persetujuan desain pengguna atau tinjauan bahasa oleh pengajar.

## Revisi 0.9 — UI, navigasi, dan Jelajah, 26 Oktober 2026

- **`npm run deploy:check`: exit 0. TypeScript, 46/46 unit, build produksi, dan 47/47 E2E Chromium lulus.** Log: `artifacts/revision9-validation.log`. PowerShell mencatat warning `NO_COLOR`/`FORCE_COLOR` sebagai `NativeCommandError`; proses selesai 0 dan seluruh tes lulus.
- Dua unit baru memeriksa roundtrip favorit sumber bersama progres lama, ID arsip, serta penolakan format/duplikasi/ukuran tidak valid. Cadangan lama tanpa field baru tetap diterima.
- Lima E2E baru memeriksa filter/pencarian/favorit media setelah reload, semua tujuan dalam menu ponsel, Ctrl+K/Escape/focus return, melanjutkan bab aktual, pintasan Kanji, terjemahan pribadi video tersimpan, navigasi kalimat/loop, dan pembatalan navigasi saat transkrip belum disimpan.
- Seluruh 42 regresi sebelumnya tetap lulus, termasuk restore JSON, state IndexedDB tidak valid, kegagalan transaksi, catatan materi, konjugasi/soal, panduan/tinta, review, workbook, transkrip, romaji, offset, dan ekspor VTT.
- Tidak ada overflow halaman untuk beranda/Jelajah/Roadmap/Belajar pada 320/390/768/1024/1440 px. Tes lama juga memeriksa fitur lain dan dialog. Screenshot `artifacts/refresh-{today,explore,roadmap,learn}-{390,1440}.png` dan `refresh-video-desktop.png` dibuat; tampilan beranda, Jelajah, kisi kana, roadmap ponsel, dan studio diperiksa visual. Screenshot full-page dapat menempatkan elemen fixed pada posisi viewport saat pengambilan; bukan bukti sidebar berpindah posisi.
- Run terarah awal: 5/5 tes lulus, runner sandbox tertahan saat menutup server. PID 40136 diverifikasi sebagai proses `next start --hostname 127.0.0.1 --port 3002`, lalu dihentikan; runner keluar 0. Run lengkap di luar sandbox selesai normal dalam sekitar 1,2 menit untuk E2E, tanpa penghentian manual.
- Sumber editorial diperiksa pada halaman resmi penyedia. Belum ada request API terautentikasi jpdb, streaming pihak ketiga, atau sinkronisasi akun jpdb yang diuji/diterapkan. Tidak mengunduh/menguji ulang model Kokoro/Whisper besar; audio sintetis contoh dan penilaian pedagogis bukan hasil pemeriksaan ini. iPad/Safari/Pencil fisik dan Supabase/Vercel live belum diuji sesi ini.

Rincian referensi/implementasi: [UI_REDESIGN_09.md](UI_REDESIGN_09.md). Tidak ada commit/push/deploy. Data belajar dan media tetap memakai penyimpanan yang sudah ada.

## Revisi 0.8 dan penyelesaian 0.7, 25 Oktober 2026

- **`npm run deploy:check`: exit 0. TypeScript, 44/44 tes unit, build produksi, dan 42/42 E2E Chromium lulus.** Seluruh E2E memakai hasil produksi pada port 3002. Log lengkap: `artifacts/revision8-validation.log`.
- Sesi dilanjutkan dari file yang sudah tersimpan. Log `enrichment-validation-final.log` lama masih berisi satu tes tampilan gagal: elemen terlepas saat tes menggulir sebelum perpindahan soal selesai. Penantian judul soal dan konfirmasi simpan sudah tersimpan pada tes; tiga E2E pengayaan awal lulus saat dijalankan ulang, kemudian ikut lulus dalam pemeriksaan lengkap di atas.
- Katalog 14 modul / 40 bab / 222 langkah inti + 180 soal opsional diperiksa. Enam bank memiliki 30 soal, lima topik, dan enam soal audio per bank. Validator memeriksa ID, opsi/kunci, sumber, tabel, tujuan remedial, serta cadangan dan posisi soal. Fixture lama tetap utuh, ditambah 103 langkah; kontrak seluruh 402 langkah tercakup.
- Pemulihan JSON membuktikan bab kegiatan harian yang sudah selesai tetap memiliki jawaban kuis dan catatan lama serta tampil 5/6. Menyelesaikan pendalaman baru menjadi 6/6; jawaban latihan tambahan bertahan setelah reload tanpa mengubah syarat penyelesaian bab.
- Alur baru ない diuji dari materi, jawaban salah/benar, audio dengan bantuan, hingga catatan praktik dan bab berikutnya た. Setelah reload, praktik tetap tersimpan; jawaban bank audio た, status bantuan, dan posisi pulih. **Pelajari lagi** membuka bagian bacaan yang sesuai. Seluruh regresi backup, kegagalan penyimpanan, workbook, review, video, tulisan, dan ungkapan lulus.
- Tidak ada overflow halaman pada lebar 320/390/768/1440 px untuk materi baru. Enam screenshot `artifacts/revision8-{daily,nai,ta}-{390,1440}.png` diperiksa secara visual. Empat screenshot pengayaan awal `enrichment-{table,quiz}-{390,1440}.png` juga diperiksa; tabel, teks, navigasi, serta latihan tetap terbaca.
- Run terarah pertama di sandbox tertahan saat penutupan server Windows; hanya PID 29968 yang sudah diverifikasi sebagai server tes port 3002 dihentikan, lalu runner keluar 0. Run final di luar sandbox menutup server normal dan keluar 0 tanpa penghentian manual. Peringatan `NO_COLOR`/`FORCE_COLOR` tidak menggagalkan tes.
- Konsep rujukan Yokubi diperiksa, atribusi ditampilkan. Tidak menguji ulang model Kokoro/Whisper besar atau layanan Supabase/Vercel live. Bantuan/audio diuji sebagai alur aplikasi, bukan validasi pelafalan. Materi belum ditinjau pengajar dan iPad/Safari fisik belum diuji.

Rincian materi dan kompatibilitas: [REVISION_08.md](REVISION_08.md). Tidak ada commit, push, atau deployment. ZIP source dibuat melalui `npm run backup:source`; progres IndexedDB browser dan video tidak termasuk.

## Revisi 0.6, 24 Oktober 2026

- `npm run deploy:check`: **41/41 unit, 36/36 E2E Chromium pada hasil produksi, TypeScript, dan build lulus**, exit 0. Log akhir: `artifacts/roadmap-validation.log`.
- Data 14 modul / 37 bab / 201 langkah diperiksa untuk ID unik, referensi modul/bab/latihan lama, opsi/jawaban, contoh pola, soal menyimak berbeda dari membaca, dan ketersediaan panduan kana/kanji lokal.
- Tes progres membuktikan jawaban salah/belum diperiksa, audio belum diputar tanpa bantuan, dan catatan kosong tidak menuntaskan langkah. Pengakuan latihan lama terbatas pada langkah yang sesuai. Cadangan lama, draf baru, dan ID arsip diterima; bentuk rusak, duplikasi, angka tidak valid, catatan terlalu panjang, serta key berbahaya ditolak.
- Browser membuka materi/kuis/menyimak/praktik pada Fondasi dan N5–N1 tetap di `#roadmap`. Pilihan sebelum diperiksa, hasil, bantuan teks, catatan, dan posisi bertahan setelah reload; bab berikutnya dapat dibuka. Ekspor memuat penyelesaian dan bantuan. Pemulihan JSON juga memperbarui catatan yang sedang terbuka.
- Kegagalan IndexedDB disimulasikan dengan `QuotaExceededError`: draf tetap dapat diedit, navigasi dilindungi, dan retry menyimpan draf terbaru. Pemeriksaan kuis yang gagal disimpan tidak menampilkan sukses sebelum transaksi ulang berhasil.
- Ruang menulis dibuka langsung dari Roadmap; batal menutup atau berganti hash mempertahankan goresan. Menyimpan tulisan tidak otomatis menganggap bab selesai. Checklist lama dan kata/jadwal review tetap utuh setelah pemulihan.
- Screenshot `artifacts/roadmap-index-390.png`, `roadmap-index-1440.png`, `roadmap-reader-390.png`, dan `roadmap-reader-1440.png` diperiksa secara visual. Overflow lulus pada lebar 320/390/768/1440 px. Regresi workbook, ungkapan, review, video, backup, dan tulisan tetap lulus.
- Konfigurasi produksi mengganti server dasar, sehingga hanya `next start` port 3002 yang dipakai. Teardown Windows masih tertahan; setelah seluruh kasus lulus, hanya PID server tes yang terverifikasi dihentikan dan runner keluar 0. Tes awal radio diperbaiki agar menunggu commit asinkron; screenshot indeks kini menunggu komponen selesai dimuat.
- Sumber Irodori/Starter dan kemampuan JLPT diperiksa ulang. Model Kokoro/Whisper besar tidak diuji ulang; tes ketiadaan suara memakai fixture daftar suara kosong. Tidak mengklaim validasi pelafalan, penguasaan level, layanan cloud live, atau Safari/iPad fisik. Detail: [REVISION_06.md](REVISION_06.md). Tidak ada commit/push/deployment.

## Revisi 0.5, 22 Oktober 2026

- `npm run deploy:check`: TypeScript, persiapan aset bacaan, **36/36 tes unit**, build produksi, dan **29/29 E2E Chromium pada hasil produksi** lulus (exit 0).
- Tes baru memuat katalog dengan kunci diubah dan kelompok soal diurutkan ulang setelah draf tersimpan. Draf pulih pada bagian yang sama dan dinilai memakai salinan kunci awal; skor riwayat tetap tersedia setelah reload.
- Fixture progres 0.4 memverifikasi checklist lama, ungkapan tersimpan, jadwal review, dan jawaban/waktu mulai workbook tetap utuh. Draf tanpa versi hanya dilekatkan ke edisi saat ini setelah tindakan pengguna di UI.
- Validator snapshot diuji untuk seluruh 10 workbook, termasuk nomor soal pecahan menyimak, serta penolakan kunci di luar rentang, duplikasi kelompok, URL tidak aman, jumlah soal tidak cocok, identitas workbook berbeda, dan posisi bagian tidak dikenal. JSON lama masih diterima.
- Data IndexedDB bersarang yang tidak valid tidak menimpa database dengan progres kosong. Pilihan edisi tambahan dan tingkat tanpa workbook diuji memakai katalog fixture, bukan dengan menambah edisi fiktif ke data publik.
- Enam E2E terarah pada dev juga lulus. Di lingkungan Windows ini runner tertahan saat menutup server; setelah menghentikan hanya proses Next pengujian yang dibuat sesi ini, kedua runner selesai normal dengan exit 0. Seluruh kasus tes sudah lulus sebelum pembersihan proses.
- Screenshot `artifacts/revision5-workbook-390.png` dan `artifacts/revision5-workbook-1440.png` diperiksa secara visual; tidak ada overflow horizontal. Seluruh regresi tulisan, review, pelajaran, media, backup, dan roadmap tetap lulus.
- Tidak menguji layanan Supabase/Vercel live, konflik dua perangkat, model transkripsi nyata, atau sumber eksternal baru. Tidak ada commit/push/deployment. Detail implementasi dan audit aktivitas yang belum autosave ada pada [REVISION_05.md](REVISION_05.md).

## Persiapan update Vercel, 21 Oktober 2026

- TypeScript, persiapan 17 aset romaji, **32 tes unit**, dan build produksi lulus melalui alur `npm run deploy:check`.
- **25/25 E2E lulus pada hasil build produksi**, menggunakan `playwright.production.config.ts` dan `next start` di port 3002. Seluruh pemeriksaan browser berjalan pada hasil build, termasuk konteks sentuh yang sebelumnya memakai URL port 3000 secara langsung.
- Tes review kini menunggu konfirmasi sesi tersimpan sebelum melakukan reload, sehingga tidak berpacu dengan transaksi IndexedDB. Versi pengembangan sebelumnya tidak selalu memperlihatkan masalah urutan tes ini.
- `prebuild` menyiapkan aset romaji dan menjalankan tes unit secara otomatis. `check` memanfaatkan tahap ini agar tes unit tidak dijalankan dua kali. ZIP source menyertakan konfigurasi pengujian produksi.
- Enam gambar evaluasi yang sudah di-stage tetap dipertahankan. Belum dilakukan commit, push, atau update Vercel pada sesi persiapan ini. Identitas proyek/URL Vercel belum diperiksa melalui dashboard.

Cara memperbarui proyek yang sudah online: [UPDATE_VERCEL.md](UPDATE_VERCEL.md).

## Revisi 0.4, 21 Oktober 2026

- `npm test`: **32/32 lulus**, termasuk backup roadmap, catatan aktivitas, contoh ungkapan dalam bentuk terkonjugasi, validasi edit waktu, dan ekspor offset.
- `npm run test:e2e`: **25/25 Chromium lulus** (53,7 detik) pada server pengembangan port 3000. Seluruh alur revisi sebelumnya tetap lulus.
- `npm run typecheck`: lulus. `npm run build`: lulus, halaman utama diprarender statis.
- Fitur baru diuji dari antarmuka: checklist dan durasi bertahan setelah reload, tombol membuka N3/Membaca, romaji kamus lokal sungguhan, toggle romaji, simpan ungkapan/contoh ke review, serta kuis.
- Media diuji dengan WAV dan subtitle deterministik: koreksi tumpang tindih ditolak, batas waktu bisa diubah, sorotan muncul/hilang sesuai posisi dan jeda, serta pemutaran sungguhan 0,5× melewati batas bagian. VTT memuat offset; impor kembali tidak menerapkannya dua kali. Mengganti daftar dengan lebih sedikit cue dan mengganti media menjaga pemutar tetap dapat digunakan.
- Layout roadmap diperiksa pada lebar 320/390/768/1440 px; seluruh rute lama diperiksa oleh tes regresi. Screenshot desktop/ponsel baru pada `artifacts/revision4-roadmap-*`, `revision4-phrases-desktop.png`, dan `revision4-video-phone.png` telah dilihat.
- Sumber JLPT, Irodori, dan Marugoto yang digunakan pada roadmap/tips diperiksa ulang. Tidak mengulang pemeriksaan semua 506 tautan lama. Tidak mengulang unduhan/pengujian model Whisper/Kokoro besar dari revisi 0.3. Tes saat ini membuktikan alur dan sinkronisasi berdasarkan timestamp, bukan akurasi transkripsi atau pelafalan.

Rincian perubahan dan batas fitur: [REVISION_04.md](REVISION_04.md). Penyorotan kata demi kata, transkripsi live mikrofon, dan pengujian iPad/Safari fisik belum tersedia.

## Arsip revisi evaluasi 0.3, 20 Oktober 2026

Hasil terbaru: TypeScript, 27 tes unit, 21 tes E2E Chromium, dan build produksi lulus. Semua 506 tautan sumber merespons dengan tipe dokumen yang sesuai. Korpus, kunci workbook, dan 2.383 panduan kanji sudah disertakan. Uji model sungguhan menghasilkan transkrip Jepang dan audio lokal 24 kHz tanpa suara Jepang sistem. Rincian sumber, artefak, batas akurasi, penyimpanan, serta cara mereproduksi tersedia pada [EVALUATION_03.md](EVALUATION_03.md). Bagian-bagian berikut adalah arsip tahap sebelumnya.

## Tahap deploy dan cadangan, 20 Oktober 2026

- `npm run check`: TypeScript lulus, 18 tes unit lulus, build produksi Next.js berhasil tanpa konfigurasi Supabase/OpenAI.
- `npm run test:e2e`: 16 tes Chromium lulus, termasuk impor JSON, pembatalan sebelum mengganti data, pemulihan setelah reload, penolakan data rusak, dan mode cloud belum dikonfigurasi.
- `npm run backup:source`: ZIP source dibuat dengan allowlist, tidak memasukkan `.env.local`, dependency, build, atau data IndexedDB browser.
- Vercel: konfigurasi framework, Node 22.x, install/build, pengecualian CLI, dan panduan deploy tersedia. Belum ada deployment live karena akses akun/repository belum diberikan.
- Supabase: SDK browser dimuat terpisah saat Pengaturan dibuka; Auth dan snapshot manual disiapkan bersama SQL RLS/revision check. Database nyata, dua akun, dan koneksi desktop/iPad **belum diuji**, karena proyek/kredensial belum diberikan. Tes lokal tidak membuktikan RLS live.
- Status source dan langkah melanjutkan tercatat pada `HANDOFF.md`; checklist lengkap pada `docs/DEPLOYMENT.md`.

## Revisi 0.2, 20 Oktober 2026

TypeScript, tes unit, E2E Chromium, serta build produksi dijalankan ulang. Detail riset, batas pemeriksaan tulisan, pasangan kontras, dan artefak screenshot dicatat pada [revisi 0.2](REVISION_02.md). Bagian v0.1 di bawah merupakan arsip, bukan deskripsi mesin koreksi atau desain saat ini.

Hasil akhir revisi: 15 tes unit dan 14 tes E2E lulus, TypeScript lulus, build produksi berhasil.

Perubahan verifikasi mencakup salah bentuk dengan jumlah sama, arah terbalik, urutan tertukar, buku tulis multikotak yang tetap utuh setelah reload, input tanpa panduan, keyboard, reduced motion, dan layout hingga 320 px. Pengujian memakai server pengembangan yang tetap tersedia pada port 3000; build produksi juga diverifikasi terpisah. Belum diuji pada Safari/Apple Pencil fisik.

## Arsip prototipe v0.1

Tanggal: 20 Oktober 2026. Lingkungan: Windows, Node.js 22.18.0, Next.js 16.4.2, dan Chromium dari Playwright. Pengujian akhir browser menggunakan hasil build produksi yang dijalankan dengan `npm start`.

## Hasil pemeriksaan

| Pemeriksaan | Hasil |
| --- | --- |
| TypeScript melalui `npm run typecheck` | Lulus |
| Build produksi melalui `npm run build` | Lulus; halaman utama diprarender statis |
| Tes logika melalui `npm test` | 7 lulus |
| Tes browser melalui `npm run test:e2e` | 8 lulus |

## Logika dan data yang diperiksa

- Pengguna baru memulai dengan progres kosong.
- Pengelompokan tanggal harian mengikuti batas hari Asia/Jakarta.
- ID aktivitas yang sama tidak dihitung dua kali.
- Jadwal review membedakan lupa, sulit, dan ingat; hanya kata tersimpan yang jatuh tempo masuk antrean.
- Semua kana yang ditampilkan aplikasi memiliki berkas data goresan yang tersedia.
- Bentuk SVG yang terpecah menjadi beberapa bagian tetap dihitung sebagai satu goresan. Kasus あ diuji memiliki tiga goresan walaupun sumbernya memakai empat outline.

Sumber AnimCJK dipatok ke commit `3e1253b341cc7be14c3540bb3c045e6163557777`. Sebanyak 177 SVG asli, hasil ekstraksi, pemberitahuan lisensi, dan manifest disimpan pada proyek.

## Alur browser yang diperiksa

1. Buka detail kana, gambar pada canvas, batalkan penutupan ketika tulisan belum disimpan, ubah ukuran layar, periksa jumlah goresan, simpan, reload, lalu buka ulang tulisan.
2. Simpan kosakata dari Hari ini, buka jawabannya pada Review, beri penilaian ingat, dan verifikasi kartu dijadwalkan keluar dari antrean saat ini.
3. Jawab latihan tata bahasa dengan salah, coba lagi dengan benar, tunggu konfirmasi penyelesaian, dan verifikasi hasil tetap ada setelah reload.
4. Tambah kosakata pribadi, simpan nama panggilan, picu unduhan cadangan JSON, dan verifikasi nama tampil pada Hari ini.
5. Periksa lima halaman pada viewport 390×844, 768×1024, dan 1024×768 tanpa overflow horizontal.
6. Buat dan simpan goresan melalui input sentuhan yang diemulasikan pada layar ponsel.
7. Simulasikan IndexedDB yang tidak tersedia; aplikasi menampilkan pesan kegagalan dan tidak mengaku kata berhasil disimpan.
8. Ambil screenshot desktop/ponsel; periksa penutupan panel dengan Escape dan pengembalian fokus ke karakter asal.

## Pemeriksaan visual

Screenshot lokal yang dihasilkan pengujian:

- `artifacts/today-desktop.png`
- `artifacts/today-phone.png`
- `artifacts/kana-guide-desktop.png`
- `artifacts/writing-desktop.png`

Tampilan desktop, ponsel, panel detail huruf, dan ruang menulis ditinjau secara visual selama implementasi. Perbaikan mencakup keterbacaan teks, susunan hero ponsel, panah arah yang lebih jelas, dan ukuran kontrol sentuh. Screenshot tidak disimpan ke Git secara default dan dapat dibuat ulang dengan tes E2E.

Keputusan visual mengikuti fungsi: kisi digunakan pada panduan dan canvas untuk membantu posisi tulisan, warna hijau menandai tindakan serta progres, dan bentuk kana menjadi materi belajar yang tampil langsung. Statistik pada halaman awal berasal dari data pengguna; kondisi awal menampilkan nol.

## Batas verifikasi

- Pengujian memakai Chromium. Safari, iPad asli, dan Apple Pencil belum diuji langsung.
- Sentuhan yang diemulasikan belum membuktikan palm rejection, tekanan pena, atau kenyamanan menulis pada perangkat pengguna.
- Audio bergantung pada tersedianya suara Jepang di perangkat. Kualitas dan ketersediaan suara belum diverifikasi lintas perangkat.
- Cek tulisan saat ini hanya membandingkan jumlah goresan; bentuk, arah, dan ketepatan karakter belum dinilai otomatis.
- Data tersimpan pada satu browser melalui IndexedDB; akun serta sinkronisasi antarperangkat belum tersedia.
- Unduhan cadangan sudah tersedia; antarmuka pemulihan JSON belum dibuat.
- Pemutar video, transkripsi, tutor AI, PR, penyesuaian materi, dan offline dengan service worker belum diimplementasikan.
- Build berhasil tidak menjadi ukuran hasil belajar atau jaminan performa pada semua perangkat.

## Iterasi berikutnya

Minta pengguna mencoba satu sesi di iPad, khususnya alur pilih huruf → lihat panduan → tulis → simpan → buka kembali. Gunakan umpan balik tersebut untuk memperbaiki interaksi sebelum memperluas penyimpanan akun dan pembelajaran dari video.

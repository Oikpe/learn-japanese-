export function SourceCredits() {
  return (
    <div className="credits-content">
      <p>LearnJapanese adalah prototipe belajar pribadi. Data otomatis tersimpan di browser. Cadangan JSON dan akun Supabase opsional tersedia melalui Pengaturan; cloud masih simpan/muat manual, bukan autosync. Tutor AI belum diaktifkan.</p>
      <h3>Korpus N5–N1</h3>
      <p>7.811 kosakata, 2.383 kanji, dan 526 pola tata bahasa dari <a href="https://github.com/evanclan/OpenJLPT" target="_blank" rel="noreferrer">OpenJLPT</a>, commit <code>0d1d341</code>, CC BY-SA 4.0. Sumber hulunya adalah JMdict dan KANJIDIC2 (EDRDG), daftar JLPT Jonathan Waller, serta Tatoeba. Tingkat adalah perkiraan komunitas; tidak ada daftar kosakata resmi N5–N1 yang diklaim lengkap. Definisi dan catatan impor tetap dalam bahasa Inggris.</p>
      <div className="credits-links"><a href="/data/curriculum/NOTICE.md" target="_blank" rel="noreferrer">Atribusi seluruh sumber</a><a href="/data/curriculum/LICENSE" target="_blank" rel="noreferrer">Lisensi korpus</a><a href="/data/curriculum/manifest.json" target="_blank" rel="noreferrer">Versi, sumber & checksum</a><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></div>
      <p>Kalimat Tatoeba memakai CC BY 2.0 FR. Setiap contoh yang berasal dari Tatoeba menautkan ID kalimat beserta para kontributornya. JSON turunan tersedia pada <code>/data/curriculum/</code> dengan ketentuan lisensi sumber masing-masing.</p>
      <h3>Latihan & dokumen penerbit</h3>
      <p>25 teks konteks asli dengan 75 variasi membaca, menyimak, dan tata bahasa berbahasa Indonesia, ditambah lima materi pengantar. Latihan ini belum ditinjau pengajar. Workbook resmi JLPT 2012/2018, J.TEST, JFT-Basic, dan Irodori ditautkan ke penerbit. 1.001 kunci numerik untuk 10 workbook diekstrak dari PDF resmi; skor aplikasi adalah jumlah benar, bukan skor berskala JLPT. Berkas ujian dan rekaman tidak disalin ke paket publik aplikasi.</p>
      <h3>Pembacaan tulisan tangan</h3>
      <p>Pengenal lokal menggunakan Kanji Canvas karya Dominik Klein dan Seth Clydesdale, termasuk pola kanji dan contoh tulisan kana. <a href="https://github.com/asdfjkl/kanjicanvas" target="_blank" rel="noreferrer">Kode dan sampel asal</a> · <a href="/vendor/kanjicanvas/LICENSE.txt" target="_blank" rel="noreferrer">Lisensi MIT</a></p>
      <h3>Audio & transkripsi lokal</h3>
      <p>Audio sintetis memakai suara Jepang perangkat atau Kokoro-82M melalui kokoro-js-jp dan Open JTalk. Model suara dan kamus diunduh saat pengguna memilih persiapan audio lokal. Transkripsi video memakai Whisper Tiny/Base melalui Transformers.js; hasil dan batas waktu dapat dikoreksi. Saat memakai mesin lokal, teks dan video diproses di browser. Model diambil dari Hugging Face dan aset fonetik dari jsDelivr.</p>
      <div className="credits-links"><a href="https://github.com/nerosui/kokoro-js-jp" target="_blank" rel="noreferrer">Kokoro JS JP · Apache 2.0</a><a href="https://huggingface.co/hexgrad/Kokoro-82M" target="_blank" rel="noreferrer">Model Kokoro</a><a href="https://github.com/huggingface/transformers.js" target="_blank" rel="noreferrer">Transformers.js</a><a href="https://huggingface.co/openai/whisper-base" target="_blank" rel="noreferrer">Whisper Base · MIT</a></div>
      <h3>Roadmap, ungkapan, dan romaji</h3>
      <p>Enam tahap roadmap dan 48 ungkapan dengan contoh Indonesia merupakan materi asli aplikasi. Pendekatan komunikasi merujuk Irodori, Marugoto, dan gambaran kemampuan JLPT; label tingkat ungkapan adalah saran urutan belajar. Checklist adalah penilaian diri. Materi belum ditinjau pengajar.</p>
      <p>Romaji otomatis menggunakan Kuromoji.js (Apache 2.0), kamus teknis IPADIC dengan pemberitahuan NAIST/ICOT, dan WanaKana (MIT). Kamus ini membantu menganalisis bacaan, bukan korpus soal tambahan. Nama dan bacaan ambigu dapat keliru. Whisper saat ini memberikan waktu per potongan ucapan, belum penyorotan kata.</p>
      <div className="credits-links"><a href="/vendor/readings/KUROMOJI-LICENSE.txt">Lisensi Kuromoji</a><a href="/vendor/readings/IPADIC-NOTICE.md">Pemberitahuan kamus IPADIC</a><a href="/vendor/readings/WANAKANA-LICENSE.txt">Lisensi WanaKana</a><a href="/vendor/readings/manifest.json">Versi aset romaji</a></div>
      <h3>Panduan kana</h3>
      <p>Data dari <a href="https://github.com/parsimonhi/animCJK" target="_blank" rel="noreferrer">AnimCJK</a>, © FM-SH, commit <code>3e1253b</code>. SVG kana digunakan dengan opsi LGPL versi 3 atau lebih baru. Bentuk dan jalur diekstrak menjadi JSON; nomor, panah, dan tampilan latihan ditambahkan aplikasi.</p>
      <div className="credits-links"><a href="/licenses/animcjk/COPYING.txt" target="_blank" rel="noreferrer">Pemberitahuan sumber</a><a href="/licenses/animcjk/LGPL.txt" target="_blank" rel="noreferrer">Lisensi LGPL</a><a href="/data/kana/manifest.json" target="_blank" rel="noreferrer">Daftar aset kana</a></div>
      <p>SVG asli tersedia pada <code>/data/kana/source/[kode Unicode desimal].svg</code>.</p>
      <h3>Panduan kanji</h3>
      <p>2.383 karakter dari <a href="https://github.com/KanjiVG/kanjivg" target="_blank" rel="noreferrer">KanjiVG</a>, © Ulrich Apel, commit <code>70a0b7a</code>, berlisensi CC BY-SA 3.0. Jalur diekstrak ke JSON; nomor, panah, dan animasi dirender oleh aplikasi. Data turunan tetap tersedia dengan lisensi yang sama.</p>
      <div className="credits-links"><a href="/licenses/kanjivg/COPYING.txt" target="_blank" rel="noreferrer">Lisensi KanjiVG</a><a href="/data/kanji/manifest.json" target="_blank" rel="noreferrer">Daftar aset kanji</a><a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a></div>
      <p>SVG asli tersedia pada <code>/data/kanji/source/[kode Unicode heksadesimal 5 digit].svg</code>.</p>
      <h3>Gambar & materi</h3>
      <p>Ilustrasi kedai dibuat dengan alat imagegen untuk konteks latihan, bukan foto tempat nyata. Penjelasan kalimat dan latihan ditulis untuk prototipe; belum ditinjau pengajar bahasa Jepang.</p>
      <h3>Batas pemeriksaan tulisan</h3>
      <p>Pemeriksaan lokal membandingkan bentuk jalur, panjang, arah, urutan, serta titik mulai dan akhir dengan satu contoh. Ini bukan OCR dan belum memvalidasi kualitas tome, hane, harai, atau semua variasi tulisan tangan. Karakter tanpa panduan tetap bisa ditulis dan disimpan, tetapi tidak dinilai otomatis.</p>
      <h3>Berikutnya</h3>
      <p>Peninjauan pengajar, perluasan pembahasan Indonesia, kalibrasi tulisan dengan contoh nyata, pengujian iPad fisik, sinkronisasi video lintas perangkat, serta pembaruan materi terjadwal.</p>
    </div>
  );
}

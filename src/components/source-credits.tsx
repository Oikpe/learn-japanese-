export function SourceCredits() {
  return (
    <div className="credits-content">
      <p>LearnJapanese adalah prototipe belajar pribadi. Data otomatis tersimpan di browser. Cadangan JSON dan akun Supabase opsional tersedia melalui Pengaturan; cloud masih simpan/muat manual, bukan autosync. Tutor AI belum diaktifkan.</p>
      <h3>Panduan kana</h3>
      <p>Data dari <a href="https://github.com/parsimonhi/animCJK" target="_blank" rel="noreferrer">AnimCJK</a>, © FM-SH, commit <code>3e1253b</code>. SVG kana digunakan dengan opsi LGPL versi 3 atau lebih baru. Bentuk dan jalur diekstrak menjadi JSON; nomor, panah, dan tampilan latihan ditambahkan aplikasi.</p>
      <div className="credits-links"><a href="/licenses/animcjk/COPYING.txt" target="_blank" rel="noreferrer">Pemberitahuan sumber</a><a href="/licenses/animcjk/LGPL.txt" target="_blank" rel="noreferrer">Lisensi LGPL</a><a href="/data/kana/manifest.json" target="_blank" rel="noreferrer">Daftar aset kana</a></div>
      <p>SVG asli tersedia pada <code>/data/kana/source/[kode Unicode desimal].svg</code>.</p>
      <h3>Panduan kanji</h3>
      <p>36 karakter dari <a href="https://github.com/KanjiVG/kanjivg" target="_blank" rel="noreferrer">KanjiVG</a>, © Ulrich Apel, commit <code>70a0b7a</code>, berlisensi CC BY-SA 3.0. Jalur diekstrak ke JSON; nomor, panah, dan animasi dirender oleh aplikasi. Data turunan tetap tersedia dengan lisensi yang sama.</p>
      <div className="credits-links"><a href="/licenses/kanjivg/COPYING.txt" target="_blank" rel="noreferrer">Lisensi KanjiVG</a><a href="/data/kanji/manifest.json" target="_blank" rel="noreferrer">Daftar aset kanji</a><a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a></div>
      <p>SVG asli tersedia pada <code>/data/kanji/source/[kode Unicode heksadesimal 5 digit].svg</code>.</p>
      <h3>Gambar & materi</h3>
      <p>Ilustrasi kedai dibuat dengan alat imagegen untuk konteks latihan, bukan foto tempat nyata. Penjelasan kalimat dan latihan ditulis untuk prototipe; belum ditinjau pengajar bahasa Jepang.</p>
      <h3>Batas pemeriksaan tulisan</h3>
      <p>Pemeriksaan lokal membandingkan bentuk jalur, panjang, arah, urutan, serta titik mulai dan akhir dengan satu contoh. Ini bukan OCR dan belum memvalidasi kualitas tome, hane, harai, atau semua variasi tulisan tangan. Karakter tanpa panduan tetap bisa ditulis dan disimpan, tetapi tidak dinilai otomatis.</p>
      <h3>Berikutnya</h3>
      <p>Kalibrasi tulisan dengan contoh nyata, pengujian Apple Pencil di iPad, video dan transkrip interaktif, tutor dua arah, PR, serta pembaruan materi terjadwal.</p>
    </div>
  );
}

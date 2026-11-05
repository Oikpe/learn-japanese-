# Deploy Vercel + Supabase opsional

**Untuk memperbarui website yang sudah online**, ikuti [UPDATE_VERCEL.md](UPDATE_VERCEL.md). Proyek lokal sudah memiliki remote GitHub `Oikpe/learn-japanese-` pada branch `main`; gunakan proyek Vercel lama dan kirim source terbaru melalui commit/push atau CLI.

## Jalur paling cepat

1. Simpan cadangan progres dari aplikasi lokal: Pengaturan → Unduh cadangan JSON. Data localhost tidak otomatis ikut pindah ke domain Vercel.
2. Jalankan `npm run backup:source`, ekstrak ZIP terbaru dari `backups/` ke folder baru, lalu unggah **isi hasil ekstraksi** ke repository GitHub **private**. Unggah source, bukan berkas ZIP. `package.json` harus berada pada root repository. Cara ini mengecualikan `.env.local`, `node_modules`, `.next`, `.vercel`, dan backup dari upload. Alternatifnya gunakan Git lokal dengan `.gitignore` yang tersedia.
3. Pada Vercel pilih Add New → Project → Import repository tersebut. Root Directory adalah folder berisi `package.json`. Framework: Next.js. Node.js: 22.x. Build: `npm run build`. Install: `npm ci`. Output Directory: bawaan framework, jangan diisi `out`.
4. Deploy. Database dan OpenAI key tidak wajib untuk menjalankan mode lokal.
5. Buka URL HTTPS yang dikembalikan Vercel. Pengaturan → Pulihkan cadangan JSON untuk membawa progres localhost.
6. Lakukan tes asap di bagian bawah sebelum memakai sebagai versi utama.

Source sudah memiliki `vercel.json`, lockfile, dan batas versi Node. Git remote sudah tersedia. Identitas proyek Vercel tidak disimpan pada `vercel.json`; periksa koneksi repository/branch pada proyek Vercel yang digunakan.

## Supabase

Vercel meng-host aplikasi, bukan otomatis menyimpan progres. Tanpa Supabase, progres tetap tersimpan di IndexedDB masing-masing browser/domain. Untuk membawa data lintas perangkat, gunakan cadangan JSON atau fitur akun cloud setelah dikonfigurasi.

### Mengaktifkan cadangan akun

1. Buat proyek Supabase pada akun sendiri. Simpan database password di password manager, bukan source aplikasi.
2. Buka SQL Editor, jalankan **sekali** isi `supabase/migrations/202610200001_learning_backups.sql`. Migrasi membuat tabel privat per user dan fungsi penyimpanan dengan pemeriksaan revisi.
3. Pada Authentication → Providers/Sign In, aktifkan Email + Password. Nonaktifkan pendaftaran pengguna baru/public signups untuk aplikasi pribadi. Buat pengguna sendiri dari Authentication → Users → Add user, isi email dan password kuat. Sesuaikan label menu bila dashboard berubah. Aplikasi tidak menyediakan pendaftaran atau reset password publik; pengelolaan akun dilakukan di dashboard.
4. Ambil Project URL serta **publishable key** (`sb_publishable_...`) dari pengaturan proyek. Legacy anon key juga dapat dipakai. Jangan memakai secret/service-role key atau database password.
5. Vercel → Project Settings → Environment Variables, isi kedua variabel ini untuk Production. Untuk Preview, sebaiknya gunakan proyek Supabase terpisah agar data produksi tidak tertimpa saat pengujian:

```text
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

6. Redeploy setelah mengubah variabel `NEXT_PUBLIC_`, karena nilainya dimasukkan saat build. Untuk localhost, isi `.env.local` lalu restart `npm run dev`. Kedua nilai harus diisi bersama atau dikosongkan bersama. Build menolak key dengan format secret/service-role yang diketahui.
7. Buka Pengaturan → Akun & cadangan cloud → masuk memakai pengguna yang dibuat tadi. Progres tidak diunggah otomatis hanya karena login.
8. Pada perangkat sumber, pilih **Simpan progres ke akun** dan konfirmasi. Pada perangkat tujuan, masuk ke akun sama dan pilih **Muat progres dari akun**. Unduh cadangan lokal dahulu sebelum memuat.

### Perilaku dan batas

- Penyimpanan otomatis tetap lokal. Cloud berupa **snapshot manual**, belum autosync/realtime. Setelah latihan berikutnya, tekan simpan ke akun lagi.
- Muat akun/JSON mengganti seluruh progres lokal, bukan menggabungkannya. Dialog konfirmasi selalu ditampilkan. Data lama satu huruf tetap didukung.
- Setiap akun hanya membaca/menulis baris miliknya melalui Auth + RLS. Fungsi penyimpanan menolak revisi usang jika perangkat lain lebih dulu menyimpan.
- Bila terjadi konflik, unduh backup lokal, tutup/buka Pengaturan, lalu muat data akun sebelum melanjutkan. Jangan menganggap dua perangkat digabung otomatis.
- Ukuran snapshot dibatasi 8 MB. JSON divalidasi sebelum dipulihkan. Untuk riwayat tinta yang besar, tahap selanjutnya perlu memisahkan attempt ke tabel/object storage; jangan menaikkan batas tanpa mengukur.
- Keluar akun tidak menghapus data IndexedDB pada perangkat. Gunakan perangkat pribadi; tidak ada klaim semua cache lokal dihapus saat logout.
- UI/materi aplikasi dapat diakses publik bila URL Vercel publik. **Privatnya progres tidak sama dengan seluruh website privat.** Gunakan Deployment Protection yang tersedia pada akun Vercel jika ingin membatasi akses website juga.
- Password akun digunakan oleh SDK Supabase untuk login, tidak disimpan aplikasi dalam source atau database progres. Sesi dikelola SDK di browser.

Jangan menaruh database password atau service-role key pada browser. `OPENAI_API_KEY` tetap variabel server untuk fitur mendatang dan tidak diperlukan sekarang. Jangan menambahkan awalan `NEXT_PUBLIC_` untuk OpenAI key.

### Uji keamanan setelah konfigurasi

Belum ada proyek/kredensial Supabase yang diberikan pada sesi implementasi ini, jadi SQL, login cloud, dan RLS **belum diuji pada database nyata**. Sebelum mengandalkannya:

1. Pastikan pengguna tanpa login tidak bisa membaca `learning_backups`.
2. Buat dua pengguna uji. Simpan data berbeda; pastikan akun B tidak dapat membaca/mengubah `user_id` akun A, termasuk permintaan API langsung.
3. Buka akun sama di dua browser. Simpan dari browser pertama; penyimpanan dengan revisi lama dari browser kedua harus ditolak.
4. Putuskan jaringan sebelum menyimpan cloud. UI harus menyatakan gagal dan progres lokal tetap ada.
5. Simpan dan muat lintas desktop/iPad. Periksa tinta, kosakata, review, serta preferensi, bukan hanya jumlah aktivitas.

## Tes asap

- Buka domain produksi di desktop dan iPad, tidak hanya Preview Deployment.
- Pilih huruf → tulis → simpan → reload → buka ulang.
- Praktik → pilih kalimat → isi dua kotak → simpan → reload.
- Simpan kosakata → Review → tampilkan jawaban → nilai ingatan.
- Unduh backup → pulihkan pada browser/domain lain → pastikan tinta serta kosakata terbaca.
- Bila akun cloud diaktifkan, uji akun yang sama pada kedua perangkat dan pastikan akun lain tidak dapat membaca progresnya.

## Kelanjutan

Jalankan `npm run deploy:check` sebelum deploy agar TypeScript, unit, build, dan seluruh tes browser berjalan pada hasil produksi. Buat cadangan source dengan `npm run backup:source`. Baca `HANDOFF.md` sebelum melanjutkan pekerjaan.

Alternatif deploy tanpa Git integration: pasang/jalankan Vercel CLI melalui `npx vercel`, masuk ke akun sendiri, tautkan proyek yang benar, lalu `npx vercel --prod`. Jangan mengetik token rahasia sebagai argumen command yang tersimpan dalam history. `vercel.json` tidak berisi identitas akun atau credential.

Dokumentasi primer: [Next.js di Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [environment variables Vercel](https://vercel.com/docs/environment-variables), [Supabase JavaScript](https://supabase.com/docs/reference/javascript/initializing), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

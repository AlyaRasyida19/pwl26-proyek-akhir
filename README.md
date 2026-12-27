# SIPRA

SIPRA (Sistem Informasi Peminjaman Barang Laboratorium) adalah aplikasi web untuk mempermudah peminjaman dan pengembalian barang laboratorium secara online, sehingga prosesnya lebih teratur, mudah dikelola, dan tidak perlu dicatat secara manual.

Aplikasi ini memiliki dua role:

- **Peminjam** (mahasiswa dan dosen): melihat barang, mengajukan peminjaman satu atau beberapa barang sekaligus, memantau status, dan mengajukan pengembalian.
- **Admin**: mengelola kategori, barang, dan pengguna, memproses pengajuan, serta memeriksa barang yang dikembalikan.

## Anggota

- Alya Rasyida Putri (F1D02410002), bagian Admin
- Mustafida (F1D02410126), bagian Peminjam

## Link aplikasi

- Front end: https://pwl26-proyek-akhir-ten.vercel.app
- API: https://pwl26-proyek-akhir-production-a527372d.up.railway.app

## Cara menjalankan

Kebutuhan: Node.js 22 atau lebih baru dan MySQL yang sudah berjalan.

### 1. Backend

Buka terminal di folder `backend`.

1. Salin `.env.example` menjadi `.env`, lalu isi password MySQL dan `JWT_SECRET`.
2. `npm install`
3. `npm run setup` untuk membuat tabel (migrasi Prisma) dan mengisi data awal.
4. `npm run dev`

API berjalan di http://localhost:3000.

### 2. Front end

Buka terminal kedua di folder `frontend`.

1. `npm install`
2. `npm run dev`

Aplikasi berjalan di http://localhost:5173. File `.env` hanya diperlukan jika alamat API bukan http://localhost:3000.

## Contoh akun

- **Admin**
  - Email: `admin@sipra.com`
  - Password: `admin123`
- **Peminjam**
  - Email: `peminjam@sipra.com`
  - Password: `peminjam123`

## Alur status peminjaman

`MENUNGGU` → `DISETUJUI` (stok berkurang) → `DIPINJAM` (barang diserahkan) → `MENUNGGU_PENGEMBALIAN` → `SELESAI` (barang baik kembali ke stok). Pengajuan yang ditolak berstatus `DITOLAK`.

## Daftar endpoint

**Umum (tanpa login)**

- `POST /auth/register`: daftar akun peminjam
- `POST /auth/login`: masuk dan mendapat token

**Semua pengguna yang sudah login**

- `GET /auth/saya`: data pengguna yang sedang masuk
- `GET /dashboard`: ringkasan sesuai role
- `GET /categories`: daftar kategori
- `GET /items`: daftar barang
- `GET /borrowings/:id`: rincian peminjaman, hanya untuk pemiliknya dan admin

**Peminjam**

- `POST /borrowings`: mengajukan peminjaman
- `GET /borrowings/saya`: riwayat peminjaman sendiri
- `PATCH /borrowings/:id/ajukan-pengembalian`: mengajukan pengembalian

**Admin: kategori dan barang**

- `POST /categories`: tambah kategori
- `PUT /categories/:id`: ubah kategori
- `DELETE /categories/:id`: hapus kategori
- `POST /items`: tambah barang
- `PUT /items/:id`: ubah barang
- `DELETE /items/:id`: hapus barang

**Admin: peminjaman dan pengembalian**

- `GET /borrowings`: semua peminjaman
- `PATCH /borrowings/:id/setujui`: menyetujui, stok berkurang
- `PATCH /borrowings/:id/tolak`: menolak dengan alasan
- `PATCH /borrowings/:id/serahkan`: mencatat barang sudah diserahkan
- `GET /returns`: riwayat pengembalian
- `POST /returns`: konfirmasi pengembalian, stok bertambah

**Admin: pengguna**

- `GET /users`: daftar pengguna
- `PATCH /users/:id/role`: mengubah role
- `DELETE /users/:id`: hapus pengguna yang belum pernah meminjam

## Pengujian

- Unit dan keamanan: `npm test` di folder `backend`, setelah `npm run setup`.
- End-to-end: jalankan backend dan front end, lalu `npx playwright install chromium` dan `npm run test:e2e` di folder `frontend`. Pengujian ini menambah data uji ke database.
- Pipeline CI ada di `.github/workflows/ci.yml`.

## Pembagian tugas

**Alya Rasyida Putri (Admin)**

- Halaman: Dashboard Admin, Kelola Kategori, Kelola Barang, Kelola Pengajuan, Kelola Pengembalian, dan Kelola Pengguna
- Endpoint: `/categories`, `/items`, `/returns`, `/users`, serta `/borrowings` untuk melihat semua, menyetujui, menolak, dan menyerahkan
- Transaksi: persetujuan pengajuan dan konfirmasi pengembalian
- Pengujian: uji keamanan (`keamanan.test.js`)

**Mustafida (Peminjam)**

- Halaman: Beranda, Registrasi, Login, Dashboard Peminjam, Daftar Barang, Form Peminjaman, Riwayat Peminjaman, dan Rincian Peminjaman
- Endpoint: `/auth`, `/dashboard`, serta `/borrowings` untuk mengajukan, melihat riwayat dan rincian, dan mengajukan pengembalian
- Transaksi: penyimpanan pengajuan beserta rincian barangnya
- Pengujian: uji unit (`unit.test.js`)

**Dikerjakan bersama**

- Rancangan database, komponen, router, tampilan (CSS), pengujian end-to-end, rilis, dan laporan

## Deklarasi penggunaan AI

Proyek ini dikerjakan dengan bantuan AI pada bagian berikut:

- Backend: melanjutkan kode awal kami (login, role, kategori, dan barang) dengan fitur peminjaman, pengembalian, pengguna, dan dashboard
- Front end: membantu menyusun kode kami halaman, dan memperbaiki tampilan
- Pengujian: membuat pengujian unit, keamanan, end-to-end, dan pipeline CI
- Dokumentasi: membantu merapikan README dan laporan

Hasil AI diperiksa dengan menjalankan aplikasi di laptop sendiri dan mencoba halamannya secara langsung.

- Alat yang dipakai: Claude.


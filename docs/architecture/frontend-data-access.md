# Akses data frontend

## Kondisi saat ini

Pemilihan adapter dilakukan terpusat melalui `src/lib/data-provider.ts`. Mode `mock` memilih
repository lokal. Mode `api` memilih adapter API, tetapi kontrak operasi perjalanan, CMS, Booking,
Payment, Media, dan Finance belum tersedia sehingga adapter terkait belum dapat melayani operasi.

Repository destinasi dan paket publik pada mode mock saat ini mengembalikan daftar kosong. Fixture
riset di `src/features/destinations/destination-fixtures.ts` belum merupakan katalog resmi NUN dan
tidak ditampilkan sebagai produk aktif, jadwal, kuota, atau harga penawaran. Jangan mengaktifkan
data tersebut untuk tampilan publik tanpa konfirmasi konten dari NUN.

Editor hero beranda pada `/dashboard/content` dan komponen hero publik memakai repository mock
konten yang sama. CMS paket pada `/dashboard/packages` dan katalog/detail paket publik juga berbagi
repository paket mock yang menyimpan draft, status publikasi, dan status aktif di `localStorage`
browser. Perubahan hanya terlihat pada browser tersebut dan bukan persistence server. Adapter API
CMS konten/paket gagal tertutup sampai operasi dan DTO tersedia.

Team dan blog memiliki model serta adapter lokal, tetapi profil team contoh dan artikel editorial
belum dapat diperlakukan sebagai data operasional atau konten publik yang disahkan. Dashboard masih
menggunakan baris sintetis. `/admin` membuat sesi mock di localStorage agar route dashboard dapat
ditinjau setelah tombol masuk pratinjau digunakan. Guard ini hanya untuk UX lokal, bukan
autentikasi/otorisasi, dan tidak melindungi data server.

## Batas domain dan UI

- Route dan komponen UI tidak mengimpor array fixture untuk akses domain utama.
- DTO transport tidak diteruskan langsung ke komponen. Tambahkan mapper setelah kontrak OpenAPI
  tersedia.
- `TripType` (`OPEN | PRIVATE`) dan `TripExperience` (`CAMPING | ONE_DAY_TRIP`) merupakan dimensi
  yang berbeda.
- Katalog publik hanya menampilkan data yang telah dikonfirmasi dan dipublikasikan.
- Booking publik belum menyimpan data dan belum membuat reservasi. Tidak ada unggahan foto KTP.
- Pilihan pembayaran, perhitungan, verifikasi, alokasi peserta, dan refund harus mengikuti
  kontrak Backend V1; frontend tidak menjadi sumber kebenaran transaksi.

## Batas backend yang sudah diperiksa

Repository backend lokal memakai NestJS modular monolith, MySQL, Prisma, dan prefix `/api/v1`.
Implementasi yang tersedia hanya `GET /api/v1/health`, database shared infrastructure, serta
persistence `User`, `AuthSession`, dan `AuthEvent`. Belum ada endpoint atau DTO untuk katalog,
CMS, jadwal, Booking, Payment, Refund, Media, Finance, atau authorization.

Branch dokumentasi `docs/docs-first-foundation` dan PR #81 tidak tersedia di refs lokal. URL GitHub
yang dirujuk pada permintaan tidak dapat diakses dari lingkungan ini. Karena itu, isi branch tersebut
belum dibandingkan dan tidak boleh diasumsikan telah digabung ke `main`.

## Langkah integrasi

1. Ambil OpenAPI aktual dan dokumen sumber dari branch keputusan resmi.
2. Cocokkan DTO, operasi, autentikasi, permission, pagination, status, dan error envelope.
3. Tambahkan mapper DTO ke model UI dan implementasi adapter untuk operasi yang benar-benar tersedia.
4. Pertahankan mode mock hanya untuk alur lokal yang diberi penanda; data mock tidak boleh dianggap
   sebagai transaksi produksi.
5. Perluas repository konten bersama ke halaman dan katalog setelah kontrak CMS/publikasi tersedia;
   editor hero lokal bukan pengganti persistence atau otorisasi server.
6. Tambahkan pengujian perubahan CMS, lifecycle Booking, alokasi Payment, Refund, dan akses media
   ketika kontrak backend dan fondasi pengujian tersedia.

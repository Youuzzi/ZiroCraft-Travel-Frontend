# Kerangka Dashboard

## Rute dan akses

- Workspace tersedia pada `/dashboard` dalam aplikasi Next.js yang sama dengan website publik.
- Halaman `/admin` menyediakan pintu masuk sesi pratinjau lokal.
- Sesi mock disimpan pada `localStorage` browser dan hanya menjadi guard pengalaman pengguna.
- Mekanisme tersebut bukan autentikasi, session aman, atau kontrol akses produksi. Otorisasi backend
  tetap wajib untuk setiap sumber data dan mutasi yang dilindungi.

## Tata letak

Kerangka dashboard menyediakan navigasi workspace responsif, area akun pratinjau, dan wadah konten.
Halaman fitur berada di bawah rute dashboard dan dipisahkan menjadi komponen domain saat kebutuhan
bertambah.

## Integritas data

Ringkasan memakai metrik pratinjau yang diberi label, bukan angka operasional. Katalog paket,
destinasi, dan tim memakai repository yang sama dengan provider publik. Baris booking dan pelanggan
hanya data sintetis tanpa informasi pribadi; jadwal, operasional perjalanan, keuangan, pengaturan,
dan bantuan tetap kosong.

Editor hero homepage dan CMS paket/destinasi memakai repository mock bersama dengan halaman publik
terkait. Draft, status publikasi/aktif, urutan, serta teks hero disimpan pada `localStorage` browser
dan hanya tercermin pada browser tersebut. Ini bukan CMS server. Media Library, pengelolaan halaman
lain, transaksi, serta tindakan operasional belum tersedia. Ganti data pratinjau setelah kontrak API,
autentikasi, serta aturan permission tersedia dan terverifikasi.

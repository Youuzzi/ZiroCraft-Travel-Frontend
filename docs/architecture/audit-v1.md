# Audit frontend NUN ADVENTURE V1

Tanggal audit: 10 Desember 2026. Dokumen ini mencatat kondisi aktual frontend lokal dan hasil
pemeriksaan repository Core/backend yang tersedia. Gunakan dokumen ini untuk membedakan fitur yang
sudah berjalan dari tampilan, data mock, dan kontrak yang belum tersedia.

## Kondisi repository frontend

- Aplikasi yang ada adalah Next.js App Router dengan TypeScript, Tailwind CSS, kelompok route publik
  dan dashboard, design token, serta komponen UI bersama.
- `AGENTS.md`, `package.json`, seluruh daftar route, dokumentasi `docs/`, skill Unslop, dan Git status
  telah diperiksa. Branch aktif frontend adalah `main`.
- Saat audit dimulai terdapat banyak perubahan tracked dan file untracked pada website publik,
  dashboard, dokumentasi, styles, assets, serta data access. Seluruhnya dipertahankan; audit tidak
  menjalankan reset, clean, stash, atau penghapusan.
- Tidak ada framework test atau script test di `package.json`. Quality gate yang tersedia ialah lint,
  format check, typecheck, dan build.

## Inventaris fitur

| Area                       | Kondisi aktual                                                                                                                                                                                                                                       | Batas dan gap                                                                                                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website publik             | Beranda, destinasi, paket, halaman informasi, formulir kontak, private-request, blog, galeri, serta halaman kebijakan tersedia sebagai route.                                                                                                        | Sebagian konten statis; sebagian route tidak ditetapkan pada scope V1 yang dapat diverifikasi.                                                                                   |
| Destinasi dan paket        | CMS lokal menyediakan CRUD paket dan destinasi, pencarian/filter, pagination, preview, draft/publish, active/inactive, popularitas, serta urutan. Katalog/detail publik membaca item aktif terbit dari repository localStorage yang sama. | Data hanya tersimpan di browser ini; NUN perlu mengisi dan mengesahkan konten. Kontrak API bisnis belum tersedia. |
| Kontak dan private request | Formulir menyiapkan teks pada browser dan hanya membuka WhatsApp setelah pengguna memilih mengirim.                                                                                                                                                  | Nomor WhatsApp resmi belum dikonfigurasi; tidak ada lead yang otomatis dikirim atau disimpan.                                                                                    |
| Booking dan pelanggan      | Route Booking, lookup, serta form checkout internal tersedia. Route publik Booking saat ini hanya mengarahkan pelanggan ke kontak.                                                                                                                   | Form checkout tidak dipasang pada route publik; tidak ada Booking, peserta, kapasitas, Payment, atau lookup yang terhubung ke backend.                                           |
| CMS                        | Editor hero homepage serta CRUD paket dan destinasi dengan form terstruktur, preview, draft/publish, active/inactive, pencarian, filter, pagination, konfirmasi, dan proteksi perubahan belum tersimpan tersedia dalam mock localStorage. | Pengelolaan halaman lain, Media Library, persistence server, auth/permission, dan integrasi CMS belum tersedia. Mode API gagal tertutup karena kontrak CMS belum ada. |
| Dashboard                  | Shell responsif, navigasi, tabel/filter preview, halaman masuk `/admin`, sesi mock localStorage, dan tombol keluar tersedia.                                                                                                                         | Sesi hanya guard UX lokal, bukan autentikasi, session aman, atau permission. Tidak ada mutasi operasional, Finance, atau Media; booking/pelanggan sintetis.                      |
| Team                       | Model role dan route directory ada; repository publik mengembalikan daftar kosong.                                                                                                                                                                   | Tidak ada katalog atau endpoint Team yang dapat diverifikasi. Profil sintetis tidak boleh diterbitkan.                                                                           |
| Blog dan media             | Struktur blog dan assets editorial ada. Repository publik blog sekarang mengembalikan daftar kosong sampai konten disahkan.                                                                                                                          | Scope Blog V1 dan kontrak upload/publikasi belum tersedia di dokumen Core lokal.                                                                                                 |
| Pembayaran                 | Kebijakan pilihan awal DP 50%, 60%, 70%, dan FULL tercatat pada teks kebijakan.                                                                                                                                                                      | Tidak ada backend Midtrans, payment instruction, verifikasi, webhook, atau refund. Frontend tidak boleh mengklaim transaksi.                                                     |

## Arsitektur dan kontrak data

- `src/lib/data-provider.ts` memilih adapter mock/API secara terpusat.
- Workspace `/dashboard` memiliki pintu masuk `/admin` dan sesi mock di localStorage untuk
  mengatur alur tampilan. Guard hanya berjalan di browser dan tidak menggantikan autentikasi backend.
- Repository destinasi, paket, Team, dan Blog memakai pola adapter, tetapi kontrak CMS, mutasi,
  Booking, Payment, Refund, Media, Finance, dan Identity belum tersedia.
- Package saat ini sebelumnya dibentuk dari data package di record destination. Ini belum memenuhi
  batas domain yang memisahkan Destination, Package, Departure, Pricing, Booking, dan Payment.
- Tidak ada DTO mapper berdasarkan OpenAPI bisnis karena operasi bisnis belum diimplementasikan.
- Konten hero CMS dan homepage memakai satu repository mock. CMS paket/destinasi dan katalog/detail publik memakai repository mock localStorage yang sama untuk domain terkait.
- Fixture destinasi berisi deskripsi, tier, dan harga hasil riset pasar. Nilai tersebut bukan
  konfirmasi penawaran Owner NUN dan kini tidak ditampilkan sebagai katalog publik.

## Bukti backend yang tersedia

Repository sibling lokal adalah `ZiroCraft-Travel-Backend`, remote `Youuzzi/ZiroCraft-Travel-Backend`,
branch aktif `main`. Repository diperiksa read-only dan working tree-nya bersih.

- `src/app.module.ts` hanya mendaftarkan `DatabaseModule` dan `HealthModule`.
- Endpoint bisnis yang tersedia hanya `GET /api/v1/health`.
- OpenAPI dibuat dari DTO/controller NestJS ketika operasi bisnis ada; belum ada operasi CMS, katalog,
  Departure, Booking, Payment, Refund, Media, Finance, atau authorization.
- Prisma hanya memiliki `User`, `AuthSession`, dan `AuthEvent`. Persistence identitas belum berarti
  login, session issuance, MFA, atau otorisasi sudah berjalan.
- Dokumen backend `docs/api`, `docs/architecture`, dan `docs/engineering` menyebut kontrak OpenAPI
  sebagai sumber integrasi, batas modular monolith, validasi input, otorisasi server, dan transaksi
  kapasitas/payment sebagai tanggung jawab backend.

Repository `Youuzzi/ZiroCraft-Adventure-Travel-Platform` serta PR #81 tidak dapat dibuka melalui
akses GitHub yang tersedia. Branch `docs/docs-first-foundation` juga tidak ada pada refs lokal
backend. Isi Draft PR tersebut belum dibandingkan dengan `main`; statusnya tidak boleh diasumsikan
sudah final atau sudah digabung.

## Keputusan bisnis yang diberikan untuk V1

Prompt V1 terbaru menetapkan:

- Pelanggan melakukan anonymous checkout, tanpa akun pelanggan.
- Tidak ada unggahan foto KTP. NIK merupakan data sensitif dan tidak boleh dimasukkan ke URL,
  fixtures, atau log.
- DP yang diperbolehkan adalah 50%, 60%, 70%, atau pembayaran penuh 100%; pelunasan dilakukan
  sekaligus maksimal H-3.
- Refund pembatalan peserta: H-14 atau lebih awal 100%; H-7 sampai H-13 50%; di bawah H-7 sampai
  H-0 0%. Perhitungan per peserta memakai nominal yang telah dibayarkan untuk peserta terkait.
- Pembatalan peserta tidak membatalkan peserta lain; slot peserta yang batal hangus dan tidak
  dialihkan.
- Reschedule maksimal satu kali, minimal H-7 sebelum keberangkatan awal, tanpa biaya tambahan,
  bergantung ketersediaan, dan memakai harga Booking yang sama.
- Jika NUN membatalkan, pilihan peserta adalah refund 100% atau reschedule tanpa biaya.
- Midtrans diproses oleh backend. Secret, webhook, verifikasi transaksi, dan status sukses tidak
  boleh dibuat atau dipercaya dari browser.
- Tidak membangun attendance, check-in, PRE_TRIP readiness, automated crew availability, atau
  execution gate kru.

Keputusan refund tersebut menggantikan konten lama di `/refund` dan `policy-basis.md` yang sebelumnya
menggunakan perhitungan biaya pihak ketiga. Detail bisnis lain tidak boleh disimpulkan dari prompt
lama atau fixture.

## Urutan kerja yang disarankan

1. Dapatkan sumber dokumentasi PR #81 dan spesifikasi produk/domain/database/API/security/acceptance
   yang disetujui; bandingkan dengan backend `main`.
2. Pisahkan model Destination, Package, Departure, Booking, Participant, Payment, dan CMS sesuai
   kontrak yang disetujui; jangan menambah DTO atau endpoint asumtif.
3. Perluas kontrak UI repository CMS/catalog setelah dokumentasi Core yang disepakati tersedia;
   mock hero homepage saat ini hanya fondasi lokal dan bukan pengganti kontrak CMS.
4. Bangun CMS konten/paket dengan status aktif dan publikasi terpisah, validasi, preview, konfirmasi,
   empty/loading/error states, dan integrasi Media Library hanya setelah kontrak tersedia.
5. Implementasikan Booking dan Payment setelah lifecycle, allocation, expiry, Midtrans, privacy, dan
   error contract backend tersedia.
6. Lanjutkan dashboard sesuai modul V1 yang disahkan; jangan mengubah layar preview menjadi klaim
   operasional.
7. Jalankan quality gates frontend dan pengujian alur setelah fondasi kontrak tersedia.

## Status penyelesaian audit

Fase audit repository lokal dan backend lokal selesai. Audit PR #81 terhambat oleh akses GitHub dan
refs lokal yang tidak tersedia. Belum ada implementasi CMS atau integrasi API bisnis yang layak
diklaim sebagai produksi.

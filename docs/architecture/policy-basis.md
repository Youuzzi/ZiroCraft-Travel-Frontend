# Dasar kebijakan publik

Dokumen ini mencatat dasar konten Syarat dan Ketentuan, Kebijakan Privasi, serta Pembatalan dan
Refund pada frontend. Tanggal pemeriksaan sumber: 10 Desember 2026.

## Sumber peraturan

- [UU No. 8 Tahun 1999 tentang Perlindungan Konsumen](https://peraturan.bpk.go.id/Details/45288/uu-no-8-tahun-1999)
  menjadi rujukan untuk penyampaian informasi produk dan perlindungan hak konsumen.
- [UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022?id=fnb)
  menjadi rujukan untuk tujuan pemrosesan, retensi, hak subjek data, serta pembatasan data yang
  dikumpulkan.
- [PP No. 80 Tahun 2019 tentang Perdagangan Melalui Sistem Elektronik](https://peraturan.bpk.go.id/Download/117172/PP%20Nomor%2080%20Tahun%202019.pdf)
  mencakup prinsip transparansi, penawaran dan kontrak elektronik, pembayaran, layanan, pembatalan,
  serta penyelesaian sengketa.
- [Permendag No. 19 Tahun 2026 tentang Penyelenggaraan Usaha Perdagangan Melalui Sistem Elektronik](https://peraturan.bpk.go.id/Details/351720/permendag-no-19-tahun-2026)
  berlaku sejak 8 Juni 2026 dan mencabut Permendag No. 31 Tahun 2023.

## Keputusan bisnis yang digunakan

Kebijakan pembatalan berikut dinyatakan sebagai keputusan Owner NUN ADVENTURE pada spesifikasi V1:

| Waktu pembatalan peserta | Refund dari pembayaran peserta terkait |
| --- | ---: |
| H-14 atau lebih awal | 100% |
| H-7 sampai H-13 | 50% |
| Di bawah H-7 sampai H-0 | 0% |

Ketentuan yang menyertainya:

- Refund dihitung dari jumlah yang benar-benar telah dibayar untuk peserta tersebut.
- Pembatalan satu peserta tidak membatalkan peserta lain dalam Booking yang sama.
- Slot peserta yang membatalkan hangus dan tidak dialihkan.
- Pelunasan sisa kewajiban dilakukan sekaligus paling lambat H-3. Peserta yang belum melunasi
  dinyatakan hangus beserta slot dan dana yang telah dibayarkan untuk peserta tersebut.
- Reschedule maksimal satu kali, diajukan paling lambat H-7 dari keberangkatan awal, tanpa biaya
  tambahan, bergantung pada ketersediaan jadwal, dan menggunakan harga Booking yang sama.
- Jika NUN ADVENTURE membatalkan keberangkatan, peserta memilih refund 100% atau reschedule tanpa
  biaya tambahan.
- Refund tidak dijanjikan selalu otomatis karena metode dan kemampuan provider pembayaran dapat
  berbeda.

Pilihan pembayaran awal adalah DP 50%, DP 60%, DP 70%, atau pembayaran penuh 100%. Pelunasan
merupakan seluruh sisa kewajiban; tidak ada cicilan ketiga.

## Batas implementasi saat ini

Frontend publik belum memiliki API Booking, Payment, Refund, atau CMS. Jalur Booking saat ini
mengarahkan calon pelanggan ke kontak. Formulir publik tidak mengirim atau menyimpan data pada
server. Karena itu, teks kebijakan tidak menyatakan bahwa Booking, pembayaran, verifikasi, atau
refund dapat diproses otomatis melalui situs saat ini.

Website tidak menyediakan unggahan foto KTP. NIK hanya boleh dikumpulkan pada alur Booking setelah
kontrak, tujuan pemrosesan, akses, dan retensi backend tersedia. Jangan memasukkan NIK ke fixtures,
URL, atau log. Periode retensi pelanggan belum ditetapkan dalam kontrak yang tersedia; teks publik
tidak boleh menjanjikan angka retensi sampai kebijakan operasional dan backend menyediakannya.

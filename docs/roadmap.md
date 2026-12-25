# Roadmap implementasi

Roadmap ini mengurutkan pekerjaan berdasarkan ketergantungan, bukan tanggal. Tanggal dan ukuran tim menunggu keputusan pemilik proyek. Setiap tahap menghasilkan alur yang dapat diuji.

## 01 — fondasi sektor

**Selesai secara lokal.** PostgreSQL, migrasi, revisi, API baca publik, halaman daftar dan detail, tes isolasi draf, serta pemeriksaan CI tersedia. Lihat [milestone-01.md](milestone-01.md).

## 02 — alur editor sektor

1. Pilih metode login, peran, dan aturan persetujuan publikasi.
2. Bangun akun dan sesi, otorisasi API, serta perlindungan route admin.
3. Bangun API untuk membuat revisi, melihat draf, mempratinjau, menerbitkan, dan menarik publikasi.
4. Bangun layar editor sektor dengan validasi, pesan kesalahan, serta peringatan perubahan bersamaan.
5. Uji akses tidak sah, isolasi draf, jejak audit, dan pemulihan setelah kegagalan transaksi.

**Hasil** Editor yang berwenang dapat menyusun dan menerbitkan satu sektor tanpa perubahan kode. Pengunjung tetap melihat revisi terakhir yang terbit sampai publikasi berikutnya selesai.

## 03 — identitas dan halaman inti

1. Finalisasi bahasa merek, materi perusahaan, dan status sektor.
2. Bentuk design system dari mockup dan kit logo.
3. Bangun Beranda, Tentang, daftar sektor, delapan detail sektor, navbar, footer, dan CTA.
4. Lengkapi metadata, navigasi keyboard, tampilan mobile, dan keadaan saat konten belum ada.

**Hasil** Website inti menjelaskan ByteShift Technology secara akurat dan dapat diedit melalui CMS.

## 04 — konten lanjutan

1. Tambahkan produk, solusi, proyek, artikel, kategori, dan media ke model CMS.
2. Ulangi alur revisi dan publikasi dengan aturan khusus tiap tipe konten.
3. Bangun halaman publik dan hubungkan konten terkait antarsektor.
4. Tambahkan pengelolaan SEO per konten dan tautan situs sektor melalui konfigurasi.

**Hasil** Tim dapat mengelola seluruh konten company profile tanpa mengubah kode untuk pembaruan rutin.

## 05 — kontak dan kesiapan operasi

1. Implementasikan form kontak setelah penerima, penyimpanan data, dan teks privasi diputuskan.
2. Tambahkan perlindungan spam, notifikasi, dan pengukuran yang disetujui.
3. Siapkan staging, deployment, backup, pemantauan, dan pemulihan.
4. Lakukan audit aksesibilitas, keamanan, SEO, performa, isi, serta smoke test rilis.

**Hasil** Situs siap dipublikasikan setelah persetujuan isi dan operasi.

## Ketergantungan keputusan

| Pekerjaan | Keputusan yang diperlukan |
| --- | --- |
| Publikasi sektor | C01 dan B04 |
| Area editor | M01–M04 |
| Proyek dan produk publik | C02–C03 |
| Form kontak | C04, F01–F03, L01 |
| Deployment | B03, O02–O05 |
| Peluncuran publik | B01–B04, L01–L02, R01–R03 |

Pekerjaan yang tidak bergantung pada keputusan tersebut dapat berjalan paralel sesuai kapasitas tim. Hindari membangun integrasi eksternal sebelum tujuan dan pemiliknya jelas.

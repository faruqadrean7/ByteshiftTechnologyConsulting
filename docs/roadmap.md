# Roadmap implementasi

Roadmap ini mengurutkan pekerjaan berdasarkan ketergantungan, bukan tanggal. Tanggal dan ukuran tim menunggu keputusan pemilik proyek. Setiap tahap menghasilkan alur yang dapat diuji.

## 01 — fondasi sektor

**Selesai secara lokal.** PostgreSQL, migrasi, revisi, API baca publik, halaman daftar dan detail, tes isolasi draf, serta pemeriksaan CI tersedia. Lihat [milestone-01.md](milestone-01.md).

## 02 — website induk

1. Susun naskah awal ByteShift Technology dari fakta yang sudah diberikan, lalu tinjau bersama pemilik proyek.
2. Bentuk design system dari mockup dan kit logo.
3. Bangun Beranda, Tentang, Solusi, navigasi, footer, serta CTA untuk mengenal perusahaan dan menghubungi.
4. Siapkan bahasa Indonesia dan Inggris, metadata, mobile, keyboard, dan reduced motion.
5. Jangan memasukkan daftar sektor atau ide usaha ke navigasi dan beranda pada tahap ini.

**Hasil** Website induk menjelaskan perusahaan dan arah pengembangannya secara jujur, tanpa menyajikan rencana sebagai layanan yang sudah tersedia.

## 03 — CMS website induk

1. Bangun login email dan kata sandi, sesi, serta persetujuan publikasi oleh admin.
2. Buat template tetap untuk Beranda, Tentang, Solusi, artikel, dan pengaturan kontak.
3. Tambahkan pratinjau draf, revisi, publikasi, pengelola media, dan seeder konten awal.
4. Tulis panduan penggunaan CMS untuk pemilik dan tim internal.

**Hasil** Pemilik proyek dapat mengelola website induk tanpa mengubah kode. Draf tetap tersembunyi sampai disetujui.

## 04 — kontak dan kesiapan rilis bertahap

1. Implementasikan form kontak dengan nomor WhatsApp wajib setelah tujuan data dan teks privasi disetujui.
2. Tambahkan perlindungan spam, notifikasi, analitik pengiriman form, dan SEO halaman induk.
3. Siapkan staging di VPS, backup, pemantauan, dan pemulihan.
4. Lakukan audit aksesibilitas, keamanan, performa, konten, serta smoke test rilis.

**Hasil** Website induk siap dipublikasikan setelah persetujuan isi dan operasi.

## 05 — ekspansi sektor, produk, dan proyek

1. Kumpulkan status dan materi yang sudah diverifikasi untuk tiap sektor, produk, dan proyek.
2. Aktifkan kembali fondasi sektor yang sudah ada dan tambahkan alur edit serta publikasinya.
3. Tambahkan halaman dan tautan sektor mandiri secara bertahap.

**Hasil** Ekosistem berkembang dari website induk tanpa mencampur rencana yang belum matang ke rilis awal.

## Ketergantungan keputusan

| Pekerjaan | Keputusan yang diperlukan |
| --- | --- |
| Website induk | Naskah identitas disetujui pemilik proyek |
| Area editor | Rincian login dan persetujuan dari M01–M04 |
| Form kontak | Tujuan penyimpanan dan teks privasi dari F01–F03 |
| Deployment | Ejaan domain dan detail VPS diverifikasi |
| Publikasi sektor | C01–C03 dan izin publikasi pada tahap ekspansi |

Pekerjaan yang tidak bergantung pada keputusan tersebut dapat berjalan paralel sesuai kapasitas tim. Hindari membangun integrasi eksternal sebelum tujuan dan pemiliknya jelas.

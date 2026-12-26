# Laporan UI per halaman

**Status:** Antarmuka untuk ditinjau, belum CMS operasional. Rancangan mengikuti [PRD desain](design-prd.md). Semua layar di bawah telah dibuat dan diperiksa pada desktop. Beranda, Kontak, Dasbor, dan editor halaman juga diperiksa pada lebar mobile.

## Website publik

| Layar | Rute | UI yang tersedia |
| --- | --- | --- |
| Beranda | `/` | Hero, ilustrasi abstrak, pengantar, pendekatan, arah perusahaan, Insights, CTA, footer |
| Tentang | `/about` | Profil, arah, cara kerja, CTA ke Solusi |
| Solusi | `/solutions` | Pengantar, cara pandang, tiga langkah pendekatan, CTA Kontak |
| Insights | `/insights` | Daftar artikel contoh hanya saat pengembangan; keadaan kosong pada build produksi |
| Detail artikel | `/ui/article-preview` | Pratinjau tipografi, gambar, dan isi artikel; hanya tersedia saat pengembangan |
| Kontak | `/contact` | Email resmi dan form pratinjau yang belum mengirim data |
| Privasi | `/privacy` | Status penyusunan kebijakan, tanpa pernyataan hukum yang belum disetujui |

Navigasi mobile dan tautan antarhalaman tersedia. Pilihan EN ditampilkan sebagai keadaan belum aktif sampai terjemahan disiapkan. Rute detail artikel CMS yang sebenarnya akan dibuat bersama model artikel dan API publik.

## Pratinjau admin

Semua rute `/ui/admin` hanya tersedia saat `next dev`. Pada build produksi, rute tersebut memberikan 404. Area ini memakai data contoh yang terlihat jelas dan tidak memiliki operasi simpan, login, atau terbit.

| Layar | Rute | UI yang tersedia |
| --- | --- | --- |
| Login | `/ui/admin/login` | Form email, kata sandi, tautan ke pratinjau Dasbor |
| Dasbor | `/ui/admin` | Ringkasan konten, antrean contoh, akses cepat, keadaan aktivitas kosong |
| Daftar halaman | `/ui/admin/pages` | Enam template, status, bahasa, pencarian visual |
| Editor halaman | `/ui/admin/pages/home` | Form ID, status terjemahan, SEO, revisi, aksi draf dan persetujuan |
| Daftar artikel | `/ui/admin/articles` | Tabel artikel contoh dan filter visual |
| Editor artikel | `/ui/admin/articles/example` | Form isi, kategori, atribusi, media, SEO, bahasa |
| Media | `/ui/admin/media` | Area unggah, metadata alt text dan hak pakai |
| Pesan masuk | `/ui/admin/inbox` | Keadaan kosong dan panel detail/catatan |
| Persetujuan | `/ui/admin/review` | Antrean, perbandingan revisi, catatan keputusan |
| Pengaturan | `/ui/admin/settings` | Identitas, kanal kontak, navigasi |
| Pengguna | `/ui/admin/users` | Daftar akun dan form undangan |
| Akun saya | `/ui/admin/account` | Profil dan ganti kata sandi |

Editor halaman juga menerima `/ui/admin/pages/about`, `/solutions`, `/insights`, `/contact`, dan `/privacy` untuk melihat bidang tiap template.

## Batas implementasi sekarang

- Konten masih berada di komponen UI. CMS Rust, autentikasi, penyimpanan, dan revisi belum terhubung.
- Form kontak tidak mengirim data. Email `mailto:` tetap dapat digunakan.
- Bahasa Inggris dan naskah final beberapa halaman belum tersedia.
- Logo klien, angka pencapaian, proyek, dan sektor tidak ditampilkan karena belum ada materi terverifikasi untuk rilis induk.
- UI admin adalah pratinjau pengembangan, bukan area admin produksi.

## Meninjau secara lokal

Jalankan `make dev-web` dari akar repositori lalu buka `http://localhost:3000`. Gunakan rute pada tabel untuk berpindah halaman. Untuk akses dari perangkat pemilik melalui Cloud, lingkungan harus memiliki HTTP Preview pada port 3000. Tautan Cloud perlu diambil dari status lingkungan setelah port tersebut diaktifkan; jangan memakai `localhost` Cloud sebagai tautan untuk perangkat lain.

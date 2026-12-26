# Rencana halaman website induk

Dokumen ini menghitung **template halaman**, bukan jumlah artikel atau versi bahasa. Bahasa Indonesia dan Inggris menggunakan struktur yang sama. URL final untuk pilihan bahasa ditetapkan saat implementasi routing. Ini adalah rancangan rilis website induk; rincian sektor, produk, proyek, dan ide usaha menunggu tahap ekspansi. Detail perilaku dan arah visual ada di [PRD desain UI/UX](design-prd.md).

## Halaman publik — 7 template

| No. | Halaman | URL rancangan | Isi dan tujuan |
| --- | --- | --- | --- |
| 1 | Beranda | `/` | Identitas ByteShift Technology, pengantar, pendekatan solusi, arah perusahaan, dan ajakan menghubungi. |
| 2 | Tentang | `/about` | Profil, prinsip, visi atau misi setelah disetujui, serta cara kerja. |
| 3 | Solusi | `/solutions` | Jenis kebutuhan yang dapat dibahas dan pendekatan ByteShift, dengan status yang jelas untuk penawaran yang belum tersedia. |
| 4 | Insights | `/insights` | Daftar artikel, kategori, dan pencarian atau filter sederhana jika jumlah konten memerlukannya. |
| 5 | Detail artikel | `/insights/[slug]` | Isi artikel, penulis atau atribusi, tanggal, gambar, dan metadata SEO. Satu template melayani banyak artikel. |
| 6 | Kontak | `/contact` | Kanal resmi, formulir kontak, status pengiriman, dan penjelasan singkat penggunaan data. |
| 7 | Privasi | `/privacy` | Informasi pengumpulan dan penanganan data dari formulir serta analitik. Naskah final diperiksa sebelum publikasi. |

Navigasi utama memuat Beranda, Tentang, Solusi, Insights, dan Kontak. Privasi berada di footer. Halaman 404 dan status kesalahan adalah bagian sistem dan tidak masuk hitungan konten.

### Rincian Beranda

| Urutan | Bagian | Isi yang perlu dikelola |
| --- | --- | --- |
| 1 | Header | Logo asli, menu utama, pilihan bahasa, tombol Kontak, dan menu mobile. |
| 2 | Hero | Judul utama, pengantar singkat, satu visual ilustrasi, serta CTA utama dan pendukung. |
| 3 | Pengantar ByteShift | Penjelasan singkat tentang perusahaan dengan tautan ke Tentang. |
| 4 | Pendekatan solusi | Masalah umum yang dibantu, pendekatan kerja, dan tautan ke Solusi. Hindari daftar layanan yang belum disetujui. |
| 5 | Arah perusahaan | Fokus dan tujuan yang sudah disetujui pemilik, disajikan tanpa klaim pencapaian. |
| 6 | Insights terbaru | Maksimal beberapa artikel terbit terbaru. Bagian ini tampil setelah artikel pertama tersedia. |
| 7 | CTA penutup | Undangan diskusi dengan jalur ke Kontak. |
| 8 | Footer | Logo, navigasi, kanal resmi, pilihan bahasa, dan tautan Privasi. |

Beranda tidak memerlukan angka pencapaian, logo klien, testimoni, portofolio, atau sektor sebelum ada data dan izin publikasi. Semua bagian memiliki tata letak tetap dan bidang konten dalam CMS.

### Isi minimum halaman publik lain

| Halaman | Bagian utama | Interaksi |
| --- | --- | --- |
| Tentang | Pembuka, profil, arah perusahaan, prinsip, cara kerja, CTA | Tautan ke Solusi dan Kontak |
| Solusi | Pembuka, kebutuhan yang dibahas, pendekatan, proses kerja, pertanyaan umum, CTA | Tautan ke Kontak |
| Insights | Pembuka, daftar artikel, kategori, pagination | Filter dan buka artikel |
| Detail artikel | Judul, ringkasan, atribusi, tanggal, gambar, isi, artikel terkait | Kembali ke Insights dan bagikan tautan |
| Kontak | Pengantar, kanal resmi, formulir, keterangan privasi | Kirim formulir dengan status berhasil atau gagal |
| Privasi | Data yang dikumpulkan, tujuan, penyimpanan, hak pengunjung, kontak | Tautan dari formulir dan footer |

Formulir Kontak dirancang dengan nama, email, nomor WhatsApp wajib, topik, pesan, dan pernyataan singkat penggunaan data. Teks final, tujuan pengiriman, serta masa simpan data perlu ditetapkan sebelum formulir diaktifkan.

## Area admin — 12 layar

| No. | Layar | URL rancangan | Kegunaan |
| --- | --- | --- | --- |
| 1 | Login | `/admin/login` | Masuk dengan email dan kata sandi. |
| 2 | Dasbor | `/admin` | Ringkasan draf, antrean persetujuan, artikel, dan pesan masuk. |
| 3 | Daftar halaman | `/admin/pages` | Melihat status dan revisi halaman tetap. |
| 4 | Editor halaman | `/admin/pages/[id]` | Mengedit bidang konten dua bahasa, SEO, pratinjau, dan riwayat revisi. |
| 5 | Daftar artikel | `/admin/articles` | Mencari, memfilter, dan memulai artikel. |
| 6 | Editor artikel | `/admin/articles/[id]` | Menulis, menerjemahkan, mengatur kategori, media, SEO, pratinjau, dan revisi. |
| 7 | Pustaka media | `/admin/media` | Unggah gambar, alt text, hak pakai, serta lokasi penggunaan. |
| 8 | Pesan masuk | `/admin/inbox` | Membaca dan menandai tindak lanjut formulir kontak sesuai hak akses. |
| 9 | Persetujuan terbit | `/admin/review` | Memeriksa draf dan menyetujui publikasi. Konten terbit tetap tampil sampai versi baru disetujui. |
| 10 | Pengaturan situs | `/admin/settings` | Menu, CTA, metadata dasar, dan kanal kontak. Akses dibatasi sesuai peran yang ditetapkan. |
| 11 | Pengguna dan peran | `/admin/users` | Mengelola akun editor dan admin. |
| 12 | Akun saya | `/admin/account` | Profil, kata sandi, dan sesi akun sendiri. |

Admin memerlukan peran, sesi aman, jejak perubahan, dan perlindungan API tulis. Antarmuka untuk melihat riwayat perubahan dapat berada di editor tiap konten; tidak perlu halaman tersendiri pada rilis awal. Rute admin tidak diindeks mesin pencari.

### Rincian layar dan formulir CMS

| Layar | Komponen dan bidang utama | Aksi penting |
| --- | --- | --- |
| Login | Email, kata sandi, pesan kesalahan | Masuk dan pemulihan akses melalui prosedur aman |
| Dasbor | Jumlah draf, konten menunggu persetujuan, artikel terbit, pesan baru, aktivitas terbaru | Buka pekerjaan yang perlu ditindaklanjuti |
| Daftar halaman | Nama halaman, bahasa, status, waktu perubahan, pencarian | Buka editor dan pratinjau |
| Editor halaman | Tab ID/EN, bidang per bagian template, gambar, alt text, judul SEO, deskripsi, slug tetap, riwayat revisi | Simpan draf, pratinjau, ajukan persetujuan, bandingkan revisi |
| Daftar artikel | Judul, kategori, bahasa, status, penulis, tanggal, pencarian dan filter | Buat, salin sebagai draf, buka, arsipkan |
| Editor artikel | Judul, slug, ringkasan, isi terstruktur, gambar utama, kategori, atribusi, bahasa, SEO | Simpan draf, pratinjau, ajukan, revisi, arsipkan |
| Pustaka media | Grid/list aset, pencarian, pemakaian, ukuran, hak pakai, alt text | Unggah, sunting metadata, pilih untuk konten, hapus aset yang aman dihapus |
| Pesan masuk | Daftar pengirim, topik, waktu, status tindak lanjut; detail pesan dalam panel | Baca, tandai status, catat tindak lanjut, ekspor terbatas jika diperlukan |
| Persetujuan terbit | Antrean, perubahan dari versi terbit, pratinjau dua bahasa, catatan editor | Setujui dan terbitkan, atau kembalikan dengan alasan |
| Pengaturan situs | Logo yang sudah disetujui, menu, CTA, kanal kontak, metadata global, tautan sosial resmi | Simpan draf dan terbitkan sesuai hak akses |
| Pengguna dan peran | Daftar akun, email, peran, status, aktivitas terakhir | Undang/buat akun, ubah peran, nonaktifkan akun |
| Akun saya | Nama, email, kata sandi, sesi aktif | Simpan profil, ganti kata sandi, keluar dari sesi |

### Formulir dan panel di dalam layar admin

Komponen berikut bukan halaman utama tambahan, tetapi tetap harus dirancang, dibangun, dan diuji.

| Komponen | Lokasi | Bidang atau alur |
| --- | --- | --- |
| Form halaman Beranda | Editor halaman | Hero, pengantar, pendekatan, arah, CTA, SEO, konten ID/EN |
| Form halaman Tentang | Editor halaman | Profil, prinsip, cara kerja, CTA, SEO, konten ID/EN |
| Form halaman Solusi | Editor halaman | Pembuka, kebutuhan, pendekatan, proses, FAQ, CTA, SEO, konten ID/EN |
| Form halaman Kontak | Editor halaman | Pengantar, keterangan kontak, teks privasi singkat, SEO, konten ID/EN |
| Form halaman Privasi | Editor halaman | Bagian teks privasi, tanggal berlaku, SEO, konten ID/EN |
| Form artikel | Editor artikel | Data artikel dan isi dua bahasa; tiap bahasa dapat tetap berupa draf sampai lengkap |
| Unggah dan edit media | Pustaka media | File maksimum 2 MB, alt text, hak pakai, atribusi, validasi format |
| Detail pesan | Pesan masuk | Isi formulir, status, catatan internal, riwayat tindak lanjut |
| Tinjauan revisi | Persetujuan terbit | Perbedaan draf dengan versi terbit, catatan, keputusan |
| Buat atau edit pengguna | Pengguna dan peran | Nama, email, peran, status; undangan atau setel ulang akses |
| Ganti kata sandi | Akun saya | Kata sandi saat ini dan baru, validasi, keluar dari sesi lain |
| Pengaturan navigasi dan kontak | Pengaturan situs | Label menu ID/EN, urutan, CTA, email, WhatsApp, sosial yang diverifikasi |

Pratinjau draf, konfirmasi tindakan, keadaan kosong, pemuatan, kesalahan, dan keberhasilan merupakan keadaan UI pada layar di atas. Pratinjau tidak menjadi URL publik yang dapat ditemukan mesin pencari. Layar admin dirancang untuk desktop lebih dulu dan tetap dapat digunakan pada tablet; website publik dirancang responsif sampai mobile.

### Peran awal dan alur publikasi

Pemilik proyek berperan sebagai admin awal. Editor dapat menulis dan mengajukan draf; admin memeriksa lalu menerbitkan. Karena pemilik bisa menjadi satu-satunya pengguna pada awalnya, alur ini tetap dapat dijalankan oleh satu akun tanpa menampilkan fitur tim yang belum diperlukan. Pengaturan teknis dan akun pengguna dibatasi untuk admin atau developer yang berwenang. Semua perubahan penting mencatat pelaku dan waktu.

## Urutan pengerjaan

1. **Website publik:** finalisasi naskah dan design system, lalu Beranda, Tentang, Solusi, navigasi, dan footer.
2. **Konten dan CMS:** login, peran, editor halaman, media, Insights, dan alur persetujuan.
3. **Kontak dan rilis:** formulir, kotak masuk, privasi, metadata, pengujian dua bahasa, serta staging VPS.
4. **Ekspansi berikutnya:** halaman sektor, produk, dan proyek setelah isi dan izin publikasinya tersedia.

Beranda awal telah ada sebagai kerangka. Halaman publik lain dan area admin dalam daftar ini masih merupakan target pengembangan. Jumlah target rilis induk adalah **19 layar/template: 7 publik dan 12 admin**.

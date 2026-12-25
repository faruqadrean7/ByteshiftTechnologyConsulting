# PRD ByteShift Technology

**Status dokumen** Draf untuk validasi pemilik produk

**Cakupan** Website induk perusahaan dan CMS internal

**Sumber** Brief yang diberikan pengguna, kit logo ByteShift-03, diskusi desain, dan implementasi repositori saat ini

## 1. Ringkasan produk

ByteShift Technology membutuhkan website perusahaan yang menjelaskan identitas, arah, delapan sektor, rencana produk, solusi, proyek, wawasan, dan jalur kontak. Tim internal mengelola konten melalui CMS. Website induk bersifat informatif. Sistem operasional masing-masing sektor dapat dikembangkan sebagai produk atau situs tersendiri di kemudian hari.

Nama yang tampil sebagai identitas utama adalah **ByteShift Technology**. Istilah **ByteShift Group** dalam brief awal diperlakukan sebagai deskripsi struktur usaha sampai pemilik merek menetapkan penggunaannya. Logo dari kit ByteShift-03 adalah aset identitas utama. Domain, nama badan hukum, status sektor, dan status produk belum dikonfirmasi.

## 2. Masalah dan hasil yang diinginkan

Pengunjung perlu memahami apa yang dibangun ByteShift Technology, sektor mana yang relevan, dan cara memulai percakapan. Tim internal perlu menerbitkan informasi secara terkendali tanpa perubahan kode untuk setiap pembaruan. Konten yang masih berupa rencana perlu dibedakan jelas dari layanan yang sudah tersedia.

Hasil produk yang diinginkan mencakup identitas perusahaan yang konsisten, konten yang dapat diperbarui, pengalaman mobile yang baik, aksesibilitas, penemuan melalui mesin pencari, dan dasar arsitektur untuk situs sektor terpisah.

## 3. Pengguna

| Pengguna | Kebutuhan utama |
| --- | --- |
| Calon pelanggan atau mitra | Memahami sektor, solusi, bukti kerja yang boleh dipublikasikan, dan kontak |
| Pengunjung umum atau kandidat | Memahami identitas, visi, dan arah perusahaan |
| Editor | Menulis, menyimpan draf, meninjau perubahan, dan mengelola media |
| Admin | Mengelola akses, pengaturan situs, dan publikasi sesuai kewenangan |

Peran tambahan seperti reviewer dan penerjemah bergantung pada jawaban di [pertanyaan keputusan](questions.md).

## 4. Tujuan dan ukuran keberhasilan

| Tujuan | Cara mengukur | Status target |
| --- | --- | --- |
| Pengunjung menemukan sektor yang relevan | Navigasi dari beranda ke detail sektor | Target ditetapkan setelah analitik disetujui |
| Pengunjung dapat menghubungi perusahaan | Pengiriman formulir atau klik kanal kontak | Tujuan dan penerima perlu dikonfirmasi |
| Tim dapat memperbarui konten | Waktu dari draf hingga terbit dan keberhasilan publikasi | Baseline setelah CMS digunakan |
| Situs dapat digunakan dengan nyaman | Audit aksesibilitas, mobile, dan Core Web Vitals | Ambang teknis awal di bagian 9 |

Tidak ada angka klien, omzet, pengalaman, atau hasil bisnis yang diasumsikan.

## 5. Ruang lingkup website publik

| Halaman | Isi minimum | Sumber konten |
| --- | --- | --- |
| Beranda `/` | Identitas, hero, pengantar, delapan sektor, fokus karya, prinsip, CTA | CMS untuk teks dan susunan, konfigurasi untuk pola UI |
| Tentang `/about` | Profil, visi, misi, nilai, cara kerja, struktur sektor | CMS |
| Sektor `/sectors` | Daftar sektor dan status terverifikasi | CMS |
| Detail `/sectors/{slug}` | Bidang, masalah, fokus teknologi, rencana layanan, status, CTA | CMS |
| Produk `/products` | Produk dan status yang dapat dipertanggungjawabkan | CMS |
| Solusi `/solutions` | Kebutuhan berdasarkan kelompok audiens | CMS |
| Proyek `/projects` | Proyek internal atau karya yang diizinkan terbit | CMS |
| Insights `/insights` dan detail artikel | Artikel dengan kategori, penulis atau atribusi yang disetujui | CMS |
| Kontak `/contact` | Jalur kontak, form, informasi penanganan data | CMS dan konfigurasi aman |

Navbar awal mengikuti brief dengan Beranda, Tentang, Sektor, Produk, Proyek, Insights, dan Kontak. Solusi dapat masuk navigasi setelah prioritasnya diputuskan. URL sektor mandiri disimpan sebagai konfigurasi per sektor dan hanya tampil ketika alamatnya benar-benar aktif.

## 6. Persyaratan fungsional

| ID | Persyaratan | Kriteria penerimaan |
| --- | --- | --- |
| WEB-01 | Navigasi desktop dan mobile | Semua tautan aktif, menu mobile dapat dipakai dengan keyboard dan ditutup kembali |
| WEB-02 | Detail sektor | Slug stabil, status terlihat, konten kosong atau belum terbit tidak menjadi halaman publik |
| WEB-03 | Produk dan proyek | Tipe serta status tampil jelas, klaim dan nama pihak luar hanya setelah persetujuan konten |
| WEB-04 | Artikel | Kategori, slug, tanggal publikasi, metadata, dan konten terstruktur dapat dikelola |
| WEB-05 | Kontak | Validasi input, status sukses atau gagal, perlindungan spam, dan tujuan pengiriman terkonfigurasi |
| CMS-01 | Akses editor | Pengguna yang belum masuk tidak dapat membaca draf atau memakai API tulis |
| CMS-02 | Revisi konten | Perubahan menghasilkan revisi baru, revisi terbit tidak berubah diam-diam |
| CMS-03 | Pratinjau dan publikasi | Editor yang berwenang dapat melihat draf dan menerbitkannya, publik tetap melihat versi terakhir hingga publikasi berhasil |
| CMS-04 | Media | Unggah tervalidasi, alt text, hak pakai, ukuran, dan penggunaan dapat ditinjau |
| CMS-05 | Jejak perubahan | Identitas pelaku, waktu, jenis aksi, dan versi tercatat untuk perubahan penting |
| CMS-06 | Pengaturan situs | Menu, CTA, metadata dasar, dan tautan sektor dapat diubah tanpa menyunting komponen |

Konten sektor sudah memiliki skema revisi dan API baca publik. Fitur CMS lain dalam tabel adalah target pengembangan, belum tersedia.

## 7. Model konten awal

| Tipe | Bidang inti |
| --- | --- |
| Halaman | slug, judul, ringkasan, blok konten, metadata SEO, revisi, status publikasi |
| Sektor | slug, nama, ringkasan, masalah, fokus teknologi, rencana layanan, status pengembangan, tautan situs mandiri, revisi |
| Produk | slug, nama, ringkasan, sektor terkait, status produk, fitur yang sudah terverifikasi, revisi |
| Solusi | slug, audiens, masalah, pendekatan, sektor atau produk terkait, revisi |
| Proyek | slug, judul, kategori, peran ByteShift, deskripsi, izin publikasi, aset, revisi |
| Artikel | slug, judul, ringkasan, isi, kategori, atribusi, tanggal terbit, metadata SEO, revisi |
| Media | nama, jenis, ukuran, alt text, sumber atau hak pakai, lokasi berkas, waktu unggah |
| Navigasi dan CTA | label, tujuan, urutan, status aktif |

Konten terbit dibaca lewat API publik. Draf, pratinjau, dan operasi tulis berada di jalur admin yang terlindungi. Kontrak API publik yang sudah ada tercatat di [openapi.yaml](openapi.yaml).

## 8. Arah desain

Gunakan nuansa perusahaan teknologi yang premium, tenang, dan jelas. Dasar visual memakai navy gelap, putih, slate, serta biru dari kit logo. Hierarki halaman mengikuti ritme hero gelap yang kuat, pergantian section terang dan gelap, tipografi editorial, grid rapi, garis tipis, dan visual abstrak infrastruktur digital. Hindari gambar stok orang yang tidak relevan dan dekorasi yang mengganggu isi. Logo asli dipakai sesuai panduan ukuran, variasi warna, dan ruang aman dalam kit.

Mockup yang sudah dibuat menjadi arah visual awal. Detail layout, tipografi akhir, dan isi tiap section masih perlu validasi. Komponen responsif mulai dari lebar 320 px dan tidak boleh menghasilkan overflow horizontal.

## 9. Kualitas, keamanan, dan operasi

- Target aksesibilitas awal adalah WCAG 2.2 AA untuk alur utama. Uji keyboard, fokus terlihat, kontras, label formulir, alt text, dan reduced motion.
- Target performa awal untuk halaman publik adalah LCP di bawah 2,5 detik, INP di bawah 200 ms, dan CLS di bawah 0,1 pada persentil ke-75 ketika pengukuran lapangan tersedia. Target dapat disesuaikan setelah infrastruktur dan beban konten diketahui.
- Metadata judul, deskripsi, Open Graph, canonical, sitemap, robots, dan data terstruktur ditambahkan sesuai halaman. Draf dan area admin tidak boleh terindeks.
- API tulis memerlukan autentikasi, otorisasi per aksi, validasi input, pembatasan permintaan, dan audit. Kredensial produksi hanya melalui pengelola rahasia lingkungan.
- Database produksi memerlukan migrasi terkontrol, pencadangan, uji pemulihan, dan pemantauan. RPO, RTO, retensi, dan penyedia infrastruktur menunggu keputusan operasional.
- Form kontak harus menjelaskan penggunaan data dan mematuhi kebijakan privasi yang disetujui.

## 10. Di luar cakupan website induk

Website induk tidak menjalankan login pelanggan, dashboard pelanggan, pembayaran, marketplace aktif, wallet kripto, atau operasi SaaS. Sistem tersebut dapat menjadi proyek sektor tersendiri. CMS internal memiliki login khusus editor.

## 11. Tahapan dan gerbang kualitas

| Tahap | Keluaran | Gerbang selesai |
| --- | --- | --- |
| 01 Fondasi sektor | PostgreSQL, revisi, API publik, daftar dan detail sektor, tes | Sudah diimplementasikan dan diuji lokal |
| 02 CMS editor | Akun, sesi, peran, API tulis, editor sektor, pratinjau, publikasi | Editor dapat membuat dan menerbitkan sektor tanpa perubahan kode, akses tidak sah ditolak |
| 03 Konten inti dan desain | Beranda final, Tentang, sektor, navigasi, design system | Konten disetujui dan diuji pada mobile, desktop, serta keyboard |
| 04 Konten lanjutan | Produk, solusi, proyek, artikel, media | Alur draf dan publikasi tiap tipe lulus |
| 05 Kontak dan persiapan rilis | Form, SEO, analitik yang disetujui, keamanan, backup, deployment | Uji end-to-end, audit, pemulihan, dan pemeriksaan publikasi lulus |

Urutan detail dapat berubah sesuai jawaban bisnis dan ketersediaan materi. Kriteria yang bergantung pada keputusan pemilik produk ditandai dalam [questions.md](questions.md).

## 12. Risiko dan ketergantungan

- Status dan rincian sektor belum dikonfirmasi, sehingga publikasi konten harus menunggu verifikasi.
- Nama, domain, entitas hukum, dan catatan pemeriksaan merek dalam kit membutuhkan keputusan sebelum investasi merek atau peluncuran besar.
- Produk, karya klien, testimoni, dan kanal kontak perlu bahan serta izin publikasi.
- Tujuan penyimpanan media, penyedia email, hosting, dan kebutuhan privasi memengaruhi rancangan operasi.

Keputusan sementara dan keputusan final dicatat di [decisions.md](decisions.md).

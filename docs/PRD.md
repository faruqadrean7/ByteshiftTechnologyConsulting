# PRD ByteShift Technology

**Status dokumen** Draf untuk validasi pemilik produk

**Cakupan** Website induk perusahaan dan CMS internal

**Sumber** Brief yang diberikan pengguna, kit logo ByteShift-03, diskusi desain, dan implementasi repositori saat ini

Untuk wireframe, komponen, keadaan UI, alur CMS, dan handoff desain, gunakan [PRD desain UI/UX](design-prd.md) bersama [rencana halaman](page-plan.md).

## 1. Ringkasan produk

ByteShift Technology membutuhkan website induk yang lebih dulu menjelaskan identitas, arah, pendekatan solusi, wawasan, dan jalur kontak. Detail anggota sektor, usulan usaha, produk, dan proyek akan ditambahkan pada tahap berikutnya setelah materi dan statusnya disetujui. Tim internal nantinya mengelola konten melalui CMS. Website induk bersifat informatif.

Nama yang tampil sebagai identitas utama adalah **ByteShift Technology**. **ByteShift Group** hanya istilah publik. Logo dari kit ByteShift-03 adalah aset identitas utama. Entitas hukum masih dalam proses. Ejaan dan kepemilikan domain yang ditulis dalam jawaban pemilik perlu diverifikasi sebelum dipakai untuk metadata produksi.

## 2. Masalah dan hasil yang diinginkan

Pengunjung perlu memahami siapa ByteShift Technology, arah pengembangannya, dan cara memulai percakapan. Tim internal perlu menerbitkan informasi secara terkendali tanpa perubahan kode untuk setiap pembaruan. Layanan yang masih dikembangkan perlu dijelaskan secara jujur.

Hasil produk yang diinginkan mencakup identitas perusahaan yang konsisten, konten dua bahasa yang dapat diperbarui, pengalaman mobile yang baik, aksesibilitas, penemuan melalui mesin pencari, dan dasar arsitektur untuk ekspansi sektor di kemudian hari.

## 3. Pengguna

| Pengguna | Kebutuhan utama |
| --- | --- |
| Calon pelanggan, investor, atau mitra | Memahami perusahaan, pendekatan solusi, arah pengembangan, dan kontak |
| Pengunjung umum atau kandidat | Memahami identitas, visi, dan arah perusahaan |
| Editor | Menulis, menyimpan draf, meninjau perubahan, dan mengelola media |
| Admin | Mengelola akses, pengaturan situs, dan publikasi sesuai kewenangan |

Peran tambahan seperti reviewer dan penerjemah bergantung pada jawaban di [pertanyaan keputusan](questions.md).

## 4. Tujuan dan ukuran keberhasilan

| Tujuan | Cara mengukur | Status target |
| --- | --- | --- |
| Pengunjung memahami identitas perusahaan | Interaksi dengan Beranda dan Tentang | Target ditetapkan setelah analitik disetujui |
| Pengunjung dapat menghubungi perusahaan | Pengiriman formulir atau klik kanal kontak | Tujuan dan penerima perlu dikonfirmasi |
| Tim dapat memperbarui konten | Waktu dari draf hingga terbit dan keberhasilan publikasi | Baseline setelah CMS digunakan |
| Situs dapat digunakan dengan nyaman | Audit aksesibilitas, mobile, dan Core Web Vitals | Ambang teknis awal di bagian 9 |

Tidak ada angka klien, omzet, pengalaman, atau hasil bisnis yang diasumsikan.

## 5. Ruang lingkup website publik

| Halaman | Isi minimum | Sumber konten |
| --- | --- | --- |
| Beranda `/` | Identitas, hero, pengantar, pendekatan solusi, arah perusahaan, CTA | CMS untuk teks, template tetap untuk tata letak |
| Tentang `/about` | Profil, arah, prinsip, dan cara kerja yang sudah disetujui | CMS |
| Solusi `/solutions` | Pendekatan terhadap kebutuhan umum tanpa klaim produk yang belum tersedia | CMS |
| Insights `/insights` dan detail artikel | Artikel dengan kategori, penulis atau atribusi yang disetujui | CMS |
| Kontak `/contact` | Jalur kontak, form, informasi penanganan data | CMS dan konfigurasi aman |

Untuk rilis induk, navigasi awal adalah Beranda, Tentang, Solusi, Insights, dan Kontak. Halaman Sektor, Produk, dan Proyek menjadi ekspansi setelah kontennya siap. URL sektor mandiri disimpan sebagai konfigurasi per sektor dan hanya tampil ketika alamatnya benar-benar aktif. Halaman dan metadata ditujukan untuk bahasa Indonesia serta Inggris. Naskah terjemahan tetap perlu diperiksa pemilik konten.

Halaman `/sectors` dan `/sectors/{slug}` sudah ada sebagai fondasi teknis, tetapi dinonaktifkan pada rilis induk melalui `ENABLE_SECTORS`. Database sektor belum berisi konten terbit. Aktivasi dilakukan setelah materi dan status sektor disetujui.

## 6. Persyaratan fungsional

| ID | Persyaratan | Kriteria penerimaan |
| --- | --- | --- |
| WEB-01 | Navigasi desktop dan mobile | Semua tautan aktif, menu mobile dapat dipakai dengan keyboard dan ditutup kembali |
| WEB-02 | Halaman induk | Beranda, Tentang, dan Solusi menjelaskan perusahaan tanpa klaim sektor atau produk yang belum disetujui |
| WEB-03 | Ekspansi sektor dan karya | Detail sektor, produk, dan proyek muncul setelah status serta izin publikasi disetujui |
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
| Halaman | slug, bahasa, judul, ringkasan, bidang template tetap, metadata SEO, revisi, status publikasi |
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
| 02 Website induk | Beranda, Tentang, Solusi, navigasi, desain, dan dua bahasa | Isi jujur, responsif, dan dapat ditinjau pemilik proyek |
| 03 CMS halaman induk | Akun, sesi, persetujuan admin, API tulis, pratinjau, publikasi halaman dan artikel | Pemilik dapat mengelola konten induk tanpa perubahan kode |
| 04 Ekspansi sektor dan karya | Sektor, produk, proyek, artikel lanjutan, dan media | Hanya materi yang disetujui tampil publik |
| 05 Kontak dan persiapan rilis | Form, SEO, analitik yang disetujui, keamanan, backup, deployment | Uji end-to-end, audit, pemulihan, dan pemeriksaan publikasi lulus |

Urutan detail dapat berubah sesuai jawaban bisnis dan ketersediaan materi. Kriteria yang bergantung pada keputusan pemilik produk ditandai dalam [questions.md](questions.md).

## 12. Risiko dan ketergantungan

- Rincian sektor dan ide usaha sengaja ditunda oleh pemilik proyek. Fondasi teknis yang ada tidak menjadi alasan untuk menerbitkannya lebih awal.
- Nama, domain, entitas hukum, dan catatan pemeriksaan merek dalam kit membutuhkan keputusan sebelum investasi merek atau peluncuran besar.
- Produk, karya klien, testimoni, dan kanal kontak perlu bahan serta izin publikasi.
- Tujuan penyimpanan media, penyedia email, hosting, dan kebutuhan privasi memengaruhi rancangan operasi.

Keputusan sementara dan keputusan final dicatat di [decisions.md](decisions.md).

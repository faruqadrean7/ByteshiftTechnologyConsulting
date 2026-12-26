# PRD desain UI/UX — website induk ByteShift Technology

**Status:** Draf kerja untuk desain dan validasi pemilik proyek  
**Cakupan:** Website publik dua bahasa dan CMS internal untuk rilis website induk  
**Dokumen induk:** [PRD produk](PRD.md), [rencana layar](page-plan.md), [pedoman konten](content-guidelines.md), [keputusan](decisions.md)  
**Sumber:** Brief dan referensi visual dari pemilik, kit logo ByteShift-03, jawaban pemilik yang dirangkum di [owner-answers.md](owner-answers.md), serta kondisi repositori

Dokumen ini adalah spesifikasi untuk membuat wireframe, desain visual, prototipe, dan handoff UI. Pernyataan di sini diberi status berikut: **disetujui** berasal dari arahan pemilik; **usulan** adalah keputusan desain yang dapat diuji dan direvisi; **menunggu** memerlukan isi atau keputusan sebelum ditampilkan sebagai fakta publik.

## 1. Tujuan produk dan batas rilis

ByteShift Technology memerlukan website induk yang memperkenalkan perusahaan, menjelaskan pendekatan solusi, menyediakan wawasan melalui artikel, dan memberi jalur kontak. Pemilik serta tim internal perlu mengelola isi tanpa mengubah kode dan menyetujui perubahan sebelum terbit.

| Prioritas | Hasil yang harus dicapai pengunjung | Hasil yang harus dicapai pengelola |
| --- | --- | --- |
| 1 | Memahami siapa ByteShift Technology dan arah perusahaan | Memperbarui profil serta halaman utama |
| 2 | Memahami pendekatan solusi dan memulai percakapan | Mengelola CTA, kanal kontak, dan pesan masuk |
| 3 | Membaca artikel yang relevan | Menulis, menerjemahkan, meninjau, dan menerbitkan artikel |

**Disetujui:** identitas utama ByteShift Technology, logo dari kit, website induk lebih dulu, Next.js dan API Rust, dua bahasa Indonesia dan Inggris, CMS dengan template halaman tetap, login email dan kata sandi, persetujuan admin sebelum publikasi, hosting VPS/server sendiri. Detail sektor, produk, proyek, dan ide usaha ditunda.

**Tidak ada pada rilis induk:** katalog sektor, daftar produk aktif, portofolio klien tanpa izin, angka pencapaian, testimoni yang belum diverifikasi, login pelanggan, pembayaran, atau dashboard pelanggan. Rute sektor teknis yang sudah ada tetap tersembunyi dari publik sampai tahap ekspansi.

## 2. Audiens, kebutuhan, dan tugas utama

| Audiens | Pertanyaan yang ingin dijawab | Tugas UI utama |
| --- | --- | --- |
| Calon pelanggan | Siapa ByteShift, masalah apa yang bisa dibahas, bagaimana menghubungi? | Baca Beranda dan Solusi, lalu buka Kontak |
| Calon mitra atau investor | Apa arah dan pendekatan perusahaan? | Baca Tentang dan Insights, lalu menghubungi |
| Pengunjung umum | Apa identitas dan informasi resmi ByteShift? | Jelajahi halaman serta kanal resmi |
| Pemilik/admin | Apa yang perlu diperiksa dan diterbitkan? | Buka Dasbor, tinjau draf, kelola situs |
| Editor internal | Bagaimana menyusun konten tanpa menyentuh kode? | Edit halaman/artikel, unggah media, ajukan terbit |

Desain harus membantu pengunjung mencapai informasi inti dari navigasi utama, tanpa mewajibkan mereka mengenal struktur sektor yang belum diterbitkan. Prioritas CMS adalah jelasnya status konten dan aman dari publikasi yang tidak disengaja.

## 3. Peta informasi dan navigasi

Rilis induk terdiri dari **7 template publik dan 12 layar admin**. Rinciannya berada di [page-plan.md](page-plan.md). Dua bahasa menggunakan susunan yang sama; URL bahasa final diputuskan ketika routing dibangun.

```text
Publik
├─ Beranda
├─ Tentang
├─ Solusi
├─ Insights
│  └─ Detail artikel
├─ Kontak
└─ Privasi (footer dan tautan dari formulir)

Admin
├─ Login
├─ Dasbor
├─ Halaman → Editor halaman
├─ Artikel → Editor artikel
├─ Media
├─ Pesan masuk
├─ Persetujuan terbit
├─ Pengaturan situs
├─ Pengguna dan peran
└─ Akun saya
```

Header publik memuat logo, Tentang, Solusi, Insights, Kontak, pilihan bahasa, dan satu CTA kontak. Tautan logo membawa ke Beranda. Footer memuat navigasi utama, kanal resmi yang telah diverifikasi, dan Privasi. Menu mobile harus memiliki keadaan buka/tutup yang jelas. Di CMS, navigasi utama berbentuk sidebar desktop dan menu ringkas pada tablet.

## 4. Arah visual dan design system

### 4.1 Identitas

- **Disetujui:** gunakan logo ByteShift Technology asli dari kit, tanpa menggambar ulang atau mengubah proporsi. Aset yang kini digunakan pada situs adalah `apps/web/public/byteshift-logo.svg`; logo tersebut memuat aksen `#5C82FF`.
- **Usulan:** tampilan publik terasa premium, tenang, dan modern melalui dasar navy, ruang kosong yang cukup, tipografi editorial, garis halus, serta pergantian bidang gelap dan terang. Referensi visual dari pengguna menjadi acuan komposisi dan ritme, bukan sumber konten atau identitas merek.
- **Usulan warna awal untuk eksplorasi:** navy `#070D19`, navy sekunder `#0A1222`, permukaan terang `#F7F9FC`, teks terang `#F7F9FF`, teks gelap `#0B1730`, biru logo `#5C82FF`. Pilihan akhir harus diuji kontrasnya dan dikunci sebagai token, bukan warna lepas di tiap layar.
- **Menunggu:** font resmi selain yang ada di kit, varian logo untuk semua latar, dan panduan ruang aman final jika aset kit tambahan tersedia. Desainer menyiapkan opsi tipografi yang mendukung Indonesia dan Inggris serta lisensi web yang jelas.

### 4.2 Tata letak dan hierarki

| Elemen | Arahan desain |
| --- | --- |
| Grid | Usulan 12 kolom desktop, 8 tablet, 4 mobile; kontainer maksimum sekitar 1200–1280 px |
| Spasi | Sistem kelipatan 4 atau 8 px; jarak antarseksi cukup besar untuk ritme editorial |
| Tipografi | H1 kuat dan ringkas, H2 jelas, body mudah dibaca; ukuran diatur responsif, bukan dipaksakan seragam |
| Tombol | Primer biru, sekunder outline/teks; keadaan hover, fokus, aktif, loading, disabled |
| Kartu | Permukaan tenang, garis tipis, konten dapat dibaca tanpa bergantung pada gambar |
| Ilustrasi | Abstraksi infrastruktur digital yang relevan; gambar manusia atau klien hanya bila ada materi resmi |
| Gerak | Transisi ringan untuk menu dan perubahan keadaan; hormati `prefers-reduced-motion` |

Ukuran akhir ditentukan setelah pengujian konten riil di layar 320 px, 375 px, 768 px, 1024 px, dan desktop lebar. Desain tidak boleh memiliki overflow horizontal. Warna dan bentuk dashboard admin mengikuti merek, dengan prioritas keterbacaan tabel dan formulir.

### 4.3 Komponen yang perlu dirancang

Header, menu mobile, footer, pilihan bahasa, breadcrumb bila perlu, tombol, tautan, kartu artikel, label/status, CTA band, accordion FAQ bila kontennya tersedia, pagination, input teks, textarea, select, pencarian, filter, unggah berkas, modal konfirmasi, toast/status inline, tab bahasa, pratinjau, perbandingan revisi, tabel/list, sidebar admin, empty state, skeleton/loading, dan panel detail pesan.

Setiap komponen perlu spesifikasi default, hover, fokus keyboard, aktif, disabled, loading, error, sukses, dan keadaan isi panjang bila relevan. Hindari interaksi yang hanya bisa ditemukan melalui hover.

## 5. Spesifikasi layar publik

### P01 — Beranda `/`

**Tujuan:** pengunjung mengerti identitas dan pendekatan ByteShift dalam satu kunjungan singkat lalu dapat membuka Solusi atau Kontak.

| Urutan | Bagian | Isi dan perilaku | Status isi |
| --- | --- | --- | --- |
| 1 | Header | Logo, menu, pilihan bahasa, CTA Kontak | Struktur disetujui |
| 2 | Hero | Eyebrow, satu H1, uraian singkat, CTA utama ke Kontak, CTA sekunder ke Tentang/Solusi, ilustrasi | Naskah final menunggu |
| 3 | Pengantar | Siapa ByteShift dan arah perusahaan, tautan Tentang | Naskah final menunggu |
| 4 | Pendekatan solusi | Kebutuhan umum dan cara ByteShift mendekatinya, tautan Solusi | Status penawaran perlu jelas |
| 5 | Arah perusahaan | Fokus dan prinsip yang telah disetujui | Naskah visi/misi menunggu |
| 6 | Insights terbaru | Artikel terbit terbaru, tautan semua artikel | Sembunyikan bila belum ada artikel |
| 7 | CTA penutup | Ajakan diskusi dan jalur kontak | Naskah final menunggu |
| 8 | Footer | Navigasi, kanal resmi, privasi | Kanal perlu diverifikasi |

**Desain mobile:** judul dan CTA terbaca sebelum ilustrasi; ilustrasi boleh diperkecil atau disederhanakan. Tidak ada carousel wajib. Jangan menaruh angka, logo klien, atau testimonial placeholder sebagai isi publik.

### P02 — Tentang `/about`

Pembuka identitas → profil singkat → arah perusahaan → prinsip → cara kerja → CTA Kontak. Desain harus menerima konten yang belum panjang tanpa terlihat kosong. Visi, misi, sejarah, lokasi, dan klaim badan hukum hanya ditampilkan setelah naskah serta faktanya disetujui. Satu H1, subjudul jelas, tautan lanjut ke Solusi.

### P03 — Solusi `/solutions`

Pembuka → kebutuhan atau persoalan yang relevan → pendekatan ByteShift → langkah kerja tingkat tinggi → FAQ jika sudah ada isi → CTA Kontak. Kartu solusi menjelaskan pendekatan, bukan mengklaim produk tersedia. Jika detail layanan belum disetujui, desain dapat memakai bagian naratif yang lebih sedikit tanpa kartu kosong.

### P04 — Insights `/insights`

Pembuka → artikel unggulan hanya jika layak → daftar artikel → kategori/filter bila jumlah artikel memerlukannya → pagination. Kartu memuat judul, ringkasan, tanggal, kategori, dan gambar bila tersedia. Keadaan tanpa artikel menampilkan penjelasan singkat tanpa konten contoh. Pencarian adalah peningkatan setelah volume artikel memerlukannya.

### P05 — Detail artikel `/insights/[slug]`

Breadcrumb/kembali → kategori → H1 → ringkasan → atribusi dan tanggal → gambar utama opsional → isi terstruktur → artikel terkait bila ada → CTA relevan. Desain isi mengakomodasi heading, paragraf, daftar, kutipan, gambar dengan caption, dan tautan. Lebar kolom baca dijaga nyaman; gambar tidak memaksa crop yang menghilangkan informasi.

### P06 — Kontak `/contact`

Pengantar → kanal resmi → formulir → keterangan penggunaan data dan tautan Privasi. Form awal dirancang berisi nama, email, nomor WhatsApp wajib, topik, dan pesan. Pertanyaan tujuan pengiriman, penerima, masa simpan, dan teks privasi harus diselesaikan sebelum form aktif. UI menampilkan validasi per bidang, loading saat kirim, keberhasilan, kegagalan yang dapat dicoba ulang, dan perlindungan spam yang tidak menghalangi pengguna sah. Jangan menjanjikan waktu respons tertentu.

### P07 — Privasi `/privacy`

Halaman teks terstruktur untuk data yang dikumpulkan, tujuan, penyimpanan, pihak terkait, hak pengunjung, kontak, dan tanggal berlaku. UI harus nyaman dibaca, memiliki heading bertingkat, dan tautan balik ke Kontak. Naskah final memerlukan tinjauan pemilik sebelum publikasi.

### Keadaan publik lintas halaman

404 dengan jalan kembali; kesalahan layanan yang tidak membocorkan detail internal; artikel tidak terbit tidak bisa diakses; tautan bahasa menuju padanan yang tersedia; jika terjemahan belum disetujui, jangan menampilkan campuran dua bahasa tanpa penanda. Header, CTA, metadata, dan footer perlu diuji pada isi pendek serta panjang.

## 6. Spesifikasi layar admin CMS

### A01–A02 — Login dan Dasbor

- **Login:** email, kata sandi, tampilkan/sembunyikan kata sandi, validasi, kesalahan autentikasi yang aman, loading, dan alur pemulihan akses. Bentuk pemulihan akses final mengikuti mekanisme akun yang dibangun.
- **Dasbor:** prioritas tindakan di atas angka. Tampilkan konten menunggu persetujuan, draf saya, artikel terbaru, pesan belum ditindaklanjuti, dan aktivitas penting. Setiap ringkasan menuju daftar terfilter. Tampilkan empty state yang memberi tindakan pertama.

### A03–A04 — Daftar dan editor halaman

Daftar halaman memuat nama template, status ID/EN, revisi terbit, terakhir diubah, editor, dan aksi buka/pratinjau. Hanya halaman tetap dari rilis induk yang dapat diedit. Editor menggunakan bidang per bagian, bukan canvas bebas. Susunan yang disarankan: judul halaman dan status di atas, tab bahasa, navigasi bagian di samping, form utama, lalu bar aksi Simpan draf, Pratinjau, dan Ajukan terbit. SEO berada pada bagian tersendiri. Peringatan perubahan belum tersimpan dan kesalahan validasi harus jelas.

Form tiap template mengikuti [page-plan.md](page-plan.md): Beranda, Tentang, Solusi, Kontak, dan Privasi. Insights sebagai halaman daftar memakai teks pembuka dan metadata yang dapat dikelola melalui editor halaman. Bidang untuk section opsional memiliki kontrol tampil/sembunyi dan tidak menghasilkan celah kosong di publik.

### A05–A06 — Daftar dan editor artikel

Daftar artikel memuat judul, kategori, status, bahasa, pembuat, tanggal, pencarian, filter, dan aksi buat. Editor memuat judul, slug, ringkasan, isi terstruktur, kategori, atribusi, gambar utama, alt text, dan SEO. Tab ID/EN memperlihatkan kelengkapan tiap bahasa. Simpan draf tidak sama dengan publikasi. Penghapusan permanen tidak menjadi aksi utama; arsipkan dengan konfirmasi dan perlindungan tautan artikel terbit.

### A07 — Pustaka media

Unggah, daftar/grid, cari, pilih untuk konten, edit alt text dan atribusi/hak pakai, lihat ukuran serta lokasi pemakaian. Maksimum gambar 2 MB sesuai jawaban pemilik. UI menolak format atau ukuran yang tidak valid dengan pesan yang dapat ditindaklanjuti. Aset yang sedang dipakai tidak boleh terhapus tanpa penjelasan dampaknya.

### A08 — Pesan masuk

Daftar dan panel detail menampilkan waktu, identitas pengirim, topik, isi, status tindak lanjut, dan catatan internal. Aksi minimum: tandai baru, sedang ditangani, selesai. Data pribadi tidak ditampilkan di ringkasan dasbor secara berlebihan. Ekspor hanya jika kebutuhan dan hak aksesnya disetujui.

### A09 — Persetujuan terbit

Antrean memuat jenis konten, bahasa, pengaju, waktu, status, dan jumlah perubahan. Panel tinjauan memperlihatkan draf berdampingan atau perbedaan dengan versi terbit, pratinjau responsif, catatan, serta aksi Terbitkan/Kembalikan. Publik selalu membaca revisi terakhir yang sudah terbit sampai keputusan baru berhasil. Bila dua bahasa diterbitkan pada waktu berbeda, UI harus menjelaskan status masing-masing.

### A10–A12 — Pengaturan, pengguna, akun

- **Pengaturan situs:** navigasi, CTA, kanal kontak, metadata global, dan tautan sosial resmi. Hanya peran berwenang dapat menyimpan. Opsi teknis yang berisiko tetap dikelola developer sesuai jawaban pemilik.
- **Pengguna dan peran:** daftar akun, status, email, peran, tambah atau undang, ubah peran, nonaktifkan dengan konfirmasi. Pemilik adalah admin awal; desain tidak perlu memaksakan alur tim besar.
- **Akun saya:** nama, email, ganti kata sandi, sesi aktif, dan keluar. Perubahan kredensial memerlukan umpan balik jelas.

## 7. Alur utama dan aturan keadaan

| Alur | Langkah UI | Hasil yang harus terlihat |
| --- | --- | --- |
| Pengunjung menghubungi | Beranda/Solusi → Kontak → isi form → kirim | Validasi dan hasil kirim jelas; tidak ada janji respons langsung |
| Editor memperbarui halaman | Daftar → editor → simpan draf → pratinjau → ajukan | Label status berubah; publik tetap melihat revisi terbit |
| Admin menerbitkan | Antrean → bandingkan → setujui → terbitkan | Revisi dan waktu terbit tercatat; halaman publik berubah setelah berhasil |
| Admin mengembalikan | Antrean → beri alasan → kembalikan | Editor melihat catatan dan dapat memperbaiki draf |
| Editor menulis artikel | Buat → isi ID/EN → unggah media → pratinjau → ajukan | Kekurangan isi dan bahasa terlihat sebelum pengajuan |
| Admin menangani pesan | Dasbor/Pesan masuk → detail → status/catatan | Status tindak lanjut dan waktu tercatat |

Status konten yang perlu divisualkan: **draf, diajukan, perlu revisi, terbit, arsip**. Untuk konten yang pernah terbit, draf perubahan dan versi publik dapat ada bersamaan. Label tidak boleh hanya mengandalkan warna. Perubahan yang gagal tersimpan tidak boleh terlihat berhasil. Aksi berisiko seperti arsip, nonaktif akun, dan terbitkan memakai konfirmasi yang menyebut objeknya.

## 8. Bahasa, konten, dan batas editorial

Bahasa Indonesia menjadi dasar naskah awal, bahasa Inggris disiapkan dengan padanan yang ditinjau manusia. UI menyediakan tab bahasa dengan indikator lengkap, draf, dan terbit. Ruang teks harus mengakomodasi terjemahan yang lebih panjang. Nama merek tetap **ByteShift Technology**. Tagline bahasa Inggris yang pernah disetujui dapat dipakai setelah konteks dan penempatannya ditinjau; padanan Indonesia masih menunggu naskah final.

Konten contoh boleh dipakai di file desain atau staging dengan label **contoh**, tetapi tidak disiapkan sebagai revisi publik. Jangan mengisi logo klien, testimoni, metrik, lokasi, status badan hukum, atau tanggal sejarah dengan asumsi. Klaim dan gambar memerlukan sumber serta izin. Visual pertama memakai ilustrasi yang relevan. Semua gambar bermakna memiliki alt text; gambar dekoratif ditandai sesuai kebutuhan implementasi.

## 9. Aksesibilitas, responsivitas, dan kualitas

- Sasaran alur utama adalah WCAG 2.2 AA: struktur heading, urutan fokus, label input, pesan kesalahan terkait bidang, kontras, area sentuh memadai, dan navigasi penuh dengan keyboard.
- Fokus terlihat pada menu, pilihan bahasa, CTA, kontrol CMS, tabel, modal, dan editor. Modal mengelola fokus saat dibuka/ditutup. Status sukses/gagal diumumkan kepada pembaca layar.
- Publik dirancang dari 320 px hingga desktop lebar. Tidak ada overflow horizontal. Admin diprioritaskan pada desktop dan tetap dapat digunakan pada tablet; tabel dapat berubah menjadi kartu pada lebar sempit.
- Animasi ringan hanya mendukung orientasi atau umpan balik. Sediakan keadaan reduced motion.
- Gambar dan font dipilih dengan pertimbangan performa. Sasaran teknis awal PRD produk: LCP < 2,5 s, INP < 200 ms, CLS < 0,1 pada persentil ke-75 ketika data lapangan tersedia.
- Setiap halaman publik memiliki judul, deskripsi, canonical setelah domain diverifikasi, Open Graph, dan struktur heading yang wajar. Admin dan pratinjau draf tidak diindeks.

## 10. Data, keamanan, dan privasi yang memengaruhi UI

Admin memerlukan sesi aman dan hak akses per aksi. UI menyembunyikan tindakan yang tidak diizinkan, sementara API tetap menegakkan hak akses. Pratinjau draf hanya untuk pengguna berwenang. Tampilkan riwayat perubahan penting: siapa, kapan, tindakan, dan revisi. Form kontak mengumpulkan data pribadi; tujuan, pemberitahuan privasi, penanganan spam, dan masa simpan harus siap sebelum aktif. Jangan menaruh nilai rahasia, token, atau detail server pada layar desain atau contoh data.

## 11. Analitik dan pengukuran

Peristiwa yang diusulkan: klik CTA utama, klik kanal kontak, buka form, pengiriman form berhasil/gagal, buka artikel, dan perubahan bahasa. Dashboard admin boleh menampilkan hitungan konten dan pesan dari data internal; metrik pengunjung hanya tampil setelah platform analitik dan aturan privasi dipilih. Hindari grafik tanpa tujuan keputusan yang jelas.

## 12. Keluaran desain dan kriteria selesai

| Keluaran | Isi minimum |
| --- | --- |
| Peta alur | Jalur pengunjung ke Kontak serta editor ke publikasi |
| Wireframe | 7 template publik dan 12 layar admin; variasi keadaan penting |
| Design system | Warna, tipografi, grid, spasi, ikon, komponen, interaksi, dan aturan logo |
| Desain visual | Desktop dan mobile publik; desktop dan tablet untuk alur admin utama |
| Prototipe | Menu mobile, pilihan bahasa, formulir kontak, editor, pratinjau, persetujuan |
| Handoff | Nama komponen, ukuran, perilaku, validasi, konten ID/EN, aset, dan catatan aksesibilitas |

Desain siap masuk implementasi bila: setiap layar memiliki tujuan dan CTA yang jelas; konten yang belum ada memiliki keadaan kosong atau section opsional; bahasa ID/EN dan status revisi tergambar; form memiliki error/loading/sukses; aksi publikasi dan penghapusan memiliki konfirmasi; tampilan mobile tidak kehilangan informasi penting; dan pemilik menyetujui naskah serta elemen merek yang akan terbit.

## 13. Hal yang masih perlu diputuskan sebelum publikasi

1. Naskah final profil, arah, visi/misi, dan uraian solusi yang boleh dinyatakan publik.
2. Teks bahasa Inggris yang telah ditinjau dan padanan Indonesia untuk tagline.
3. Ejaan serta kepemilikan domain final untuk canonical, metadata, dan tautan produksi.
4. Teks privasi, tujuan dan penerima formulir, masa simpan data, serta kanal notifikasi.
5. Kanal sosial dan nomor WhatsApp resmi yang akan ditampilkan; informasi kontak dari PDF perlu dicek kembali saat penerbitan.
6. Aset ilustrasi/foto serta izin pakainya, pilihan font final, dan varian logo yang cocok untuk latar terang.
7. Platform analitik dan konsekuensi privasinya.

Keputusan yang belum ada tidak menghalangi wireframe dan komponen. Desain menggunakan label konten sementara yang terlihat jelas dalam file kerja, lalu menggantinya dengan naskah yang disetujui sebelum rilis.

# Milestone 01 — fondasi konten sektor

Fondasi ini dipertahankan sebagai hasil teknis. Setelah pemilik proyek memprioritaskan website induk, halaman sektor publik dinonaktifkan secara default sampai tahap ekspansi.

## Tujuan

Membuktikan alur penyimpanan konten sektor di PostgreSQL hingga tampil di website publik. Perubahan draf tidak boleh terlihat oleh pengunjung sebelum versi tersebut diterbitkan. Milestone ini menyiapkan skema dan API baca publik. Antarmuka editor dan API tulis dengan autentikasi menjadi pekerjaan milestone berikutnya.

## Keputusan konten

- Nama utama situs adalah ByteShift Technology. Logo menggunakan aset asli dari kit yang diberikan.
- Delapan nama sektor dari brief digunakan sebagai taksonomi awal. Aktivitas, status, dan isi detail belum dianggap fakta sampai diverifikasi pemilik konten.
- Konten sektor memiliki `slug`, nama, ringkasan, masalah yang dijawab, fokus teknologi, rencana layanan, dan status pengembangan.
- Status pengembangan yang diizinkan adalah `exploring`, `building`, dan `coming_soon`. Label ini harus disetujui per sektor sebelum dipublikasikan.
- Tidak ada contoh klien, angka bisnis, atau klaim produk yang dimasukkan ke database sebagai konten terbit.

## Model revisi

`sector_entries` menyimpan identitas dan penunjuk `published_revision_id`. `sector_revisions` menyimpan salinan konten yang tidak diubah setelah dibuat. Trigger database menolak perubahan revisi dan mencatat setiap perpindahan publikasi dalam `sector_publication_events`. Revisi terbaru tanpa penunjuk publikasi tetap menjadi draf. API publik hanya melakukan join ke revisi yang ditunjuk oleh `published_revision_id`. Foreign key gabungan memastikan revisi terbit milik sektor yang sama.

Ketika API tulis ditambahkan, pembuatan revisi dan pemindahan penunjuk publikasi harus dijalankan dalam transaksi. Perubahan bersamaan perlu pemeriksaan nomor revisi untuk mencegah editor menimpa pekerjaan editor lain.

## Kriteria selesai

1. Database lokal dapat dimulai dengan `make db-up` dan migrasi berjalan otomatis saat API dimulai.
2. API publik menampilkan daftar dan detail hanya untuk sektor yang memiliki revisi terbit.
3. Revisi draf baru tidak mengubah konten yang terlihat publik sampai penunjuk publikasi dipindahkan.
4. Halaman `/sectors` dan `/sectors/[slug]` membaca API publik. Jika belum ada konten terbit, halaman daftar menampilkan keadaan kosong yang jujur.
5. Lint dan build Next.js, format dan tes Rust, serta tes perilaku database lulus.

## Lanjutan

Milestone berikutnya menambahkan akun editor, sesi yang aman, peran, API tulis, pratinjau draf, dan layar admin. Berikutnya lagi mencakup jenis konten lain, media, kontak, SEO lengkap, observabilitas, pencadangan, dan proses deployment. Kredensial database dalam `compose.yaml` hanya untuk pengembangan lokal.

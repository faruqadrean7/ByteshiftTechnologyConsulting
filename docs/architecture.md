# Arsitektur pengembangan

## Batas aplikasi

- `apps/web` menampilkan situs publik dan nantinya area editor. Komponen UI berada di `components`, data sementara di `content`, dan kode akses API nanti di `lib`.
- `apps/api` adalah layanan Rust untuk konten dan administrasi. `src/http` berisi route HTTP, sementara `migrations` menyimpan perubahan skema PostgreSQL. Modul domain dan akses data untuk API tulis ditambahkan bersama fitur editor.
- `docs` mencatat keputusan lintas aplikasi. Tidak perlu membuat paket bersama sebelum ada kode atau kontrak yang benar-benar digunakan oleh keduanya.

## Rencana CMS

Mulai dengan sektor sebagai jenis konten pertama, kemudian halaman, produk, proyek, artikel, dan media. Setiap konten perlu status draf atau terbit, slug stabil, waktu revisi, dan riwayat perubahan. API publik hanya menyajikan konten terbit. API admin membutuhkan autentikasi dan hak akses editor. PostgreSQL digunakan untuk skema awal dan direncanakan untuk produksi.

Kontrak API baca publik dicatat di [openapi.yaml](openapi.yaml). Tipe frontend sementara mengikuti kontrak ini. Saat jumlah endpoint bertambah, tipe frontend sebaiknya dihasilkan otomatis dari kontrak agar definisi konten tidak berbeda di dua bahasa.

## Lingkungan pengembangan

Jalankan `make install` dan `make db-up` dari akar repositori. Jalankan `make dev-api` dan `make dev-web` di terminal terpisah. `make check` menjalankan pemeriksaan kedua aplikasi dan membutuhkan database lokal untuk tes integrasi. Salin `.env.example` ke `.env.local` atau `.env` hanya saat nilai lokal perlu diubah. Jangan simpan kredensial produksi dalam Git.

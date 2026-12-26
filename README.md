# ByteShift Technology

Fondasi website perusahaan dengan frontend Next.js dan API Rust. Implementasi CMS, autentikasi editor, database, dan pengelolaan media akan dibangun pada tahap berikutnya.

## Struktur

- `apps/web` — Next.js App Router, TypeScript, Tailwind CSS.
- `apps/api` — API Rust menggunakan Axum dan SQLx.
- `docs` — keputusan arsitektur dan arah CMS.
- `Makefile` — perintah pengembangan dari akar repositori.
- `compose.yaml` — PostgreSQL untuk pengembangan lokal.
- `compose.prod.yaml` — rancangan layanan untuk VPS dengan Caddy dan HTTPS.

Peta seluruh dokumen kerja ada di [docs/README.md](docs/README.md). Mulai dari [PRD](docs/PRD.md) dan [pertanyaan untuk pemilik proyek](docs/questions.md). Cakupan fondasi yang sudah dibangun ada di [milestone 01](docs/milestone-01.md).

## Menjalankan secara lokal

Pastikan Node.js 20.9+, Rust stable, dan `make` tersedia. Jalankan dari akar repositori. Makefile memakai instalasi Rust cloud jika tersedia, atau `cargo` dari `PATH` pada komputer pribadi.

```bash
make install
```

Mulai database lokal, lalu jalankan API dan frontend di dua terminal.

```bash
make db-up
make dev-api
make dev-web
```

Website tersedia di `http://localhost:3000`. Pemeriksaan API tersedia di `http://127.0.0.1:4000/api/health`. Fondasi sektor tetap ada, tetapi halaman `/sectors` dan detailnya dinonaktifkan secara default sampai tahap ekspansi. Database kosong pada awalnya, karena isi dan status sektor belum diverifikasi.

UI publik untuk website induk tersedia pada Beranda, Tentang, Solusi, Insights, Kontak, dan Privasi. Pratinjau desain admin tersedia saat `next dev` pada `/ui/admin` dan tidak tersedia pada build produksi. Lihat [laporan UI per halaman](docs/ui-review.md) untuk daftar seluruh layar dan status fungsinya.

## Pemeriksaan

Jalankan `make check` untuk lint dan build frontend serta format, tes, dan check Rust.

## Arah CMS

CMS akan mengelola halaman, sektor, produk, proyek, artikel, navigasi, serta aset media melalui API Rust. Skema revisi sektor dan API baca publik sudah tersedia. Tahap berikutnya mencakup peran editor, autentikasi, API tulis, alur draf dan publikasi, serta antarmuka admin. Konten publik hanya mengambil revisi yang ditandai terbit. Status sektor dan produk harus diisi berdasarkan kondisi sebenarnya sebelum dipublikasikan.

## CI dan deployment

GitHub Actions pada `.github/workflows/ci.yml` menjalankan lint, build, tes API dengan PostgreSQL, dan build kedua image Docker untuk setiap push atau pull request. Konfigurasi VPS serta langkah rilis dijelaskan di [docs/deployment.md](docs/deployment.md). Belum ada deployment otomatis ke server tanpa alamat dan akses VPS yang dipilih.

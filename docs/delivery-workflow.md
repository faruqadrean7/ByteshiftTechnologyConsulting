# Alur pengerjaan dan rilis

## Dari kebutuhan ke perubahan

1. Pilih satu hasil pengguna atau kebutuhan operasional dari PRD.
2. Periksa pertanyaan dan keputusan terkait. Tandai asumsi yang dipakai untuk perubahan tersebut.
3. Tentukan kriteria penerimaan yang dapat diamati, kontrak API, perubahan data, dan dampak pada halaman.
4. Implementasikan jalur data dan UI yang diperlukan. Tambahkan tes pada aturan berisiko.
5. Jalankan pemeriksaan lokal yang relevan dan tinjau diff untuk file yang tidak sengaja berubah.
6. Review hasil bersama pemilik konten atau tim sesuai jenis perubahan, lalu rilis melalui alur yang disetujui.

## Pemeriksaan lokal

```bash
make install
make db-up
make check
```

Untuk menjalankan aplikasi, gunakan `make dev-api` dan `make dev-web` di terminal terpisah. `make check` menjalankan lint dan build Next.js, format, tes, serta check Rust. CI di `.github/workflows/ci.yml` mengulang pemeriksaan inti dengan PostgreSQL sementara.

## Matriks pemeriksaan perubahan

| Jenis perubahan | Pemeriksaan utama |
| --- | --- |
| Halaman dan komponen | Lint, build, navigasi, mobile, keyboard, status kosong dan gagal |
| Konten CMS | Pratinjau, metadata, tautan, klaim, status, izin media |
| API | Kontrak respons, validasi input, status HTTP, otorisasi, tes integrasi |
| Migrasi | Database baru, database dengan data lama yang relevan, rollback operasional jika tersedia |
| Kontak | Validasi, spam, tujuan pengiriman, pesan sukses atau gagal, privasi |

## Rilis bertahap

Gunakan lingkungan pengembangan untuk membangun fitur, staging untuk peninjauan jika disediakan, dan produksi untuk konten yang sudah disetujui. Sebelum rilis, pastikan migrasi dan backup siap, variabel lingkungan tersedia, serta pemeriksaan CI lulus. Setelah rilis, lakukan smoke test dan pantau log. Cara deployment, pemilik akses, dan target pemulihan menunggu jawaban operasional.

## Definisi selesai

Sebuah pekerjaan selesai ketika perilaku yang diminta berjalan, kriteria penerimaannya diperiksa, dokumentasi atau kontrak diperbarui bila terdampak, dan batas yang masih ada dinyatakan jelas. Status “siap produksi” memerlukan tambahan verifikasi operasi, keamanan, konten, dan persetujuan rilis.

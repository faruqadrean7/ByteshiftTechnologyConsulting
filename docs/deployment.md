# Persiapan penayangan di VPS

Pilihan hosting saat ini adalah VPS atau server milik sendiri. Konfigurasi ini menyiapkan empat layanan dalam `compose.prod.yaml`, yaitu Caddy untuk HTTPS, Next.js, API Rust, dan PostgreSQL. Hanya Caddy membuka port publik 80 dan 443. Database dan API berada di jaringan internal Docker.

## Prasyarat sebelum rilis

- VPS Linux yang didukung Docker Engine dan Docker Compose, dengan kapasitas memori dan disk yang akan ditentukan dari perkiraan beban.
- Domain yang dimiliki dan DNS `A` atau `AAAA` mengarah ke VPS.
- Port 80 dan 443 terbuka untuk penerbitan sertifikat TLS oleh Caddy.
- Akses Git untuk mengambil revisi yang sudah lulus CI.
- Lokasi backup terenkripsi di luar VPS dan penanggung jawab pemulihannya.
- Konten publik, kebijakan privasi, kanal kontak, dan keputusan merek sudah disetujui.

## Variabel produksi

Salin `.env.production.example` menjadi `.env.production` **di VPS**. Isi `SITE_DOMAIN` dengan domain sebenarnya dan gunakan kata sandi database acak yang kuat. `POSTGRES_PASSWORD` dan kata sandi di `DATABASE_URL` harus sama. Karakter khusus dalam kata sandi pada URL perlu dienkode sesuai aturan URL. `ENABLE_SECTORS=false` menjaga halaman sektor tidak tampil selama rilis induk. Ketika ekspansi sektor disetujui, ubah menjadi `true` dan bangun ulang image web. Simpan file dengan izin terbatas dan jangan masukkan ke Git. Kredensial contoh dalam repository hanya untuk dokumentasi.

## Menjalankan versi yang sudah disetujui

Setelah checkout berada pada commit yang dipilih dan variabel produksi siap, periksa konfigurasi lalu mulai layanan.

```bash
docker compose --env-file .env.production -f compose.prod.yaml config --quiet
docker compose --env-file .env.production -f compose.prod.yaml up -d --build
docker compose --env-file .env.production -f compose.prod.yaml ps
```

API menjalankan migrasi database saat startup. Saat skema dan volume data sudah dipakai di produksi, siapkan backup dan rencana pemulihan sebelum pembaruan. Gunakan revisi Git yang sudah melalui CI, bukan perubahan lokal di VPS.

## Pemeriksaan setelah rilis

1. Buka `https://DOMAIN/` dari luar VPS. Pastikan sertifikat TLS valid dan halaman memuat tanpa error.
2. Periksa log Caddy, web, API, dan database dengan `docker compose --env-file .env.production -f compose.prod.yaml logs --tail=100`.
3. Periksa API dari jaringan internal tanpa membuka port API ke Internet. Contohnya jalankan `node -e "fetch('http://api:4000/api/health').then(r => r.json()).then(console.log)"` di kontainer web.
4. Pastikan `/sectors` belum tersedia pada rilis induk. Periksa halaman tersebut kembali ketika ekspansi sektor diaktifkan dan kontennya sudah disetujui.

## Batas saat ini

Konfigurasi ini belum dideploy ke VPS karena alamat server, domain, kredensial, dan persetujuan konten belum diberikan. CI menyiapkan pemeriksaan dan build image. Publikasi ke VPS dilakukan setelah informasi tersebut tersedia. CMS editor dan form kontak juga masih tahap berikutnya.

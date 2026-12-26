# Deployment produksi di VPS

Stack produksi ada di `compose.prod.yaml`: Caddy menerima HTTP/HTTPS, Next.js melayani halaman publik dan admin, Rust melayani `/api/*`, dan PostgreSQL menyimpan data. Hanya port 80 dan 443 yang dipublikasikan Docker. Database berada di jaringan Docker internal; data PostgreSQL, unggahan media, serta sertifikat Caddy memakai volume persisten.

## Informasi yang harus tersedia

- Alamat Tailscale VPS `100.104.62.27` (diberikan pemilik), akun SSH yang berwenang, serta cara mengambil revisi Git yang sudah disetujui. Lingkungan Cloud pengembangan saat ini belum tergabung ke tailnet, sehingga alamat tersebut belum dapat dijangkau dari sini. Gunakan SSH melalui Tailscale untuk administrasi VPS. Batasi SSH publik dengan firewall sesuai kebijakan server.
- Domain yang **ejaan dan kepemilikannya telah diverifikasi**, DNS `A`/`AAAA` yang mengarah ke VPS, dan port publik 80/443 terbuka agar Caddy dapat memperoleh sertifikat TLS. Ejaan domain dalam jawaban pemilik masih perlu diverifikasi; jangan menebaknya.
- Docker Engine dengan Compose plugin, ruang disk untuk database dan media, serta tujuan backup di luar VPS. Tentukan retensi, RPO, dan RTO bersama pemilik sebelum mengandalkannya untuk pemulihan.
- Materi publik, kebijakan privasi, dan kanal kontak yang sudah disetujui untuk rilis.

## Menyiapkan rahasia

Di VPS, salin `.env.production.example` ke `.env.production`, lalu jalankan `chmod 600 .env.production`. Isi `SITE_DOMAIN` tanpa skema atau garis miring. Gunakan dua kata sandi acak yang berbeda untuk PostgreSQL dan bootstrap admin. `POSTGRES_PASSWORD` harus sama dengan kata sandi dalam `DATABASE_URL`; enkode karakter khusus dalam bagian kata sandi URL. Jangan commit, tempel ke log, atau kirim file ini melalui chat. Hanya pengguna tepercaya dengan akses Docker dan root boleh membaca rahasia produksi; environment kontainer juga dapat dilihat oleh pengguna tersebut.

`ADMIN_EMAIL` dan `ADMIN_PASSWORD` dipakai bersama hanya pada startup pertama untuk membuat admin saat tabel pengguna kosong. Sesudah login admin berhasil, hapus **kedua** nilai dari `.env.production` dan jalankan ulang API (`docker compose --env-file .env.production -f compose.prod.yaml up -d --no-deps --force-recreate api`). Simpan akses pemulihan di pengelola rahasia yang disetujui. Compose menetapkan `ADMIN_ALLOWED_ORIGIN=https://$SITE_DOMAIN`, `COOKIE_SECURE=true`, dan `MEDIA_DIR=/var/lib/byteshift/uploads`. Ubah domain hanya setelah DNS dan TLS siap. `ENABLE_SECTORS=false` menjaga ekspansi sektor tidak tampil; mengubahnya memerlukan build ulang web.

## Rilis awal dan pembaruan

Lakukan semua perintah dari akar checkout di VPS pada commit yang sudah lulus CI. Jangan melakukan rilis dari perubahan lokal yang belum ditinjau.

```bash
docker compose --env-file .env.production -f compose.prod.yaml config --quiet
docker compose --env-file .env.production -f compose.prod.yaml build
docker compose --env-file .env.production -f compose.prod.yaml up -d --no-build --wait
docker compose --env-file .env.production -f compose.prod.yaml ps
```

API menjalankan migrasi SQLx **sebelum** membuka listener. Health check API akan gagal bila migrasi gagal, sehingga web dan Caddy tidak dilanjutkan sebagai layanan sehat. Untuk pembaruan, catat commit yang sedang berjalan, baca migrasi baru dan kompatibilitasnya dengan kode lama, lalu jalankan backup terenkripsi di bawah ini **sebelum** checkout/build/start commit baru. Gunakan jendela pemeliharaan untuk perubahan skema yang tidak kompatibel. Jangan jalankan dua versi API dengan migrasi yang saling bertentangan. Setelah build commit baru, jalankan `up -d --no-build --wait` dan pemeriksaan berikut. `up` mengganti kontainer tanpa menghapus volume.

```bash
curl --fail --show-error -I "https://DOMAIN/"
curl --fail --show-error "https://DOMAIN/api/health"
docker compose --env-file .env.production -f compose.prod.yaml ps
docker compose --env-file .env.production -f compose.prod.yaml logs --tail=100 caddy web api db
```

Ganti `DOMAIN` dengan domain terverifikasi. Periksa sertifikat HTTPS, halaman publik, login admin, unggahan media, serta `/sectors` yang harus tetap tidak tersedia pada rilis induk. Jangan menguji autentikasi dengan kata sandi dalam argumen shell atau log. Caddy meneruskan path `/api/*` tanpa menghapus prefix, sedangkan `/admin` tetap menuju Next.js.

## Backup terenkripsi dan pemulihan

Install `age` di VPS. Siapkan identitas privat `age` di lokasi terpisah dan aman, lalu gunakan *recipient* publiknya untuk mengenkripsi backup. `scripts/deploy/backup.sh` menghasilkan dump PostgreSQL format custom dan arsip unggahan. Jalankan dari akun yang dapat memakai Docker, dengan direktori backup berizin terbatas:

```bash
BACKUP_DIR=/srv/byteshift-backups AGE_RECIPIENT='age1...' ./scripts/deploy/backup.sh
```

Salin **kedua** berkas `.age` dan manifest SHA-256 ke penyimpanan di luar VPS, verifikasi checksum setelah transfer, dan terapkan retensi yang telah disepakati. Jangan menyimpan kunci privat dekripsi di VPS bersama backup. Jadwalkan backup setelah tujuan luar VPS dan kebijakan retensi siap. Dump dan arsip media dibuat berurutan, jadi hentikan penulisan CMS sementara jika satu titik waktu yang konsisten diperlukan. Uji pemulihan secara berkala di lingkungan terpisah.

Jika rilis baru gagal tetapi migrasinya kompatibel dengan kode lama, checkout commit sebelumnya, build, lalu `up -d --no-build --wait` dan periksa situs. Jika migrasi atau data **tidak** kompatibel, pulihkan backup yang dibuat sebelum rilis di jendela pemeliharaan. Pemulihan menimpa data yang lebih baru; catat keputusan dan simpan salinan keadaan gagal sebelum melakukannya. Verifikasi checksum terhadap manifest lebih dulu. Contoh pada VPS dengan API dan web dihentikan; direktori sementara harus berada di disk terenkripsi dengan akses root saja:

```bash
docker compose --env-file .env.production -f compose.prod.yaml stop caddy web api
umask 077
mkdir -m 700 /lokasi/restore-sementara
age -d -i /lokasi/kunci.age -o /lokasi/restore-sementara/database.dump /lokasi/byteshift-TIMESTAMP-postgres.dump.age
age -d -i /lokasi/kunci.age -o /lokasi/restore-sementara/uploads.tar /lokasi/byteshift-TIMESTAMP-uploads.tar.age
tar -tf /lokasi/restore-sementara/uploads.tar >/dev/null
docker compose --env-file .env.production -f compose.prod.yaml exec -T db \
  pg_restore --clean --if-exists -U byteshift -d byteshift < /lokasi/restore-sementara/database.dump
docker compose --env-file .env.production -f compose.prod.yaml run -T --rm --no-deps -u 0 --entrypoint sh api \
  -c 'find /var/lib/byteshift/uploads -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +; tar -C /var/lib/byteshift/uploads -xf -; chown -R 65532:65532 /var/lib/byteshift/uploads' \
  < /lokasi/restore-sementara/uploads.tar
```

Periksa kode keluar setiap perintah sebelum memulai kembali commit yang sesuai dengan skema backup. Hapus berkas hasil dekripsi setelah verifikasi. API akan mencoba migrasi lagi saat startup. Jalankan `up -d --no-build --wait`, lalu pemeriksaan kesehatan dan login. Pemulihan harus diuji terlebih dahulu pada salinan data; contoh di atas bukan pengganti prosedur insiden yang disetujui.

## Batas saat ini

Alamat Tailscale VPS telah diberikan, tetapi lingkungan Cloud pengembangan belum mempunyai akses tailnet atau kredensial SSH. Domain/DNS terverifikasi dan tujuan backup luar VPS juga belum tersedia. Karena itu konfigurasi dapat divalidasi secara lokal, sedangkan penerbitan sertifikat dan pengujian dari Internet menunggu akses dan informasi tersebut.

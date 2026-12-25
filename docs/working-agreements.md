# Aturan kerja proyek

Dokumen ini menjadi pedoman kerja awal untuk developer, desainer, dan editor. Pemilik produk dapat mengubah keputusan proyek di sini. Aturan teknis dapat diperbarui ketika kebutuhan nyata atau hasil pengujian menunjukkan pendekatan yang lebih baik.

## Sumber keputusan

1. Instruksi terbaru dari pemilik produk dan keputusan yang tercatat di [decisions.md](decisions.md).
2. [PRD.md](PRD.md) untuk tujuan dan cakupan.
3. [questions.md](questions.md) untuk hal yang masih terbuka.
4. Kode, migrasi, kontrak API, dan tes untuk perilaku yang sudah diimplementasikan.

Brief dalam lampiran adalah bahan kebutuhan. Detail yang masih berupa contoh atau rencana tidak otomatis menjadi fakta perusahaan.

## Perubahan produk

- Tautkan pekerjaan ke persyaratan PRD atau catat alasan kebutuhan baru.
- Kerjakan satu alur pengguna yang dapat diuji per perubahan bila memungkinkan.
- Tulis keputusan yang mengubah nama, status konten, kontrak API, hak akses, atau operasi di `decisions.md`.
- Pertahankan perilaku yang sudah berjalan sampai perubahan memang diminta atau diperlukan oleh rancangan baru.
- Gunakan data contoh hanya di tes atau lingkungan pengembangan. Beri label yang jelas dan jangan terbitkan sebagai klaim perusahaan.

## Kode dan data

- Frontend berada di `apps/web`, API dan aturan konten di `apps/api`, serta migrasi database di `apps/api/migrations`.
- Komponen UI dapat digunakan ulang. Konten bisnis yang dikelola editor masuk CMS. Konstanta UI dan konfigurasi teknis boleh berada dalam kode.
- Perubahan skema menggunakan migrasi baru. Migrasi yang sudah dipakai di lingkungan bersama tidak diubah diam-diam.
- Revisi yang telah dibuat tidak diperbarui langsung. Buat revisi baru dan pindahkan penunjuk publikasi melalui transaksi.
- Endpoint publik hanya membaca konten terbit. Endpoint draf dan tulis membutuhkan autentikasi serta otorisasi ketika diimplementasikan.
- Rahasia, kredensial produksi, dan data pribadi tidak masuk Git, fixture, tangkapan layar, atau log.
- API Rust dan pemanggil Next.js mengikuti [openapi.yaml](openapi.yaml). Perubahan respons API harus diperiksa bersama pemanggilnya.

## Mutu perubahan

- Tambahkan tes untuk logika domain, aturan publikasi, otorisasi, atau regresi yang berisiko. Uji tampilan dan alur secara manual ketika perilakunya bergantung pada browser.
- Jalankan pemeriksaan yang relevan selama mengerjakan perubahan. Sebelum menyatakan pekerjaan selesai, jalankan `make check` jika database lokal tersedia.
- Untuk perubahan halaman publik, periksa lebar mobile dan desktop, keyboard, fokus, konten kosong, kegagalan API, serta reduced motion sesuai cakupan perubahan.
- Untuk perubahan API atau database, periksa migrasi, respons sukses dan gagal, isolasi draf, dan efek terhadap data yang sudah ada.
- Jelaskan pemeriksaan yang benar-benar dijalankan dan keterbatasannya dalam ringkasan pekerjaan.

## Review dan rilis

- Perubahan kode dibahas melalui diff atau pull request jika alur GitHub sudah digunakan. Periksa hasil CI sebelum merge.
- Persetujuan isi publik dilakukan oleh pemilik konten yang ditunjuk. Status “Building” atau “Available” tidak ditentukan oleh developer dari asumsi.
- Deployment, perubahan DNS, dan publikasi konten yang terlihat publik mengikuti otorisasi yang diberikan pemilik proyek.
- Setelah rilis, periksa halaman utama, API kesehatan, satu halaman sektor terbit, form kontak bila sudah aktif, serta error log.

## Praktik kolaborasi

Gunakan checkout yang ada di `/workspace/ByteshiftTechnologyConsulting`. Jangan membuat Git worktree untuk onboarding atau tugas biasa kecuali pemilik proyek memintanya. Simpan instruksi setup di README dan konfigurasi cloud ketika berubah. Tanyakan hanya keputusan yang benar-benar memerlukan pemilik produk. Pekerjaan teknis yang tidak bergantung pada jawaban tetap dikerjakan.

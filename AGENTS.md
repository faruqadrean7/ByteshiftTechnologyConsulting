# Panduan agen dan developer

Proyek ini adalah website induk ByteShift Technology dengan frontend Next.js, API Rust, dan PostgreSQL. Baca `README.md`, `docs/PRD.md`, `docs/decisions.md`, serta dokumen milestone yang relevan sebelum mengubah alur produk.

- Gunakan checkout yang sudah ada. Jangan membuat Git worktree kecuali diminta pengguna.
- Pertahankan identitas ByteShift Technology dan pakai aset logo asli. ByteShift Group hanya istilah publik. Prioritaskan website induk, sementara rincian sektor dan ide usaha ditunda.
- Jangan menerbitkan data contoh, klaim klien, angka bisnis, atau status ketersediaan yang belum diverifikasi.
- API publik hanya menampilkan revisi terbit. Route admin yang akan dibuat harus melindungi draf dan operasi tulis.
- Perubahan migrasi dan kontrak API perlu diikuti tes yang relevan dan pembaruan dokumentasi.
- Jalankan `make check` sebelum menyatakan perubahan kode selesai, atau jelaskan pemeriksaan yang tidak dapat dijalankan beserta penyebabnya.
- Petunjuk khusus Next.js yang dihasilkan framework ada di `apps/web/AGENTS.md`. Baca dokumentasi versi Next.js yang terpasang sebelum memakai API framework yang belum dikenal.
- Pertanyaan terbuka ada di `docs/questions.md`. Lanjutkan pekerjaan yang tidak memerlukan jawabannya dan catat asumsi secara jelas.

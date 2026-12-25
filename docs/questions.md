# Pertanyaan untuk pemilik proyek

Dokumen ini adalah daftar pertanyaan asli. Banyak jawaban sudah diberikan melalui PDF pemilik proyek. Baca [ringkasan jawaban](owner-answers.md) dan [keputusan](decisions.md) sebelum menanyakan ulang. **P0** memengaruhi identitas, isi yang boleh terbit, atau alur utama. **P1** memengaruhi rancangan fitur berikutnya. **P2** dapat diputuskan menjelang peluncuran. Detail sektor dan usaha ditunda atas instruksi terbaru.

## P0 — keputusan yang perlu dijawab lebih awal

1. **B01** Apa nama resmi yang harus terlihat di situs, dokumen hukum, dan metadata? Apakah “ByteShift Technology” nama merek saja atau juga nama badan usaha?
2. **B02** Apakah “ByteShift Group” akan dipakai sebagai istilah publik untuk induk usaha, atau tidak dipakai sama sekali?
3. **B03** Domain utama apa yang akan digunakan? Apakah `byteshift.group` dan subdomain sektor dalam brief sudah dimiliki atau masih rencana?
4. **B04** Siapa pemilik keputusan akhir untuk isi, desain, dan publikasi? Siapa yang boleh menyetujui klaim perusahaan?
5. **C01** Dari delapan sektor, mana yang benar-benar aktif, sedang dibangun, baru dijajaki, atau belum boleh ditampilkan? Mohon beri satu status dan deskripsi faktual untuk masing-masing.
6. **C02** Produk mana yang benar-benar ada? Untuk setiap produk, apa statusnya dan informasi apa yang boleh diumumkan?
7. **C03** Proyek apa yang boleh ditampilkan? Untuk karya klien, apakah nama, logo, gambar, dan hasilnya sudah mendapat izin publikasi?
8. **C04** Apa email, nomor WhatsApp, dan nama penerima kontak resmi? Bila belum ada, apakah form kontak ditahan dari publikasi?
9. **C05** Apa tujuan utama peluncuran pertama, misalnya memperkenalkan perusahaan, mencari prospek, atau menunjukkan portofolio? Pilih urutan prioritas.
10. **L01** Entitas hukum dan lokasi yurisdiksi mana yang harus tercantum pada footer, kebijakan privasi, dan syarat penggunaan?
11. **L02** Apakah nama dan logo sudah ditinjau untuk penggunaan publik? Catatan pemeriksaan awal dalam kit belum menyatakan kepastian registrasi merek.
12. **O01** Siapa yang akan mengelola CMS setelah rilis, dan berapa orang yang perlu akses pada tahap awal?

## P1 — produk, konten, dan pengalaman pengguna

13. **B05** Segmen pengunjung mana yang paling penting, misalnya UMKM, sekolah, perusahaan, developer, atau mitra?
14. **B06** Apa satu tindakan utama yang diharapkan setelah pengunjung melihat beranda?
15. **B07** Apakah ada layanan yang sudah bisa dipesan sekarang, atau seluruh situs perlu memakai bahasa “sedang dikembangkan”?
16. **B08** Apakah sektor akan memiliki situs mandiri dalam 12–24 bulan? Sektor mana yang diprioritaskan?
17. **C06** Apakah tagline “Building the Digital Infrastructure for Tomorrow” sudah final? Perlu versi bahasa Indonesia?
18. **C07** Apakah visi, misi, nilai, sejarah, cara kerja, dan struktur grup sudah memiliki naskah resmi?
19. **C08** Siapa penulis atau penanggung jawab artikel Insights? Apakah perlu menampilkan nama, jabatan, dan tanggal pembaruan?
20. **C09** Apakah artikel akan ditulis langsung di CMS, diimpor dari MDX, atau keduanya?
21. **C10** Apakah ada foto fasilitas, produk, ilustrasi, atau materi visual asli? Siapa pemilik hak pakainya?
22. **C11** Apakah website cukup berbahasa Indonesia pada rilis pertama? Jika bilingual, siapa penyedia dan pemeriksa terjemahan?
23. **C12** Apakah halaman Solusi perlu masuk navbar utama atau cukup diakses dari Beranda dan halaman Sektor?
24. **C13** Apa kategori proyek yang diizinkan, dan apa definisi internal untuk konsep, prototipe, proyek internal, serta proyek klien?
25. **C14** Apakah data artikel atau proyek contoh boleh terlihat publik? Jika ya, bagaimana labelnya agar tidak dianggap klaim nyata?
26. **D01** Bagian mana dari mockup yang paling sesuai dan bagian mana yang perlu berubah? Apakah hero tetap memakai visual server abstrak?
27. **D02** Apakah ada font perusahaan, foto, ilustrasi, atau panduan desain selain kit logo?
28. **D03** Apakah animasi ringan diinginkan, dan adakah kebutuhan khusus untuk pengguna dengan reduced motion?

## P1 — CMS dan pengelolaan

29. **M01** Apakah editor boleh menerbitkan sendiri, atau publikasi harus disetujui admin atau reviewer?
30. **M02** Apakah perlu peran terpisah untuk penulis, reviewer, penerjemah, dan pengelola media?
31. **M03** Apakah login awal memakai email dan kata sandi, penyedia identitas organisasi, atau metode lain?
32. **M04** Apakah MFA wajib untuk admin dan editor?
33. **M05** Berapa lama revisi dan audit perlu disimpan? Apakah editor harus bisa mengembalikan versi lama?
34. **M06** Apakah perlu jadwal publikasi, tanggal kedaluwarsa, dan penarikan konten?
35. **M07** Siapa yang boleh mengubah navigasi, SEO, tautan sektor, dan pengaturan kontak?
36. **M08** Format media apa yang perlu didukung, berapa ukuran maksimum, dan apakah ada proses persetujuan gambar?
37. **M09** Apakah perlu impor konten awal secara massal, atau pengisian manual sudah cukup?
38. **M10** Apakah ada CMS lama atau sumber konten yang harus dimigrasikan?
39. **M11** Apakah editor perlu menyusun halaman dari blok fleksibel, atau template tetap per jenis halaman sudah cukup?
40. **M12** Apakah media perlu disimpan di layanan object storage tertentu dan apakah dokumen privat juga akan dikelola?

## P1 — kontak, keamanan, dan operasi

41. **F01** Ke mana data form kontak harus dikirim dan disimpan? Email, CRM, tiket, atau dashboard internal?
42. **F02** Bidang form mana yang wajib? Apakah nomor WhatsApp boleh opsional?
43. **F03** Apakah pengunjung perlu memberi persetujuan penggunaan data sebelum mengirim form?
44. **F04** Siapa yang merespons kontak dan apakah ada target waktu respons yang ingin ditampilkan secara publik?
45. **O02** Hosting VPS atau server sendiri sudah dipilih. Apa sistem operasi, perkiraan kapasitas, lokasi server, dan apakah Docker diizinkan di sana?
46. **O03** Siapa pemilik akun cloud, domain, DNS, email, dan repositori produksi?
47. **O04** Siapa yang menerima pemberitahuan ketika situs, API, atau form kontak bermasalah?
48. **O05** Berapa target pemulihan data dan layanan setelah gangguan? Apakah ada kebijakan retensi backup?
49. **O06** Apakah ada batasan keamanan, audit, atau kepatuhan khusus dari mitra atau pelanggan?
50. **O07** Apakah ada perkiraan jumlah editor, volume artikel dan media, serta lonjakan pengunjung yang perlu direncanakan?
51. **O08** Apakah ada batas anggaran infrastruktur dan layanan pihak ketiga yang perlu dijaga?

## P2 — pengukuran dan peluncuran

52. **A01** Apakah analitik pengunjung diperlukan? Platform apa yang disetujui dan apakah consent cookie dibutuhkan?
53. **A02** Konversi mana yang perlu diukur, misalnya klik WhatsApp, pengiriman form, atau klik situs sektor?
54. **S01** Apakah ada kata kunci, pasar geografis, dan halaman prioritas untuk SEO?
55. **S02** Akun sosial resmi mana yang boleh ditautkan?
56. **R01** Apakah ada tanggal target peluncuran dan apakah rilis dilakukan sekaligus atau bertahap?
57. **R02** Siapa yang memeriksa tampilan, isi, aksesibilitas, hukum, dan keamanan sebelum publikasi?
58. **R03** Apakah ada kebutuhan lingkungan staging terpisah dan siapa yang boleh melihatnya?
59. **R04** Apakah diperlukan panduan penggunaan CMS dan sesi pelatihan editor?

## Format jawaban yang membantu

Jawab nomor P0 lebih dulu. Untuk sektor atau produk, format ringkas berikut cukup.

| Nama | Status saat ini | Fakta yang boleh terbit | Tautan atau materi pendukung | Penanggung jawab verifikasi |
| --- | --- | --- | --- | --- |
| Contoh pengisian | Exploring | Deskripsi singkat yang disetujui | Jika ada | Nama atau peran |

Pertanyaan yang belum terjawab tetap berstatus **terbuka** dalam [decisions.md](decisions.md). Tidak ada jawaban yang akan ditebak sebagai fakta publik.

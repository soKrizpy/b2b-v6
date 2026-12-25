# MIT App Inventor Beginner — Blueprint 16 Topik

**Status:** Editorial authoring dan static technical audit selesai. Runtime data telah diimpor atas otorisasi pemilik sebagai module **36** dengan 16 topic rows **248–263**; modul tetap inactive dan seluruh topik berstatus draft, belum dirilis atau ditugaskan kepada siswa.  
**Target:** Kelas 4, 5, dan 6 SD.  
**Struktur:** 16 topik = 16 pertemuan; empat batch, masing-masing empat topik.  
**Platform hasil:** Aplikasi Android yang dapat diuji di HP siswa melalui MIT AI2 Companion dan, pada proyek akhir, dibangun sebagai APK serta dipasang di HP Android.

## 1. Batas pengerjaan

- Scratch Beginner (module 29) tetap menjadi acuan sistem pembelajaran yang sudah berjalan. Blueprint MIT App Inventor ini adalah kurikulum baru yang secara khusus disetujui pemilik untuk dipersiapkan.
- Blueprint ini adalah spesifikasi editorial, bukan instruksi untuk memutasi database. Import runtime module 36 dilakukan terpisah atas otorisasi eksplisit pemilik. Tidak ada enrollment, assignment, release, jadwal, progres siswa, atau sertifikat yang dibuat.
- Tidak ada perubahan Supabase, Auth/MPIN, API, backend, environment, deployment, atau Production.
- Semua pekerjaan editorial dilakukan pada branch `preview`; jangan membuat branch lain.
- Gunakan bahasa Indonesia yang hangat, jelas, konkret, dan sesuai anak kelas 4–6 SD. Istilah komponen/block boleh memakai nama asli MIT App Inventor, lalu langsung diberi penjelasan sederhana.
- Satu topik adalah satu pertemuan dan wajib menghasilkan minimal satu produk yang dapat dijalankan. Produk tidak boleh hanya berupa catatan, diagram, atau latihan tanpa hasil aplikasi.
- Setiap topik memiliki satu produk utama dan satu Misi Bonus opsional. Bonus tidak boleh menjadi syarat agar produk utama dianggap selesai.

## 2. Kontrak pembelajaran yang diwarisi dari Bits2Bytes

Setiap topik wajib memuat:
- 12 learning nodes, tidak boleh disamakan dengan enam workflow stages pada Student Lesson Workspace.
- Satu Project Brief dengan empat field: `title`, `description`, `instructions`, `referenceUrl`. Jika belum ada referensi resmi yang relevan, gunakan string kosong; jangan mengarang URL.
- Satu produk utama dengan instruksi pembuatan dan hasil yang dapat diuji.
- Satu Misi Bonus yang spesifik dan opsional.
- Satu Cek Pemahaman pilihan A/B, dengan satu jawaban benar dan umpan balik penjelasan.

### Kontrak data Cek Pemahaman untuk Lesson Engine

Simpan satu pertanyaan formatif per topik pada `lesson_content.formativeCheck` agar pertanyaannya mengikuti program dan topik, bukan nomor urut Scratch:

```json
{
  "question": "Apa fungsi Designer?",
  "options": [
    { "id": "A", "label": "Menyusun tampilan aplikasi" },
    { "id": "B", "label": "Menyusun logika aplikasi" }
  ],
  "correctOption": "A",
  "correctFeedback": "Betul! Designer digunakan untuk menyusun tampilan.",
  "incorrectFeedback": "Belum tepat. Blocks digunakan untuk menyusun logika."
}
```

- `options` harus tepat dua pilihan dan berurutan A lalu B.
- `correctOption` hanya boleh A atau B.
- Kedua feedback wajib menjelaskan alasan dengan bahasa ramah anak.
- Field ini berbeda dari `lesson_content.quiz` (lima soal formal) dan tidak mengubah kesempatan/nilai Quiz.
- Student Lesson Engine harus mengutamakan `formativeCheck` milik topik. Pertanyaan statis berdasarkan urutan hanya boleh menjadi fallback khusus Scratch Beginner module 29; modul lain yang tidak memiliki check harus menampilkan status belum tersedia, bukan pertanyaan Scratch.
- `correctOption` dipakai oleh UI Cek Pemahaman formatif yang tidak dinilai; kunci formal Quiz tetap disimpan dan divalidasi melalui jalur server yang sudah ada.

- Satu Refleksi setelah Cek Pemahaman, memakai tiga prompt standar.
- Lima soal Quiz Formal per topik; setiap soal memiliki empat opsi, satu kunci, dan pembahasan. Total modul: 80 soal.
- Final Boss 20 soal integratif setelah seluruh 16 topik selesai ditulis; distribusi kunci A/B/C/D harus 5/5/5/5.
- Contoh blocks yang benar-benar sesuai dengan langkah praktik, urutan komponen yang konsisten, hasil yang diharapkan, skenario uji, dan diagnosis kesalahan.
- Bukti pengujian di Android. Selama proses belajar boleh menggunakan MIT AI2 Companion; target akhir modul adalah membangun APK dan memasangnya di HP Android.

### Urutan 12 learning nodes

1. **Misi Proyek** — hasil yang akan dibuat dan kegunaannya.
2. **Kenali Konsep** — konsep utama dengan bahasa sederhana.
3. **Kenali Komponen** — komponen Designer dan Blocks yang dibutuhkan.
4. **Rancang Tampilan** — susunan layar dan properti penting.
5. **Lihat Contoh Blocks** — contoh perilaku blok yang akan dibuat.
6. **Praktik 1** — langkah awal menyiapkan komponen/tampilan.
7. **Praktik 2** — membangun interaksi atau logika pertama.
8. **Praktik 3** — melengkapi fitur dan menghubungkan alur.
9. **Rangkai Blocks Lengkap** — susunan lengkap yang konsisten dengan langkah 1–8.
10. **Uji di Android** — uji melalui AI2 Companion dan catat hasil yang diharapkan.
11. **Cari dan Perbaiki** — diagnosis gejala, penyebab, dan langkah perbaikan.
12. **Rangkuman dan Siap Kirim** — cek kriteria produk, simpulkan konsep, dan siapkan bukti.

Jumlah 12 adalah learning nodes authored. Brief, Materi, Latihan, Cek, Tantangan, dan Kirim Tugas adalah workflow stages aplikasi; keduanya bukan hitungan yang sama.

### Aturan pengajaran dan teknis

- Satu topik memperkenalkan maksimal dua konsep pemrograman baru yang utama. Komponen UI yang diperlukan boleh dikenalkan sebagai alat untuk proyek.
- Praktik lebih dominan daripada teori. Satu node praktik berisi satu perubahan penting, langkah bernomor, dan hasil yang harus terlihat.
- Gunakan nama komponen yang konsisten di Designer dan Blocks (misalnya `Button_Halo` harus sama di seluruh langkah).
- Contoh blocks ditulis sebagai struktur blok yang bisa dicocokkan siswa di editor, bukan kode Java/Kotlin atau pseudocode yang seolah-olah bisa ditempel ke App Inventor.
- Jangan menampilkan seluruh blocks sekaligus sebelum siswa memahami bagian-bagian pentingnya. Node 9 menjadi referensi lengkap.
- Setiap produk diuji di Android. AI2 Companion digunakan untuk pengujian langsung selama pengembangan; APK dibangun dan dipasang dengan panduan aman pada proyek akhir.
- Jangan mengasumsikan setiap siswa memiliki akun Google, koneksi internet stabil, perangkat kompatibel, atau izin memasang APK. Sediakan opsi kerja berpasangan/demo tutor jika perangkat atau jaringan terbatas; jangan menyebut kondisi tersebut sebagai kesalahan siswa.
- Minta izin yang relevan saja. Jelaskan tujuan izin kamera/media/lokasi bila kelak dipakai; jangan meminta izin yang tidak dibutuhkan proyek.
- Gunakan TinyDB untuk penyimpanan lokal pada tahap Beginner; jangan memperkenalkan Firebase atau backend online.
- Topik 16 wajib memiliki proyek contoh lengkap yang dipandu dari awal sampai APK, lalu proyek pilihan siswa sebagai karya mandiri.

## 3. Peta 16 topik

| No. | Topik | Konsep utama | Produk utama |
|---:|---|---|---|
| 1 | Kenalan dengan MIT App Inventor! | Area kerja Designer dan Blocks; komponen dan event klik | Peta Area Kerja Interaktif |
| 2 | Aplikasi Pertamaku: Halo, Dunia! | Event Button.Click; mengubah teks Label | Aplikasi Salam Ceria |
| 3 | Aplikasi Profil Diriku | TextBox; mengambil input dan menampilkan teks | Kartu Profil Digital |
| 4 | Kalkulator Mini | Operasi matematika; kondisi untuk pembagian nol | Kalkulator Empat Operasi |
| 5 | Kuis Pintar: Uji Pengetahuanmu! | If/else; memeriksa pilihan jawaban | Aplikasi Kuis Pilihan Ganda |
| 6 | Tebak Angka Rahasia | Variabel; angka acak dan perbandingan | Game Tebak Angka |
| 7 | Daftar Kegiatan Harianku | List; menambah dan menampilkan item | Daftar Kegiatan |
| 8 | Studio Suara Mini | Player/Sound; event tombol untuk memutar suara | Papan Tombol Suara |
| 9 | Buku Gambar Digital | Canvas; koordinat sentuhan dan warna | Aplikasi Menggambar |
| 10 | Kamera dan Album Fotoku | Camera; Image dan pemilihan/penyimpanan gambar sesuai dukungan perangkat | Album Foto Sederhana |
| 11 | Catatan Pintarku | TinyDB; menyimpan dan membaca data lokal | Aplikasi Catatan |
| 12 | Game Tangkap Bintang | Canvas; ImageSprite dan Clock | Game Tangkap Bintang |
| 13 | Game Hindari Rintangan | Gerakan sprite; deteksi tabrakan | Game Hindari Rintangan |
| 14 | Game Kejar Skor Tertinggi | Variabel skor; timer, nyawa, dan kondisi selesai | Game Kejar Skor |
| 15 | Game Petualangan Labirin | Multi-screen atau arena; kontrol, rintangan, dan tujuan | Game Labirin |
| 16 | Proyek Akhir: Aplikasi atau Game Karyaku! | Integrasi desain, event, logika, pengujian, dan build APK | Kuis Pintar sebagai contoh wajib + proyek pilihan siswa |

## 4. Rekomendasi urutan dan alasan

Aplikasi sederhana didahulukan agar siswa memahami Designer, komponen, event, input, dan logika sebelum menggabungkan banyak perilaku dalam game. Topik 5–7 memperkuat kondisi, variabel, dan list. Topik 8–11 memperluas kemampuan aplikasi dengan media dan penyimpanan lokal. Topik 12–15 menerapkan fondasi tersebut dalam game berbasis Canvas/sprite. Topik 16 mengintegrasikan kemampuan dan membuktikan hasil dapat dipasang di Android.

Topik 10 (kamera) perlu diuji pada perangkat sasaran dan versi Android. Bila akses kamera/penyimpanan berbeda antarperangkat, materi harus menyediakan jalur demonstrasi/alternatif tanpa memaksa izin yang tidak relevan. Hindari menjanjikan bahwa setiap kombinasi perangkat dan versi Android berperilaku sama.

## 5. Standar produk dan pencapaian

Setiap produk utama memiliki tiga tingkat:
1. **Bisa Membuat:** fitur inti sesuai brief selesai dan berjalan.
2. **Bisa Mengembangkan:** siswa mengubah tampilan atau menambah satu fitur kecil yang masih sesuai topik.
3. **Bisa Berkreasi:** siswa membuat variasi sendiri dengan konsep yang sudah dipelajari.

Tingkat 2 dan 3 memperkaya pengalaman; siswa tidak boleh tertahan untuk menuntaskan produk inti.

### Standar proyek akhir Topik 16

- Proyek contoh wajib: **Kuis Pintar** dengan halaman pembuka, pertanyaan, empat pilihan jawaban, pemeriksaan benar/salah, skor, hasil akhir, dan tombol bermain kembali.
- Siswa mengikuti arahan lengkap: rancang Designer, siapkan komponen, susun Blocks, integrasikan, uji di HP melalui AI2 Companion, perbaiki kesalahan, Build APK, pasang dan jalankan APK.
- Setelah contoh selesai, siswa membuat aplikasi atau game pilihan sendiri. Pilihan tidak menggantikan proyek contoh wajib.
- Bukti minimum: tampilan aplikasi, fungsi interaktif berjalan, hasil pengujian Android, dan APK yang berhasil dipasang bila perangkat mendukung instalasi.
- Proyek mandiri boleh berupa aplikasi bermanfaat atau game, tetapi harus memiliki brief, tujuan pengguna, fitur inti, pengujian, dan hasil yang dapat didemonstrasikan.

## 6. Rencana batch authoring

| Batch | Topik | Status |
|---|---|---|
| 1 | 1–4: Pengenalan, Salam, Profil, Kalkulator | Static audit passed after corrections; Companion/device validation pending |
| 2 | 5–8: Kuis, Tebak Angka, Daftar, Suara | Static audit passed after corrections; Companion/device validation pending |
| 3 | 9–12: Menggambar, Kamera, Catatan, Tangkap Bintang | Static audit passed after corrections; Companion/device validation pending |
| 4 | 13–16: Hindari Rintangan, Skor, Labirin, Proyek Akhir | Static audit passed after corrections; Companion/device validation pending |

Batch 1–4 audit log: [MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md). Seluruh 16 topik sudah diperiksa secara statis; jangan menganggap proyek sudah lolos uji perangkat.

## 7. Gate sebelum rilis kepada siswa

Dokumentasi blueprint dan batch tidak berarti modul aktif atau siap dipakai siswa. Sebelum integrasi runtime, lakukan audit:
- Kebenaran nama komponen dan blocks terhadap MIT App Inventor saat ini.
- Kelayakan proyek pada AI2 Companion dan Android.
- Keamanan izin aplikasi, penyimpanan, dan pemasangan APK.
- Kelengkapan 12 nodes, brief, produk, bonus, A/B, refleksi, dan Quiz per topik.
- Keseimbangan kunci Quiz formal 80 soal dan Final Boss 20 soal.
- Review bahasa dan keterbacaan untuk kelas 4–6 SD.
- Persetujuan pemilik terpisah untuk perubahan database/runtime dan aktivasi.


## 8. Status authoring keseluruhan (2026-12-25)

- Empat batch editorial selesai ditulis: 16/16 topik, 192/192 learning nodes, 16/16 Project Brief, produk utama, Misi Bonus, Cek Pemahaman, dan Refleksi.
- Quiz Formal: 80/80 soal; distribusi kunci A/B/C/D = 20/20/20/20.
- Final Boss: 20/20 soal; distribusi kunci A/B/C/D = 5/5/5/5.
- Seluruh 16 topik sudah diimpor sebagai draft pada module 36; module tetap inactive. Admin Preview menyajikan konten lengkap dalam mode read-only. Validasi blocks di MIT App Inventor, AI2 Companion, perangkat Android, Build APK, pemasangan, review tutor/siswa, dukungan editor tulis yang diotorisasi, dan keputusan rilis masih pending.

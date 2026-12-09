# Begin to Scratch — Editorial QA Pass 1

**Date:** 2026-12-03  
**Branch:** preview  
**Status:** review berbasis dokumen; belum merupakan runtime verification di Scratch.

## Ringkasan

Seluruh 16 topik sudah memiliki draft enam tahap. Pass ini meninjau kesesuaian proyek, kelengkapan instruksi, konsistensi mekanik, dan risiko instruksi yang ambigu. Beberapa langkah yang sebelumnya terlalu terbuka telah diperjelas. Materi tetap berstatus draft sampai setiap proyek diuji di Scratch.

## Perbaikan yang diterapkan

| Topik | Perbaikan editorial |
|---|---|
| 6 — Star Shower | Alur clone dibuat eksplisit: template disembunyikan, clone muncul, bergerak turun, lalu menghapus dirinya di bawah Stage. |
| 8 — Build a Maze | Metode dasar dikunci ke satu sprite Wall; setiap gerakan sumbu dibatalkan bila menyentuh Wall; Goal memicu kondisi menang. |
| 9 — Tebak Gambar | Hasil benar/salah dibuat terlihat; gambar objek hanya ditampilkan ketika jawaban benar. |
| 10 — Catch the Apple | Batas bawah dan rentang X spawn diberi contoh; skor bertambah sebelum apel dipindahkan kembali. |
| 12 — Hindari Rintangan | Penanganan tabrakan dipusatkan pada Player, diikuti reset dan jeda. Perlu diuji agar posisi spawn tidak terus bersentuhan dengan Obstacle. |
| 13 — Skor/Nyawa/Timer | Variabel GameAktif ditambahkan untuk menghentikan loop game; Timer dan Nyawa mengirim event selesai. |
| 14 — Level | TargetLevel dan Kecepatan didefinisikan; contoh threshold 5, 10, 15, dan seterusnya dibuat eksplisit. |
| 15 — Feedback | Ditambahkan pengingat agar satu sentuhan tidak memicu suara berulang. |

## Temuan yang masih perlu runtime verification

1. **Topik 1:** uji laju animasi dan batas Stage pada ukuran sprite Cat yang dipakai siswa.
2. **Topik 3 dan 11:** uji urutan broadcast, backdrop, dan dialog saat Green Flag ditekan berulang.
3. **Topik 4 dan 15:** uji sound asset, durasi, dan apakah suara bertumpuk pada perangkat siswa.
4. **Topik 5:** pastikan urutan glide/costume/turn menghasilkan animasi kupu-kupu yang terlihat natural.
5. **Topik 6:** uji jumlah clone, jeda spawn, performa, dan pembersihan clone dalam sesi panjang.
6. **Topik 7:** tambahkan kondisi awal eksplisit untuk sprite judul/karakter agar intro dapat diulang dengan benar.
7. **Topik 8:** uji deteksi Wall di sudut labirin, gerakan diagonal bila beberapa tombol ditekan, dan lebar jalur.
8. **Topik 9:** tentukan apakah jawaban harus cocok persis atau boleh variasi huruf besar/kecil/spasi.
9. **Topik 10:** uji apakah Apple hanya dihitung satu kali per tangkapan dan apakah spawn selalu di dalam Stage.
10. **Topik 12:** uji apakah reset Player tidak menempatkannya kembali di dalam Obstacle.
11. **Topik 13:** verifikasi seluruh loop memang memeriksa GameAktif; jangan mengandalkan hanya satu skrip untuk menghentikan game.
12. **Topik 14:** uji perubahan Kecepatan tidak membuat game mustahil dimainkan; cek satu kenaikan per threshold.
13. **Topik 16:** tentukan rubrik minimum yang terukur untuk proyek bebas tanpa memaksa siswa memakai fitur yang tidak relevan.

## Gerbang publikasi

- [ ] Semua 16 topik diuji langsung di Scratch (Green Flag, jalur normal, edge cases, restart).
- [ ] Minimal satu pengujian pada perangkat/browser target siswa.
- [ ] Semua nama sprite, backdrop, costume, sound, variable, dan broadcast diselaraskan dengan aset nyata di proyek contoh.
- [ ] Tutor memvalidasi rubrik submission dan estimasi waktu pengerjaan untuk kelompok usia sasaran.
- [ ] Pemilik menyetujui versi final.
- [ ] Persetujuan eksplisit terpisah diminta sebelum menulis konten ke tabel utama Supabase.

## Batas perubahan

Pass ini hanya mengubah dokumen di branch preview. Tidak ada perubahan app source, tabel utama Supabase, enam tabel Stage 3 test, Quiz, answer key, release state, akun siswa, Auth, atau MPIN. Tidak ada deploy Vercel yang dipicu.

**Stage 3 tetap 50%.** Draft lengkap bukan bukti runtime acceptance atau integrasi end-to-end.

# Begin to Scratch — Lesson Content Draft 01 (Topics 1–4)

**Branch:** preview  
**Status:** Detailed editorial draft only. Not connected to student delivery and not written to Supabase.  
**Safety:** Preserve existing topic IDs, order, engine_topic_id, Quiz records, answer keys, release state, and all student data.

---

## Topic 1 — Kucing Berjalan

### Brief — Misi
Buat sprite kucing berjalan dari sisi kiri panggung menuju sisi kanan. Saat Green Flag diklik, kucing mulai dari posisi yang ditentukan lalu bergerak bertahap.

**Hasil akhir:** animasi kucing yang bergerak melintasi Stage dan selalu dimulai dari posisi awal yang sama.

**Kriteria berhasil:** kucing mulai di kiri; bergerak setelah Green Flag; gerak terlihat bertahap; proyek dapat dijalankan ulang.

### Materials — Konsep dan blok
- **Sprite:** objek yang diberi perintah. Gunakan Cat.
- **Stage:** area tempat animasi berjalan.
- **Koordinat X:** posisi kiri–kanan; negatif di kiri dan positif di kanan.
- **Koordinat Y:** posisi bawah–atas.
- **Motion:** blok untuk mengubah posisi dan arah.
- **Event:** pemicu untuk memulai skrip.

Blok yang digunakan:
- when green flag clicked — memulai skrip.
- go to x: (-180) y: (0) — menetapkan posisi awal.
- point in direction (90) — menghadap ke kanan.
- repeat (30) — mengulang 30 kali.
- move (10) steps — bergerak 10 langkah.
- wait (0.1) seconds — memberi jeda agar gerak terlihat.

**Skrip sprite Cat:**

    when green flag clicked
    go to x: (-180) y: (0)
    point in direction (90)
    repeat (30)
        move (10) steps
        wait (0.1) seconds

Dengan 30 pengulangan × 10 langkah, Cat bergerak bertahap. Jika terlalu cepat, besarkan jeda; jika terlalu lambat, kecilkan jeda.

### Practice — Bangun animasi
1. Buka proyek baru dan pertahankan sprite Cat. **Hasil:** Cat terlihat di Stage.
2. Pasang blok Green Flag dan posisi awal. **Hasil:** Cat kembali ke sisi kiri setiap kali proyek dimulai.
3. Tambahkan arah 90 derajat. **Hasil:** Cat menghadap kanan.
4. Tambahkan repeat 30 dan move 10 steps. **Hasil:** Cat bergerak ke kanan.
5. Tambahkan wait 0.1 seconds di dalam repeat. **Hasil:** gerakan terlihat bertahap.
6. Jalankan ulang proyek. **Hasil:** Cat kembali ke posisi awal sebelum berjalan lagi.

Eksperimen: ubah repeat menjadi 15 lalu 40. Amati jarak yang ditempuh dan pilih nilai yang sesuai.

### Check — Refleksi
- Jika X awal diubah dari -180 menjadi 0, di mana Cat akan mulai?
- Apa perbedaan fungsi move dan repeat?
- Mengapa posisi awal harus diatur setelah Green Flag?

### Challenge — Opsional
Setelah Cat selesai berjalan ke kanan, buat Cat kembali ke kiri. Gunakan point in direction (-90) dan glide (2) secs to x: (-180) y: (0). Tantangan ini bukan syarat proyek utama.

### Submission — Proyek wajib
Buat animasi Cat berjalan dari kiri ke kanan.

**Checklist tutor**
- [ ] Green Flag memulai animasi.
- [ ] Cat kembali ke posisi awal saat dimulai ulang.
- [ ] Cat bergerak bertahap ke kanan.
- [ ] Tidak ada skrip yang membuat Cat langsung melompat ke posisi akhir.

**Bukti:** tautan proyek Scratch dan satu kalimat tentang fungsi repeat.

**Debugging:** posisi salah → periksa X/Y; berjalan ke kiri → periksa arah; terlalu cepat → tambah wait; tidak bergerak → pastikan blok Motion tersambung di dalam repeat.

---

## Topic 2 — Kartu Digital

### Brief — Misi
Buat kartu digital untuk menyampaikan ucapan. Kartu memiliki latar yang sesuai, satu karakter atau objek hiasan, dan pesan yang mudah dibaca.

**Hasil akhir:** saat Green Flag diklik, kartu tampil dan sprite menyampaikan pesan singkat.

**Kriteria berhasil:** backdrop sesuai tema; sprite tidak menutupi pesan; pesan tampil setelah proyek dimulai; tulisan mudah dibaca.

### Materials — Konsep dan blok
- **Backdrop:** gambar latar pada Stage.
- **Looks:** blok untuk tampilan, ukuran, dan balon kata.
- **Say:** menampilkan pesan dari sprite.
- **Posisi:** tempat sprite agar tidak menutupi elemen kartu.

Pilih backdrop pada tab Backdrops di Stage. Pilih satu sprite yang sesuai dengan tema. Contoh skrip sprite:

    when green flag clicked
    go to x: (0) y: (-40)
    set size to (70) %
    say [Halo! Semoga harimu menyenangkan!] for (3) seconds

Ganti teks dengan ucapan sendiri. Sesuaikan koordinat dan ukuran agar karakter tidak menutupi judul atau pesan utama.

### Practice — Rancang kartu
1. Tentukan tema: terima kasih, ulang tahun, atau semangat belajar. **Hasil:** pesan utama jelas.
2. Pilih backdrop yang sesuai. **Hasil:** latar kartu terlihat.
3. Pilih satu sprite. **Hasil:** karakter tampil di Stage.
4. Atur posisi dengan go to x: (0) y: (-40). **Hasil:** sprite berada di area yang tepat.
5. Atur ukuran menjadi 70% atau nilai lain yang sesuai. **Hasil:** sprite tidak memenuhi seluruh Stage.
6. Tambahkan say untuk menampilkan pesan selama tiga detik. **Hasil:** pesan tampil saat Green Flag diklik.
7. Jalankan ulang dan periksa keterbacaan. **Hasil:** kartu tampil konsisten.

Catatan desain: satu pesan utama yang jelas lebih baik daripada banyak tulisan kecil.

### Check — Refleksi
- Apa perbedaan fungsi backdrop dan sprite?
- Apa yang terjadi jika ukuran sprite menjadi 150%?
- Bagaimana memilih posisi agar pesan tetap mudah dibaca?

### Challenge — Opsional
Tambahkan pesan kedua setelah pesan pertama selesai. Pastikan urutannya masuk akal dan tidak terlalu panjang.

### Submission — Proyek wajib
Buat kartu digital dengan backdrop, sprite tertata, dan satu pesan utama.

**Checklist tutor**
- [ ] Tema kartu mudah dikenali.
- [ ] Backdrop sesuai tema.
- [ ] Sprite tidak menutupi elemen penting.
- [ ] Pesan tampil setelah Green Flag.
- [ ] Tulisan mudah dibaca.

**Bukti:** tautan proyek dan satu kalimat alasan memilih backdrop.

**Debugging:** pesan tidak tampil → periksa skrip sprite; sprite terlalu besar → ubah set size; posisi mengganggu → ubah X/Y; latar salah → pastikan memilih Stage, bukan sprite.

---

## Topic 3 — Membuat Buku Cerita

### Brief — Misi
Buat cerita pendek dengan dua adegan. Adegan pertama memperkenalkan tokoh dan masalah; adegan kedua menunjukkan penyelesaian.

**Hasil akhir:** Green Flag memulai adegan pertama. Setelah dialog selesai, backdrop berpindah ke adegan kedua dan cerita berlanjut.

**Kriteria berhasil:** cerita memiliki awal dan akhir; ada dua backdrop; dialog berurutan; perpindahan adegan tepat waktu.

### Materials — Konsep dan blok
- **Scene/adegan:** bagian cerita dengan latar dan kejadian tertentu.
- **Backdrop:** latar untuk setiap adegan.
- **Broadcast:** mengirim pesan agar bagian lain menjalankan skrip.
- **When I receive:** memulai skrip ketika pesan diterima.
- **Say for seconds:** menampilkan dialog dalam durasi tertentu.

Siapkan dua backdrop bernama Taman dan Rumah, satu sprite tokoh, serta pesan ADEGAN_2.

**Skrip Stage untuk memulai cerita:**

    when green flag clicked
    switch backdrop to [Taman]

**Skrip tokoh utama:**

    when green flag clicked
    go to x: (-100) y: (-40)
    say [Aku sedang mencari tempat berteduh.] for (3) seconds
    broadcast [ADEGAN_2]

**Skrip Stage untuk adegan kedua:**

    when I receive [ADEGAN_2]
    switch backdrop to [Rumah]

**Skrip tokoh pada adegan kedua:**

    when I receive [ADEGAN_2]
    go to x: (80) y: (-40)
    say [Akhirnya, aku menemukan rumah yang hangat!] for (3) seconds

Nama backdrop dan pesan pada contoh harus disamakan dengan nama yang benar-benar dibuat pada proyek.

### Practice — Susun cerita
1. Tulis alur tiga kalimat: pengenalan, masalah, penyelesaian. **Hasil:** alur cerita jelas.
2. Tambahkan dua backdrop. **Hasil:** dua latar tersedia.
3. Atur Stage agar Green Flag selalu menampilkan Taman. **Hasil:** cerita dimulai dari adegan pertama.
4. Atur posisi tokoh dan dialog pembuka. **Hasil:** tokoh memperkenalkan situasi.
5. Setelah dialog, kirim broadcast ADEGAN_2. **Hasil:** pesan pergantian adegan dikirim.
6. Buat Stage menerima ADEGAN_2 dan mengganti backdrop ke Rumah. **Hasil:** latar berubah.
7. Buat tokoh menerima ADEGAN_2, mengatur posisi, lalu menyampaikan dialog penutup. **Hasil:** cerita berlanjut.
8. Jalankan ulang dari Green Flag. **Hasil:** cerita selalu mulai dari adegan pertama.

### Check — Refleksi
- Mengapa nama pesan pada broadcast dan when I receive harus sama?
- Apa perbedaan broadcast dan when I receive?
- Mengapa backdrop awal perlu diatur saat Green Flag?

### Challenge — Opsional
Tambahkan adegan ketiga, misalnya Perpustakaan, dengan pesan ADEGAN_3. Pastikan hanya skrip yang terkait adegan ketiga yang meresponsnya.

### Submission — Proyek wajib
Buat cerita dua adegan dengan dua backdrop dan dialog berurutan.

**Checklist tutor**
- [ ] Cerita memiliki pengenalan dan penyelesaian.
- [ ] Green Flag selalu memulai backdrop pertama.
- [ ] Dialog pertama tampil sebelum pergantian.
- [ ] Nama pesan broadcast konsisten.
- [ ] Backdrop dan dialog kedua tampil setelah pesan diterima.

**Bukti:** tautan proyek dan ringkasan alur 2–3 kalimat.

**Debugging:** backdrop tidak berubah → cocokkan nama pesan; mulai dari adegan kedua → atur backdrop awal saat Green Flag; dialog tumpang tindih → atur durasi dan urutan; sprite hilang → periksa posisi X/Y dan skrip hide/show.

---

## Topic 4 — Mini Konser

### Brief — Misi
Buat pertunjukan mini. Satu sprite menjadi pemain utama yang bergerak atau berganti kostum, sementara suara dimainkan sebagai bagian pertunjukan.

**Hasil akhir:** Green Flag memulai konser; sprite tampil, suara dimainkan, lalu kostum berubah dengan urutan yang jelas.

**Kriteria berhasil:** ada sprite utama; suara terdengar; perubahan kostum atau gerakan terlihat; urutan tidak saling bertumpuk.

### Materials — Konsep dan blok
- **Sound:** audio yang dimainkan sprite.
- **Costume:** tampilan alternatif sprite.
- **Next costume:** berpindah ke kostum berikutnya.
- **Wait:** memberi jeda.
- **Sequence:** urutan instruksi dari atas ke bawah.

Pilih sprite dengan sedikitnya dua kostum dan satu sound dari tab Sounds. Contoh skrip:

    when green flag clicked
    switch costume to [costume1]
    go to x: (0) y: (-20)
    play sound [nama suara] until done
    next costume
    wait (0.5) seconds
    play sound [nama suara] until done
    next costume

Ganti costume1 dan nama suara dengan aset yang tersedia pada sprite. Blok play sound until done menunggu sampai audio selesai sebelum skrip melanjutkan.

### Practice — Siapkan pertunjukan
1. Pilih sprite pemain konser. **Hasil:** sprite tampil di Stage.
2. Periksa tab Costumes dan pastikan ada dua kostum atau lebih. **Hasil:** tersedia tampilan berbeda.
3. Pilih sound pada tab Sounds. **Hasil:** audio tersedia pada daftar blok.
4. Buat skrip Green Flag, tetapkan kostum dan posisi awal. **Hasil:** konser selalu dimulai dari kondisi sama.
5. Tambahkan play sound until done. **Hasil:** suara terdengar dan skrip menunggu sampai selesai.
6. Tambahkan next costume setelah suara. **Hasil:** sprite berganti tampilan setelah bagian suara.
7. Tambahkan jeda dan bagian suara berikutnya. **Hasil:** pertunjukan memiliki urutan yang jelas.
8. Jalankan ulang dan amati hubungan suara dengan perubahan kostum. **Hasil:** penonton dapat mengikuti pertunjukan.

Gunakan audio yang tersedia di Scratch atau audio buatan sendiri yang boleh digunakan. Atur volume agar nyaman didengar.

### Check — Refleksi
- Apa perbedaan play sound until done dan start sound?
- Mengapa next costume diletakkan setelah blok suara?
- Apa yang berubah jika jeda dihilangkan?

### Challenge — Opsional
Tambahkan sprite penonton atau pemain kedua. Gunakan broadcast MULAI_KONSER agar sprite kedua bereaksi saat pertunjukan dimulai.

### Submission — Proyek wajib
Buat mini konser dengan satu sprite, suara, dan perubahan kostum atau gerakan yang terurut.

**Checklist tutor**
- [ ] Green Flag memulai dari kondisi awal.
- [ ] Suara benar-benar dimainkan.
- [ ] Sprite berganti kostum atau bergerak.
- [ ] Urutan mudah diikuti.
- [ ] Proyek dapat dijalankan ulang.

**Bukti:** tautan proyek dan satu kalimat tentang hubungan suara dan kostum.

**Debugging:** suara tidak terdengar → periksa tab Sounds dan nama sound; kostum tidak berubah → pastikan ada beberapa kostum; suara bertumpuk → gunakan play sound until done; kostum awal salah → tetapkan saat Green Flag.

---

## Editorial QA — Topics 1–4

- [ ] Verifikasi label blok terhadap Scratch versi yang digunakan siswa.
- [ ] Sesuaikan nama backdrop, sprite, costume, dan sound dengan aset yang tersedia.
- [ ] Uji langsung setiap skrip di Scratch; jangan hanya mengandalkan pemeriksaan teks.
- [ ] Pastikan gerak dan durasi tidak terpotong di Stage.
- [ ] Pastikan instruksi tidak bergantung pada pengetahuan topik berikutnya.
- [ ] Challenge opsional dan tidak menjadi syarat Submission.
- [ ] Formal Quiz tetap di luar enam tahap.
- [ ] Belum ada penulisan ke Supabase atau perubahan data siswa.

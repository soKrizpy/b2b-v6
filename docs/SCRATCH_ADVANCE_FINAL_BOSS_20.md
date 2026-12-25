# Scratch Advance — Final Boss (20 Soal)

Status: draft asesmen integratif untuk audit; belum diaktifkan pada aplikasi.
Target: siswa SMP.
Final Boss ini merupakan asesmen penutup modul Scratch Advance dan mengikuti sistem Modul 29. Tidak menambahkan tahap, aturan kelulusan, atau mekanisme progres baru.

## Petunjuk
Pilih satu jawaban paling tepat untuk setiap soal. Baca situasi dengan teliti dan gunakan konsep yang sesuai. Setiap soal memiliki empat pilihan jawaban.

## Soal Final Boss

1. Kamu diminta membuat simulasi persimpangan. Lampu harus berganti sesuai urutan, dan kendaraan hanya boleh bergerak ketika lampu mengizinkan. Rancangan yang paling tepat adalah...
   - A. Membuat semua sprite bergerak tanpa memeriksa status lampu.
   - B. Menggunakan state yang jelas untuk setiap kondisi lampu dan mengatur aksi kendaraan berdasarkan state tersebut.
   - C. Mengacak kostum lampu setiap frame.
   - D. Menghapus seluruh pesan antarsprite.
   **Kunci: B**
   Pembahasan: State machine membuat status lampu eksplisit sehingga kendaraan hanya bergerak pada kondisi yang diizinkan.

2. Sebuah proyek harus menyimpan daftar tugas yang masuk dan memprosesnya sesuai urutan kedatangan. Struktur yang paling sesuai adalah...
   - A. Queue, karena data pertama yang masuk diproses lebih dahulu.
   - B. Stack, karena data terakhir harus selalu diproses dahulu.
   - C. Variabel acak tanpa urutan.
   - D. Menghapus daftar setiap kali ada tugas baru.
   **Kunci: A**
   Pembahasan: Queue menerapkan FIFO: tugas yang datang lebih dahulu diproses lebih dahulu.

3. Prosedur rekursif menggambar cabang pohon terus memanggil dirinya sendiri dan tidak pernah berhenti. Perbaikan paling penting adalah...
   - A. Menentukan kondisi dasar atau batas kedalaman untuk menghentikan pemanggilan.
   - B. Mengubah warna pena.
   - C. Menghilangkan semua parameter.
   - D. Menambah jumlah clone.
   **Kunci: A**
   Pembahasan: Kondisi dasar menghentikan rekursi; tanpa kondisi itu, pemanggilan dapat terus berlangsung.

4. Kamu membuat peta grid dan ingin menemukan rute dari titik awal ke tujuan. Sebelum memilih algoritma pencarian jalur, hal pertama yang perlu dipastikan adalah...
   - A. Semua sel harus memiliki warna yang sama.
   - B. Sprite tujuan harus bergerak acak.
   - C. Representasi grid, posisi awal/tujuan, dan aturan sel yang boleh dilewati sudah jelas.
   - D. Semua variabel harus diubah menjadi teks.
   **Kunci: C**
   Pembahasan: Algoritma jalur membutuhkan model grid, titik awal/tujuan, serta aturan sel yang dapat dilalui.

5. Dua strategi menyelesaikan tugas yang sama. Strategi pertama melakukan pemeriksaan berulang pada seluruh daftar untuk setiap item; strategi kedua menghindari sebagian pemeriksaan berulang. Cara membandingkan keduanya yang tepat adalah...
   - A. Memilih kode yang paling banyak bloknya.
   - B. Menguji input yang setara dan membandingkan jumlah langkah atau operasi yang relevan.
   - C. Memilih warna kostum yang lebih menarik.
   - D. Menghapus hasil pengujian.
   **Kunci: B**
   Pembahasan: Perbandingan adil memakai input dan kondisi setara serta ukuran kerja yang relevan, seperti jumlah pemeriksaan.

6. Agen permainan memilih tindakan berdasarkan energi, jarak, dan urgensi. Agar keputusan dapat dijelaskan dan diuji, sebaiknya...
   - A. Memilih aksi secara acak tanpa mencatat kondisi.
   - B. Menyembunyikan semua variabel.
   - C. Menggunakan satu skor yang berubah tanpa aturan.
   - D. Menentukan faktor dan bobot utility, menghitung skor tiap aksi, lalu membandingkan hasilnya.
   **Kunci: D**
   Pembahasan: Utility AI dapat dijelaskan dengan faktor dan bobot yang menghasilkan skor tiap tindakan.

7. Dalam Scratch, kamu mengirim broadcast bernama MISI_SELESAI dan perlu menyertakan nilai jumlah poin. Cara yang tepat adalah...
   - A. Menambahkan parameter angka langsung pada nama broadcast.
   - B. Mengirim broadcast berkali-kali sampai angka terbaca.
   - C. Menyimpan jumlah poin pada variabel yang disepakati sebelum mengirim broadcast.
   - D. Mengandalkan nama sprite sebagai penyimpan angka.
   **Kunci: C**
   Pembahasan: Broadcast Scratch hanya mengirim nama pesan; nilai terkait disiapkan pada variabel yang disepakati.

8. Sebuah proyek menjadi lambat karena banyak clone terus memeriksa kondisi yang sama meskipun tidak ada perubahan. Perbaikan yang paling masuk akal adalah...
   - A. Mengurangi pemeriksaan yang tidak perlu dan menghapus clone saat tugasnya selesai.
   - B. Menghapus seluruh kondisi penting.
   - C. Menggandakan loop forever.
   - D. Menambah clone agar pemeriksaan terbagi.
   **Kunci: A**
   Pembahasan: Kurangi pemeriksaan yang tidak perlu dan hapus clone setelah tugasnya selesai untuk menekan beban.

9. Kamu menampilkan status energi dengan warna hijau, kuning, dan merah saja. Agar lebih mudah dipahami oleh lebih banyak pengguna, sebaiknya...
   - A. Menghilangkan indikator energi.
   - B. Menambahkan angka, ikon, atau label teks selain warna.
   - C. Menggunakan lebih banyak warna yang mirip.
   - D. Menyembunyikan status ketika energi rendah.
   **Kunci: B**
   Pembahasan: Label atau ikon melengkapi warna sehingga status tetap dapat dibedakan dengan cara lain.

10. Setelah sistem skor diubah, skor terlihat benar pada satu skenario tetapi fitur bonus lama tidak lagi bekerja. Tindakan yang tepat adalah...
   - A. Mengabaikan fitur bonus karena skor utama sudah benar.
   - B. Menghapus seluruh subsistem.
   - C. Menambahkan efek visual baru.
   - D. Menjalankan regression test pada fitur yang terdampak, menelusuri perubahan, lalu memperbaikinya.
   **Kunci: D**
   Pembahasan: Regression test memeriksa fitur lama yang mungkin terdampak perubahan dan membantu menemukan sumber kerusakan.

11. Sebuah proyek menghasilkan peta acak. Untuk memeriksa apakah algoritma menghasilkan peta yang valid, pengujian sebaiknya...
   - A. Hanya melihat satu hasil yang kebetulan berhasil.
   - B. Memastikan setiap hasil memakai warna yang sama.
   - C. Menonaktifkan seluruh rintangan.
   - D. Menguji beberapa hasil dan memeriksa kriteria seperti jalur dapat dicapai serta aturan peta terpenuhi.
   **Kunci: D**
   Pembahasan: Generator perlu diuji pada beberapa hasil, termasuk pemeriksaan apakah tujuan dapat dicapai dan aturan peta terpenuhi.

12. Dalam simulasi partikel, setiap partikel memperbarui posisi dan kecepatannya. Jika jumlah partikel terlalu banyak, langkah awal optimasi yang paling tepat adalah...
   - A. Mengukur kondisi awal dan menemukan bagian pembaruan yang paling membebani.
   - B. Menghapus seluruh variabel kecepatan.
   - C. Mengganti nama semua sprite.
   - D. Menambah efek tanpa pengujian.
   **Kunci: A**
   Pembahasan: Ukur baseline dan cari bagian yang paling membebani sebelum memilih optimasi.

13. Tim membuat beberapa subsistem yang saling mengirim pesan. Untuk mencegah satu bagian salah membaca data bagian lain, tim perlu...
   - A. Menggunakan nama variabel berbeda secara acak.
   - B. Menentukan kontrak pesan, format data, dan tanggung jawab pengubah variabel.
   - C. Mengizinkan semua sprite mengubah semua variabel kapan saja.
   - D. Menghapus dokumentasi.
   **Kunci: B**
   Pembahasan: Kontrak pesan, format data, dan pemilik variabel mengurangi konflik antarsubsistem.

14. Kamu ingin mengetahui apakah tampilan menu mudah digunakan. Metode pengujian yang paling informatif adalah...
   - A. Meminta teman mencoba tugas tertentu sambil mengamati bagian yang membingungkan.
   - B. Menanyakan warna favorit saja.
   - C. Menganggap pembuat selalu mewakili semua pengguna.
   - D. Menambah teks instruksi sebanyak mungkin tanpa uji coba.
   **Kunci: A**
   Pembahasan: Uji kegunaan dengan tugas nyata memperlihatkan bagian antarmuka yang membingungkan.

15. Sistem pencarian harus menemukan sebuah nilai pada daftar yang sudah terurut. Mengapa kondisi data terurut penting?
   - A. Karena daftar terurut selalu lebih berwarna.
   - B. Karena semua algoritma hanya bekerja pada daftar kosong.
   - C. Karena beberapa metode pencarian memanfaatkan urutan untuk mempersempit area pencarian.
   - D. Karena urutan menghilangkan kebutuhan memeriksa hasil.
   **Kunci: C**
   Pembahasan: Binary search menggunakan urutan untuk membuang setengah rentang pencarian yang tidak mungkin.

16. Kamu menambahkan fitur baru ke proyek capstone. Urutan kerja yang paling aman adalah...
   - A. Menggabungkan semua perubahan sekaligus dan langsung mempresentasikan.
   - B. Mengubah banyak subsistem tanpa mencatatnya.
   - C. Menghapus test case lama.
   - D. Memastikan kriteria penerimaan, mengintegrasikan secara bertahap, lalu menguji fitur baru dan fitur lama.
   **Kunci: D**
   Pembahasan: Integrasi bertahap dan pengujian ulang menjaga fitur baru maupun fitur lama tetap bekerja.

17. Dalam proyek interaktif, variabel status digunakan oleh beberapa sprite. Agar tidak terjadi perubahan yang saling bertabrakan, sebaiknya...
   - A. Semua sprite mengubah status kapan pun.
   - B. Tidak ada sprite yang membaca status.
   - C. Tetapkan bagian yang bertanggung jawab memperbarui status dan sepakati kapan bagian lain membacanya.
   - D. Mengganti status dengan angka acak setiap frame.
   **Kunci: C**
   Pembahasan: Satu bagian yang bertanggung jawab memperbarui status membantu mencegah penulisan yang saling bertabrakan.

18. Kamu mengoptimalkan perhitungan yang hasilnya sama selama input tidak berubah. Teknik yang dapat mengurangi penghitungan berulang adalah...
   - A. Menghitung ulang tanpa henti.
   - B. Menyimpan hasil sementara dan memperbaruinya ketika input terkait berubah.
   - C. Menghapus nilai hasil.
   - D. Membuat salinan sprite untuk setiap perhitungan.
   **Kunci: B**
   Pembahasan: Cache menghindari perhitungan ulang selama input belum berubah; perbarui hasil saat input berubah.

19. Setelah uji coba, pengguna tidak memahami bahwa tombol tertentu dapat ditekan. Perbaikan yang paling tepat adalah...
   - A. Membuat tombol lebih tersembunyi.
   - B. Menghapus umpan balik.
   - C. Mengganti semua kontrol tanpa alasan.
   - D. Memperjelas tampilan tombol, instruksi, dan umpan balik saat tombol digunakan.
   **Kunci: D**
   Pembahasan: Tombol yang jelas dan feedback setelah digunakan membantu pengguna memahami cara interaksi.

20. Saat mempresentasikan capstone, bukti yang paling meyakinkan bahwa proyek telah dirancang dan diuji dengan baik adalah...
   - A. Hanya menunjukkan jumlah blok yang banyak.
   - B. Menampilkan kostum tanpa menjelaskan fungsi.
   - C. Menjelaskan tujuan, arsitektur, keputusan teknis, kriteria penerimaan, dan hasil pengujian.
   - D. Mengatakan semua fitur sempurna tanpa menunjukkan pengujian.
   **Kunci: C**
   Pembahasan: Bukti proyek yang baik mencakup tujuan, arsitektur, kriteria penerimaan, serta hasil pengujian yang dapat diperiksa.

## Kunci Jawaban
| No. | Kunci | No. | Kunci |
|---:|:---:|---:|:---:|
| 1 | B | 11 | D |
| 2 | A | 12 | A |
| 3 | A | 13 | B |
| 4 | C | 14 | A |
| 5 | B | 15 | C |
| 6 | D | 16 | D |
| 7 | C | 17 | C |
| 8 | A | 18 | B |
| 9 | B | 19 | D |
| 10 | D | 20 | C |

## Rekap
- Jumlah soal: 20
- Pilihan per soal: 4 (A/B/C/D)
- Distribusi kunci: A=5, B=5, C=5, D=5
- Cakupan: algoritma dan dekomposisi, state machine, stack/queue, pencarian/pengurutan, rekursi, procedural generation, pathfinding, simulasi, utility AI, event/broadcast, analisis data, cloud data, optimasi, aksesibilitas, integrasi, pengujian, dan capstone.
- Catatan: asesmen ini masih draft editorial. Perlu audit silang terhadap seluruh materi topik sebelum dinyatakan final.

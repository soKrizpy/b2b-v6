# Scratch Advance — Authoring Batch 1 (Topik 1–4)

Status: Draft authored; technical/editorial audit remains. Sasaran: siswa SMP.
Kontrak Modul 29 dipertahankan: 16 topik/pertemuan, 12 learning nodes/topik, Project Brief empat field, proyek utama, bonus opsional, Cek Pemahaman A/B, Refleksi setelah Cek, lima Quiz formal/topik (empat opsi), dan Final Boss 20 soal setelah semua topik selesai.
Dokumen editorial saja. Tidak ada perubahan database, runtime, enrollment, assignment, atau progres siswa.

---

## Topik 1 — Analisis Algoritma dan Dekomposisi Masalah

Kompetensi: mengurai masalah, menyusun instruksi yang tidak ambigu, dan membandingkan dua solusi berdasarkan ketepatan serta jumlah langkah.

### Project Brief
- title: Algorithm Workbench
- description: Simulator yang memecah misi besar menjadi daftar langkah dan menghitung langkah penyelesaiannya.
- instructions: Buat tiga misi. Setiap misi dipecah menjadi langkah bernomor. Program menampilkan langkah satu per satu, menghitung jumlah langkah, dan menandai instruksi yang belum jelas. Untuk satu misi, buat dua strategi dan bandingkan jumlah langkah tanpa menghilangkan langkah penting.
- referenceUrl: ""

### 12 Learning Nodes
1. Misi dan hasil: bangun alat untuk memeriksa apakah instruksi cukup jelas agar orang lain dapat menjalankannya.
2. Dekomposisi: pecah tujuan besar menjadi submasalah yang lebih kecil, misalnya pameran menjadi persiapan karya, ruang, dan pengunjung.
3. Abstraksi: pilih informasi yang diperlukan. Untuk menghitung langkah, urutan dan jumlah lebih penting daripada nama pelaksana.
4. Instruksi tidak ambigu: “rapikan semuanya” terlalu umum; “letakkan tiga buku di rak kedua” dapat diamati dan diuji.
5. Konsep Scratch: gunakan List untuk langkah, variabel indeks untuk posisi aktif, dan jumlahLangkah untuk penghitung.
6. Rancang data: buat List Langkah dan variabel indeks. Tentukan kapan data lama dibersihkan agar tidak bercampur.
7. Praktik 1: masukkan minimal lima instruksi. Pastikan urutan awal hingga akhir sesuai tujuan.
8. Praktik 2: mulai indeks dari 1, tampilkan item, naikkan indeks, dan berhenti setelah semua item ditampilkan.
9. Integrasi: satukan reset, pemilihan misi, penayangan instruksi, dan penghitung. Pisahkan pengendali dan tampilan bila memakai sprite berbeda.
10. Pengujian: bandingkan dua strategi untuk misi yang sama. Solusi lebih singkat tidak otomatis lebih baik jika ada langkah penting hilang.
11. Debugging: item pertama terlewat berarti periksa indeks awal; loop tak berhenti berarti periksa batas; hitungan salah berarti cek kenaikan penghitung.
12. Rangkuman: algoritma harus benar, jelas, dan berhenti. Bandingkan solusi dari ketepatan dan langkah, bukan jumlah blok saja.

### Skrip inti (rancangan blok)
Sprite Pengendali:
- ketika bendera hijau diklik
- set indeks ke 1
- set jumlahLangkah ke panjang List Langkah
- jika panjang List Langkah = 0, katakan “Belum ada langkah”; jika tidak:
  - set indeks ke 1; set jumlahLangkah ke panjang List Langkah
  - ulangi jumlahLangkah kali: katakan item indeks selama 2 detik; ubah indeks sebesar 1
  - katakan “Semua langkah selesai.”
Siapkan List Langkah sebelum skrip dijalankan. Cabang kondisi kosong mencegah pembacaan item pertama saat List belum berisi data.

### Proyek, uji, dan diagnosis
Hasil: pengguna memilih misi, melihat langkah satu per satu, dan mengetahui jumlahnya.
- Test 1: lima item tampil lengkap, tidak ada yang terlewat.
- Test 2: List kosong menampilkan pesan “Belum ada langkah”.
- Test 3: jumlah yang ditampilkan sama dengan panjang List.
- Test 4: strategi ringkas yang menghilangkan langkah wajib ditandai tidak valid.
Kesalahan umum: indeks dimulai dari 0; batas loop tidak sama dengan panjang List; data lama tidak dibersihkan.

### Misi Bonus
Buat pemeriksa instruksi umum. Jika pengguna menulis “rapikan ruangan”, minta instruksi diperjelas menjadi tindakan yang dapat diamati. Jelaskan mengapa instruksi baru lebih mudah diuji.

### Cek Pemahaman (A/B)
Mengapa algoritma perlu memiliki langkah jelas dan kondisi berhenti?
- A. Agar orang lain dapat menjalankannya dengan hasil yang dapat diprediksi. (Benar)
- B. Agar jumlah blok selalu lebih banyak.
Umpan balik: instruksi jelas mengurangi salah tafsir, sedangkan kondisi berhenti mencegah proses tanpa akhir.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Tujuan dekomposisi? A. Memecah masalah besar menjadi bagian mudah dikelola. (Benar) B. Menghapus langkah panjang. C. Mengganti algoritma dengan animasi. D. Menambah sprite. Pembahasan: dekomposisi membantu merancang dan menguji masalah kompleks.
2. Instruksi paling tidak ambigu? A. Kerjakan cepat. B. Buat menarik. C. Letakkan tiga buku di rak paling atas. (Benar) D. Rapikan nanti. Pembahasan: C menyebut tindakan, jumlah, dan lokasi yang dapat diperiksa.
3. Indeks item pertama List Scratch? A. 0 B. 1 (Benar) C. -1 D. 10. Pembahasan: List Scratch dimulai dari indeks 1.
4. Risiko algoritma tanpa kondisi berhenti? A. Kostum berubah. B. Skor nol. C. Backdrop terkunci. D. Pengulangan dapat berjalan tanpa akhir. (Benar) Pembahasan: loop perlu batas atau kondisi keluar.
5. Cara membandingkan dua solusi benar? A. Warna paling menarik. B. Bandingkan ketepatan dan jumlah langkah untuk tugas sama. (Benar) C. Sprite terbanyak. D. Nama variabel terpanjang. Pembahasan: ukuran harus relevan dan solusi tetap lengkap.
Kunci batch topik 1: A, C, B, D, B.

---

## Topik 2 — State Machine dan Arsitektur Perilaku

Kompetensi: memodelkan perilaku sebagai state eksplisit, menentukan pemicu transisi, dan mencegah perilaku saling bertentangan.

### Project Brief
- title: Interactive State Lab
- description: Agen interaktif dengan state Idle, Explore, Alert, Act, dan Recover.
- instructions: Setiap state memiliki perilaku yang terlihat. Tentukan pemicu masuk/keluar, gunakan satu variabel State sebagai status utama, dan uji urutan normal, event mendadak, serta kondisi yang tidak valid.
- referenceUrl: ""

### 12 Learning Nodes
1. Misi: buat agen yang berpindah perilaku sesuai situasi tanpa menjalankan semua aksi sekaligus.
2. State: keadaan aktif sistem, misalnya Idle saat menunggu dan Alert saat mendeteksi bahaya.
3. Transisi: perpindahan dari satu state ke state lain karena event atau kondisi tertentu.
4. Sumber status: gunakan satu variabel State untuk perilaku utama agar dua mode tidak aktif bersamaan tanpa sengaja.
5. Blok Scratch: variabel, operator perbandingan, if/else, dan broadcast bila sprite lain perlu menerima perubahan.
6. Rancang transition table berisi state asal, pemicu, state tujuan, dan aksi. Setiap state perlu kondisi keluar.
7. Praktik 1: saat bendera hijau diklik, set State ke Idle dan tampilkan indikator status.
8. Praktik 2: tekan spasi untuk berpindah ke Explore; saat menyentuh Target, pindah ke Alert.
9. Praktik 3: Alert memicu Act; setelah aksi selesai masuk Recover, lalu kembali Idle.
10. Integrasi: satu pengendali mengatur transisi; sprite tampilan membaca State. Hindari banyak skrip menulis State.
11. Uji/debug: uji setiap transisi; jika state melompat, periksa event bersamaan; jika berkedip, periksa transisi yang langsung terpicu lagi.
12. Rangkuman: state machine membuat perilaku dapat diprediksi dan transition table membantu menemukan jalur yang hilang.

### Skrip inti (rancangan blok)
Sprite Agen:
- ketika bendera hijau diklik; set State ke Idle
- selamanya: jika State = Idle dan spasi ditekan, set State ke Explore
- jika State = Explore dan menyentuh Target, set State ke Alert
Lengkapi Alert → Act → Recover → Idle. Hanya satu skrip pengendali yang boleh mengubah State. Gunakan rangkaian if/else-if agar satu putaran hanya menjalankan satu transisi. Setelah membaca tombol spasi, tunggu sampai tombol dilepas sebelum menerima input berikutnya; beri jeda singkat pada loop pemeriksaan. Tetapkan prioritas bila dua event terjadi bersamaan.

### Proyek, uji, dan diagnosis
Hasil: agen menampilkan state dan hanya menjalankan perilaku sesuai state aktif.
- Test 1: mulai Idle; spasi mengubah ke Explore.
- Test 2: sentuh Target; agen masuk Alert lalu Act.
- Test 3: setelah aksi selesai, Recover lalu Idle.
- Test 4: event yang tidak diizinkan pada state tertentu tidak mengubah status.
Kesalahan umum: banyak skrip mengubah State; state tanpa kondisi keluar; dua pemicu aktif tanpa aturan prioritas; tombol yang ditahan memicu aksi berulang. Tetapkan satu pemilik State, gunakan satu transisi per putaran, dan tunggu input dilepas bila diperlukan.

### Misi Bonus
Tambahkan Paused. Tentukan apakah Paused kembali ke state sebelumnya atau selalu ke Idle, lalu jelaskan alasan desain.

### Cek Pemahaman (A/B)
Apa keuntungan satu variabel State?
- A. Semua sprite otomatis lebih cepat.
- B. Satu status utama mudah diperiksa dan dikendalikan. (Benar)
Umpan balik: satu sumber status mengurangi konflik antar-skrip dan memudahkan pengujian.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. State berarti… A. Keadaan sistem yang sedang aktif. (Benar) B. Nama kostum. C. Jumlah blok. D. Kecepatan internet. Pembahasan: state menggambarkan mode perilaku saat ini.
2. Pemicu transisi adalah… A. Warna blok. B. Event atau kondisi yang ditetapkan. (Benar) C. Nama proyek. D. Ukuran panggung. Pembahasan: transisi terjadi saat pemicu terpenuhi.
3. Risiko banyak boolean state? A. Boolean tidak tersedia. B. Sprite tak membaca boolean. C. Beberapa state dapat aktif bersamaan tanpa sengaja. (Benar) D. Boolean selalu kosong. Pembahasan: kombinasi boolean dapat menghasilkan keadaan bertentangan.
4. Dua pemicu muncul bersamaan. Apa yang perlu dilakukan? A. Abaikan semua state. B. Hapus State. C. Jalankan tanpa aturan. D. Tetapkan prioritas konsisten. (Benar) Pembahasan: prioritas menjaga hasil tetap dapat diprediksi.
5. Fungsi transition table? A. Menyimpan gambar. B. Menghitung ukuran sprite. C. Mengganti nama variabel. D. Mendokumentasikan state asal, pemicu, dan tujuan. (Benar) Pembahasan: tabel membantu memeriksa kelengkapan alur.
Kunci batch topik 2: A, B, C, D, D.

---

## Topik 3 — Struktur Data: Stack dan Queue

Kompetensi: menerapkan LIFO dan FIFO dengan List Scratch, termasuk kondisi kosong dan batas kapasitas.

### Project Brief
- title: Task Scheduler Simulator
- description: Simulator antrean pekerjaan dengan riwayat Undo.
- instructions: Pengguna menambah tugas ke antrean, memproses tugas terlama lebih dahulu, dan menyimpan aksi terakhir ke stack riwayat. Tampilkan urutan data. Tangani antrean kosong dan batasi kapasitas.
- referenceUrl: ""

### 12 Learning Nodes
1. Misi: atur urutan pemrosesan banyak tugas dan batalkan aksi terakhir.
2. Stack LIFO: Last In, First Out; item terakhir keluar lebih dahulu, seperti tumpukan piring.
3. Queue FIFO: First In, First Out; item pertama masuk diproses lebih dahulu, seperti antrean loket.
4. Operasi: stack memakai push/pop; queue memakai enqueue/dequeue. Tentukan perilaku saat kosong/penuh.
5. Blok dan data: List Antrean dan Riwayat, serta variabel sementara untuk item yang dipindahkan.
6. Rancang operasi: enqueue menambah di akhir; dequeue mengambil item pertama; push menambah riwayat; pop mengambil item terakhir.
7. Praktik 1: masukkan A, B, C. Pastikan tugas baru masuk di belakang.
8. Praktik 2: proses item pertama dan hapus dari List; tampilkan tugas yang sedang diproses.
9. Praktik 3: catat jenis aksi dan nilainya ke Riwayat. Undo untuk aksi Tambah menghapus tugas yang tadi ditambahkan; Undo untuk aksi Proses mengembalikan tugas yang diproses ke bagian depan antrean. Jalankan kebalikan aksi terakhir, bukan hanya menampilkan namanya.
10. Integrasi: tombol Tambah, Proses, Undo memperbarui data dan tampilan setelah operasi.
11. Uji/debug: uji kosong, satu item, beberapa item, dan kapasitas penuh. Indeks List dimulai dari 1.
12. Rangkuman: pilih struktur data sesuai urutan pemrosesan; stack dan queue tidak dapat dipertukarkan begitu saja.

### Skrip inti (rancangan blok)
Operasi FIFO:
- ketika menerima Proses; jika panjang Antrean > 0, simpan item 1, hapus item 1, tampilkan tugas; jika tidak, tampilkan “Antrean kosong”.
Operasi LIFO:
- ketika menerima Undo; jika panjang Riwayat > 0, ambil data aksi terakhir, hapus item terakhir, lalu jalankan kebalikan aksi itu pada keadaan proyek; jika tidak, tampilkan “Belum ada riwayat”. Simpan jenis aksi dan data yang diperlukan untuk membaliknya, bukan hanya nama aksi. Untuk proyek ini, batasi Undo pada operasi Tambah dan Proses; setelah Undo, hapus riwayat yang tidak lagi sesuai agar urutan tetap konsisten.

### Proyek, uji, dan diagnosis
- Test 1: masukkan A, B, C; proses menghasilkan A lalu B lalu C.
- Test 2: lakukan tiga perubahan berurutan; Undo membalik perubahan ketiga terlebih dahulu dan keadaan proyek kembali ke kondisi sebelum perubahan itu.
- Test 3: proses queue kosong memberi pesan aman.
- Test 4: kapasitas penuh menolak item baru dengan pesan.
Kesalahan umum: queue menghapus item terakhir; stack mengambil item pertama; akses List kosong; Undo hanya menampilkan nama aksi tanpa membalik perubahan; data aksi tidak cukup untuk memulihkan keadaan.

### Misi Bonus
Buat dua antrean prioritas. Rancang aturan agar tugas prioritas dipilih lebih dahulu tetapi antrean biasa tidak diabaikan selamanya.

### Cek Pemahaman (A/B)
Jika A, B, C masuk ke queue, siapa diproses pertama?
- A. C
- B. A (Benar)
Umpan balik: FIFO memproses item yang datang paling awal.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. FIFO berarti… A. First In, First Out. (Benar) B. Fast Input, Fast Output. C. Final Item, Final Order. D. First Index, First Option. Pembahasan: urutan proses mengikuti kedatangan.
2. Struktur yang cocok untuk Undo? A. Queue B. Stack (Benar) C. Backdrop D. Broadcast. Pembahasan: aksi terbaru dibatalkan lebih dahulu.
3. Stack berisi A, B, C; C paling baru. Pop mengambil… A. A B. B C. C (Benar) D. Semua. Pembahasan: Pop mengambil item terakhir masuk.
4. Sebelum mengambil item pertama queue, periksa… A. Warna sprite. B. Jumlah backdrop. C. Nama proyek. D. Panjang List lebih dari nol. (Benar) Pembahasan: mencegah akses List kosong.
5. Enqueue berarti… A. Hapus item terakhir. B. Ganti semua item. C. Tambahkan item ke akhir antrean. (Benar) D. Ambil item pertama. Pembahasan: enqueue memasukkan item baru di belakang.
Kunci batch topik 3: A, B, C, D, C.

---

## Topik 4 — Algoritma Pencarian dan Pengurutan

Kompetensi: menerapkan linear search, binary search pada data terurut, dan sorting; membandingkan pemeriksaan secara adil.

### Project Brief
- title: Data Search Studio
- description: Studio yang mengurutkan daftar nilai dan memperlihatkan proses pencarian.
- instructions: Siapkan dataset sama untuk dua metode. Tampilkan item yang diperiksa oleh linear dan binary search. Binary search hanya berjalan setelah data diurutkan. Catat jumlah pemeriksaan untuk target sama dan jelaskan hasilnya.
- referenceUrl: ""

### 12 Learning Nodes
1. Misi: buat studio yang memperlihatkan proses sorting dan pencarian data.
2. Linear search: periksa item satu per satu sampai target ditemukan atau data habis.
3. Binary search: pada data terurut, periksa item tengah lalu singkirkan setengah rentang yang tidak mungkin.
4. Syarat: binary search tidak boleh dipakai pada data acak; tetapkan kiri, kanan, tengah, dan kondisi berhenti.
5. Sorting: susun data menurut aturan. Bubble sort membandingkan pasangan berdekatan dan menukar bila urutan salah.
6. Rancang data: List Data; variabel Target, Pemeriksaan, kiri, kanan, tengah, dan Ditemukan.
7. Praktik 1: linear search mulai indeks 1; naikkan penghitung; berhenti saat target ditemukan atau indeks melewati panjang List.
8. Praktik 2: bubble sort menjalankan beberapa putaran. Pada putaran ke-p, bandingkan pasangan dari indeks 1 sampai panjangData - p; tukar jika item kiri lebih besar. Reset penandaAdaPertukaran pada awal putaran dan berhenti lebih awal jika satu putaran selesai tanpa pertukaran.
9. Praktik 3: binary search hitung tengah; jika sama selesai; jika terlalu kecil geser kiri; jika terlalu besar geser kanan.
10. Integrasi: tombol Urutkan, Linear, Binary. Tombol Binary harus memeriksa bahwa data sudah terurut.
11. Uji/debug: target di awal/tengah/akhir, target tidak ada, satu item, serta jumlah item genap dan ganjil.
12. Rangkuman: linear search berlaku pada data apa pun; binary search lebih hemat pemeriksaan pada data terurut dan batas indeks benar.

### Skrip inti (rancangan blok)
Linear search:
- set indeks ke 1; set Pemeriksaan ke 0; set Ditemukan ke 0
- ulangi sampai indeks > panjang Data atau Ditemukan = 1
- tambah Pemeriksaan; jika item indeks = Target, set Ditemukan ke 1; jika tidak, tambah indeks.
Bubble sort: set putaran ke 1; selama putaran < panjang Data dan belum selesai, set adaPertukaran ke 0; periksa pasangan indeks 1 sampai panjang Data - putaran; tukar bila urutan salah dan set adaPertukaran ke 1; jika adaPertukaran = 0, selesai; jika tidak, tambah putaran.
Binary search (Data wajib terurut):
- set kiri ke 1; set kanan ke panjang Data; set Ditemukan ke 0
- ulangi sampai kiri > kanan atau Ditemukan = 1
- tengah = floor((kiri + kanan) / 2); bandingkan item tengah dengan Target
- jika item tengah lebih kecil, kiri = tengah + 1; jika lebih besar, kanan = tengah - 1.
Implementasi harus menambah penghitung pada setiap pemeriksaan dan menangani List kosong sebelum memulai.

### Proyek, uji, dan diagnosis
- Test 1: data [2,4,6,8,10], target 2; linear menemukan pada pemeriksaan pertama.
- Test 2: data terurut sama, target 8; binary mempersempit rentang dan menemukan target.
- Test 3: target 7 tidak ada; kedua metode berhenti dan melaporkan tidak ditemukan.
- Test 4: data belum terurut; Binary meminta pengurutan lebih dahulu.
Kesalahan umum: data belum terurut; batas kiri/kanan tidak diperbarui; tengah pecahan; loop tidak berhenti saat target tidak ada.

### Misi Bonus
Tambahkan insertion sort dan bandingkan jumlah perbandingan pada dataset sama. Jangan menyimpulkan satu algoritma selalu tercepat hanya dari satu ukuran data.

### Cek Pemahaman (A/B)
Kapan binary search dapat digunakan dengan benar?
- A. Saat data sudah terurut. (Benar)
- B. Saat data acak dan belum diperiksa.
Umpan balik: binary search menentukan sisi yang dibuang berdasarkan urutan nilai; tanpa urutan, keputusan itu tidak valid.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Linear search bekerja dengan… A. Memeriksa item satu per satu. (Benar) B. Selalu memeriksa tengah. C. Menghapus setengah data. D. Mengurutkan tanpa membandingkan. Pembahasan: setiap item diperiksa berurutan.
2. Syarat binary search? A. Data bergambar. B. Data terurut. (Benar) C. Semua angka genap. D. Tepat sepuluh item. Pembahasan: urutan menentukan sisi pencarian yang dapat diabaikan.
3. Fungsi kiri dan kanan? A. Arah sprite. B. Skor pemain. C. Batas rentang pencarian. (Benar) D. Backdrop. Pembahasan: dua batas mempersempit area pencarian.
4. Mengapa tengah dibulatkan ke bawah? A. Mengubah target. B. Menghapus List. C. Membalik pencarian. D. Indeks harus bilangan bulat. (Benar) Pembahasan: indeks item tidak dapat berupa pecahan.
5. Sorting melakukan… A. Menyusun data menurut aturan. (Benar) B. Menghapus duplikat otomatis. C. Mengubah semua nilai jadi nol. D. Menghentikan skrip. Pembahasan: sorting mengubah urutan data.
Kunci batch topik 4: A, B, C, D, A.

---

## Rekap progres batch 1–4
- Learning nodes authored: 48/192 (25%).
- Project Brief: 4/16.
- Proyek utama: 4/16.
- Misi Bonus: 4/16.
- Cek Pemahaman A/B: 4/16.
- Refleksi: 4/16.
- Quiz formal: 20/80.
- Distribusi kunci batch: A=5, B=5, C=5, D=5.
- Final Boss: 0/20 (dijadwalkan setelah topik 1–16).
- Audit Scratch Editor: belum dilakukan; semua skrip masih rancangan dan harus diverifikasi di Scratch 3.0. Tidak mengklaim kode telah dijalankan.

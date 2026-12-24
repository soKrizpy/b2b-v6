# Scratch Advance — Authoring Batch 2 (Topik 5–8)

Status: Draft authored; technical/editorial audit remains. Sasaran: siswa SMP.
Kontrak Modul 29: 16 topik/pertemuan, 12 learning nodes/topik, Project Brief empat field, proyek utama, bonus opsional, Cek Pemahaman A/B, Refleksi setelah Cek, lima Quiz formal/topik (empat opsi), dan Final Boss 20 soal setelah semua topik selesai.
Dokumen editorial saja. Tidak ada perubahan database, runtime, enrollment, assignment, atau progres siswa.

---

## Topik 5 — Rekursi dan Pola Fraktal

Kompetensi: memahami prosedur yang memanggil dirinya sendiri, menentukan kondisi berhenti, dan membangun pola bercabang dengan kedalaman terkontrol.

### Project Brief
- title: Fractal Garden
- description: Taman digital yang menumbuhkan cabang pohon dengan pola berulang dan tingkat detail yang dapat diatur.
- instructions: Buat blok kustom untuk menggambar cabang. Cabang dapat memanggil prosedur yang sama untuk membuat dua cabang lebih kecil. Gunakan variabel kedalaman agar pohon berhenti pada batas yang dipilih. Tambahkan kontrol kedalaman dan tombol gambar ulang.
- referenceUrl: ""

### 12 Learning Nodes
1. Pola berulang: amati bentuk yang tersusun dari bagian kecil dengan pola serupa, seperti cabang pohon.
2. Rekursi: prosedur rekursif memanggil prosedur yang sama untuk menyelesaikan bagian masalah yang lebih kecil.
3. Kondisi dasar: tentukan kapan cabang tidak boleh dibuat lagi, misalnya saat kedalaman mencapai nol.
4. Risiko tanpa henti: pemanggilan tanpa kondisi berhenti dapat terus berjalan dan membuat proyek macet.
5. Parameter: kirim panjang cabang, sudut, dan kedalaman sebagai input blok kustom; gunakan input prosedur untuk menjaga nilai tiap tingkat rekursi tetap terpisah.
6. Blok kustom Scratch: rancang blok gambar cabang dengan input panjang, sudut, kedalaman, xAwal, yAwal, dan arahAwal agar setiap pemanggilan dapat memulihkan keadaan cabangnya sendiri.
7. Urutan gerak: maju sepanjang cabang, putar, gambar cabang anak, kembali ke posisi dan arah semula, lalu ulangi ke sisi lain.
8. Menjaga keadaan: simpan posisi dan arah sebelum menggambar cabang anak; pulihkan setelahnya.
9. Mengecilkan masalah: setiap cabang anak harus lebih pendek daripada induknya, misalnya panjang dikalikan 0,7.
10. Mengatur kedalaman: uji kedalaman 1, 2, 3, dan 4; catat perubahan jumlah cabang dan waktu gambar.
11. Menguji batas: pastikan kedalaman nol menghasilkan ujung cabang tanpa pemanggilan anak; nilai negatif ditolak atau diubah menjadi nol.
12. Tantangan desain: bandingkan pohon dua cabang dan tiga cabang; pilih parameter yang tetap terbaca dan tidak memenuhi layar.

### Proyek Utama
Buat pohon fraktal interaktif dengan blok kustom rekursif yang memiliki input panjang, sudut, kedalaman, xAwal, yAwal, dan arahAwal. Jika kedalaman = 0, hentikan pemanggilan anak. Jika belum, gambar cabang kiri dengan panjang dan kedalaman yang lebih kecil, lalu panggil kembali prosedur untuk cabang kanan dari titik dan arah induk yang disimpan pada input. Pastikan setiap pemanggilan menerima nilai posisinya sendiri; jangan mengandalkan satu variabel global untuk menyimpan posisi, arah, panjang, atau kedalaman semua tingkat rekursi. Sediakan kontrol kedalaman terbatas, misalnya 0–6, dan tombol Gambar Ulang.

**Uji proyek**
- Kedalaman 0 tidak memanggil prosedur lagi.
- Kedalaman 1 menghasilkan batang dan cabang tingkat pertama sesuai desain.
- Kedalaman lebih tinggi menambah detail tanpa membuat program berjalan tanpa henti.
- Cabang kanan tetap berawal dari titik dan arah induk yang benar setelah cabang kiri selesai.
- Tombol Gambar Ulang membersihkan gambar sebelumnya.

**Kesalahan umum dan debugging**
- Tidak ada kondisi dasar: tambahkan pemeriksaan kedalaman sebelum pemanggilan rekursif.
- Cabang semakin panjang: pastikan panjang anak dikalikan faktor di bawah 1.
- Cabang menumpuk: periksa urutan simpan posisi, putar, gambar anak, dan pulihkan posisi.
- Gambar terlalu lambat: batasi kedalaman dan jumlah cabang per tingkat.

### Misi Bonus
Tambahkan pilihan bentuk: pohon dua cabang, pohon tiga cabang, atau pola segitiga. Pastikan setiap pilihan memiliki kondisi berhenti dan batas kedalaman aman.

### Cek Pemahaman (A/B)
1. Mengapa prosedur rekursif perlu kondisi dasar?
   - A. Agar warna sprite selalu berubah.
   - B. Agar pemanggilan berhenti ketika bagian masalah sudah cukup kecil.
   **Kunci: B**

Umpan balik: kondisi dasar menghentikan pemanggilan ketika pekerjaan sudah mencapai batas yang ditentukan. Tanpanya, prosedur dapat terus memanggil dirinya sendiri.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Apa yang dimaksud kondisi dasar dalam rekursi?
   - A. Kondisi yang menghentikan pemanggilan rekursif.
   - B. Perintah untuk mengganti kostum.
   - C. Nilai yang selalu bertambah.
   - D. Perintah untuk mengulang selamanya.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena kondisi dasar adalah aturan berhenti yang mencegah prosedur memanggil dirinya tanpa batas.
2. Mengapa panjang cabang anak biasanya dibuat lebih pendek?
   - A. Agar sprite tidak dapat bergerak.
   - B. Agar setiap tingkat menjadi bagian lebih kecil dan pola menyusut.
   - C. Agar kondisi dasar dihapus.
   - D. Agar variabel tidak diperlukan.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena cabang yang makin pendek membentuk tingkat fraktal yang lebih kecil dan berulang.
3. Apa risiko jika prosedur rekursif tidak memiliki kondisi berhenti?
   - A. Gambar otomatis tersimpan.
   - B. Semua variabel menjadi nol.
   - C. Pemanggilan dapat berlangsung terus dan membebani proyek.
   - D. Sprite langsung menghilang.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena rekursi tanpa kondisi berhenti dapat terus berjalan dan membebani proyek.
4. Mengapa posisi dan arah perlu dipulihkan setelah menggambar cabang anak?
   - A. Agar ukuran panggung berubah.
   - B. Agar warna pena kembali acak.
   - C. Agar kedalaman selalu bertambah.
   - D. Agar cabang berikutnya dimulai dari titik dan arah induk yang benar.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena posisi dan arah induk harus dipulihkan agar cabang berikutnya dimulai dari keadaan yang tepat.
5. Jika kedalaman maksimum dinaikkan, apa yang perlu diperhatikan?
   - A. Jumlah cabang dan waktu gambar dapat meningkat.
   - B. Hapus kondisi dasar.
   - C. Ubah semua sudut menjadi nol.
   - D. Hapus blok kustom.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena penambahan kedalaman dapat memperbanyak cabang dan meningkatkan waktu gambar.

Kunci topik 5: A, B, C, D, A.

---

## Topik 6 — Procedural Generation dan Peta Grid

Kompetensi: membangun peta secara algoritmis menggunakan grid, aturan pembangkitan, validasi batas, dan pengujian hasil acak.

### Project Brief
- title: Grid World Generator
- description: Generator peta petualangan berbentuk kotak-kotak yang membuat jalur, dinding, titik mulai, dan tujuan.
- instructions: Buat peta grid berukuran tetap. Simpan status setiap sel dalam List, lalu gunakan aturan untuk menentukan sel kosong atau dinding. Tempatkan titik mulai dan tujuan pada sel valid. Tambahkan tombol Buat Peta dan Periksa Jalur; jangan menganggap peta acak pasti dapat diselesaikan.
- referenceUrl: ""

### 12 Learning Nodes
1. Grid sebagai model: pecah panggung menjadi baris dan kolom agar setiap lokasi memiliki alamat.
2. Koordinat sel: bedakan nomor baris dan kolom dari koordinat x-y panggung.
3. Penyimpanan List: simpan status sel, misalnya 0 kosong, 1 dinding, 2 mulai, dan 3 tujuan.
4. Indeks satu dimensi: ubah baris dan kolom menjadi indeks List dengan rumus (baris - 1) × jumlah kolom + kolom.
5. Membaca dan menulis sel: buat blok kustom untuk mengambil atau mengubah nilai sel pada baris dan kolom tertentu.
6. Batas grid: periksa baris dan kolom sebelum mengakses List agar indeks tidak keluar dari ukuran peta.
7. Aturan pembangkitan: gunakan peluang terkontrol untuk menentukan sel menjadi dinding atau ruang kosong.
8. Mengulang hasil acak: blok acak bawaan Scratch tidak menyediakan pengaturan seed. Simpan data peta yang dihasilkan untuk mengulang bug, atau buat generator angka pseudo-acak sendiri dengan variabel seed jika memang diperlukan.
9. Titik khusus: tempatkan mulai dan tujuan setelah pembangkitan, pastikan keduanya bukan dinding dan tidak menempati sel sama.
10. Validasi peta: periksa apakah tujuan dapat dicapai dari titik mulai; jika tidak, buat ulang atau perbaiki beberapa sel.
11. Tampilan peta: gunakan clone atau sprite sel untuk menggambar grid dari data List, bukan menjadikan tampilan sebagai satu-satunya penyimpanan.
12. Pengujian generator: buat banyak peta, hitung peta yang valid, dan catat aturan yang sering menghasilkan jalan buntu.

### Proyek Utama
Bangun generator peta grid 10 × 8. Simpan 80 status sel dalam List. Buat blok kustom untuk mengubah pasangan baris-kolom menjadi indeks List dengan rumus (baris - 1) × 10 + kolom; pastikan baris dan kolom dimulai dari 1 dan divalidasi sebelum membaca atau mengubah List. Untuk peta minimum yang selalu dapat dimainkan, sisakan satu koridor dari titik mulai ke tujuan sebelum mengacak dinding; jangan menutup sel koridor. Tempatkan titik mulai dan tujuan setelah proses dinding. Jika menambahkan pemeriksaan keterjangkauan, gunakan tetangga empat arah dan batasi jumlah percobaan generator agar tidak berulang tanpa akhir.

**Uji proyek**
- List berisi tepat 80 nilai setelah peta dibuat.
- Sel di baris dan kolom pertama serta terakhir dapat diakses dengan benar.
- Titik mulai dan tujuan tidak berada di dinding atau pada sel yang sama.
- Koridor yang disisakan selalu menghubungkan titik mulai dan tujuan.
- Jika pemeriksaan keterjangkauan tambahan diaktifkan, peta tanpa jalur tidak ditandai valid.
- Generator berhenti setelah batas percobaan dan memberi pesan jika belum menemukan peta valid.

**Kesalahan umum dan debugging**
- Sel tertukar: periksa rumus indeks dan konsistensi urutan baris-kolom.
- Indeks di luar rentang: validasi sebelum membaca atau mengubah List.
- Titik tujuan tertutup: tempatkan titik khusus setelah dinding dibuat dan jalankan validasi.
- Generator tidak selesai: gunakan batas percobaan, bukan pengulangan tanpa batas.

### Misi Bonus
Tambahkan tiga jenis medan: lantai biasa, lumpur yang memperlambat, dan portal. Tampilkan legenda dan pastikan validasi jalur memahami medan yang dapat dilewati.

### Cek Pemahaman (A/B)
1. Mengapa status peta disimpan dalam List?
   - A. Agar setiap sel dapat diperiksa dan diubah secara teratur.
   - B. Agar sprite otomatis bergerak ke tujuan.
   **Kunci: A**

Umpan balik: List menyimpan status tiap sel secara terstruktur sehingga generator dan pemeriksa jalur dapat membaca atau memperbaruinya.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Pada grid dengan 8 kolom, indeks satu dimensi untuk baris 3 kolom 4 (indeks mulai dari 1) adalah ...
   - A. 12
   - B. 20
   - C. 24
   - D. 28
   **Kunci: B**
   Pembahasan: Jawaban B benar: indeks List dihitung (baris - 1) × jumlah kolom + kolom, yaitu (3 - 1) × 8 + 4 = 20.
2. Mengapa pemeriksaan batas diperlukan sebelum mengakses List?
   - A. Agar sprite selalu menghadap kanan.
   - B. Agar peta memiliki lebih banyak warna.
   - C. Agar indeks tidak menunjuk ke lokasi di luar data.
   - D. Agar angka acak selalu sama.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena pemeriksaan batas mencegah indeks berada di luar rentang data List.
3. Apa manfaat seed atau penyimpanan hasil peta?
   - A. Menghilangkan kebutuhan validasi.
   - B. Membuat semua sel menjadi dinding.
   - C. Mengubah ukuran panggung.
   - D. Membantu mengulang hasil yang sama saat menguji bug.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena seed atau hasil yang disimpan memungkinkan kondisi bug diulang secara konsisten.
4. Mengapa titik mulai dan tujuan ditempatkan setelah dinding dibangkitkan?
   - A. Agar keduanya dapat ditempatkan pada sel yang dipastikan kosong.
   - B. Agar List tidak perlu dibuat.
   - C. Agar ukuran grid berubah sendiri.
   - D. Agar peluang acak menjadi nol.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena titik mulai dan tujuan harus berada pada sel yang valid, bukan tertutup dinding.
5. Apa tujuan validasi keterjangkauan?
   - A. Menghitung jumlah kostum.
   - B. Memastikan tujuan dapat dicapai dari titik mulai.
   - C. Menghapus semua sel kosong.
   - D. Mempercepat animasi tanpa memeriksa jalur.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena validasi keterjangkauan memastikan tujuan dapat dicapai dari titik mulai.

Kunci topik 6: B, C, D, A, B.

---

## Topik 7 — Pathfinding dan Navigasi Grid

Kompetensi: memodelkan pencarian jalur pada grid, menggunakan antrean dan daftar kunjungan, serta membandingkan jalur terpendek dan biaya perjalanan.

### Project Brief
- title: Smart Route Finder
- description: Pencari rute pada peta kotak-kotak yang menunjukkan langkah dari titik mulai menuju tujuan tanpa menembus dinding.
- instructions: Gunakan peta grid berisi sel kosong dan dinding. Terapkan Breadth-First Search (BFS) untuk menemukan jalur terpendek ketika setiap langkah memiliki biaya sama. Simpan sel yang akan diperiksa dalam antrean, catat asal setiap sel, lalu susun kembali jalur setelah tujuan ditemukan.
- referenceUrl: ""

### 12 Learning Nodes
1. Masalah navigasi: tentukan titik mulai, tujuan, sel yang boleh dilewati, dan aturan gerakan.
2. Tetangga grid: dari satu sel, periksa empat arah—atas, kanan, bawah, kiri—sesuai batas peta.
3. Dinding dan batas: sel di luar grid atau bertanda dinding tidak boleh menjadi langkah yang dapat dilewati.
4. Daftar kunjungan: tandai sel ketika dimasukkan ke antrean agar tidak diproses berulang kali.
5. Konsep antrean: gunakan prinsip First In, First Out; sel yang masuk lebih dulu diperiksa lebih dulu.
6. BFS: perluas pencarian lapis demi lapis; pada grid tanpa bobot, BFS menemukan jalur dengan jumlah langkah minimum.
7. Menyimpan asal: untuk setiap sel baru, simpan sel sebelumnya sebagai parent agar jalur dapat dirunut kembali.
8. Kondisi berhasil: pencarian selesai ketika tujuan ditemukan; jika antrean kosong lebih dulu, tidak ada jalur.
9. Rekonstruksi: mulai dari tujuan, ikuti data parent menuju titik mulai, lalu balik urutan jalur untuk menampilkannya.
10. Mengukur biaya: hitung jumlah langkah; jika semua gerakan bernilai sama, jumlah langkah menjadi ukuran panjang jalur.
11. Membandingkan algoritma: strategi yang hanya memilih arah yang tampak mendekati tujuan belum tentu menemukan jalur atau jalur terpendek.
12. Menguji kasus sulit: uji tujuan dekat, tujuan terhalang, koridor sempit, jalur bercabang, dan peta tanpa jalur.

### Proyek Utama
Buat pencari jalur BFS pada grid. Gunakan List Antrean yang menyimpan indeks sel, List Dikunjungi, dan List Parent yang memiliki satu posisi untuk setiap sel. Inisialisasi Parent dengan 0, lalu masukkan indeks mulai ke antrean dan tandai mulai sebagai dikunjungi. Selama antrean belum kosong dan tujuan belum ditemukan: simpan item pertama sebagai sel aktif, hapus item pertama, periksa empat tetangganya yang berada di dalam batas, bukan dinding, dan belum dikunjungi. Tandai tetangga saat dimasukkan ke antrean dan simpan Parent[indeksTetangga] = indeksSelAktif. Jika tujuan ditemukan, mulai dari indeks tujuan, ikuti Parent sampai indeks mulai, lalu balik urutan jalur untuk menampilkannya. Jika antrean kosong, tampilkan “Jalur tidak ditemukan”.

**Uji proyek**
- BFS menemukan jalur pada koridor sederhana.
- Dinding tidak pernah menjadi bagian jalur.
- Setiap sel hanya masuk antrean satu kali.
- Jalur yang ditampilkan tersambung dari mulai ke tujuan.
- Pada grid tanpa bobot, tidak ada jalur lain dengan jumlah langkah lebih sedikit.
- Jika tujuan terhalang sepenuhnya, program menyatakan tidak ada jalur.

**Kesalahan umum dan debugging**
- Sel diproses berulang: tandai kunjungan saat sel dimasukkan ke antrean.
- Jalur terbalik: rekonstruksi dari tujuan ke mulai, lalu balik urutannya.
- BFS tidak menemukan tujuan: periksa aturan tetangga dan batas grid.
- Mengira BFS selalu paling murah: BFS menjamin langkah paling sedikit hanya jika setiap langkah memiliki biaya sama.

### Misi Bonus
Tambahkan medan dengan biaya berbeda, misalnya jalan biasa bernilai 1 dan lumpur bernilai 3. Tunjukkan bahwa BFS tidak lagi menjamin biaya total minimum; rancang pengembangan pencarian berbobot sebagai tantangan analisis.

### Cek Pemahaman (A/B)
1. Kapan BFS menjamin jalur dengan jumlah langkah minimum?
   - A. Ketika semua gerakan memiliki biaya sama.
   - B. Ketika dinding dapat dilewati.
   **Kunci: A**

Umpan balik: BFS menelusuri grid per lapisan. Jaminan jumlah langkah minimum berlaku pada graf tanpa bobot atau ketika setiap gerakan memiliki biaya yang sama.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Struktur data apa yang digunakan BFS untuk mengatur sel yang menunggu diperiksa?
   - A. Stack
   - B. Variabel kostum
   - C. Queue (antrean)
   - D. Penampil suara
   **Kunci: C**
   Pembahasan: Jawaban C benar karena BFS memakai queue untuk menyimpan sel yang menunggu diperiksa secara FIFO.
2. Mengapa sel ditandai sudah dikunjungi saat dimasukkan ke antrean?
   - A. Agar sel selalu menjadi tujuan.
   - B. Agar jalur menjadi acak.
   - C. Agar dinding ikut diperiksa.
   - D. Agar sel yang sama tidak dimasukkan berulang kali.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena menandai sel saat dimasukkan mencegah sel yang sama masuk antrean berkali-kali.
3. Apa fungsi data parent?
   - A. Menyimpan sel sebelumnya untuk menyusun jalur kembali.
   - B. Mengubah warna semua sel.
   - C. Mengatur volume suara.
   - D. Menghitung jumlah sprite.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena data parent mencatat asal tiap sel sehingga jalur dapat disusun kembali dari tujuan.
4. Kapan pencarian BFS menyatakan tidak ada jalur?
   - A. Saat titik mulai berada di grid.
   - B. Saat antrean kosong dan tujuan belum ditemukan.
   - C. Saat ada satu sel kosong.
   - D. Saat sprite menyentuh tepi panggung.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena antrean kosong tanpa menemukan tujuan berarti tidak ada jalur yang ditemukan.
5. Mengapa BFS tidak selalu tepat untuk medan dengan biaya berbeda?
   - A. Karena BFS tidak dapat memakai List.
   - B. Karena BFS hanya dapat memeriksa satu sel.
   - C. Karena jumlah langkah paling sedikit belum tentu memiliki biaya total paling rendah.
   - D. Karena BFS selalu bergerak diagonal.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena BFS meminimalkan jumlah langkah pada biaya seragam, bukan total biaya pada medan berbobot berbeda.

Kunci topik 7: C, D, A, B, C.

---

## Topik 8 — Simulasi Fisika dan Sistem Partikel

Kompetensi: membuat simulasi gerak berbasis posisi, kecepatan, percepatan, tumbukan sederhana, dan banyak partikel dengan parameter terukur.

### Project Brief
- title: Particle Physics Lab
- description: Laboratorium mini untuk mengamati bola yang bergerak, memantul, dan berinteraksi dalam ruang simulasi.
- instructions: Buat partikel dengan variabel posisi, kecepatan, dan percepatan. Perbarui kecepatan dari percepatan, lalu perbarui posisi dari kecepatan. Tambahkan gravitasi dan pantulan pada batas panggung. Gunakan clone untuk membuat beberapa partikel dengan nilai awal bervariasi.
- referenceUrl: ""

### 12 Learning Nodes
1. Model simulasi: tentukan objek, variabel, aturan gerak, dan batas dunia yang disimulasikan.
2. Posisi: gunakan x dan y untuk menyimpan lokasi partikel pada panggung.
3. Kecepatan: kecepatan menyatakan perubahan posisi setiap langkah; simpan komponen vx dan vy.
4. Percepatan: percepatan mengubah kecepatan; gravitasi dapat dimodelkan sebagai percepatan ke bawah.
5. Urutan pembaruan: perbarui kecepatan dari percepatan terlebih dahulu, kemudian posisi dari kecepatan.
6. Langkah waktu: gunakan langkah waktu tetap agar perubahan simulasi lebih konsisten; satu putaran dapat dianggap satu langkah pada model sederhana.
7. Gravitasi: tambahkan nilai gravitasi pada komponen kecepatan vertikal setiap langkah.
8. Tumbukan batas: ketika partikel melewati lantai atau dinding, koreksi posisinya ke batas dan balik komponen kecepatan yang sesuai.
9. Redaman: kalikan kecepatan setelah pantulan dengan faktor di bawah 1 untuk menggambarkan kehilangan energi.
10. Clone partikel: gunakan variabel khusus sprite ini saja untuk posisi dan kecepatan tiap clone. Setelah membuat clone, inisialisasi nilai lokal clone tersebut pada skrip ketika aku mulai sebagai clone; jangan menganggap perubahan variabel lokal setelah pembuatan clone otomatis diteruskan dari sprite induk.
11. Pengendalian jumlah: batasi jumlah clone dan hapus clone yang keluar dari area simulasi agar proyek tetap ringan.
12. Eksperimen: ubah gravitasi, redaman, dan jumlah partikel satu per satu; catat dampaknya.

### Proyek Utama
Bangun simulasi partikel yang jatuh dan memantul di dalam arena. Sprite pengendali membuat clone, lalu setiap clone menginisialisasi posisi, vx, vy, dan percepatan lokalnya sendiri ketika mulai sebagai clone. Pada setiap langkah, perbarui kecepatan lalu posisi. Saat menyentuh lantai, koreksi posisi agar tidak menembus batas dan balik vy dengan redaman. Gunakan clone untuk membuat beberapa partikel dengan batas jumlah yang jelas.

**Uji proyek**
- Partikel jatuh ketika gravitasi aktif.
- Partikel memantul ke atas setelah menyentuh lantai.
- Partikel tidak menembus batas arena.
- Redaman lebih kecil membuat pantulan semakin rendah.
- Setiap clone memiliki nilai gerak sendiri.
- Jumlah partikel tidak terus bertambah tanpa batas.

**Kesalahan umum dan debugging**
- Partikel menembus lantai: koreksi posisi ke permukaan lantai sebelum membalik kecepatan.
- Pantulan makin tinggi: periksa tanda dan faktor redaman pada vy.
- Semua clone bergerak sama: periksa apakah variabel posisi dan kecepatan dibuat khusus untuk sprite ini saja.
- Simulasi tersendat: kurangi jumlah clone, efek visual, atau pekerjaan per langkah.

### Misi Bonus
Tambahkan tumbukan sederhana antarpartikel dengan jarak minimum. Ketika dua partikel terlalu dekat, pisahkan posisinya sedikit dan ubah arah geraknya dengan aturan sederhana. Jelaskan bahwa model ini pendekatan, bukan simulasi fisika yang sepenuhnya akurat.

### Cek Pemahaman (A/B)
1. Dalam model gerak, apa pengaruh percepatan?
   - A. Mengubah kecepatan dari waktu ke waktu.
   - B. Menghapus semua posisi partikel.
   **Kunci: A**

Umpan balik: percepatan mengubah kecepatan pada setiap langkah simulasi. Posisi kemudian diperbarui berdasarkan kecepatan tersebut.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Besaran yang menyatakan perubahan kecepatan dari waktu ke waktu adalah ...
   - A. Posisi
   - B. Ukuran sprite
   - C. Kostum
   - D. Percepatan
   **Kunci: D**
   Pembahasan: Jawaban D benar karena percepatan menyatakan perubahan kecepatan terhadap waktu.
2. Dalam model langkah sederhana, urutan pembaruan yang tepat adalah ...
   - A. Hapus posisi, lalu ubah kostum.
   - B. Perbarui kecepatan dari percepatan, lalu perbarui posisi dari kecepatan.
   - C. Perbarui posisi, lalu abaikan kecepatan.
   - D. Ubah warna, lalu hentikan simulasi.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena model langkah memperbarui kecepatan dari percepatan, lalu posisi dari kecepatan.
3. Apa fungsi redaman saat partikel memantul?
   - A. Membuat partikel selalu bertambah cepat.
   - B. Menghilangkan batas arena.
   - C. Mengurangi besar kecepatan setelah pantulan.
   - D. Mengubah gravitasi menjadi nol.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena redaman mengurangi besar kecepatan setelah pantulan sehingga gerak berangsur melemah.
4. Mengapa variabel posisi dan kecepatan clone sebaiknya dibuat khusus untuk sprite itu saja?
   - A. Agar setiap clone dapat menyimpan keadaan geraknya sendiri.
   - B. Agar semua clone berbagi posisi yang sama.
   - C. Agar jumlah clone selalu satu.
   - D. Agar panggung berubah ukuran.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena variabel lokal clone memberi setiap partikel keadaan geraknya sendiri.
5. Apa dampak jika jumlah clone terus bertambah tanpa batas?
   - A. Proyek otomatis menjadi lebih akurat.
   - B. Semua partikel berhenti di tempat.
   - C. Gravitasi menghilang.
   - D. Kinerja proyek dapat menurun atau menjadi tersendat.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena clone yang terus bertambah dapat membebani proyek dan menurunkan kelancaran.

Kunci topik 8: D, B, C, A, D.

---

## Rekap Batch 2
- Topik selesai ditulis: 4 (Topik 5–8).
- Learning nodes: 48.
- Project Brief: 4, masing-masing memakai empat field standar.
- Proyek utama: 4.
- Misi Bonus: 4.
- Cek Pemahaman: 4.
- Refleksi: 4.
- Quiz formal: 20 soal.
- Distribusi kunci Quiz Batch 2: A=5, B=5, C=5, D=5.
- Final Boss: belum disusun; menunggu seluruh topik selesai.
- Validasi Scratch Editor dan audit teknis menyeluruh: belum dilakukan.

## Catatan teknis untuk audit berikutnya
- Contoh algoritma adalah rancangan logika Scratch dan perlu diuji langsung di Scratch Editor sebelum dinyatakan tervalidasi.
- Topik 5 perlu diuji untuk urutan simpan/pulihkan posisi dan batas kedalaman rekursi.
- Topik 6 perlu diuji konsistensi indeks List dan batas percobaan generator.
- Topik 7 perlu diuji implementasi antrean, penandaan kunjungan, dan rekonstruksi parent.
- Topik 8 perlu diuji isolasi variabel clone, koreksi tumbukan, dan performa pada jumlah partikel terbatas.

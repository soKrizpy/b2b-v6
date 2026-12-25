# Scratch Advance — Authoring Batch 3 (Topik 9–12)

Status: Draft authored; audit konten dan validasi Scratch Editor masih diperlukan. Sasaran: siswa SMP.
Kontrak Modul 29 tetap: 12 learning nodes/topik; Project Brief empat field; satu proyek utama; satu Misi Bonus opsional; Cek Pemahaman A/B; Refleksi setelah Cek dengan tiga prompt standar; lima Quiz formal/topik, masing-masing empat opsi. Final Boss 20 soal dibuat setelah 16 topik selesai.
Dokumen editorial saja. Tidak mengubah database, runtime, enrollment, assignment, progres siswa, atau Production.

---

## Topik 9 — AI Berbasis Utility dan Perencanaan Aksi

Kompetensi: merancang agen permainan yang memilih aksi berdasarkan beberapa kebutuhan, skor utility, dan rencana yang dapat dievaluasi.

### Project Brief
- title: Rescue Bot Decision Lab
- description: Robot penyelamat memilih tindakan terbaik berdasarkan keselamatan, energi, jarak, dan urgensi.
- instructions: Buat beberapa pilihan aksi untuk robot. Hitung skor setiap aksi dari beberapa faktor berbobot, pilih skor tertinggi, lalu jalankan aksi. Tampilkan alasan keputusan agar pemain memahami pilihan robot. Uji perubahan bobot dan kondisi.
- referenceUrl: ""

### 12 Learning Nodes
1. Agen dan lingkungan: bedakan agen yang mengambil keputusan, keadaan lingkungan, dan aksi yang tersedia. Pada proyek ini, AI berarti sistem keputusan berbasis aturan dan skor utility, bukan model machine learning yang dilatih.
2. Persepsi sederhana: kumpulkan informasi seperti energi, jarak ke korban, bahaya, dan sisa waktu.
3. Daftar aksi: tentukan aksi yang mungkin, misalnya bergerak, menolong, mengisi energi, atau menunggu.
4. Aturan kondisi: gunakan kondisi untuk menyingkirkan aksi yang tidak mungkin atau tidak aman.
5. Utility: beri setiap aksi skor yang mewakili seberapa baik aksi tersebut memenuhi tujuan.
6. Banyak faktor: gabungkan faktor keselamatan, energi, jarak, dan urgensi menggunakan bobot yang jelas.
7. Skala nilai: samakan rentang nilai faktor agar satu faktor tidak mendominasi hanya karena angkanya jauh lebih besar.
8. Pemilihan aksi: hitung skor semua aksi yang valid, lalu pilih skor tertinggi; tentukan aturan jika dua skor sama.
9. Perencanaan beberapa langkah: bedakan memilih satu aksi terbaik sekarang dari menyusun urutan aksi untuk mencapai tujuan.
10. Evaluasi rencana: periksa apakah aksi berikutnya masih masuk akal setelah keadaan lingkungan berubah.
11. Penjelasan keputusan: tampilkan faktor yang paling memengaruhi skor sehingga perilaku agen dapat diperiksa.
12. Pengujian skenario: buat situasi dengan prioritas berbeda dan bandingkan keputusan agen; ubah satu bobot pada satu waktu.

### Proyek Utama
Bangun robot penyelamat dengan minimal tiga aksi valid. Buat variabel keadaan untuk energi, jarak, bahaya, dan urgensi. Tentukan prasyarat tiap aksi dan singkirkan aksi yang tidak valid sebelum membandingkan skor. Normalisasi faktor pada skala yang sama (misalnya 0–10), dokumentasikan bobot, dan pilih skor tertinggi; gunakan urutan prioritas tetap jika seri. Jalankan satu aksi, perbarui keadaan, lalu hitung ulang keputusan. Tampilkan skor dan alasan pilihan di layar.

**Uji proyek**
- Robot memilih mengisi energi ketika energi terlalu rendah dan aksi lain tidak aman.
- Robot memprioritaskan penyelamatan ketika urgensi tinggi dan jalur aman.
- Aksi yang tidak memenuhi prasyarat tidak dipilih.
- Perubahan bobot menghasilkan perubahan keputusan yang dapat dijelaskan.
- Jika dua aksi memiliki skor sama, aturan pemecah seri menghasilkan keputusan konsisten.

**Kesalahan umum dan debugging**
- Satu faktor selalu menang: periksa skala nilai dan bobot.
- Aksi tidak masuk akal: pastikan prasyarat aksi diperiksa sebelum pemilihan.
- Keputusan tidak berubah setelah keadaan berubah: hitung ulang skor setiap putaran.
- Skor sulit dipahami: tampilkan nilai tiap faktor dan kontribusinya.

### Misi Bonus
Tambahkan perencanaan dua sampai tiga langkah. Bandingkan skor satu aksi langsung dengan skor rangkaian aksi, lalu jelaskan bahwa rencana perlu dievaluasi ulang jika lingkungan berubah.

### Cek Pemahaman (A/B)
1. Apa fungsi skor utility?
   - A. Mengurutkan aksi berdasarkan seberapa baik aksi memenuhi tujuan.
   - B. Mengubah kostum robot secara otomatis.
   **Kunci: A**

Umpan balik: skor utility membantu membandingkan pilihan tindakan berdasarkan tujuan dan kondisi yang sedang dihadapi agen.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Apa yang dimaksud utility dalam sistem pengambilan keputusan?
   - A. Nilai yang memperkirakan seberapa baik suatu aksi memenuhi tujuan.
   - B. Ukuran gambar latar.
   - C. Jumlah sprite di panggung.
   - D. Urutan kostum yang dipakai agen.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena utility adalah nilai perkiraan untuk membandingkan seberapa baik suatu aksi memenuhi tujuan.
2. Mengapa aksi yang tidak aman sebaiknya disaring sebelum dibandingkan skornya?
   - A. Agar semua aksi mendapat skor sama.
   - B. Agar agen tidak memilih aksi yang melanggar prasyarat keselamatan.
   - C. Agar variabel energi tidak berubah.
   - D. Agar daftar aksi selalu kosong.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena aksi yang melanggar prasyarat keselamatan harus dikeluarkan sebelum pemeringkatan.
3. Apa risiko jika skala faktor utility sangat berbeda?
   - A. Semua aksi otomatis valid.
   - B. Agen tidak memerlukan bobot.
   - C. Semua skor pasti nol.
   - D. Faktor dengan angka paling besar dapat mendominasi keputusan.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena skala faktor yang tidak seimbang dapat membuat satu faktor mendominasi skor.
4. Kapan agen sebaiknya menghitung ulang skor utility?
   - A. Setelah keadaan lingkungan berubah.
   - B. Hanya ketika proyek pertama kali dibuka.
   - C. Hanya saat kostum diganti.
   - D. Tidak perlu dihitung ulang.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena perubahan lingkungan dapat mengubah tindakan yang paling sesuai, sehingga skor perlu dihitung ulang.
5. Apa perbedaan utama memilih aksi dan merencanakan beberapa langkah?
   - A. Keduanya selalu menghasilkan hal yang sama.
   - B. Memilih aksi menilai tindakan saat ini, sedangkan perencanaan menyusun urutan tindakan menuju tujuan.
   - C. Perencanaan tidak memerlukan tujuan.
   - D. Memilih aksi hanya berlaku untuk sprite pemain.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena pemilihan aksi menilai tindakan saat ini, sedangkan perencanaan menyusun rangkaian tindakan menuju tujuan.

Kunci topik 9: A, B, D, A, B.

---

## Topik 10 — Arsitektur Event dan Antrean Pesan

Kompetensi: memisahkan sistem menjadi komponen berbasis peristiwa, mengatur komunikasi antarsprite, dan mencegah konflik akibat pesan yang tidak terstruktur.

### Project Brief
- title: Event-Driven Mission Control
- description: Pusat kendali misi yang mengatur beberapa sprite melalui pesan dan urutan peristiwa.
- instructions: Pisahkan pengendali permainan, karakter, UI, dan sistem skor. Gunakan pesan untuk memberi tahu komponen ketika misi dimulai, objek ditemukan, tantangan selesai, atau permainan berakhir. Atur urutan peristiwa agar tidak ada pesan yang diproses sebelum komponen siap.
- referenceUrl: ""

### 12 Learning Nodes
1. Peristiwa: pahami bahwa event adalah sesuatu yang terjadi dan dapat memicu respons pada bagian proyek.
2. Pemisahan tanggung jawab: tentukan tugas pengendali, karakter, UI, dan sistem skor agar satu sprite tidak mengerjakan semuanya.
3. Pesan broadcast: gunakan siarkan pesan untuk memberi tahu beberapa komponen bahwa suatu peristiwa terjadi.
4. Broadcast and wait: bedakan mengirim pesan tanpa menunggu dari mengirim pesan sambil menunggu penerima menyelesaikan skripnya.
5. Kontrak pesan: beri nama pesan berdasarkan peristiwa yang jelas, misalnya misi dimulai atau objek ditemukan.
6. Urutan inisialisasi: pastikan variabel dan komponen siap sebelum event permainan dimulai.
7. Duplikasi event: hindari beberapa skrip yang menanggapi pesan sama dan tanpa sengaja menggandakan skor atau efek.
8. Antrean eksplisit: Scratch tidak menyediakan blok queue khusus. Jika perlu antrean FIFO, tambahkan event di akhir List, ambil dan hapus item pertama saat diproses, lalu tangani List kosong sebelum membaca item. Proses satu event pada satu waktu agar urutan dapat diperiksa.
9. Data event: sertakan informasi peristiwa melalui variabel atau List yang disepakati, karena pesan broadcast Scratch tidak membawa parameter secara langsung.
10. Sinkronisasi: tentukan kapan komponen harus menunggu hasil komponen lain sebelum melanjutkan.
11. Penanganan konflik: cegah event berulang, event terlambat, dan event yang tidak relevan dengan status permainan.
12. Pengujian sistem: catat urutan event dan pastikan setiap event menghasilkan respons tepat satu kali sesuai desain.

### Proyek Utama
Buat permainan misi dengan pengendali, pemain, objek target, UI, dan skor. Gunakan pesan terstruktur seperti siapkan permainan, mulai misi, target ditemukan, dan misi selesai. Tentukan siapa yang mengirim dan menerima setiap pesan. Jika event harus masuk antrean FIFO, simpan nama event dan payload pada dua List sejajar (indeks yang sama adalah satu pesan); tambahkan keduanya dalam satu prosedur enqueue dan hapus keduanya bersama-sama saat dequeue. Tangani antrean kosong dan tetapkan satu pengendali sebagai pemilik List. Pastikan pesan tidak memicu penambahan skor ganda.

**Uji proyek**
- Semua komponen selesai inisialisasi sebelum misi dimulai.
- Event target ditemukan menambah skor tepat satu kali per target.
- Event misi selesai menghentikan perilaku yang tidak lagi diperlukan.
- Penggunaan broadcast and wait hanya pada bagian yang memang perlu menunggu.
- Urutan event tetap benar ketika dua peristiwa terjadi berdekatan.

**Kesalahan umum dan debugging**
- Skor bertambah dua kali: periksa jumlah penerima dan skrip yang merespons event.
- Komponen mulai terlalu cepat: tambahkan tahap siap dan mulai setelah semua komponen siap.
- Proyek macet: periksa siklus broadcast and wait yang saling menunggu.
- Pesan membingungkan: gunakan nama event yang spesifik dan dokumentasikan pengirim serta penerimanya.

### Misi Bonus
Buat panel log event yang menyimpan nama peristiwa dan nomor urutnya ke List. Tambahkan tombol reset log dan gunakan log untuk menemukan urutan event yang salah.

### Cek Pemahaman (A/B)
1. Kapan broadcast and wait berguna?
   - A. Ketika pengirim perlu menunggu skrip penerima selesai sebelum melanjutkan.
   - B. Ketika pesan harus dihapus tanpa diproses.
   **Kunci: A**

Umpan balik: broadcast and wait menahan kelanjutan skrip pengirim sampai skrip yang dipicu pesan selesai. Gunakan hanya jika urutan itu memang diperlukan.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Apa peran event dalam arsitektur berbasis peristiwa?
   - A. Menentukan ukuran panggung.
   - B. Menghapus semua variabel.
   - C. Mengganti bahasa editor.
   - D. Memicu respons ketika suatu kejadian berlangsung.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena event memicu respons ketika kejadian tertentu berlangsung.
2. Apa perbedaan broadcast dan broadcast and wait?
   - A. Keduanya selalu menghentikan semua sprite.
   - B. Broadcast and wait menunggu skrip penerima selesai sebelum skrip pengirim melanjutkan.
   - C. Broadcast mengirim angka parameter secara langsung.
   - D. Broadcast and wait hanya dapat digunakan pada panggung.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena broadcast and wait menunggu skrip penerima selesai sebelum skrip pengirim melanjutkan.
3. Mengapa pesan Scratch perlu dipasangkan dengan kontrak data yang disepakati?
   - A. Karena nama pesan otomatis membawa semua nilai variabel.
   - B. Agar pesan tidak dapat diterima sprite lain.
   - C. Agar semua komponen memakai satu variabel yang sama.
   - D. Karena broadcast tidak membawa parameter; komponen perlu tahu tempat membaca data terkait.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena broadcast tidak membawa parameter; penerima perlu membaca data dari variabel atau List yang disepakati.
4. Apa penyebab umum skor bertambah dua kali setelah satu event?
   - A. Lebih dari satu skrip atau penerima memproses event yang sama tanpa pengendalian.
   - B. Panggung memakai latar baru.
   - C. Nama variabel terlalu pendek.
   - D. Sprite memiliki lebih dari satu kostum.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena beberapa penerima atau skrip dapat memproses satu event dan menggandakan perubahan skor.
5. Mengapa tahap inisialisasi perlu selesai sebelum misi dimulai?
   - A. Agar event tidak memiliki nama.
   - B. Agar semua sprite bergerak bersamaan.
   - C. Agar komponen menerima event saat variabel dan statusnya sudah siap.
   - D. Agar List tidak digunakan.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena inisialisasi memastikan variabel dan status siap ketika event misi mulai diterima.

Kunci topik 10: D, B, D, A, C.

---

## Topik 11 — Analisis Data dan Visualisasi Interaktif

Kompetensi: mengumpulkan data permainan, membersihkan dan merangkum data, lalu menyajikan visualisasi yang membantu pengguna menemukan pola.

### Project Brief
- title: Interactive Data Studio
- description: Studio data yang mengubah hasil eksperimen atau permainan menjadi grafik dan ringkasan yang mudah dibaca.
- instructions: Kumpulkan data hasil beberapa percobaan ke List. Hitung total, rata-rata, nilai minimum, dan maksimum. Tampilkan grafik batang atau titik menggunakan sprite/pena, serta sediakan pilihan kategori atau rentang data.
- referenceUrl: ""

### 12 Learning Nodes
1. Pertanyaan data: mulai dengan pertanyaan yang ingin dijawab, bukan langsung membuat grafik.
2. Variabel dan observasi: bedakan satu hasil pengamatan dengan variabel yang dicatat.
3. Pengumpulan data: simpan hasil percobaan secara konsisten ke List dan beri label yang sesuai.
4. Data kosong dan tidak valid: periksa nilai yang hilang, duplikat, atau di luar rentang sebelum dihitung.
5. Ringkasan data: hitung jumlah data, total, rata-rata, nilai minimum, dan maksimum.
6. Rata-rata: jumlahkan semua nilai lalu bagi dengan banyaknya data; periksa agar pembagi tidak nol.
7. Perbandingan kategori: kelompokkan data berdasarkan kategori agar perbandingan memiliki dasar jelas.
8. Skala visual: tentukan skala sumbu berdasarkan rentang data agar perbedaan tidak menyesatkan.
9. Grafik batang: gunakan panjang batang untuk membandingkan nilai kategori.
10. Grafik sebar: gunakan posisi titik untuk melihat hubungan dua variabel numerik.
11. Interaksi dan filter: sediakan pilihan kategori atau rentang dan hitung ulang tampilan sesuai filter.
12. Interpretasi: tulis kesimpulan yang didukung data, sebutkan batas data, dan hindari menyatakan sebab-akibat hanya dari pola.

### Proyek Utama
Buat dashboard mini dari data skor atau waktu penyelesaian permainan. Simpan hasil numerik dan label kategori dalam dua List sejajar; indeks yang sama harus merujuk pada satu catatan. Validasi data, hitung jumlah data valid, total, rata-rata (total dibagi jumlah data valid), minimum, dan maksimum. Tangani jumlah data valid nol sebelum membagi. Tampilkan grafik batang dengan skala berdasarkan nilai maksimum, filter sederhana, label sumbu, dan jumlah data yang sedang ditampilkan.

**Uji proyek**
- Rata-rata sesuai perhitungan manual pada data uji.
- Data kosong tidak menyebabkan pembagian dengan nol.
- Nilai minimum dan maksimum sesuai isi List.
- Skala grafik dapat menampilkan nilai terkecil dan terbesar tanpa terpotong.
- Filter mengubah grafik dan ringkasan secara konsisten.
- Kesimpulan tidak menyatakan hubungan sebab-akibat yang tidak diuji.

**Kesalahan umum dan debugging**
- Rata-rata salah: periksa jumlah data valid sebagai pembagi.
- Grafik terpotong: hitung skala berdasarkan nilai maksimum dan ruang gambar.
- Kategori tertukar: simpan label dan nilai dengan urutan indeks konsisten.
- Kesimpulan berlebihan: bedakan pola yang terlihat dari penyebab yang sudah dibuktikan.

### Misi Bonus
Tambahkan perbandingan dua kelompok data dan tampilkan perubahan nilai rata-rata. Sertakan catatan jumlah sampel agar perbandingan tidak menyesatkan.

### Cek Pemahaman (A/B)
1. Mengapa data perlu diperiksa sebelum dihitung?
   - A. Agar semua nilai menjadi sama.
   - B. Agar data kosong atau tidak valid tidak merusak hasil analisis.
   **Kunci: B**

Umpan balik: pemeriksaan mencegah nilai kosong atau salah format masuk ke perhitungan. Hasil analisis menjadi lebih dapat dipercaya.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Bagaimana cara menghitung rata-rata?
   - A. Ambil nilai terbesar saja.
   - B. Kurangi nilai terkecil dari terbesar.
   - C. Jumlahkan semua nilai lalu bagi dengan banyaknya nilai.
   - D. Hitung jumlah kategori tanpa melihat nilainya.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena rata-rata diperoleh dengan menjumlahkan semua nilai lalu membaginya dengan banyak data.
2. Mengapa label sumbu penting pada grafik?
   - A. Agar warna grafik lebih banyak.
   - B. Agar pembaca memahami arti nilai dan kategori yang ditampilkan.
   - C. Agar data tidak perlu divalidasi.
   - D. Agar semua batang memiliki panjang sama.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena label menjelaskan arti nilai dan kategori sehingga grafik dapat ditafsirkan.
3. Apa yang perlu dilakukan jika List tidak memiliki data valid?
   - A. Tetap membagi total dengan nol.
   - B. Mengarang nilai pengganti tanpa keterangan.
   - C. Menampilkan rata-rata nol seolah-olah hasil pengukuran.
   - D. Menampilkan pesan bahwa data belum cukup untuk dihitung.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena data kosong atau tidak valid tidak boleh menghasilkan rata-rata yang menyesatkan.
4. Apa tujuan filter pada dashboard?
   - A. Menampilkan bagian data yang sesuai pilihan pengguna.
   - B. Menghapus data asli secara permanen.
   - C. Mengubah semua kategori menjadi satu.
   - D. Mengganti pertanyaan penelitian.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena filter menampilkan subset data sesuai pilihan tanpa menghapus data sumber.
5. Apakah dua variabel yang bergerak bersama pasti memiliki hubungan sebab-akibat?
   - A. Ya, selalu.
   - B. Ya, jika grafik memakai warna berbeda.
   - C. Tidak; pola hubungan saja belum membuktikan sebab-akibat.
   - D. Tidak, karena grafik tidak dapat menampilkan data.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena korelasi atau pola bersama tidak dengan sendirinya membuktikan hubungan sebab-akibat.

Kunci topik 11: C, B, D, A, C.

---

## Topik 12 — Multiplayer dan Cloud Data

Kompetensi: memahami komunikasi data bersama, sinkronisasi keadaan permainan, identitas pemain, serta keterbatasan dan risiko penggunaan Cloud Variables di Scratch.

### Project Brief
- title: Shared Scoreboard Lab
- description: Papan skor bersama tempat pemain dapat mengirim skor dan melihat hasil yang dibagikan; proyek ini bukan game real-time.
- instructions: Rancang prototipe berbagi data berbasis Cloud Variables Scratch untuk papan skor atau permainan bergiliran. Pisahkan data lokal dan data bersama, tentukan format angka yang aman, serta tampilkan status sinkronisasi. Jelaskan bahwa Cloud Variables bukan server game real-time dan sinkronisasi dapat tertunda. Uji perilaku ketika beberapa pemain memperbarui data berdekatan.
- referenceUrl: ""

### 12 Learning Nodes
1. Multiplayer: bedakan permainan lokal satu pemain, permainan bergantian, dan permainan yang berbagi data secara daring.
2. Data lokal dan bersama: data lokal hanya berlaku pada sesi atau pemain, sedangkan data cloud dibagikan melalui layanan cloud Scratch.
3. Cloud Variables: pahami bahwa Cloud Variables Scratch menyimpan nilai numerik yang dapat dibagikan; data interaksi dapat terlihat bersama nama pengguna. Jangan simpan informasi pribadi.
4. Kelayakan akun/proyek: pengguna harus masuk ke Scratch dan akun berstatus Scratcher untuk menggunakan Cloud Variables; periksa kelayakan sebelum merancang uji bersama.
5. Format data: rancang format angka yang ringkas dan terdokumentasi; jangan memasukkan teks bebas ke variabel cloud numerik.
6. Identitas pemain: gunakan identitas tampilan yang aman dan jangan meminta kata sandi, alamat, atau informasi pribadi.
7. Sinkronisasi: pahami bahwa pembaruan dapat tiba tidak bersamaan; tampilan lokal perlu membedakan data terakhir diterima dan aksi yang baru dikirim.
8. Konflik penulisan: dua pemain dapat memperbarui nilai berdekatan; rancang aturan agar pembaruan tidak sembarang menimpa data.
9. Keadaan permainan: pisahkan skor, status ronde, dan sinyal event; tentukan siapa yang berwenang mengubah tiap nilai.
10. Keterbatasan cloud: pertimbangkan batas jumlah variabel dan panjang nilai, frekuensi pembaruan, serta latensi. Hindari pembaruan berulang tanpa jeda.
11. Privasi dan keamanan: jangan menyimpan rahasia atau data pribadi; anggap data cloud dapat terlihat oleh pengguna proyek.
12. Pengujian multiplayer: uji dengan beberapa sesi/pemain yang diizinkan, amati keterlambatan, konflik, dan perilaku saat koneksi terputus.

### Proyek Utama
Buat papan skor bersama atau permainan bergiliran menggunakan Cloud Variables jika fitur tersedia pada akun/proyek. Jangan merancangnya sebagai aksi real-time yang membutuhkan sinkronisasi cepat. Simpan hanya angka dengan format yang didokumentasikan; jika beberapa nilai dikemas menjadi satu angka, tentukan batas digit dan validasi saat membaca. Pisahkan skor lokal dan skor bersama. Batasi frekuensi update—kirim saat nilai berubah atau akhir giliran, bukan setiap frame—dan tampilkan kapan nilai terakhir diterima. Rancang aturan giliran/kepemilikan agar pemain tidak sembarang menimpa data pemain lain. Jika fitur cloud tidak tersedia, buat simulasi dua pemain lokal dan dokumentasikan bagian yang belum benar-benar tersinkronisasi.

**Uji proyek**
- Data lokal dan cloud tidak tertukar.
- Format nilai cloud selalu numerik dan mengikuti batas yang ditentukan.
- Dua sesi yang memenuhi syarat dapat mengamati pembaruan bersama atau giliran ketika layanan tersedia; jangan menjanjikan pembaruan seketika.
- Tampilan membedakan data terakhir diterima dari data lokal yang belum tersinkron.
- Proyek tidak meminta kata sandi atau informasi pribadi pemain.
- Jika koneksi terputus atau cloud tidak tersedia, proyek memberi status yang jelas dan tidak mengklaim data telah tersimpan.
- Alur permainan tetap dapat dijelaskan melalui mode bergiliran atau simulasi lokal tanpa cloud.

**Kesalahan umum dan debugging**
- Cloud tidak aktif: periksa kelayakan akun/proyek dan status layanan; sediakan mode simulasi lokal.
- Nilai tertimpa: dokumentasikan aturan kepemilikan dan urutan pembaruan.
- Data sulit dibaca: sederhanakan format numerik dan tulis dokumentasinya.
- Menganggap cloud selalu langsung sinkron: tampilkan status penerimaan dan uji latensi.
- Menyimpan informasi sensitif: hapus data pribadi dan gunakan hanya nilai permainan yang diperlukan.

### Misi Bonus
Rancang protokol ronde sederhana dengan status menunggu, berlangsung, dan selesai. Buat diagram urutan pertukaran data dan jelaskan bagaimana pemain mengetahui ronde telah dimulai atau berakhir tanpa mengirim data pribadi.

### Cek Pemahaman (A/B)
1. Data apa yang tepat disimpan pada Cloud Variables untuk prototipe ini?
   - A. Kata sandi dan alamat pemain.
   - B. Nilai numerik permainan yang diperlukan dan tidak sensitif.
   **Kunci: B**

Umpan balik: Cloud Variables Scratch menyimpan nilai numerik. Jangan menyimpan data pribadi; tampilkan status sinkronisasi secara jujur karena pembaruan dapat tertunda atau tidak tersedia.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal (5 soal, masing-masing 4 opsi)
1. Apa karakteristik utama Cloud Variables di Scratch?
   - A. Menyimpan file gambar berukuran besar.
   - B. Menyimpan kata sandi pengguna.
   - C. Menyimpan nilai numerik bersama dengan batasan tertentu.
   - D. Menjalankan server game khusus.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena Cloud Variables menyimpan nilai numerik bersama dan memiliki batasan penggunaan.
2. Mengapa data lokal dan data cloud perlu dibedakan?
   - A. Agar semua variabel memiliki nama sama.
   - B. Agar pengembang tahu data mana yang hanya berlaku lokal dan mana yang dibagikan.
   - C. Agar cloud tidak perlu koneksi.
   - D. Agar data pribadi dapat disimpan.
   **Kunci: B**
   Pembahasan: Jawaban B benar karena pemisahan lokal dan cloud memperjelas data mana yang hanya tersedia pada satu proyek/sesi dan mana yang dibagikan.
3. Apa risiko ketika dua pemain memperbarui nilai bersama hampir bersamaan?
   - A. Panggung otomatis berganti.
   - B. Semua clone terhapus.
   - C. Salah satu pembaruan dapat menimpa pembaruan lain jika aturan konflik tidak dirancang.
   - D. Nilai selalu bertambah dengan benar tanpa aturan.
   **Kunci: C**
   Pembahasan: Jawaban C benar karena pembaruan hampir bersamaan dapat saling menimpa jika aturan konflik tidak dirancang.
4. Informasi apa yang tidak boleh diminta atau disimpan dalam prototipe ini?
   - A. Kata sandi atau alamat pribadi pemain.
   - B. Skor permainan.
   - C. Nomor ronde.
   - D. Status sinkronisasi.
   **Kunci: A**
   Pembahasan: Jawaban A benar karena kata sandi dan alamat pribadi merupakan informasi sensitif yang tidak boleh dikumpulkan untuk prototipe ini.
5. Apa respons yang tepat jika fitur cloud tidak tersedia?
   - A. Mengklaim permainan sudah multiplayer daring.
   - B. Menghapus seluruh pengujian.
   - C. Meminta pemain membagikan kata sandi.
   - D. Menyediakan simulasi lokal dan menjelaskan keterbatasannya.
   **Kunci: D**
   Pembahasan: Jawaban D benar karena simulasi lokal memberi jalur uji ketika fitur cloud tidak tersedia, tanpa mengklaim multiplayer daring.

Kunci topik 12: C, B, C, A, D.

---

## Rekap Batch 3
- Topik selesai ditulis: 4 (Topik 9–12).
- Learning nodes: 48.
- Project Brief: 4.
- Proyek utama: 4.
- Misi Bonus: 4.
- Cek Pemahaman: 4.
- Refleksi: 4.
- Quiz formal: 20 soal.
- Distribusi kunci Quiz Batch 3: A=5, B=5, C=5, D=5.
- Final Boss: belum disusun; menunggu seluruh 16 topik selesai.
- Audit editorial penuh dan validasi Scratch Editor: belum dilakukan.

## Catatan teknis untuk audit berikutnya
- Topik 9: uji normalisasi faktor, bobot, prasyarat aksi, dan pemecah skor seri.
- Topik 10: uji siklus broadcast and wait, duplikasi penerima, dan urutan inisialisasi.
- Topik 11: uji data kosong, ringkasan statistik, skala grafik, dan konsistensi filter.
- Topik 12: uji kelayakan Cloud Variables, format numerik, sinkronisasi, konflik pembaruan, serta mode fallback lokal. Jangan menyatakan multiplayer cloud tervalidasi sebelum pengujian dengan sesi yang sesuai.

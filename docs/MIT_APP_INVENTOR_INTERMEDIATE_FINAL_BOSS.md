# MIT App Inventor Intermediate — Final Boss (20 Soal)

**Status:** Diimpor ke Supabase sebagai Final Boss assessment ID 8 (module 37) pada 2026-12-26; 20 soal. Modul tetap nonaktif dan soal belum tersedia untuk siswa.
**Target:** Siswa SMP kelas 7–9; prasyarat MIT App Inventor Beginner atau kemampuan setara.  
**Cakupan:** Integrasi kompetensi Topik 1–16.

## Petunjuk pengerjaan

- Pilih satu jawaban paling tepat untuk setiap soal.
- Setiap soal memiliki empat pilihan dan tepat satu jawaban benar.
- Setiap jawaban benar bernilai 1 poin; skor maksimum 20.
- Soal menguji pemahaman dan pengambilan keputusan saat membangun aplikasi, bukan hafalan nama blok saja.
- Pembahasan di dokumen editorial ini bersifat pendukung; penjelasan setelah menjawab Final Boss tidak diwajibkan oleh standar kurikulum.

---

## Soal Final Boss

### 1. Navigasi dan data antar-Screen
Aplikasi katalog memiliki ScreenBeranda dan ScreenDetail. Pengguna memilih aktivitas “Klub Robotik”, lalu membuka detail. Cara paling aman agar ScreenDetail menampilkan record yang tepat adalah…

A. Mengirim ID unik aktivitas sebagai start value, lalu mencari record tersebut pada sumber data. **(Benar)**  
B. Menganggap urutan record selalu sama pada setiap layar.  
C. Menggunakan nama komponen Label sebagai ID record.  
D. Mengambil nilai dari global variable ScreenBeranda karena semua Screen berbagi global variable.

**Pembahasan:** ID unik lebih stabil daripada posisi daftar. Screen tujuan dapat mencari record yang tepat dari sumber data utama.

### 2. Prosedur dengan argumen dan nilai balik
Prosedur `hitungBiaya` dipakai untuk menghitung biaya beberapa kegiatan. Rancangan paling mudah digunakan ulang adalah…

A. Menyalin semua blok hitung ke setiap tombol.  
B. Memberi prosedur argumen jumlah peserta dan biaya per peserta, lalu mengembalikan total. **(Benar)**  
C. Menyimpan hasil hanya pada teks Label tanpa mengembalikan nilai.  
D. Membuat satu prosedur baru untuk setiap angka yang mungkin dimasukkan.

**Pembahasan:** Argumen membuat prosedur dapat menerima data berbeda, sedangkan nilai balik mengirim hasil untuk dipakai oleh bagian aplikasi lain.

### 3. Struktur Dictionary
Sebuah aplikasi menyimpan data buku. Data perlu memiliki judul, kategori, dan tahun terbit. Mengapa Dictionary cocok untuk satu record buku?

A. Dictionary hanya dapat menyimpan gambar.  
B. Dictionary mengurutkan semua buku secara otomatis.  
C. Setiap nilai dapat diakses melalui key yang menjelaskan field, seperti `judul` dan `kategori`. **(Benar)**  
D. Dictionary membuat data otomatis tersimpan permanen tanpa TinyDB.

**Pembahasan:** Dictionary menyimpan pasangan key-value yang membuat struktur record lebih jelas. Penyimpanan permanen tetap memerlukan komponen penyimpanan seperti TinyDB.

### 4. Penyimpanan TinyDB
Pengguna mengubah durasi aktivitas. Aplikasi menampilkan nilai baru, tetapi setelah dibuka ulang nilai lama muncul. Perbaikan yang paling tepat adalah…

A. Mengubah warna Label durasi.  
B. Menutup Screen sebelum perubahan disimpan.  
C. Menyimpan nilai hanya pada variabel lokal prosedur.  
D. Memastikan record yang sudah diperbarui ditulis kembali ke TinyDB dengan tag yang benar sebelum menampilkan status berhasil. **(Benar)**

**Pembahasan:** Tampilan yang berubah belum membuktikan data tersimpan. Simpan perubahan ke TinyDB dan muat kembali dari sumber data saat aplikasi dibuka.

### 5. ListView dan identitas record
Daftar aktivitas sedang diurutkan berdasarkan nama. Pengguna memilih item ketiga lalu menghapusnya. Apa yang harus dilakukan aplikasi agar tidak menghapus record yang salah?

A. Memetakan item terpilih ke ID unik record, bukan menganggap SelectionIndex sebagai ID permanen. **(Benar)**  
B. Selalu menghapus record pertama.  
C. Menghapus semua record dengan kategori sama.  
D. Menggunakan teks tombol Hapus sebagai identitas record.

**Pembahasan:** SelectionIndex menunjukkan posisi saat ini. Posisi dapat berubah setelah pengurutan atau filter, sedangkan ID unik tetap menunjuk record yang sama.

### 6. Pencarian dan filter
Pengguna memilih kategori “Olahraga”, kemudian mengetik kata “pagi”. Saat kategori diganti menjadi “Seni”, hasil pencarian justru makin sedikit dan beberapa aktivitas tidak pernah muncul. Penyebab yang paling mungkin adalah…

A. TinyDB hanya menyimpan satu kategori.  
B. Filter kedua diterapkan pada hasil filter sebelumnya, bukan pada koleksi data utama. **(Benar)**  
C. ListView tidak dapat menampilkan teks.  
D. Prosedur pencarian tidak boleh menerima argumen.

**Pembahasan:** Setiap pencarian/filter baru sebaiknya dimulai dari sumber data utama agar hasil filter sebelumnya tidak membatasi hasil berikutnya.

### 7. Validasi formulir
Formulir aktivitas mewajibkan nama dan kategori, serta durasi berupa angka dalam rentang 5–180 menit. Data yang dimasukkan memiliki nama kosong dan durasi “dua jam”. Tindakan terbaik adalah…

A. Menyimpan data lalu memperbaikinya saat aplikasi dibuka kembali.  
B. Mengubah “dua jam” menjadi angka secara acak.  
C. Menolak penyimpanan, menunjukkan field yang perlu diperbaiki, dan mempertahankan input pengguna. **(Benar)**  
D. Menghapus seluruh data lama.

**Pembahasan:** Validasi dilakukan sebelum penyimpanan. Pesan harus spesifik agar pengguna tahu cara memperbaiki input.

### 8. State antar-Screen
ScreenForm perlu mengirim hasil perubahan aktivitas kembali ke ScreenBeranda. Pernyataan yang tepat adalah…

A. Semua global variable otomatis sama pada semua Screen.  
B. Screen tujuan selalu dapat membaca variabel lokal Screen sebelumnya.  
C. Tidak perlu menyimpan perubahan jika pengguna menekan tombol kembali.  
D. Gunakan mekanisme start value/result atau sumber data bersama seperti TinyDB; jangan mengandalkan global variable lintas-Screen. **(Benar)**

**Pembahasan:** Global variable berlaku pada Screen tempat variabel dibuat. Data antar-Screen perlu dikirim secara eksplisit atau dibaca dari penyimpanan bersama.

### 9. Web API dan respons HTTP
Aplikasi meminta data contoh dari API publik. Event GotText diterima, tetapi responseCode menunjukkan 404. Apa tindakan yang tepat?

A. Perlakukan sebagai permintaan gagal, tampilkan pesan yang sesuai, dan jangan memproses isi seolah-olah sukses. **(Benar)**  
B. Selalu menganggap semua GotText berarti sukses.  
C. Menghapus TinyDB agar API mencoba lagi.  
D. Menyimpan kode 404 sebagai nama aktivitas.

**Pembahasan:** GotText memberi informasi respons, tetapi aplikasi tetap perlu memeriksa responseCode sebelum memproses data sebagai hasil berhasil.

### 10. JSON menjadi data terstruktur
Respons API berisi objek JSON dengan beberapa pasangan key-value. Blok yang paling sesuai untuk mengubah JSON menjadi struktur Dictionary adalah…

A. ListView.Elements.  
B. JsonTextDecodeWithDictionaries. **(Benar)**  
C. AccelerometerSensor.Shaking.  
D. File.Delete.

**Pembahasan:** JsonTextDecodeWithDictionaries mengubah teks JSON menjadi struktur data yang dapat diakses melalui key.

### 11. Timeout dan retry
Permintaan API terlalu lama dan event TimedOut terjadi. Rancangan penanganan yang paling baik adalah…

A. Mengirim permintaan baru terus-menerus tanpa batas.  
B. Menutup aplikasi tanpa memberi informasi.  
C. Menampilkan status waktu habis dan memberi pilihan mencoba lagi secara terbatas, sambil menjaga aplikasi tetap responsif. **(Benar)**  
D. Menganggap data kosong sebagai respons sukses.

**Pembahasan:** Timeout perlu ditangani sebagai kegagalan jaringan. Retry harus dikendalikan agar tidak membuat permintaan tanpa henti.

### 12. Cache dan penggunaan offline
Aplikasi menampilkan informasi publik dari API dan menyimpan salinan terakhir yang berhasil diterima. Saat internet mati, tindakan paling tepat adalah…

A. Menghapus salinan lokal.  
B. Menampilkan data baru seolah-olah baru saja diterima dari server.  
C. Memaksa pengguna terus menunggu permintaan jaringan.  
D. Menampilkan cache terakhir dengan keterangan bahwa data tersebut adalah salinan tersimpan dan mungkin tidak terbaru. **(Benar)**

**Pembahasan:** Cache membantu aplikasi tetap berguna secara offline, tetapi status data harus jujur agar pengguna tahu bahwa informasi mungkin sudah berubah.

### 13. Accelerometer
Game labirin bergerak sendiri walaupun perangkat diletakkan diam. Perbaikan awal yang paling tepat adalah…

A. Kalibrasi ulang posisi netral, gunakan dead zone, dan batasi perubahan posisi per pembaruan. **(Benar)**  
B. Menghapus seluruh dinding labirin.  
C. Menganggap semua perangkat memiliki nilai sensor yang sama.  
D. Memperbesar pengali gerak agar bola lebih stabil.

**Pembahasan:** Nilai dasar sensor dapat berbeda. Kalibrasi, dead zone, dan batas gerak membantu membuat kontrol lebih stabil.

### 14. Format CSV
Nama kegiatan adalah `Klub Sains, Kreatif`. Saat diekspor, nama tersebut terpecah menjadi dua kolom. Cara mencegah masalah ini adalah…

A. Menghapus semua tanda baca dari data tanpa memberi tahu pengguna.  
B. Menggunakan blok konversi CSV yang menangani aturan quoting, bukan memecah teks secara sederhana berdasarkan koma. **(Benar)**  
C. Mengubah setiap koma menjadi baris baru.  
D. Menyimpan seluruh data sebagai angka.

**Pembahasan:** Koma dapat menjadi bagian dari nilai kolom. Konversi CSV perlu menangani tanda kutip dan aturan format dengan benar.

### 15. Impor CSV yang aman
Aplikasi membaca CSV dari file latihan. Sebelum mengganti koleksi TinyDB, langkah paling aman adalah…

A. Langsung menghapus koleksi lama begitu file dipilih.  
B. Menganggap semua baris pasti valid karena ekstensi file adalah .csv.  
C. Memeriksa header, jumlah kolom, dan tipe nilai; tampilkan pratinjau lalu minta konfirmasi sebelum mengganti data. **(Benar)**  
D. Menyimpan isi file ke satu Label.

**Pembahasan:** Validasi dan pratinjau mencegah data yang rusak atau salah format menggantikan koleksi yang masih baik.

### 16. Aksesibilitas status aplikasi
Aplikasi menampilkan status “berhasil” dengan warna hijau dan “gagal” dengan warna merah, tanpa teks atau ikon. Perbaikan terbaik adalah…

A. Menggunakan warna yang lebih terang saja.  
B. Menghapus semua status.  
C. Membuat semua tombol tanpa label.  
D. Menambahkan teks dan/atau ikon yang menjelaskan status, serta memastikan kontras dan ukuran teks terbaca. **(Benar)**

**Pembahasan:** Informasi tidak boleh bergantung pada warna saja. Teks dan ikon membantu lebih banyak pengguna memahami status.

### 17. Modularisasi aplikasi
Logika validasi nama dan durasi ditulis berulang pada tombol Tambah dan Ubah. Solusi yang paling baik adalah…

A. Membuat prosedur validasi yang dapat dipakai kedua alur dengan input yang sesuai. **(Benar)**  
B. Menghapus validasi pada tombol Ubah.  
C. Menyalin blok yang sama ke lebih banyak Screen.  
D. Menaruh semua logika pada satu Label.

**Pembahasan:** Prosedur reusable mengurangi duplikasi dan membuat aturan validasi konsisten.

### 18. CRUD dan penghapusan
Pengguna menekan tombol Hapus pada detail satu aktivitas. Pola penghapusan yang aman adalah…

A. Menghapus semua record dalam kategori yang sama.  
B. Memastikan ID record yang dipilih, meminta konfirmasi, menghapus hanya record tersebut, lalu menyimpan dan memperbarui daftar. **(Benar)**  
C. Menghapus record pertama pada ListView tanpa memeriksa pilihan.  
D. Menghapus TinyDB dengan ClearAll untuk satu aktivitas.

**Pembahasan:** Identitas record dan konfirmasi mencegah penghapusan yang keliru. ClearAll tidak tepat untuk menghapus satu record.

### 19. Integrasi capstone dan offline-first
Katalog aktivitas menggunakan TinyDB untuk data inti dan API publik hanya untuk rekomendasi tambahan. Saat koneksi tidak tersedia, desain yang paling tepat adalah…

A. Menonaktifkan seluruh aplikasi sampai internet kembali.  
B. Menghapus semua aktivitas lokal.  
C. Tetap menjalankan tambah, lihat, ubah, hapus, dan pencarian lokal; rekomendasi online diberi status tidak tersedia atau memakai cache bila ada. **(Benar)**  
D. Menampilkan pesan bahwa rekomendasi baru saja dimuat meskipun permintaan gagal.

**Pembahasan:** Fitur inti harus mandiri dari jaringan. API menjadi pengayaan, bukan satu-satunya sumber agar aplikasi dapat digunakan.

### 20. Pengujian akhir aplikasi
Tim menyatakan capstone selesai karena aplikasi dapat dibuka dan halaman beranda terlihat. Bukti tambahan yang paling kuat untuk menyatakan fitur siap digunakan adalah…

A. Jumlah komponen di Designer sangat banyak.  
B. Nama aplikasi dan ikon terlihat menarik.  
C. Screenshot satu halaman tanpa interaksi.  
D. Matriks uji mencatat kondisi, langkah, hasil yang diharapkan, hasil aktual, serta pengujian alur normal dan kasus batas. **(Benar)**

**Pembahasan:** Pengujian yang dapat diulang membuktikan perilaku fitur, termasuk kondisi yang tidak normal, bukan sekadar tampilan awal.

---

## Kunci jawaban — untuk pengajar/audit

| No. | Kunci | Kompetensi utama |
|---:|:---:|---|
| 1 | A | Navigasi multi-Screen dan ID record |
| 2 | B | Prosedur, argumen, nilai balik |
| 3 | C | Dictionary |
| 4 | D | TinyDB dan persistensi |
| 5 | A | ListView dan pemetaan record |
| 6 | B | Pencarian/filter |
| 7 | C | Validasi formulir |
| 8 | D | State antar-Screen |
| 9 | A | Web API dan responseCode |
| 10 | B | JSON dan Dictionary |
| 11 | C | Timeout dan retry |
| 12 | D | Cache/offline |
| 13 | A | Accelerometer |
| 14 | B | CSV |
| 15 | C | Validasi impor |
| 16 | D | Aksesibilitas |
| 17 | A | Modularisasi |
| 18 | B | CRUD dan penghapusan aman |
| 19 | C | Integrasi offline-first |
| 20 | D | Matriks pengujian |

**Distribusi kunci terverifikasi:** A = 5, B = 5, C = 5, D = 5.

## Catatan validasi

- Semua soal mengintegrasikan kompetensi dari Topik 1–16.
- Setiap soal memiliki tepat empat opsi dan satu jawaban benar.
- Final Boss tidak menggantikan 80 soal Quiz Formal; keduanya merupakan asesmen berbeda.
- Skor maksimum 20 poin. Ambang kelulusan tidak ditentukan di dokumen ini; ikuti kebijakan asesmen Bits2Bytes yang berlaku.
- Soal dan kunci merupakan draft editorial. Belum ada pengujian terhadap tampilan/penilaian runtime Lesson Engine.
- Tidak ada module ID, topic ID, runtime row, enrollment, assignment, publication, atau deployment yang dibuat.

# MIT App Inventor Intermediate — Batch 3 (Topik 9–12)

**Status:** Diimpor ke Supabase sebagai draft pada 2026-12-26 (module 37; topic IDs 264–279). Belum dipublikasikan dan belum tersedia untuk siswa. Pengujian editor/Companion/perangkat tetap belum dilakukan.
**Target:** Siswa SMP kelas 7–9; prasyarat Beginner atau kemampuan setara.
**Cakupan:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Bonus Mission, 4 Cek Pemahaman, 4 Refleksi, dan 20 Quiz Formal.

## Standar batch
- Tepat 12 learning nodes per topik sesuai Curriculum Master Rules.
- Data contoh fiktif; tidak mengirim data siswa ke API.
- API latihan memakai GET publik tanpa akun, API key, token, atau secret.
- Endpoint contoh: `https://jsonplaceholder.typicode.com/posts/1` (GET read-only, data placeholder). Respons dan ketersediaan layanan harus diperiksa kembali saat praktik; jangan menjadikannya ketergantungan untuk menyelesaikan proyek.
- Web component: `Url`, method `Get`, event `GotText(url, responseCode, responseType, responseContent)`, event `TimedOut(url)`, properti `Timeout`, dan `JsonTextDecodeWithDictionaries` pada topik 10. Nilai `Timeout = 0` berarti menunggu tanpa batas; topik 11 memakai 10000 ms untuk latihan.
- Setiap proyek mempunyai data cadangan lokal agar tetap dapat dipraktikkan ketika jaringan tidak tersedia.
- Quiz Formal lima soal/topik, empat opsi, satu jawaban benar, dan pembahasan. Kunci batch ini disusun A/B/C/D = 5/5/5/5.

---

## Topik 9 — Mengambil Data dari Web API

**Kompetensi:** Menyiapkan URL endpoint publik, mengirim permintaan GET menggunakan komponen Web, dan membaca respons teks melalui GotText.

### Project Brief
- **title:** Penjelajah Data Publik
- **description:** Aplikasi meminta satu contoh artikel dari layanan data publik, lalu menampilkan judul dan isi singkatnya.
- **instructions:** Tambahkan komponen Web non-visible dan komponen Label. Saat tombol ditekan, isi Url dengan endpoint latihan lalu panggil Get. Tampilkan respons mentah sementara; jangan mengirim identitas atau data pribadi.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/other/json-web-apis.html

### 12 Learning Nodes

1. **Misi Proyek** — Buat aplikasi yang mengambil contoh data publik. Hasil yang terlihat: layar menampilkan respons server atau pesan bahwa data contoh lokal sedang dipakai.
2. **Kenali Konsep** — Web API adalah cara aplikasi meminta data dari layanan lain. Untuk latihan ini kita hanya membaca data dengan GET, bukan mengirim atau mengubah data.
3. **Kenali Komponen** — Tambahkan Button `btnAmbilData`, Label `lblStatus`, Label `lblHasil`, dan komponen non-visible Web `WebPublik`. Gunakan nama yang sama pada semua Blocks.
4. **Rancang Tampilan** — Tampilkan judul, tombol “Ambil Data”, status singkat, dan area hasil. Atur lblHasil agar teks panjang dapat dibaca; sediakan teks awal “Belum ada data”.
5. **Lihat Contoh Blocks** — Pada `btnAmbilData.Click`: set `WebPublik.Url` ke `https://jsonplaceholder.typicode.com/posts/1`, set `lblStatus.Text` ke “Meminta data…”, lalu call `WebPublik.Get`. Pada `WebPublik.GotText`, periksa `responseCode`. Jika nilainya 200, tampilkan `responseContent` di lblHasil dan ubah status menjadi “Data diterima”; jika bukan 200, tampilkan pesan gagal. Ini masih respons mentah, belum diurai.
6. **Praktik 1** — Buat Designer dan beri nama komponen sesuai daftar. Jalankan Companion. Pastikan tombol dan label terlihat.
7. **Praktik 2** — Susun blok Click untuk mengatur URL, status, dan memanggil Get. Tekan tombol saat perangkat terhubung internet; amati perubahan status.
8. **Praktik 3** — Susun event GotText dengan empat parameter. Tampilkan responseCode dan responseContent pada label. Pastikan teks tidak dianggap sebagai Blocks yang dapat ditempel.
9. **Rangkai Blocks Lengkap** — Lengkapi Click → set Url → set status → Get; GotText → tampilkan kode respons dan isi respons. Jangan menaruh blok decode JSON pada topik ini.
10. **Uji di Android** — Uji dengan internet aktif dan amati kode respons serta isi. Uji juga ketika internet dimatikan: proyek belum boleh menganggap permintaan selalu berhasil.
11. **Cari dan Perbaiki** — Jika GotText tidak terjadi, periksa URL, koneksi, nama Web component, dan apakah Get benar-benar dipanggil. Pastikan responseCode diperiksa sebelum menampilkan hasil sebagai sukses. Jika respons kosong, tampilkan status dan coba lagi nanti; jangan menyalahkan pengguna.
12. **Rangkuman dan Siap Kirim** — Siswa dapat menjelaskan alur tombol → Get → GotText, menunjukkan respons publik, dan menjelaskan bahwa respons jaringan bisa gagal.

### Produk utama: Penjelajah Data Publik
**Perilaku yang diharapkan:** Tombol memulai satu permintaan GET; status berubah menjadi “Meminta data…”; ketika respons diterima, kode dan teks respons ditampilkan.

**Uji produk:**
- Tekan tombol satu kali saat online; pastikan permintaan dipicu.
- Pastikan respons menampilkan kode HTTP dan isi.
- Tekan tombol kembali setelah respons; aplikasi tetap dapat meminta data lagi.
- Saat offline, aplikasi tidak menampilkan pesan sukses palsu.

**Troubleshooting:** URL salah → salin endpoint latihan dengan teliti. Label tidak berubah → pastikan event GotText memakai WebPublik yang sama. Respons panjang terpotong → gunakan area hasil yang dapat digulir atau batasi teks yang ditampilkan.

### Bonus Mission
Tambahkan kotak pilihan ID artikel 1–10. Validasi bahwa input berupa angka dalam rentang tersebut sebelum membentuk URL. Bonus tidak boleh meminta data pribadi.

### Cek Pemahaman (A/B)
**Pertanyaan:** Blok mana yang memulai permintaan data dari server?
- A. Memanggil `WebPublik.Get` setelah mengatur Url. **(Benar)**
- B. Mengubah warna Label.
**Feedback benar:** Tepat! Get memulai permintaan. Hasilnya diterima melalui event GotText.
**Feedback salah:** Mengubah tampilan tidak meminta data. Atur Url lalu panggil Get.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Method Web yang memulai permintaan GET adalah…
   A. Get. **(Benar)** B. Clear. C. Append. D. Delete.
   **Pembahasan:** Get mengirim permintaan ke URL yang sudah diatur pada komponen Web.
2. Event yang menerima respons permintaan Web adalah…
   A. Initialize. B. Click. C. GotText. **(Benar)** D. AfterPicking.
   **Pembahasan:** GotText membawa URL, kode respons, tipe respons, dan isi respons.
3. Mengapa latihan menggunakan endpoint read-only publik?
   A. Agar siswa dapat mengubah database orang lain. B. Agar tidak perlu memahami respons. C. Agar aplikasi mengirim identitas. D. Agar latihan membaca data tanpa akun atau secret. **(Benar)**
   **Pembahasan:** Endpoint publik read-only mengurangi risiko dan cukup untuk mempelajari alur permintaan data.
4. Parameter GotText yang berisi isi respons adalah…
   A. url. B. responseContent. **(Benar)** C. responseType. D. responseCode.
   **Pembahasan:** responseContent berisi konten yang dikirim server; responseCode adalah status HTTP.
5. Apa yang sebaiknya ditampilkan sebelum hasil diterima?
   A. Pesan “Meminta data…” agar pengguna tahu proses berlangsung. B. Pesan “Berhasil” walau belum ada respons. C. Hasil lama sebagai data baru. D. Layar kosong tanpa petunjuk. **(Benar)**
   **Pembahasan:** Status proses memberi umpan balik yang jujur sambil menunggu respons.

**Kunci Topik 9:** A, C, D, B, D.

---

## Topik 10 — Membaca JSON dan Menampilkan Detail

**Kompetensi:** Mengurai respons JSON menjadi Dictionary, mengambil nilai berdasarkan key, dan menampilkan data terpilih dengan aman.

### Project Brief
- **title:** Katalog Informasi dari API
- **description:** Aplikasi mengubah respons JSON menjadi data terstruktur dan menampilkan judul serta isi artikel contoh.
- **instructions:** Gunakan endpoint latihan yang sama. Setelah GotText menerima respons, panggil `WebPublik.JsonTextDecodeWithDictionaries(responseContent)`, simpan hasilnya ke variabel global recordArtikel, lalu ambil key `title` dan `body`. Tampilkan data cadangan jika proses gagal atau field tidak tersedia.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/other/json-web-apis.html

### 12 Learning Nodes

1. **Misi Proyek** — Ubah teks JSON menjadi kartu informasi yang mudah dibaca, bukan menampilkan seluruh respons mentah.
2. **Kenali Konsep** — JSON menyimpan data terstruktur. Objek JSON mirip Dictionary: setiap key menunjuk sebuah nilai. Nama key harus ditulis tepat.
3. **Kenali Komponen** — Gunakan WebPublik, btnAmbilData, lblStatus, lblJudul, lblIsi, dan Notifier `Notifier1`. Tambahkan variabel global `recordArtikel`.
4. **Rancang Tampilan** — Pisahkan judul dan isi pada dua Label. Beri teks awal yang jelas dan ruang untuk isi panjang.
5. **Lihat Contoh Blocks** — Di GotText, bila responseCode menunjukkan respons sukses, set recordArtikel ke hasil `call WebPublik.JsonTextDecodeWithDictionaries(responseContent)`. Kemudian ambil value untuk key `title` dan `body` menggunakan blok Dictionary lookup yang sesuai; tampilkan nilainya. Jika key tidak tersedia, gunakan nilai cadangan.
6. **Praktik 1** — Buat dua Label dan pastikan judul serta isi dapat dibedakan.
7. **Praktik 2** — Tambahkan variabel global recordArtikel. Di GotText, decode responseContent dengan JsonTextDecodeWithDictionaries. Amati bahwa hasil decode adalah struktur data, bukan teks mentah.
8. **Praktik 3** — Ambil key title dan body. Periksa keberadaan key sebelum menampilkan; jangan menganggap semua respons selalu memiliki bentuk sama.
9. **Rangkai Blocks Lengkap** — Alur: Get → GotText → cek kode respons → decode JSON → cek key → isi lblJudul dan lblIsi. Jika decode tidak dapat digunakan atau data tidak sesuai, tampilkan data cadangan dan status yang jujur.
10. **Uji di Android** — Uji respons artikel contoh. Uji juga respons kosong atau data yang tidak memiliki key title/body melalui prosedur uji yang aman; pastikan aplikasi tidak menampilkan detail lama sebagai hasil baru.
11. **Cari dan Perbaiki** — Judul kosong: periksa ejaan key dan tipe hasil decode. Error saat decode: pastikan responseContent benar-benar JSON. Isi salah: pastikan mengambil key dari recordArtikel, bukan variabel lain.
12. **Rangkuman dan Siap Kirim** — Siswa mampu menjelaskan perbedaan JSON mentah dan Dictionary, menyebut key yang digunakan, serta menunjukkan fallback.

### Produk utama: Katalog Informasi dari API
**Perilaku yang diharapkan:** Aplikasi meminta satu artikel, mengurai JSON, lalu menampilkan judul dan isi pada area terpisah.

**Uji produk:**
- Respons valid menampilkan title dan body yang sesuai.
- Key tidak tersedia menghasilkan fallback, bukan crash.
- Respons kosong atau bukan JSON tidak ditampilkan sebagai artikel valid.
- Tombol dapat dipakai lagi setelah hasil sebelumnya.

**Troubleshooting:** Key tidak ditemukan → cek kapitalisasi dan nama key pada JSON. Decode gagal → pastikan respons bukan halaman error HTML. Data lama muncul → kosongkan Label atau tampilkan status “Memuat” sebelum permintaan baru.

### Bonus Mission
Tampilkan juga nilai id dan userId sebagai metadata kecil. Jangan mengubahnya menjadi identitas siswa; ini hanya ID data placeholder.

### Cek Pemahaman (A/B)
**Pertanyaan:** Setelah responseContent berisi JSON valid, apa langkah untuk mengambil nilai title?
- A. Mengubah Url menjadi title.
- B. Decode JSON menjadi Dictionary, lalu ambil key title. **(Benar)**
**Feedback benar:** Betul! Decode mengubah teks JSON menjadi struktur yang dapat dicari berdasarkan key.
**Feedback salah:** Jangan mencari key pada teks mentah. Urai JSON terlebih dahulu.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. JSON object paling tepat dipahami sebagai…
   A. Gambar yang ditampilkan di Canvas. B. Daftar warna. C. Kumpulan pasangan key dan value. **(Benar)** D. File APK.
   **Pembahasan:** JSON object menyimpan data dengan nama key dan nilai yang terkait.
2. Method Web untuk mengurai JSON menjadi Dictionary adalah…
   A. JsonTextDecodeWithDictionaries. **(Benar)** B. Get. C. BuildRequest. D. SaveFile.
   **Pembahasan:** Method ini mengubah teks JSON menjadi struktur Dictionary/List yang dapat diakses.
3. Mengapa ejaan key `title` harus tepat?
   A. Karena key selalu diterjemahkan otomatis. B. Karena key menentukan ukuran layar. C. Karena key mengubah responseCode. D. Karena pencarian Dictionary menggunakan nama key yang sesuai. **(Benar)**
   **Pembahasan:** Nama key harus cocok dengan data yang diterima, termasuk huruf besar-kecil.
4. Apa tindakan aman jika key body tidak tersedia?
   A. Menganggap isi pasti ada. B. Menampilkan fallback atau pesan data tidak lengkap. **(Benar)** C. Menutup aplikasi paksa. D. Menampilkan data pribadi.
   **Pembahasan:** Pemeriksaan key mencegah aplikasi gagal ketika bentuk data berbeda.
5. Mengapa respons mentah dan hasil decode perlu dibedakan?
   A. Agar aplikasi tidak perlu menguji. B. Agar semua respons dianggap benar. C. Karena teks JSON perlu diurai sebelum nilai Dictionary diakses. **(Benar)** D. Karena decode menghapus internet. 
   **Pembahasan:** responseContent masih berupa teks; decode menghasilkan struktur data yang dapat diambil field-nya.

**Kunci Topik 10:** C, A, D, B, C.

---

## Topik 11 — Loading, Error, dan Retry Jaringan

**Kompetensi:** Mengelola status permintaan, memeriksa kode respons, menangani timeout, dan memberi kesempatan retry tanpa membuat status palsu.

### Project Brief
- **title:** Aplikasi Info Publik Tahan Gangguan
- **description:** Aplikasi menampilkan status memuat, berhasil, atau gagal, dan menyediakan tombol coba lagi.
- **instructions:** Gunakan WebPublik dan endpoint latihan. Tambahkan Label status, tombol Ambil Data dan Coba Lagi. Atur `WebPublik.Timeout` ke 10000 milidetik (10 detik), periksa responseCode pada GotText, tangani TimedOut, dan batasi retry manual melalui tombol agar alur mudah dipahami.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/connectivity.html#Web

### 12 Learning Nodes

1. **Misi Proyek** — Buat aplikasi yang tetap memberi petunjuk ketika jaringan lambat atau permintaan gagal.
2. **Kenali Konsep** — Permintaan jaringan tidak selalu berhasil. Loading berarti sedang menunggu; berhasil berarti respons diterima sesuai harapan; gagal berarti aplikasi perlu menjelaskan langkah berikutnya.
3. **Kenali Komponen** — Gunakan WebPublik, btnAmbilData, btnCobaLagi, lblStatus, lblHasil, dan Notifier1. Atur properti `WebPublik.Timeout` ke 10000 milidetik sebagai batas tunggu latihan. Buat variabel global statusPermintaan dan jumlahPercobaan.
4. **Rancang Tampilan** — Sediakan status yang mudah terlihat, hasil, dan tombol Coba Lagi. Tombol retry dapat disembunyikan atau dinonaktifkan saat tidak relevan.
5. **Lihat Contoh Blocks** — Saat meminta: status “Memuat…”, jumlahPercobaan bertambah, tombol retry disembunyikan. Pada GotText: periksa responseCode; bila 200, tampilkan hasil dan “Berhasil”; bila tidak, tampilkan “Data belum dapat diambil” dan aktifkan retry. Pada TimedOut: tampilkan “Permintaan terlalu lama” dan aktifkan retry.
6. **Praktik 1** — Tambahkan komponen dan status awal “Siap mengambil data”. Pastikan hasil lama dibersihkan atau diberi label “Data sebelumnya”.
7. **Praktik 2** — Buat procedure `mulaiPermintaan` yang mengatur status, jumlah percobaan, dan memanggil Get. Gunakan procedure yang sama untuk tombol Ambil Data dan Coba Lagi.
8. **Praktik 3** — Tambahkan GotText dengan pemeriksaan responseCode dan TimedOut dengan pesan timeout. Jangan menampilkan “Berhasil” hanya karena event GotText terjadi; periksa kode respons.
9. **Rangkai Blocks Lengkap** — Hubungkan tombol ke procedure; GotText mengelompokkan respons sukses/gagal; TimedOut menangani permintaan yang tidak selesai. Tombol retry hanya aktif ketika permintaan sebelumnya selesai/gagal.
10. **Uji di Android** — Uji respons normal, putuskan koneksi sebelum permintaan, lalu coba lagi setelah koneksi pulih. Catat perilaku aktual; hasil bergantung kondisi jaringan dan perangkat.
11. **Cari dan Perbaiki** — Tombol retry memulai banyak permintaan: pastikan hanya satu jalur procedure dipanggil per tap. Status macet: periksa GotText dan TimedOut. Pesan sukses palsu: periksa responseCode.
12. **Rangkuman dan Siap Kirim** — Siswa dapat menunjukkan tiga keadaan, menjelaskan perbedaan respons gagal dan timeout, serta mengulang permintaan dengan tindakan pengguna.

### Produk utama: Aplikasi Info Publik Tahan Gangguan
**Perilaku yang diharapkan:** Pengguna selalu mengetahui apakah aplikasi sedang memuat, berhasil menerima data, atau gagal. Retry dapat dilakukan secara sadar.

**Uji produk:**
- Permintaan normal menghasilkan status sukses.
- Respons dengan kode non-sukses tidak diberi label berhasil.
- Timeout menampilkan pesan dan pilihan retry.
- Retry setelah jaringan pulih memulai permintaan baru.
- Tap berulang tidak membuat permintaan tak terkendali.

**Troubleshooting:** Status tidak selesai → pastikan GotText dan TimedOut mengubah status. Retry tidak bekerja → pastikan tombol memanggil procedure yang sama. Respons lama membingungkan → beri label “Data terakhir” dan waktu penerimaan jika memang dicatat.

### Bonus Mission
Tambahkan batas tiga percobaan manual berturut-turut. Setelah batas tercapai, minta pengguna menunggu atau memulai ulang secara sadar. Jangan membuat loop retry otomatis tanpa batas.

### Cek Pemahaman (A/B)
**Pertanyaan:** Apa yang harus dilakukan ketika event TimedOut terjadi?
- A. Menampilkan bahwa data berhasil diterima.
- B. Menampilkan pesan timeout dan memberi pilihan mencoba lagi. **(Benar)**
**Feedback benar:** Tepat! Timeout berarti permintaan terlalu lama; pengguna perlu diberi informasi dan kendali.
**Feedback salah:** Timeout bukan keberhasilan. Jelaskan masalahnya dan sediakan retry.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Tujuan status “Memuat…” adalah…
   A. Memberi tahu pengguna bahwa permintaan sedang diproses. **(Benar)** B. Menyatakan data sudah berhasil. C. Menghapus TinyDB. D. Mematikan Web component.
   **Pembahasan:** Status loading memberi umpan balik selama aplikasi menunggu respons.
2. Event Web untuk menangani permintaan yang melewati batas waktu adalah…
   A. AfterPicking. B. GotFocus. C. TimedOut. **(Benar)** D. Initialize.
   **Pembahasan:** TimedOut memberi sinyal bahwa permintaan tidak selesai dalam waktu yang tersedia.
3. Mengapa responseCode perlu diperiksa?
   A. Untuk memilih warna tombol. B. Untuk menentukan apakah respons sesuai keberhasilan yang diharapkan. **(Benar)** C. Untuk mengubah nama Screen. D. Untuk menghapus data cache.
   **Pembahasan:** GotText dapat menerima respons dengan kode yang tidak menunjukkan keberhasilan; aplikasi harus memeriksanya.
4. Desain retry yang baik adalah…
   A. Mengulang terus tanpa batas. B. Mengirim permintaan setiap perubahan layar. C. Menyembunyikan semua status. D. Memberi pengguna tombol retry yang jelas setelah kegagalan. **(Benar)**
   **Pembahasan:** Retry manual memberi kendali dan menghindari permintaan berulang yang tidak terkendali.
5. Jika tombol retry ditekan setelah koneksi pulih, aplikasi sebaiknya…
   A. Memanggil kembali procedure permintaan dan memperbarui status. **(Benar)** B. Menampilkan data baru tanpa meminta. C. Menghapus aplikasi. D. Mengubah kode respons sebelumnya.
   **Pembahasan:** Retry harus menjalankan alur permintaan yang sama dan menampilkan status proses terbaru.

**Kunci Topik 11:** A, C, B, D, A.

---

## Topik 12 — Cache Lokal dan Mode Offline

**Kompetensi:** Menyimpan hasil terakhir di TinyDB, memuat cache saat aplikasi dibuka, dan membedakan data tersimpan dengan data yang baru diperbarui.

### Project Brief
- **title:** Pembaca Data Publik Offline
- **description:** Aplikasi menyimpan artikel publik terakhir agar pengguna tetap dapat membaca data ketika koneksi tidak tersedia.
- **instructions:** Setelah respons JSON valid, simpan Dictionary artikel ke TinyDB dengan tag `cacheArtikelPublik`. Saat Screen.Initialize, muat cache dan beri label “Data tersimpan”. Ketika data baru berhasil diterima, perbarui cache dan label “Data terbaru”.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/storage.html#TinyDB

### 12 Learning Nodes

1. **Misi Proyek** — Buat pembaca data yang masih berguna ketika perangkat offline dengan menampilkan hasil terakhir yang pernah berhasil disimpan.
2. **Kenali Konsep** — Cache adalah salinan lokal dari data yang pernah diterima. Cache bisa membantu saat offline, tetapi belum tentu paling baru.
3. **Kenali Komponen** — Gunakan WebPublik, TinyDB1, btnPerbarui, lblStatus, lblJudul, lblIsi. Gunakan tag unik `cacheArtikelPublik`.
4. **Rancang Tampilan** — Tampilkan label sumber data: “Data tersimpan” atau “Data terbaru”. Jangan menyamarkan cache sebagai data real-time.
5. **Lihat Contoh Blocks** — Pada Screen.Initialize, panggil TinyDB1.GetValue dengan tag cacheArtikelPublik dan nilai jikaTagTidakAda berupa blok `create empty dictionary`. Jika ada cache, tampilkan judul/isi dan status “Data tersimpan”. Pada GotText yang valid, decode JSON, tampilkan, lalu call TinyDB1.StoreValue dengan tag yang sama dan value Dictionary baru; ubah status menjadi “Data terbaru”.
6. **Praktik 1** — Tambahkan TinyDB dan komponen tampilan. Jalankan aplikasi pertama kali; pastikan keadaan tanpa cache memiliki pesan “Belum ada data tersimpan”.
7. **Praktik 2** — Buat alur memuat cache pada Initialize. Periksa apakah nilai yang dikembalikan kosong sebelum mengambil key title/body.
8. **Praktik 3** — Setelah data jaringan berhasil dan lolos pemeriksaan key, simpan Dictionary ke TinyDB. Jangan menimpa cache dengan respons kosong atau tidak valid.
9. **Rangkai Blocks Lengkap** — Initialize → GetValue → cek cache → tampilkan sebagai data tersimpan. Tombol perbarui → Get → GotText → cek kode → decode → cek key → StoreValue → tampilkan sebagai data terbaru.
10. **Uji di Android** — Ambil data saat online, tutup dan buka aplikasi kembali, lalu uji offline. Pastikan data cache tetap terlihat dan label menyatakan bahwa itu data tersimpan.
11. **Cari dan Perbaiki** — Cache kosong: periksa tag dan StoreValue. Data lama dianggap baru: pisahkan label sumber. Data rusak menimpa cache: simpan hanya setelah respons dan key tervalidasi.
12. **Rangkuman dan Siap Kirim** — Siswa dapat menunjukkan cache yang bertahan setelah aplikasi dibuka ulang, menjelaskan kapan cache diperbarui, dan mengakui bahwa cache mungkin sudah lama.

### Produk utama: Pembaca Data Publik Offline
**Perilaku yang diharapkan:** Aplikasi memuat data terakhir dari TinyDB saat dibuka. Ketika online dan permintaan berhasil, cache diperbarui. Saat offline, data tersimpan tetap dapat dibaca dengan label yang benar.

**Uji produk:**
- Pertama kali dibuka tanpa cache: tampilkan pesan belum ada data.
- Online: ambil data valid dan simpan ke TinyDB.
- Tutup/buka ulang: data tersimpan muncul.
- Offline: cache tetap dapat dibaca dan tidak diberi label terbaru.
- Respons invalid: cache lama tidak ditimpa.

**Troubleshooting:** Tidak ada cache setelah restart → periksa tag yang dipakai StoreValue/GetValue. Cache tertimpa data kosong → pindahkan StoreValue setelah validasi. Status menyesatkan → ubah label hanya setelah sumber data dipastikan.

### Bonus Mission
Simpan teks waktu pembaruan yang dibuat saat data berhasil diterima. Tampilkan sebagai “Terakhir diperbarui” dan jangan menyebutnya waktu server jika aplikasi tidak menerima timestamp dari server.

### Cek Pemahaman (A/B)
**Pertanyaan:** Ketika aplikasi dibuka tanpa internet tetapi memiliki cache, status yang paling jujur adalah…
- A. “Data real-time”.
- B. “Data tersimpan dari pengambilan sebelumnya”. **(Benar)**
**Feedback benar:** Betul! Cache membantu membaca data terakhir, tetapi belum tentu paling baru.
**Feedback salah:** Data cache bukan bukti bahwa server baru saja dihubungi. Beri label sesuai sumbernya.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Fungsi cache lokal adalah…
   A. Menggantikan semua server selamanya. B. Menyimpan salinan data terakhir agar bisa digunakan kembali. **(Benar)** C. Menghapus koneksi internet. D. Mengubah JSON menjadi gambar.
   **Pembahasan:** Cache menyimpan hasil yang pernah diterima agar aplikasi tetap berguna ketika jaringan tidak tersedia.
2. Komponen yang tepat untuk menyimpan cache lokal sederhana adalah…
   A. ListView. B. Canvas. C. TinyDB. **(Benar)** D. AccelerometerSensor.
   **Pembahasan:** TinyDB menyimpan nilai lokal berdasarkan tag dan dapat dibaca kembali.
3. Kapan cache sebaiknya diperbarui?
   A. Setelah respons baru lolos pemeriksaan dan memiliki data yang diperlukan. **(Benar)** B. Setiap kali tombol ditekan sebelum respons. C. Saat timeout. D. Ketika responseContent kosong.
   **Pembahasan:** Hanya data baru yang valid yang boleh menggantikan cache yang masih berguna.
4. Mengapa label “Data tersimpan” penting saat offline?
   A. Agar pengguna mengira server baru dihubungi. B. Agar aplikasi berhenti. C. Agar TinyDB menghapus tag. D. Agar pengguna tahu data berasal dari penyimpanan sebelumnya. **(Benar)**
   **Pembahasan:** Label sumber menjaga transparansi dan mencegah cache dianggap data real-time.
5. Jika belum ada cache saat aplikasi pertama kali dibuka, aplikasi sebaiknya…
   A. Menganggap Dictionary kosong sebagai artikel valid. B. Menampilkan pesan belum ada data tersimpan. **(Benar)** C. Menimpa cache dengan teks error. D. Mematikan semua tombol.
   **Pembahasan:** Keadaan kosong harus ditangani dengan pesan yang jelas sebelum data berhasil disimpan.

**Kunci Topik 12:** B, C, A, D, B.

---

## Ringkasan audit struktural Batch 3
- Topik: 4/4 (9–12).
- Learning nodes: 48/48 (12 per topik).
- Project Brief empat field: 4/4.
- Produk utama dengan perilaku dan test case: 4/4.
- Bonus Mission: 4/4.
- Cek Pemahaman A/B dan feedback: 4/4.
- Refleksi tiga prompt setelah Cek: 4/4.
- Quiz Formal: 20/20 (5 per topik, empat opsi, satu jawaban benar, pembahasan).
- Kunci Quiz Batch 3: A=5, B=5, C=5, D=5.
- Endpoint menggunakan data placeholder publik; runtime endpoint dan blok harus diuji ulang sebelum materi dinyatakan lolos audit teknis.
- Belum dilakukan pengujian di App Inventor Editor, AI2 Companion, perangkat Android, atau APK.


### Catatan referensi teknis awal
- Dokumentasi MIT App Inventor untuk Web API dan JSON menunjukkan alur Get → GotText, penggunaan responseCode 200, decode melalui JsonTextDecodeWithDictionaries, dan akses key title/body. Referensi: https://ai2.appinventor.mit.edu/reference/other/json-web-apis.html
- Referensi Web component menjelaskan bahwa GotText terjadi saat respons selesai, TimedOut terjadi saat permintaan melewati batas waktu, dan Timeout bernilai 0 berarti menunggu tanpa batas. Referensi: https://ai2.appinventor.mit.edu/reference/components/connectivity.html#Web
- Ini merupakan pemeriksaan terhadap dokumentasi resmi, bukan pengujian proyek di editor atau perangkat. Pastikan kompatibilitas pada versi App Inventor/Android yang digunakan saat runtime audit.

# MIT App Inventor Advance — Batch 3 (Topik 9–12)
**Fokus:** Integrasi media, sensor, Bluetooth Classic, dan lokasi dengan batas perangkat serta privasi.

---
## Topik 9 — Alur Media: Ambil, Kelola, dan Bagikan Berkas

**Tujuan:** Mengelola hasil Camera dan pilihan ImagePicker/FilePicker dengan memahami perbedaan path dan content URI.  
**Prasyarat:** Camera, Image, TinyDB, Dictionary, permission dasar.  
**Hasil belajar:** Jurnal dokumentasi kegiatan fiktif dengan foto dan metadata yang terkelola.

### Project Brief
- `title`: Jurnal Dokumentasi Kegiatan
- `description`: Aplikasi menyimpan catatan kegiatan fiktif dan menampilkan foto yang dipilih atau diambil pengguna.
- `instructions`: Gunakan Camera.TakePicture dan ImagePicker untuk mengambil/memilih gambar. Simpan metadata catatan secara lokal. Tampilkan foto melalui path yang diberikan event Camera.AfterPicture atau Selection ImagePicker sesuai dukungan komponen. Jangan menganggap semua Selection adalah path filesystem.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/media.html

### 12 Learning Nodes
1. **Misi Proyek** — Buat jurnal kegiatan yang menampilkan catatan dan foto tanpa mengumpulkan data pribadi.
2. **Kenali Konsep** — Media memiliki isi dan referensi lokasi file. Path file dan content URI tidak selalu dapat dipakai dengan cara yang sama.
3. **Kenali Komponen** — Camera1, ImagePicker1, Image_Foto, TextBox_Judul, TextBox_Catatan, TinyDB1, ListView_Jurnal.
4. **Rancang Tampilan** — Tombol Ambil Foto dan Pilih Foto terpisah; tampilkan pratinjau dan ringkasan catatan.
5. **Lihat Contoh Blocks** — Button_Ambil.Click → Camera1.TakePicture; Camera1.AfterPicture(image) → set Image_Foto.Picture to image. ImagePicker1.AfterPicking → tampilkan Selection melalui Image_Foto.Picture.
6. **Praktik 1** — Ambil satu foto uji dan tampilkan hasilnya. Jangan menyimpan alamat atau metadata lokasi foto.
7. **Praktik 2** — Pilih gambar dari galeri melalui ImagePicker; bandingkan alur event dengan Camera. Catat batas maksimum penyimpanan ImagePicker yang didokumentasikan.
8. **Praktik 3** — Simpan judul, catatan, tanggal latihan, dan sumber gambar sebagai metadata lokal; jika referensi gambar tidak dapat dibuka kembali setelah aplikasi dimulai ulang, tampilkan status dan minta pengguna memilih ulang.
9. **Rangkai Blocks Lengkap** — Validasi judul/catatan → ambil/pilih media → tampilkan pratinjau → simpan metadata → render daftar jurnal. Jangan menyalin URI menjadi path buatan.
10. **Uji di Android** — Uji batal memilih gambar, izin kamera ditolak, gambar terpilih, aplikasi ditutup/dibuka, dan gambar tidak tersedia.
11. **Cari dan Perbaiki** — Jika gambar Camera tampil tetapi FilePicker tidak, periksa apakah komponen mengembalikan content URI dan apakah komponen tujuan mendukungnya; jangan mengubah URI menjadi path dengan tebakan.
12. **Rangkuman dan Siap Kirim** — Jelaskan alur Camera/ImagePicker, metadata yang disimpan, dan keterbatasan persistensi referensi file.

**Pengujian:** (a) foto kamera tampil; (b) gambar galeri tampil; (c) pembatalan tidak membuat record kosong; (d) referensi hilang ditangani dengan pesan.  
**Bonus Mission:** Tambahkan kategori media dan tombol hapus metadata lokal; jangan menghapus berkas milik pengguna dari perangkat.  
**Cek Pemahaman (A/B):** Mengapa FilePicker.Selection tidak boleh selalu diperlakukan sebagai path filesystem?  
- A. Karena nilainya dapat berupa content URI yang memiliki aturan akses berbeda. **Benar.**
- B. Karena semua gambar selalu disimpan di TinyDB.
- Feedback benar: Tepat. Aplikasi harus mengikuti jenis referensi yang diberikan sistem.
- Feedback salah: Belum tepat. Selection dapat berupa content URI, bukan selalu alamat file biasa.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Mengapa FilePicker.Selection tidak boleh selalu diperlakukan sebagai path filesystem?",
  "options": [
    {
      "id": "A",
      "label": "Karena nilainya dapat berupa content URI yang memiliki aturan akses berbeda."
    },
    {
      "id": "B",
      "label": "Karena semua gambar selalu disimpan di TinyDB."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. Aplikasi harus mengikuti jenis referensi yang diberikan sistem.",
  "incorrectFeedback": "Belum tepat. Selection dapat berupa content URI, bukan selalu alamat file biasa."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Event Camera.AfterPicture memberikan…  
   A. nomor versi aplikasi.  
   B. alamat email pengguna; tanpa memeriksa data, izin, dan hasil proses.
   C. path gambar yang dapat digunakan untuk menampilkan hasil foto.  
   D. daftar Bluetooth.  
   **Kunci: C.** Pembahasan: Dokumentasi Camera menyebut argumen image pada AfterPicture adalah path file hasil pengambilan.
2. Apa yang perlu dilakukan ketika pengguna membatalkan pemilihan gambar?  
   A. Membuat record kosong.  
   B. Menangani pembatalan tanpa menyimpan data media yang tidak ada.  
   C. Menghapus semua jurnal; tanpa memeriksa data, izin, dan hasil proses.
   D. Menutup TinyDB.  
   **Kunci: B.** Pembahasan: Pembatalan bukan hasil pemilihan; aplikasi tidak boleh membuat catatan seolah media tersedia.
3. Mengapa metadata foto sebaiknya dipisahkan dari referensi file?  
   A. Agar aplikasi tidak perlu gambar; tanpa mempertimbangkan kebutuhan serta persetujuan pengguna.
   B. Agar semua foto menjadi teks.  
   C. Agar izin kamera selalu diterima.  
   D. Agar judul dan catatan tetap dapat ditampilkan meskipun referensi media tidak tersedia.  
   **Kunci: D.** Pembahasan: Data catatan dan akses ke file adalah dua hal berbeda.
4. ImagePicker digunakan untuk…  
   A. memilih gambar melalui galeri perangkat.  
   B. menghubungkan sensor lokasi; tanpa memeriksa format data.
   C. mengirim pesan Bluetooth.  
   D. menguji API.  
   **Kunci: A.** Pembahasan: ImagePicker menampilkan pemilih gambar dan menyediakan Selection.
5. Jika gambar tidak dapat dibuka kembali setelah aplikasi dimulai ulang, tindakan yang tepat adalah…  
   A. mengarang path baru.  
   B. menghapus semua metadata.  
   C. menganggap gambar pasti rusak; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   D. memberi status referensi tidak tersedia dan meminta pengguna memilih ulang.  
   **Kunci: D.** Pembahasan: Jangan menebak lokasi file; berikan jalur pemulihan yang aman.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Event Camera.AfterPicture memberikan…",
    "options": [
      "nomor versi aplikasi.",
      "alamat email pengguna; tanpa memeriksa data, izin, dan hasil proses.",
      "path gambar yang dapat digunakan untuk menampilkan hasil foto.",
      "daftar Bluetooth."
    ],
    "answer_index": 2,
    "explanation": "Dokumentasi Camera menyebut argumen image pada AfterPicture adalah path file hasil pengambilan."
  },
  {
    "question": "Apa yang perlu dilakukan ketika pengguna membatalkan pemilihan gambar?",
    "options": [
      "Membuat record kosong.",
      "Menangani pembatalan tanpa menyimpan data media yang tidak ada.",
      "Menghapus semua jurnal; tanpa memeriksa data, izin, dan hasil proses.",
      "Menutup TinyDB."
    ],
    "answer_index": 1,
    "explanation": "Pembatalan bukan hasil pemilihan; aplikasi tidak boleh membuat catatan seolah media tersedia."
  },
  {
    "question": "Mengapa metadata foto sebaiknya dipisahkan dari referensi file?",
    "options": [
      "Agar aplikasi tidak perlu gambar; tanpa mempertimbangkan kebutuhan serta persetujuan pengguna.",
      "Agar semua foto menjadi teks.",
      "Agar izin kamera selalu diterima.",
      "Agar judul dan catatan tetap dapat ditampilkan meskipun referensi media tidak tersedia."
    ],
    "answer_index": 3,
    "explanation": "Data catatan dan akses ke file adalah dua hal berbeda."
  },
  {
    "question": "ImagePicker digunakan untuk…",
    "options": [
      "memilih gambar melalui galeri perangkat.",
      "menghubungkan sensor lokasi; tanpa memeriksa format data.",
      "mengirim pesan Bluetooth.",
      "menguji API."
    ],
    "answer_index": 0,
    "explanation": "ImagePicker menampilkan pemilih gambar dan menyediakan Selection."
  },
  {
    "question": "Jika gambar tidak dapat dibuka kembali setelah aplikasi dimulai ulang, tindakan yang tepat adalah…",
    "options": [
      "mengarang path baru.",
      "menghapus semua metadata.",
      "menganggap gambar pasti rusak; meskipun aturan aplikasi belum mengizinkan tindakan itu.",
      "memberi status referensi tidak tersedia dan meminta pengguna memilih ulang."
    ],
    "answer_index": 3,
    "explanation": "Jangan menebak lokasi file; berikan jalur pemulihan yang aman."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Event Camera.AfterPicture memberikan…",
    "options": [
      "nomor versi aplikasi.",
      "alamat email pengguna.",
      "path gambar yang dapat digunakan untuk menampilkan hasil foto.",
      "daftar Bluetooth."
    ],
    "answer_index": 2,
    "explanation": "Dokumentasi Camera menyebut argumen image pada AfterPicture adalah path file hasil pengambilan."
  },
  {
    "question": "Apa yang perlu dilakukan ketika pengguna membatalkan pemilihan gambar?",
    "options": [
      "Membuat record kosong.",
      "Menangani pembatalan tanpa menyimpan data media yang tidak ada.",
      "Menghapus semua jurnal.",
      "Menutup TinyDB."
    ],
    "answer_index": 1,
    "explanation": "Pembatalan bukan hasil pemilihan; aplikasi tidak boleh membuat catatan seolah media tersedia."
  },
  {
    "question": "Mengapa metadata foto sebaiknya dipisahkan dari referensi file?",
    "options": [
      "Agar aplikasi tidak perlu gambar.",
      "Agar semua foto menjadi teks.",
      "Agar izin kamera selalu diterima.",
      "Agar judul dan catatan tetap dapat ditampilkan meskipun referensi media tidak tersedia."
    ],
    "answer_index": 3,
    "explanation": "Data catatan dan akses ke file adalah dua hal berbeda."
  },
  {
    "question": "ImagePicker digunakan untuk…",
    "options": [
      "memilih gambar melalui galeri perangkat.",
      "menghubungkan sensor lokasi.",
      "mengirim pesan Bluetooth.",
      "menguji API."
    ],
    "answer_index": 0,
    "explanation": "ImagePicker menampilkan pemilih gambar dan menyediakan Selection."
  },
  {
    "question": "Jika gambar tidak dapat dibuka kembali setelah aplikasi dimulai ulang, tindakan yang tepat adalah…",
    "options": [
      "mengarang path baru.",
      "menghapus semua metadata.",
      "menganggap gambar pasti rusak.",
      "memberi status referensi tidak tersedia dan meminta pengguna memilih ulang."
    ],
    "answer_index": 3,
    "explanation": "Jangan menebak lokasi file; berikan jalur pemulihan yang aman."
  }
]
```
---
## Topik 10 — Sensor Gabungan dan Kalibrasi Interaksi

**Tujuan:** Menggabungkan AccelerometerSensor dan OrientationSensor dengan pemeriksaan ketersediaan, kalibrasi, dan ambang yang dapat disesuaikan.  
**Prasyarat:** AccelerometerSensor, variabel, kondisi, Clock, prosedur.  
**Hasil belajar:** Eksperimen gerak yang menampilkan arah/kemiringan dan mengurangi perubahan kecil yang tidak berarti.

### Project Brief
- `title`: Kompas Gerak Eksperimen
- `description`: Aplikasi latihan yang menunjukkan perubahan orientasi perangkat secara visual.
- `instructions`: Periksa Available pada sensor. Sediakan tombol Kalibrasi untuk menyimpan nilai awal. Gunakan ambang perubahan untuk memperbarui indikator dan tombol Mulai/Berhenti untuk mengaktifkan sensor. Hasil bukan alat ukur presisi.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/sensors.html

### 12 Learning Nodes
1. **Misi Proyek** — Tampilkan perubahan gerak dengan indikator sederhana yang stabil.
2. **Kenali Konsep** — Accelerometer membaca percepatan pada sumbu; OrientationSensor memberi orientasi perangkat. Nilai dapat berbeda antarperangkat.
3. **Kenali Komponen** — AccelerometerSensor1, OrientationSensor1, Label_X, Label_Y, Label_Arah, Button_Kalibrasi, Button_Mulai, Button_Berhenti.
4. **Rancang Tampilan** — Tampilkan status sensor tersedia/tidak, nilai ringkas, dan indikator arah; jangan membuat klaim pengukuran ilmiah.
5. **Lihat Contoh Blocks** — Screen.Initialize memeriksa Available; Button_Mulai mengaktifkan sensor; event perubahan menyimpan nilai; Button_Berhenti menonaktifkan sensor.
6. **Praktik 1** — Periksa Available masing-masing sensor dan tampilkan pesan bila tidak didukung perangkat.
7. **Praktik 2** — Buat prosedur Kalibrasi yang menyimpan nilai orientasi awal sebagai titik acuan.
8. **Praktik 3** — Hitung selisih terhadap nilai awal dan hanya perbarui indikator jika selisih melewati ambang yang ditentukan. Hindari pembaruan UI berlebihan.
9. **Rangkai Blocks Lengkap** — Sensor aktif → event perubahan → simpan nilai → bandingkan ambang → update Label/indikator; saat berhenti, set Enabled false pada kedua sensor.
10. **Uji di Android** — Uji perangkat diam, dimiringkan perlahan, digerakkan, sensor tidak tersedia, dan tombol berhenti.
11. **Cari dan Perbaiki** — Jika nilai terus berubah saat perangkat diam, naikkan ambang atau gunakan rata-rata sederhana; jangan menyebut nilai sebagai arah mata angin presisi.
12. **Rangkuman dan Siap Kirim** — Sertakan hasil kalibrasi, nilai ambang, perangkat uji, dan keterbatasan sensor.

**Pengujian:** (a) sensor tersedia dan nilai tampil; (b) sensor tidak tersedia memberi pesan; (c) kalibrasi mengubah titik acuan; (d) berhenti menghentikan pembaruan.  
**Bonus Mission:** Tambahkan grafik sederhana berbasis komponen Chart jika tersedia pada editor yang dipakai; jika tidak, tampilkan jejak nilai terakhir dalam ListView.  
**Cek Pemahaman (A/B):** Apa tujuan kalibrasi?  
- A. Menghapus izin perangkat.
- B. Menetapkan nilai acuan agar perubahan dapat dibandingkan secara relatif. **Benar.**
- Feedback benar: Tepat. Kalibrasi memberi titik awal untuk membaca perubahan relatif pada perangkat itu.
- Feedback salah: Belum tepat. Kalibrasi tidak membuat semua perangkat identik; ia menetapkan acuan lokal.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apa tujuan kalibrasi?",
  "options": [
    {
      "id": "A",
      "label": "Menghapus izin perangkat."
    },
    {
      "id": "B",
      "label": "Menetapkan nilai acuan agar perubahan dapat dibandingkan secara relatif."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Kalibrasi memberi titik awal untuk membaca perubahan relatif pada perangkat itu.",
  "incorrectFeedback": "Belum tepat. Kalibrasi tidak membuat semua perangkat identik; ia menetapkan acuan lokal."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa langkah pertama sebelum memakai sensor?  
   A. Memeriksa apakah sensor tersedia dan mengaktifkannya sesuai kebutuhan.  
   B. Menyimpan semua nilai ke CloudDB; tanpa memeriksa data, izin, dan hasil proses.
   C. Menghapus aplikasi.  
   D. Meminta izin kamera.  
   **Kunci: A.** Pembahasan: Perangkat tidak selalu memiliki semua sensor; cek Available sebelum mengandalkannya.
2. Mengapa ambang perubahan digunakan?  
   A. Untuk membuat sensor selalu aktif.  
   B. Untuk mengabaikan semua gerakan besar; tanpa memeriksa format data.
   C. Untuk mengurangi pembaruan akibat perubahan kecil/noise.  
   D. Untuk mengubah nilai menjadi lokasi.  
   **Kunci: C.** Pembahasan: Ambang membantu UI lebih stabil ketika nilai sensor sedikit berfluktuasi.
3. Saat pengguna menekan Berhenti, aplikasi sebaiknya…  
   A. menghapus sensor dari proyek.  
   B. menonaktifkan event sensor dengan Enabled false.  
   C. menyimpan semua nilai sebagai password; tanpa memeriksa format data.
   D. membuka Screen baru.  
   **Kunci: B.** Pembahasan: Properti Enabled mengontrol apakah sensor menghasilkan event.
4. Mengapa hasil sensor harus diuji pada perangkat fisik?  
   A. Karena editor tidak memiliki tombol.  
   B. Karena semua sensor memiliki nilai tetap; tanpa memeriksa data, izin, dan hasil proses.
   C. Karena TinyDB tidak tersedia.  
   D. Karena ketersediaan dan respons sensor bergantung pada perangkat nyata.  
   **Kunci: D.** Pembahasan: Emulator tidak selalu meniru sensor dan tiap perangkat memiliki karakteristik berbeda.
5. Apa arti nilai kalibrasi?  
   A. Nilai acuan awal untuk membandingkan perubahan berikutnya.  
   B. Nilai yang selalu sama di semua HP.  
   C. Bukti bahwa sensor tidak membutuhkan uji; tanpa memeriksa format data.
   D. Kode untuk mengaktifkan GPS.  
   **Kunci: A.** Pembahasan: Acuan awal membuat pembacaan perubahan lebih bermakna untuk perangkat yang sedang diuji.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa langkah pertama sebelum memakai sensor?",
    "options": [
      "Memeriksa apakah sensor tersedia dan mengaktifkannya sesuai kebutuhan.",
      "Menyimpan semua nilai ke CloudDB; tanpa memeriksa data, izin, dan hasil proses.",
      "Menghapus aplikasi.",
      "Meminta izin kamera."
    ],
    "answer_index": 0,
    "explanation": "Perangkat tidak selalu memiliki semua sensor; cek Available sebelum mengandalkannya."
  },
  {
    "question": "Mengapa ambang perubahan digunakan?",
    "options": [
      "Untuk membuat sensor selalu aktif.",
      "Untuk mengabaikan semua gerakan besar; tanpa memeriksa format data.",
      "Untuk mengurangi pembaruan akibat perubahan kecil/noise.",
      "Untuk mengubah nilai menjadi lokasi."
    ],
    "answer_index": 2,
    "explanation": "Ambang membantu UI lebih stabil ketika nilai sensor sedikit berfluktuasi."
  },
  {
    "question": "Saat pengguna menekan Berhenti, aplikasi sebaiknya…",
    "options": [
      "menghapus sensor dari proyek.",
      "menonaktifkan event sensor dengan Enabled false.",
      "menyimpan semua nilai sebagai password; tanpa memeriksa format data.",
      "membuka Screen baru."
    ],
    "answer_index": 1,
    "explanation": "Properti Enabled mengontrol apakah sensor menghasilkan event."
  },
  {
    "question": "Mengapa hasil sensor harus diuji pada perangkat fisik?",
    "options": [
      "Karena editor tidak memiliki tombol.",
      "Karena semua sensor memiliki nilai tetap; tanpa memeriksa data, izin, dan hasil proses.",
      "Karena TinyDB tidak tersedia.",
      "Karena ketersediaan dan respons sensor bergantung pada perangkat nyata."
    ],
    "answer_index": 3,
    "explanation": "Emulator tidak selalu meniru sensor dan tiap perangkat memiliki karakteristik berbeda."
  },
  {
    "question": "Apa arti nilai kalibrasi?",
    "options": [
      "Nilai acuan awal untuk membandingkan perubahan berikutnya.",
      "Nilai yang selalu sama di semua HP.",
      "Bukti bahwa sensor tidak membutuhkan uji; tanpa memeriksa format data.",
      "Kode untuk mengaktifkan GPS."
    ],
    "answer_index": 0,
    "explanation": "Acuan awal membuat pembacaan perubahan lebih bermakna untuk perangkat yang sedang diuji."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa langkah pertama sebelum memakai sensor?",
    "options": [
      "Memeriksa apakah sensor tersedia dan mengaktifkannya sesuai kebutuhan.",
      "Menyimpan semua nilai ke CloudDB.",
      "Menghapus aplikasi.",
      "Meminta izin kamera."
    ],
    "answer_index": 0,
    "explanation": "Perangkat tidak selalu memiliki semua sensor; cek Available sebelum mengandalkannya."
  },
  {
    "question": "Mengapa ambang perubahan digunakan?",
    "options": [
      "Untuk membuat sensor selalu aktif.",
      "Untuk mengabaikan semua gerakan besar.",
      "Untuk mengurangi pembaruan akibat perubahan kecil/noise.",
      "Untuk mengubah nilai menjadi lokasi."
    ],
    "answer_index": 2,
    "explanation": "Ambang membantu UI lebih stabil ketika nilai sensor sedikit berfluktuasi."
  },
  {
    "question": "Saat pengguna menekan Berhenti, aplikasi sebaiknya…",
    "options": [
      "menghapus sensor dari proyek.",
      "menonaktifkan event sensor dengan Enabled false.",
      "menyimpan semua nilai sebagai password.",
      "membuka Screen baru."
    ],
    "answer_index": 1,
    "explanation": "Properti Enabled mengontrol apakah sensor menghasilkan event."
  },
  {
    "question": "Mengapa hasil sensor harus diuji pada perangkat fisik?",
    "options": [
      "Karena editor tidak memiliki tombol.",
      "Karena semua sensor memiliki nilai tetap.",
      "Karena TinyDB tidak tersedia.",
      "Karena ketersediaan dan respons sensor bergantung pada perangkat nyata."
    ],
    "answer_index": 3,
    "explanation": "Emulator tidak selalu meniru sensor dan tiap perangkat memiliki karakteristik berbeda."
  },
  {
    "question": "Apa arti nilai kalibrasi?",
    "options": [
      "Nilai acuan awal untuk membandingkan perubahan berikutnya.",
      "Nilai yang selalu sama di semua HP.",
      "Bukti bahwa sensor tidak membutuhkan uji.",
      "Kode untuk mengaktifkan GPS."
    ],
    "answer_index": 0,
    "explanation": "Acuan awal membuat pembacaan perubahan lebih bermakna untuk perangkat yang sedang diuji."
  }
]
```
---
## Topik 11 — Komunikasi Bluetooth dengan Perangkat Eksternal

**Tujuan:** Membuat koneksi Bluetooth Classic SPP, memeriksa status koneksi, dan mengirim/menerima pesan teks sederhana.  
**Prasyarat:** Event, prosedur, Clock, List, validasi, izin Android.  
**Hasil belajar:** Panel kendali latihan untuk perangkat SPP milik sekolah/tutor.

### Project Brief
- `title`: Panel Kendali Perangkat Simulasi
- `description`: Aplikasi mengirim perintah teks sederhana ke perangkat Bluetooth Classic SPP yang disediakan tutor.
- `instructions`: Gunakan BluetoothClient. Pilih perangkat yang sudah dipasangkan dan tampil pada AddressesAndNames. Periksa Available, Enabled, IsConnected, dan tangani permission Android 12+. Gunakan Clock untuk memeriksa BytesAvailableToReceive lalu ReceiveText dengan delimiter yang disepakati.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/connectivity.html

### 12 Learning Nodes
1. **Misi Proyek** — Kirim perintah ON/OFF dan tampilkan balasan dari perangkat latihan.
2. **Kenali Konsep** — BluetoothClient bawaan memakai Bluetooth Classic Serial Port Profile (SPP). Bluetooth Low Energy (BLE) bukan komponen bawaan ini.
3. **Kenali Komponen** — BluetoothClient1, ListPicker_Perangkat, Button_Hubungkan, Button_Putus, Button_ON, Button_OFF, Clock1, Label_Status.
4. **Rancang Tampilan** — Tampilkan perangkat terpasang, status koneksi, dan status pesan; tombol kirim nonaktif saat belum terhubung.
5. **Lihat Contoh Blocks** — ListPicker.BeforePicking → Elements=BluetoothClient1.AddressesAndNames; AfterPicking → pisahkan alamat Bluetooth dari teks gabungan alamat+nama (bagian sebelum spasi pertama); Connect(address) → periksa hasil dan IsConnected.
6. **Praktik 1** — Periksa Available dan Enabled. Tampilkan pesan jika Bluetooth tidak tersedia atau belum aktif.
7. **Praktik 2** — Tangani PermissionDenied dan minta izin melalui alur yang didukung Screen; jangan mengasumsikan izin selalu diberikan.
8. **Praktik 3** — Saat terhubung, kirim teks “ON\n” atau “OFF\n”. Atur delimiter byte sesuai protokol perangkat; Clock memeriksa BytesAvailableToReceive sebelum ReceiveText.
9. **Rangkai Blocks Lengkap** — Connect → perbarui status; tombol perintah memeriksa IsConnected → SendText; Clock.Timer hanya membaca saat BytesAvailableToReceive > 0; Putus memanggil Disconnect.
10. **Uji di Android** — Uji perangkat tidak dipasangkan, koneksi gagal, izin ditolak, perintah berhasil, balasan kosong, dan putus koneksi.
11. **Cari dan Perbaiki** — Jika pesan terpotong, samakan delimiter/format pesan pada kedua sisi. Jika BLE device tidak terlihat, jelaskan bahwa komponen ini SPP dan bukan BLE.
12. **Rangkuman dan Siap Kirim** — Catat model perangkat SPP uji, versi Android, permission, format pesan, dan hasil aktual.

**Pengujian:** (a) daftar paired devices muncul; (b) koneksi sukses pada perangkat latihan; (c) ON/OFF mendapat balasan; (d) koneksi putus ditampilkan dan tombol kirim dinonaktifkan.  
**Bonus Mission:** Tambahkan checksum sederhana pada pesan latihan dan tolak balasan yang formatnya tidak sesuai.  
**Cek Pemahaman (A/B):** Apakah BluetoothClient bawaan MIT App Inventor digunakan untuk BLE?  
- A. Ya, otomatis mendukung semua protokol BLE.
- B. Tidak. BluetoothClient memakai Bluetooth Classic SPP; BLE memerlukan extension terpisah. **Benar.**
- Feedback benar: Tepat. Jangan menyamakan Bluetooth Classic SPP dengan Bluetooth Low Energy.
- Feedback salah: Belum tepat. Komponen bawaan ini memakai SPP; BLE berada di luar cakupan tanpa extension.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apakah BluetoothClient bawaan MIT App Inventor digunakan untuk BLE?",
  "options": [
    {
      "id": "A",
      "label": "Ya, otomatis mendukung semua protokol BLE."
    },
    {
      "id": "B",
      "label": "Tidak. BluetoothClient memakai Bluetooth Classic SPP; BLE memerlukan extension terpisah."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Jangan menyamakan Bluetooth Classic SPP dengan Bluetooth Low Energy.",
  "incorrectFeedback": "Belum tepat. Komponen bawaan ini memakai SPP; BLE berada di luar cakupan tanpa extension."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. BluetoothClient bawaan memakai protokol…  
   A. Wi-Fi Direct.  
   B. NFC.  
   C. Bluetooth Classic Serial Port Profile (SPP).  
   D. Bluetooth Low Energy secara otomatis; tanpa memeriksa format data.
   **Kunci: C.** Pembahasan: Dokumentasi komponen menyatakan BluetoothClient menggunakan SPP.
2. Sebelum mengirim pesan, aplikasi harus…  
   A. memastikan IsConnected true.  
   B. menghapus daftar perangkat; tanpa memeriksa format data.
   C. menutup Screen.  
   D. mematikan Bluetooth.  
   **Kunci: A.** Pembahasan: Perintah hanya dapat dikirim ketika koneksi aktif.
3. Apa kegunaan BytesAvailableToReceive?  
   A. Menghitung jumlah Screen.  
   B. Menentukan warna tombol.  
   C. Memasangkan perangkat otomatis; tanpa menguji hasil di perangkat.
   D. Memeriksa jumlah byte yang tersedia sebelum membaca stream.  
   **Kunci: D.** Pembahasan: Pemeriksaan ini mencegah pembacaan ketika belum ada data yang tersedia.
4. Pada Android 12+, apa yang perlu diperhatikan?  
   A. Semua izin Bluetooth otomatis diberikan; tanpa menguji hasil di perangkat.
   B. Izin BLUETOOTH_CONNECT/SCAN perlu ditangani sesuai event permission.  
   C. BluetoothClient berubah menjadi BLE.  
   D. Clock tidak dapat digunakan.  
   **Kunci: B.** Pembahasan: Dokumentasi menyebut permission connect/scan dapat memicu PermissionDenied jika belum diberikan.
5. Jika pesan yang diterima terpotong, pemeriksaan yang tepat adalah…  
   A. warna UI.  
   B. nama aplikasi; tanpa memeriksa data, izin, dan hasil proses.
   C. delimiter dan format pesan pada kedua perangkat.  
   D. ukuran icon.  
   **Kunci: C.** Pembahasan: Kedua sisi perlu menyepakati cara menandai akhir pesan.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "BluetoothClient bawaan memakai protokol…",
    "options": [
      "Wi-Fi Direct.",
      "NFC.",
      "Bluetooth Classic Serial Port Profile (SPP).",
      "Bluetooth Low Energy secara otomatis; tanpa memeriksa format data."
    ],
    "answer_index": 2,
    "explanation": "Dokumentasi komponen menyatakan BluetoothClient menggunakan SPP."
  },
  {
    "question": "Sebelum mengirim pesan, aplikasi harus…",
    "options": [
      "memastikan IsConnected true.",
      "menghapus daftar perangkat; tanpa memeriksa format data.",
      "menutup Screen.",
      "mematikan Bluetooth."
    ],
    "answer_index": 0,
    "explanation": "Perintah hanya dapat dikirim ketika koneksi aktif."
  },
  {
    "question": "Apa kegunaan BytesAvailableToReceive?",
    "options": [
      "Menghitung jumlah Screen.",
      "Menentukan warna tombol.",
      "Memasangkan perangkat otomatis; tanpa menguji hasil di perangkat.",
      "Memeriksa jumlah byte yang tersedia sebelum membaca stream."
    ],
    "answer_index": 3,
    "explanation": "Pemeriksaan ini mencegah pembacaan ketika belum ada data yang tersedia."
  },
  {
    "question": "Pada Android 12+, apa yang perlu diperhatikan?",
    "options": [
      "Semua izin Bluetooth otomatis diberikan; tanpa menguji hasil di perangkat.",
      "Izin BLUETOOTH_CONNECT/SCAN perlu ditangani sesuai event permission.",
      "BluetoothClient berubah menjadi BLE.",
      "Clock tidak dapat digunakan."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyebut permission connect/scan dapat memicu PermissionDenied jika belum diberikan."
  },
  {
    "question": "Jika pesan yang diterima terpotong, pemeriksaan yang tepat adalah…",
    "options": [
      "warna UI.",
      "nama aplikasi; tanpa memeriksa data, izin, dan hasil proses.",
      "delimiter dan format pesan pada kedua perangkat.",
      "ukuran icon."
    ],
    "answer_index": 2,
    "explanation": "Kedua sisi perlu menyepakati cara menandai akhir pesan."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "BluetoothClient bawaan memakai protokol…",
    "options": [
      "Wi-Fi Direct.",
      "NFC.",
      "Bluetooth Classic Serial Port Profile (SPP).",
      "Bluetooth Low Energy secara otomatis."
    ],
    "answer_index": 2,
    "explanation": "Dokumentasi komponen menyatakan BluetoothClient menggunakan SPP."
  },
  {
    "question": "Sebelum mengirim pesan, aplikasi harus…",
    "options": [
      "memastikan IsConnected true.",
      "menghapus daftar perangkat.",
      "menutup Screen.",
      "mematikan Bluetooth."
    ],
    "answer_index": 0,
    "explanation": "Perintah hanya dapat dikirim ketika koneksi aktif."
  },
  {
    "question": "Apa kegunaan BytesAvailableToReceive?",
    "options": [
      "Menghitung jumlah Screen.",
      "Menentukan warna tombol.",
      "Memasangkan perangkat otomatis.",
      "Memeriksa jumlah byte yang tersedia sebelum membaca stream."
    ],
    "answer_index": 3,
    "explanation": "Pemeriksaan ini mencegah pembacaan ketika belum ada data yang tersedia."
  },
  {
    "question": "Pada Android 12+, apa yang perlu diperhatikan?",
    "options": [
      "Semua izin Bluetooth otomatis diberikan.",
      "Izin BLUETOOTH_CONNECT/SCAN perlu ditangani sesuai event permission.",
      "BluetoothClient berubah menjadi BLE.",
      "Clock tidak dapat digunakan."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyebut permission connect/scan dapat memicu PermissionDenied jika belum diberikan."
  },
  {
    "question": "Jika pesan yang diterima terpotong, pemeriksaan yang tepat adalah…",
    "options": [
      "warna UI.",
      "nama aplikasi.",
      "delimiter dan format pesan pada kedua perangkat.",
      "ukuran icon."
    ],
    "answer_index": 2,
    "explanation": "Kedua sisi perlu menyepakati cara menandai akhir pesan."
  }
]
```
---
## Topik 12 — Aplikasi Berbasis Lokasi dengan Privasi

**Tujuan:** Menggunakan LocationSensor secara sadar izin, memeriksa akurasi, dan membatasi penyimpanan data.  
**Prasyarat:** LocationSensor dasar, event, List, TinyDB, permission.  
**Hasil belajar:** Aplikasi pencatat titik kegiatan simulasi yang tidak menyimpan alamat atau rute pribadi.

### Project Brief
- `title`: Pencatat Titik Kegiatan
- `description`: Aplikasi demonstrasi untuk menampilkan titik kegiatan yang dipilih pengguna, dengan lokasi contoh/simulasi.
- `instructions`: Pengguna menekan Mulai sebelum sensor diaktifkan dan Berhenti untuk menonaktifkan. Tampilkan Latitude, Longitude, dan Accuracy hanya selama sesi. Jangan menyimpan lokasi otomatis. Untuk latihan tanpa perangkat, gunakan titik contoh fiktif.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/sensors.html

### 12 Learning Nodes
1. **Misi Proyek** — Tampilkan titik lokasi hanya ketika pengguna memulai sesi dan memberi izin.
2. **Kenali Konsep** — LocationSensor dapat memerlukan waktu menemukan provider; Accuracy adalah radius perkiraan, bukan jaminan posisi tepat.
3. **Kenali Komponen** — LocationSensor1, Button_Mulai, Button_Berhenti, Label_Status, Label_Akurasi, Label_Koordinat.
4. **Rancang Tampilan** — Tampilkan status izin/sensor, waktu pembaruan, dan akurasi. Jangan menampilkan alamat rumah atau menyimpan rute.
5. **Lihat Contoh Blocks** — Button_Mulai.Click → set LocationSensor1.Enabled true; LocationChanged → perbarui label hanya bila sesi aktif; Button_Berhenti → Enabled false.
6. **Praktik 1** — Periksa AvailableProviders dan tunggu LocationChanged; jangan menganggap nilai tersedia tepat saat Screen.Initialize.
7. **Praktik 2** — Tampilkan Accuracy bersama koordinat. Jika Accuracy 0 atau terlalu besar, tandai hasil belum cukup akurat.
8. **Praktik 3** — Tambahkan tombol Hapus Tampilan yang mengosongkan label dan data sementara; jangan menyimpan lokasi ke TinyDB secara otomatis.
9. **Rangkai Blocks Lengkap** — Status sesi false saat awal; event LocationChanged hanya memperbarui UI saat sesi true; saat berhenti, nonaktifkan sensor dan hapus tampilan sesuai pilihan pengguna.
10. **Uji di Android** — Uji izin ditolak, lokasi mati, provider lambat, accuracy buruk, dan tombol berhenti.
11. **Cari dan Perbaiki** — Jika lokasi belum muncul, tunggu event/provider dan tampilkan status; jangan mengganti nilai kosong dengan koordinat tebakan.
12. **Rangkuman dan Siap Kirim** — Jelaskan izin yang diminta, alasan, batas akurasi, data yang tidak disimpan, dan opsi simulasi.

**Pengujian:** (a) izin diberikan dan event diterima; (b) izin ditolak memberi pesan; (c) accuracy buruk ditandai; (d) Berhenti menonaktifkan pembaruan.  
**Bonus Mission:** Buat mode “Titik Demo” dengan koordinat fiktif dan label jelas bahwa itu bukan lokasi aktual.  
**Cek Pemahaman (A/B):** Kapan aplikasi sebaiknya mengaktifkan LocationSensor?  
- A. Sejak awal tanpa memberi tahu pengguna.
- B. Setelah pengguna memilih Mulai dan memahami tujuan penggunaan lokasi. **Benar.**
- Feedback benar: Betul. Lokasi hanya dipakai saat diperlukan dan diketahui pengguna.
- Feedback salah: Belum tepat. Penggunaan lokasi perlu transparan, terbatas, dan dapat dihentikan pengguna.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Kapan aplikasi sebaiknya mengaktifkan LocationSensor?",
  "options": [
    {
      "id": "A",
      "label": "Sejak awal tanpa memberi tahu pengguna."
    },
    {
      "id": "B",
      "label": "Setelah pengguna memilih Mulai dan memahami tujuan penggunaan lokasi."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Betul. Lokasi hanya dipakai saat diperlukan dan diketahui pengguna.",
  "incorrectFeedback": "Belum tepat. Penggunaan lokasi perlu transparan, terbatas, dan dapat dihentikan pengguna."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Mengapa LocationChanged perlu ditunggu?  
   A. Karena lokasi selalu tersedia saat aplikasi dibuka; tanpa memeriksa format data.
   B. Karena provider mungkin memerlukan waktu sebelum memberi data.  
   C. Karena TinyDB harus dihapus.  
   D. Karena semua perangkat tidak memiliki GPS.  
   **Kunci: B.** Pembahasan: Dokumentasi menyebut informasi lokasi mungkin belum tersedia segera saat aplikasi dimulai.
2. Apa arti Accuracy?  
   A. Radius perkiraan ketidakpastian lokasi dalam meter.  
   B. Jumlah aplikasi yang dibuka; tanpa memeriksa format data.
   C. Jarak ke internet.  
   D. Ukuran layar.  
   **Kunci: A.** Pembahasan: Nilai Accuracy menggambarkan radius perkiraan di sekitar posisi yang dideteksi.
3. Jika izin lokasi ditolak, aplikasi sebaiknya…  
   A. mengaktifkan sensor diam-diam.  
   B. menyimpan koordinat lama sebagai baru; tanpa memeriksa status dan data.
   C. menampilkan penjelasan dan menyediakan mode simulasi bila sesuai.  
   D. meminta alamat rumah.  
   **Kunci: C.** Pembahasan: Aplikasi harus menghormati keputusan pengguna dan tetap memberi alternatif aman.
4. Mengapa koordinat tidak disimpan otomatis dalam proyek latihan?  
   A. Karena koordinat tidak punya angka.  
   B. Karena semua lokasi selalu salah.  
   C. Karena TinyDB tidak bisa menyimpan teks; tanpa memeriksa data, izin, dan hasil proses.
   D. Karena pengumpulan lokasi harus dibatasi sesuai tujuan dan persetujuan.  
   **Kunci: D.** Pembahasan: Data lokasi dapat sensitif; latihan tidak memerlukan riwayat lokasi nyata.
5. Jika Accuracy bernilai 0, tindakan yang tepat adalah…  
   A. menyatakan lokasi sangat presisi.  
   B. menandai bahwa akurasi belum diketahui dan tidak membuat klaim berlebihan.  
   C. mengubahnya menjadi 1 meter.  
   D. menyimpan koordinat sebagai alamat; tanpa memeriksa data, izin, dan hasil proses.
   **Kunci: B.** Pembahasan: Dokumentasi menyatakan 0.0 dapat berarti akurasi tidak diketahui.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa LocationChanged perlu ditunggu?",
    "options": [
      "Karena lokasi selalu tersedia saat aplikasi dibuka; tanpa memeriksa format data.",
      "Karena provider mungkin memerlukan waktu sebelum memberi data.",
      "Karena TinyDB harus dihapus.",
      "Karena semua perangkat tidak memiliki GPS."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyebut informasi lokasi mungkin belum tersedia segera saat aplikasi dimulai."
  },
  {
    "question": "Apa arti Accuracy?",
    "options": [
      "Radius perkiraan ketidakpastian lokasi dalam meter.",
      "Jumlah aplikasi yang dibuka; tanpa memeriksa format data.",
      "Jarak ke internet.",
      "Ukuran layar."
    ],
    "answer_index": 0,
    "explanation": "Nilai Accuracy menggambarkan radius perkiraan di sekitar posisi yang dideteksi."
  },
  {
    "question": "Jika izin lokasi ditolak, aplikasi sebaiknya…",
    "options": [
      "mengaktifkan sensor diam-diam.",
      "menyimpan koordinat lama sebagai baru; tanpa memeriksa status dan data.",
      "menampilkan penjelasan dan menyediakan mode simulasi bila sesuai.",
      "meminta alamat rumah."
    ],
    "answer_index": 2,
    "explanation": "Aplikasi harus menghormati keputusan pengguna dan tetap memberi alternatif aman."
  },
  {
    "question": "Mengapa koordinat tidak disimpan otomatis dalam proyek latihan?",
    "options": [
      "Karena koordinat tidak punya angka.",
      "Karena semua lokasi selalu salah.",
      "Karena TinyDB tidak bisa menyimpan teks; tanpa memeriksa data, izin, dan hasil proses.",
      "Karena pengumpulan lokasi harus dibatasi sesuai tujuan dan persetujuan."
    ],
    "answer_index": 3,
    "explanation": "Data lokasi dapat sensitif; latihan tidak memerlukan riwayat lokasi nyata."
  },
  {
    "question": "Jika Accuracy bernilai 0, tindakan yang tepat adalah…",
    "options": [
      "menyatakan lokasi sangat presisi.",
      "menandai bahwa akurasi belum diketahui dan tidak membuat klaim berlebihan.",
      "mengubahnya menjadi 1 meter.",
      "menyimpan koordinat sebagai alamat; tanpa memeriksa data, izin, dan hasil proses."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyatakan 0.0 dapat berarti akurasi tidak diketahui."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa LocationChanged perlu ditunggu?",
    "options": [
      "Karena lokasi selalu tersedia saat aplikasi dibuka.",
      "Karena provider mungkin memerlukan waktu sebelum memberi data.",
      "Karena TinyDB harus dihapus.",
      "Karena semua perangkat tidak memiliki GPS."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyebut informasi lokasi mungkin belum tersedia segera saat aplikasi dimulai."
  },
  {
    "question": "Apa arti Accuracy?",
    "options": [
      "Radius perkiraan ketidakpastian lokasi dalam meter.",
      "Jumlah aplikasi yang dibuka.",
      "Jarak ke internet.",
      "Ukuran layar."
    ],
    "answer_index": 0,
    "explanation": "Nilai Accuracy menggambarkan radius perkiraan di sekitar posisi yang dideteksi."
  },
  {
    "question": "Jika izin lokasi ditolak, aplikasi sebaiknya…",
    "options": [
      "mengaktifkan sensor diam-diam.",
      "menyimpan koordinat lama sebagai baru.",
      "menampilkan penjelasan dan menyediakan mode simulasi bila sesuai.",
      "meminta alamat rumah."
    ],
    "answer_index": 2,
    "explanation": "Aplikasi harus menghormati keputusan pengguna dan tetap memberi alternatif aman."
  },
  {
    "question": "Mengapa koordinat tidak disimpan otomatis dalam proyek latihan?",
    "options": [
      "Karena koordinat tidak punya angka.",
      "Karena semua lokasi selalu salah.",
      "Karena TinyDB tidak bisa menyimpan teks.",
      "Karena pengumpulan lokasi harus dibatasi sesuai tujuan dan persetujuan."
    ],
    "answer_index": 3,
    "explanation": "Data lokasi dapat sensitif; latihan tidak memerlukan riwayat lokasi nyata."
  },
  {
    "question": "Jika Accuracy bernilai 0, tindakan yang tepat adalah…",
    "options": [
      "menyatakan lokasi sangat presisi.",
      "menandai bahwa akurasi belum diketahui dan tidak membuat klaim berlebihan.",
      "mengubahnya menjadi 1 meter.",
      "menyimpan koordinat sebagai alamat."
    ],
    "answer_index": 1,
    "explanation": "Dokumentasi menyatakan 0.0 dapat berarti akurasi tidak diketahui."
  }
]
```
---
## Kunci dan audit batch
Kunci formal Quiz: **A=5, B=5, C=5, D=5** (20 soal). Setiap soal memiliki empat opsi, satu jawaban benar, dan pembahasan.

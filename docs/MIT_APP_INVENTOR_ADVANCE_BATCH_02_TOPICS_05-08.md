# MIT App Inventor Advance — Batch 2 (Topik 5–8)
**Fokus:** Proses asinkron, API bertahap, sinkronisasi, dan pertukaran data.  
**Catatan:** Gunakan dataset fiktif. CloudDB adalah layanan daring MIT; tidak ada data pribadi atau koneksi Bits2Bytes.

---
## Topik 5 — Alur Asinkron dan Pengelolaan Beberapa Proses

**Tujuan:** Mengelola beberapa permintaan/event yang selesai tidak berurutan dan mengabaikan hasil lama.  
**Prasyarat:** Web.Get, GotText, Clock, variabel, prosedur, JSON.  
**Hasil belajar:** Dashboard yang menggabungkan dua sumber data tanpa menimpa hasil terbaru dengan respons lama.

### Project Brief
- `title`: Dashboard Informasi Multi-Sumber
- `description`: Dashboard latihan yang meminta data ringkas dari dua endpoint publik dan menampilkan status masing-masing.
- `instructions`: Gunakan dua komponen Web terpisah, WebRingkas dan WebCuacaDemo (atau dua sumber JSONPlaceholder yang berbeda). Simpan status tiap permintaan. Tampilkan loading, berhasil, atau gagal. Jangan mengasumsikan respons datang sesuai urutan tombol ditekan.
- `referenceUrl`: https://ai2a.appinventor.mit.edu/reference/other/json-web-apis.html

### 12 Learning Nodes
1. **Misi Proyek** — Dua permintaan berjalan dan hasilnya ditampilkan pada panel yang benar.
2. **Kenali Konsep** — Event asinkron selesai kemudian; aplikasi tidak menunggu di baris yang sama. Respons bisa datang dengan urutan berbeda.
3. **Kenali Komponen** — WebRingkas, WebDetail, Button_Muat, Label_StatusRingkas, Label_StatusDetail, Clock1.
4. **Rancang Tampilan** — Setiap panel punya status dan waktu pembaruan sendiri; tombol muat ulang tidak menghapus hasil panel lain.
5. **Lihat Contoh Blocks** — Button_Muat.Click → set status masing-masing “Memuat” → WebRingkas.Get dan WebDetail.Get. Masing-masing GotText memeriksa responseCode sebelum memproses responseContent.
6. **Praktik 1** — Buat dua URL publik latihan berbeda dan gunakan dua Web component. Catat endpoint yang dipanggil untuk tiap panel.
7. **Praktik 2** — Buat prosedur TampilkanStatus(panel,status) dan prosedur ValidasiKodeHTTP(responseCode). Jangan mengurai body ketika kode respons bukan sukses.
8. **Praktik 3** — Tambahkan penghitung permintaan pada tiap panel. Jika pengguna menekan muat ulang, respons dari permintaan sebelumnya diabaikan bila penghitungnya bukan yang terbaru.
9. **Rangkai Blocks Lengkap** — Setiap panel punya event GotText sendiri. Simpan requestCounterRingkas/requestCounterDetail; sebelum memperbarui UI, bandingkan token permintaan aktif.
10. **Uji di Android** — Tekan muat ulang beberapa kali; putuskan koneksi; pulihkan koneksi. Pastikan panel tidak tertukar dan pesan status benar.
11. **Cari dan Perbaiki** — Jika data lama muncul setelah data baru, periksa token permintaan dan jangan memperbarui UI dari respons yang sudah usang.
12. **Rangkuman dan Siap Kirim** — Tunjukkan status tiap permintaan, kode respons, dan bukti bahwa respons lama tidak mengganti hasil terbaru.

**Pengujian:** (a) dua endpoint berhasil; (b) salah satu endpoint gagal tanpa merusak panel lain; (c) permintaan cepat berulang tidak menampilkan respons usang.  
**Bonus Mission:** Tambahkan batas waktu UI menggunakan Clock untuk menampilkan pesan “permintaan terlalu lama”; jangan menganggap timeout UI otomatis membatalkan request jaringan.  
**Cek Pemahaman (A/B):** Mengapa respons lama perlu diperiksa sebelum memperbarui tampilan?  
- A. Karena event jaringan bisa selesai tidak sesuai urutan permintaan. **Benar.**
- B. Karena setiap respons otomatis menghapus komponen Web.
- Feedback benar: Tepat. Token permintaan membantu aplikasi mengenali respons mana yang masih relevan.
- Feedback salah: Belum tepat. Respons dapat datang terlambat; aplikasi harus mengabaikan hasil yang sudah tidak sesuai.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Mengapa respons lama perlu diperiksa sebelum memperbarui tampilan?",
  "options": [
    {
      "id": "A",
      "label": "Karena event jaringan bisa selesai tidak sesuai urutan permintaan."
    },
    {
      "id": "B",
      "label": "Karena setiap respons otomatis menghapus komponen Web."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. Token permintaan membantu aplikasi mengenali respons mana yang masih relevan.",
  "incorrectFeedback": "Belum tepat. Respons dapat datang terlambat; aplikasi harus mengabaikan hasil yang sudah tidak sesuai."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa arti proses asinkron?  
   A. Proses dapat selesai kemudian dan memberi hasil melalui event/callback.  
   B. Aplikasi tidak pernah menerima event; tanpa memeriksa data, izin, dan hasil proses.
   C. Semua proses pasti selesai bersamaan.  
   D. Aplikasi hanya bekerja offline.  
   **Kunci: A.** Pembahasan: Web.Get mengirim permintaan; hasilnya diterima melalui GotText saat tersedia.
2. Dua permintaan dikirim berurutan, tetapi respons kedua tiba lebih dulu. Apa yang harus dilakukan?  
   A. Menganggap respons pertama pasti benar; tanpa memeriksa data, izin, dan hasil proses.
   B. Memproses masing-masing pada panelnya dan memeriksa token/identitas permintaan.  
   C. Menutup aplikasi.  
   D. Menghapus semua status.  
   **Kunci: B.** Pembahasan: Urutan selesai tidak harus sama dengan urutan mulai; identitas permintaan mencegah data tertukar.
3. Jika responseCode menunjukkan kegagalan, aplikasi sebaiknya…  
   A. tetap mengurai body sebagai data sukses; tanpa memeriksa data, izin, dan hasil proses.
   B. menampilkan angka acak.  
   C. mengubah panel lain.  
   D. menampilkan status gagal dan tidak memproses body sebagai hasil sukses.  
   **Kunci: D.** Pembahasan: Kode HTTP perlu diperiksa sebelum data dipakai.
4. Tujuan requestCounter adalah…  
   A. mengenali apakah respons masih berasal dari permintaan terbaru.  
   B. menghitung jumlah tombol; tanpa memeriksa data, izin, dan hasil proses.
   C. mempercepat internet.  
   D. menghapus event GotText.  
   **Kunci: A.** Pembahasan: Token sederhana membantu membedakan respons baru dan respons lama.
5. Jika WebRingkas gagal tetapi WebDetail berhasil, dashboard yang baik…  
   A. menyembunyikan semua panel.  
   B. menampilkan kedua panel sebagai sukses; tanpa memeriksa data, izin, dan hasil proses.
   C. mempertahankan hasil WebDetail dan memberi status gagal pada WebRingkas.  
   D. menghapus aplikasi.  
   **Kunci: C.** Pembahasan: Status setiap sumber harus independen agar satu kegagalan tidak merusak sumber lain.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa arti proses asinkron?",
    "options": [
      "Proses dapat selesai kemudian dan memberi hasil melalui event/callback.",
      "Aplikasi tidak pernah menerima event; tanpa memeriksa data, izin, dan hasil proses.",
      "Semua proses pasti selesai bersamaan.",
      "Aplikasi hanya bekerja offline."
    ],
    "answer_index": 0,
    "explanation": "Web.Get mengirim permintaan; hasilnya diterima melalui GotText saat tersedia."
  },
  {
    "question": "Dua permintaan dikirim berurutan, tetapi respons kedua tiba lebih dulu. Apa yang harus dilakukan?",
    "options": [
      "Menganggap respons pertama pasti benar; tanpa memeriksa data, izin, dan hasil proses.",
      "Memproses masing-masing pada panelnya dan memeriksa token/identitas permintaan.",
      "Menutup aplikasi.",
      "Menghapus semua status."
    ],
    "answer_index": 1,
    "explanation": "Urutan selesai tidak harus sama dengan urutan mulai; identitas permintaan mencegah data tertukar."
  },
  {
    "question": "Jika responseCode menunjukkan kegagalan, aplikasi sebaiknya…",
    "options": [
      "tetap mengurai body sebagai data sukses; tanpa memeriksa data, izin, dan hasil proses.",
      "menampilkan angka acak.",
      "mengubah panel lain.",
      "menampilkan status gagal dan tidak memproses body sebagai hasil sukses."
    ],
    "answer_index": 3,
    "explanation": "Kode HTTP perlu diperiksa sebelum data dipakai."
  },
  {
    "question": "Tujuan requestCounter adalah…",
    "options": [
      "mengenali apakah respons masih berasal dari permintaan terbaru.",
      "menghitung jumlah tombol; tanpa memeriksa data, izin, dan hasil proses.",
      "mempercepat internet.",
      "menghapus event GotText."
    ],
    "answer_index": 0,
    "explanation": "Token sederhana membantu membedakan respons baru dan respons lama."
  },
  {
    "question": "Jika WebRingkas gagal tetapi WebDetail berhasil, dashboard yang baik…",
    "options": [
      "menyembunyikan semua panel.",
      "menampilkan kedua panel sebagai sukses; tanpa memeriksa data, izin, dan hasil proses.",
      "mempertahankan hasil WebDetail dan memberi status gagal pada WebRingkas.",
      "menghapus aplikasi."
    ],
    "answer_index": 2,
    "explanation": "Status setiap sumber harus independen agar satu kegagalan tidak merusak sumber lain."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa arti proses asinkron?",
    "options": [
      "Proses dapat selesai kemudian dan memberi hasil melalui event/callback.",
      "Aplikasi tidak pernah menerima event.",
      "Semua proses pasti selesai bersamaan.",
      "Aplikasi hanya bekerja offline."
    ],
    "answer_index": 0,
    "explanation": "Web.Get mengirim permintaan; hasilnya diterima melalui GotText saat tersedia."
  },
  {
    "question": "Dua permintaan dikirim berurutan, tetapi respons kedua tiba lebih dulu. Apa yang harus dilakukan?",
    "options": [
      "Menganggap respons pertama pasti benar.",
      "Memproses masing-masing pada panelnya dan memeriksa token/identitas permintaan.",
      "Menutup aplikasi.",
      "Menghapus semua status."
    ],
    "answer_index": 1,
    "explanation": "Urutan selesai tidak harus sama dengan urutan mulai; identitas permintaan mencegah data tertukar."
  },
  {
    "question": "Jika responseCode menunjukkan kegagalan, aplikasi sebaiknya…",
    "options": [
      "tetap mengurai body sebagai data sukses.",
      "menampilkan angka acak.",
      "mengubah panel lain.",
      "menampilkan status gagal dan tidak memproses body sebagai hasil sukses."
    ],
    "answer_index": 3,
    "explanation": "Kode HTTP perlu diperiksa sebelum data dipakai."
  },
  {
    "question": "Tujuan requestCounter adalah…",
    "options": [
      "mengenali apakah respons masih berasal dari permintaan terbaru.",
      "menghitung jumlah tombol.",
      "mempercepat internet.",
      "menghapus event GotText."
    ],
    "answer_index": 0,
    "explanation": "Token sederhana membantu membedakan respons baru dan respons lama."
  },
  {
    "question": "Jika WebRingkas gagal tetapi WebDetail berhasil, dashboard yang baik…",
    "options": [
      "menyembunyikan semua panel.",
      "menampilkan kedua panel sebagai sukses.",
      "mempertahankan hasil WebDetail dan memberi status gagal pada WebRingkas.",
      "menghapus aplikasi."
    ],
    "answer_index": 2,
    "explanation": "Status setiap sumber harus independen agar satu kegagalan tidak merusak sumber lain."
  }
]
```
---
## Topik 6 — Klien API Lanjutan: Validasi Respons dan Pagination

**Tujuan:** Mengambil dataset bertahap, memeriksa bentuk respons, dan mengelola tombol halaman berikut/sebelumnya.  
**Prasyarat:** Web, JSON, List/Dictionary, prosedur, loading/error.  
**Hasil belajar:** Penjelajah dataset yang memuat halaman kecil dan menolak respons dengan struktur salah.

### Project Brief
- `title`: Penjelajah Dataset Publik
- `description`: Aplikasi latihan untuk menelusuri daftar data publik per halaman.
- `instructions`: Gunakan endpoint latihan JSONPlaceholder posts dengan parameter `_page` dan `_limit` (contoh: `https://jsonplaceholder.typicode.com/posts?_page=1&_limit=5`). Simpan nomor halaman, validasi responseCode, pastikan hasil JSON berupa List, dan sediakan tombol Sebelumnya/Berikutnya.
- `referenceUrl`: https://ai2a.appinventor.mit.edu/reference/other/json-web-apis.html

### 12 Learning Nodes
1. **Misi Proyek** — Siswa dapat menelusuri halaman data tanpa memuat seluruh dataset sekaligus.
2. **Kenali Konsep** — Pagination membagi data menjadi halaman. Respons API tetap harus diperiksa karena format dapat berubah atau gagal.
3. **Kenali Komponen** — WebData, ListView_Hasil, Button_Sebelumnya, Button_Berikutnya, Label_Halaman, Label_Status.
4. **Rancang Tampilan** — Tampilkan nomor halaman, jumlah item, dan status; tombol sebelumnya nonaktif di halaman pertama.
5. **Lihat Contoh Blocks** — prosedur MuatHalaman(n) menyusun URL dari nomor halaman dan limit lalu memanggil WebData.Get.
6. **Praktik 1** — Mulai dari halaman 1, limit 5. Pastikan URL berubah ketika nomor halaman berubah.
7. **Praktik 2** — Di GotText, periksa responseCode dan gunakan JsonTextDecodeWithDictionaries. Periksa hasil dengan is a list? sebelum mengambil item.
8. **Praktik 3** — Buat prosedur RenderHalaman(listData), kosongkan ListView hanya setelah respons valid, dan atur tombol berdasarkan nomor halaman.
9. **Rangkai Blocks Lengkap** — Sebelumnya mengurangi nomor halaman minimal 1; Berikutnya menambah nomor; MuatHalaman dipanggil setelah perubahan. Jika respons gagal, pertahankan halaman sebelumnya.
10. **Uji di Android** — Uji halaman 1, 2, kembali ke 1, respons kosong, dan koneksi terputus.
11. **Cari dan Perbaiki** — Jika aplikasi error saat membaca data, pastikan JSON adalah List sebelum mengambil item dan pastikan List tidak kosong.
12. **Rangkuman dan Siap Kirim** — Sertakan contoh URL per halaman, bentuk data yang diharapkan, dan hasil pengujian.

**Pengujian:** (a) halaman 1 menampilkan lima record; (b) halaman 2 menampilkan record berbeda; (c) respons bukan List ditolak dengan pesan; (d) kegagalan jaringan tidak menghapus hasil terakhir.  
**Bonus Mission:** Tambahkan tombol “Muat Lagi” yang mengulang halaman aktif tanpa mengubah nomor halaman.  
**Cek Pemahaman (A/B):** Sebelum mengambil item pertama dari hasil JSON, apa yang perlu dipastikan?  
- A. Warna ListView sudah benar.
- B. Respons berhasil dan hasil decode benar-benar berupa List. **Benar.**
- Feedback benar: Betul. Memeriksa kode respons dan tipe data mencegah aplikasi mengakses struktur yang tidak sesuai.
- Feedback salah: Belum tepat. JSON bisa berupa Dictionary, List, atau bentuk lain; pastikan tipe sebelum mengakses.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Sebelum mengambil item pertama dari hasil JSON, apa yang perlu dipastikan?",
  "options": [
    {
      "id": "A",
      "label": "Warna ListView sudah benar."
    },
    {
      "id": "B",
      "label": "Respons berhasil dan hasil decode benar-benar berupa List."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Betul. Memeriksa kode respons dan tipe data mencegah aplikasi mengakses struktur yang tidak sesuai.",
  "incorrectFeedback": "Belum tepat. JSON bisa berupa Dictionary, List, atau bentuk lain; pastikan tipe sebelum mengakses."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Mengapa pagination berguna?  
   A. Membagi data menjadi bagian yang lebih kecil untuk ditelusuri.  
   B. Menghapus data dari server.  
   C. Mengubah JSON menjadi gambar; tanpa memeriksa data, izin, dan hasil proses.
   D. Menonaktifkan koneksi.  
   **Kunci: A.** Pembahasan: Halaman kecil membuat pemuatan dan navigasi dataset lebih terkontrol.
2. Apa pemeriksaan sebelum membaca item dari respons JSON?  
   A. Menambah Screen.  
   B. Menghapus responseCode.  
   C. Memastikan respons sukses dan tipe hasil sesuai, misalnya List.  
   D. Menjalankan Clock tanpa henti; tanpa memeriksa data, izin, dan hasil proses.
   **Kunci: C.** Pembahasan: Akses data harus mengikuti tipe hasil decode dan kondisi respons.
3. Saat respons halaman baru gagal, pilihan yang paling aman adalah…  
   A. mengosongkan semua data.  
   B. mempertahankan hasil terakhir dan menampilkan status gagal.  
   C. menampilkan data acak.  
   D. mengubah nomor halaman menjadi nol; meskipun respons belum valid.
   **Kunci: B.** Pembahasan: Data yang masih valid sebaiknya tidak dihapus karena satu request gagal.
4. Tombol Sebelumnya pada halaman pertama seharusnya…  
   A. mengirim halaman nol.  
   B. menutup aplikasi.  
   C. membuka halaman terakhir; tanpa memeriksa data, izin, dan hasil proses.
   D. nonaktif atau tetap menjaga nomor halaman minimal satu.  
   **Kunci: D.** Pembahasan: Nomor halaman harus berada dalam rentang yang didukung.
5. Jika respons JSON ternyata Dictionary, bukan List, aplikasi harus…  
   A. memperlakukannya sebagai List.  
   B. mengambil indeks pertama secara paksa; meskipun proses belum selesai.
   C. menangani bentuk tersebut sebagai respons tidak sesuai kontrak.  
   D. menyimpan respons ke password.  
   **Kunci: C.** Pembahasan: Validasi tipe mencegah blok mengambil elemen dari struktur yang salah.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa pagination berguna?",
    "options": [
      "Membagi data menjadi bagian yang lebih kecil untuk ditelusuri.",
      "Menghapus data dari server.",
      "Mengubah JSON menjadi gambar; tanpa memeriksa data, izin, dan hasil proses.",
      "Menonaktifkan koneksi."
    ],
    "answer_index": 0,
    "explanation": "Halaman kecil membuat pemuatan dan navigasi dataset lebih terkontrol."
  },
  {
    "question": "Apa pemeriksaan sebelum membaca item dari respons JSON?",
    "options": [
      "Menambah Screen.",
      "Menghapus responseCode.",
      "Memastikan respons sukses dan tipe hasil sesuai, misalnya List.",
      "Menjalankan Clock tanpa henti; tanpa memeriksa data, izin, dan hasil proses."
    ],
    "answer_index": 2,
    "explanation": "Akses data harus mengikuti tipe hasil decode dan kondisi respons."
  },
  {
    "question": "Saat respons halaman baru gagal, pilihan yang paling aman adalah…",
    "options": [
      "mengosongkan semua data.",
      "mempertahankan hasil terakhir dan menampilkan status gagal.",
      "menampilkan data acak.",
      "mengubah nomor halaman menjadi nol; meskipun respons belum valid."
    ],
    "answer_index": 1,
    "explanation": "Data yang masih valid sebaiknya tidak dihapus karena satu request gagal."
  },
  {
    "question": "Tombol Sebelumnya pada halaman pertama seharusnya…",
    "options": [
      "mengirim halaman nol.",
      "menutup aplikasi.",
      "membuka halaman terakhir; tanpa memeriksa data, izin, dan hasil proses.",
      "nonaktif atau tetap menjaga nomor halaman minimal satu."
    ],
    "answer_index": 3,
    "explanation": "Nomor halaman harus berada dalam rentang yang didukung."
  },
  {
    "question": "Jika respons JSON ternyata Dictionary, bukan List, aplikasi harus…",
    "options": [
      "memperlakukannya sebagai List.",
      "mengambil indeks pertama secara paksa; meskipun proses belum selesai.",
      "menangani bentuk tersebut sebagai respons tidak sesuai kontrak.",
      "menyimpan respons ke password."
    ],
    "answer_index": 2,
    "explanation": "Validasi tipe mencegah blok mengambil elemen dari struktur yang salah."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa pagination berguna?",
    "options": [
      "Membagi data menjadi bagian yang lebih kecil untuk ditelusuri.",
      "Menghapus data dari server.",
      "Mengubah JSON menjadi gambar.",
      "Menonaktifkan koneksi."
    ],
    "answer_index": 0,
    "explanation": "Halaman kecil membuat pemuatan dan navigasi dataset lebih terkontrol."
  },
  {
    "question": "Apa pemeriksaan sebelum membaca item dari respons JSON?",
    "options": [
      "Menambah Screen.",
      "Menghapus responseCode.",
      "Memastikan respons sukses dan tipe hasil sesuai, misalnya List.",
      "Menjalankan Clock tanpa henti."
    ],
    "answer_index": 2,
    "explanation": "Akses data harus mengikuti tipe hasil decode dan kondisi respons."
  },
  {
    "question": "Saat respons halaman baru gagal, pilihan yang paling aman adalah…",
    "options": [
      "mengosongkan semua data.",
      "mempertahankan hasil terakhir dan menampilkan status gagal.",
      "menampilkan data acak.",
      "mengubah nomor halaman menjadi nol."
    ],
    "answer_index": 1,
    "explanation": "Data yang masih valid sebaiknya tidak dihapus karena satu request gagal."
  },
  {
    "question": "Tombol Sebelumnya pada halaman pertama seharusnya…",
    "options": [
      "mengirim halaman nol.",
      "menutup aplikasi.",
      "membuka halaman terakhir.",
      "nonaktif atau tetap menjaga nomor halaman minimal satu."
    ],
    "answer_index": 3,
    "explanation": "Nomor halaman harus berada dalam rentang yang didukung."
  },
  {
    "question": "Jika respons JSON ternyata Dictionary, bukan List, aplikasi harus…",
    "options": [
      "memperlakukannya sebagai List.",
      "mengambil indeks pertama secara paksa.",
      "menangani bentuk tersebut sebagai respons tidak sesuai kontrak.",
      "menyimpan respons ke password."
    ],
    "answer_index": 2,
    "explanation": "Validasi tipe mencegah blok mengambil elemen dari struktur yang salah."
  }
]
```
---
## Topik 7 — Sinkronisasi Offline dan Penyelesaian Konflik

**Tujuan:** Menggabungkan perubahan lokal dan perubahan perangkat lain tanpa menimpa konflik secara diam-diam.  
**Prasyarat:** TinyDB, CloudDB, Dictionary, List, event DataChanged, prosedur, validasi.  
**Hasil belajar:** Aplikasi catatan tim simulasi yang menyimpan perubahan lokal dan menyinkronkan log perubahan fiktif.

### Project Brief
- `title`: Catatan Tim Simulasi
- `description`: Dua perangkat latihan berbagi perubahan catatan menggunakan CloudDB dengan data fiktif.
- `instructions`: Simpan perubahan saat offline ke antrean TinyDB. Saat terhubung, kirim entri perubahan ke CloudDB menggunakan AppendValueToList pada tag khusus latihan. Gunakan ID perubahan unik. Jika dua perangkat mengubah catatan yang sama, simpan kedua versi sebagai konflik dan minta pengguna memilih; jangan menimpa diam-diam.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/storage.html

### 12 Learning Nodes
1. **Misi Proyek** — Dua perangkat dapat bertukar perubahan catatan tanpa kehilangan perubahan saat terjadi konflik.
2. **Kenali Konsep** — Offline queue menahan perubahan lokal; sinkronisasi mengirimnya saat jaringan tersedia. Konflik terjadi saat dua versi berbeda dibuat untuk record yang sama.
3. **Kenali Komponen** — TinyDB1, CloudDB1, Button_SimpanLokal, Button_Sinkronkan, ListView_Konflik, Label_Koneksi, Label_Status.
4. **Rancang Tampilan** — Pisahkan catatan lokal, status sinkronisasi, dan daftar konflik. Gunakan alias perangkat A/B, bukan nama asli siswa.
5. **Lihat Contoh Blocks** — CloudDB1.AppendValueToList("advance_training_log", perubahan); CloudDB1.DataChanged memicu proses baca/perbandingan log.
6. **Praktik 1** — Buat record perubahan: changeId, recordId, revision, deviceAlias, textValue, createdAtDemo. Gunakan ID unik yang dibuat dari alias dan penghitung lokal.
7. **Praktik 2** — Saat offline, tambahkan perubahan ke TinyDB antreanLokal. Jangan menghapus antrean hanya karena tombol sinkron ditekan.
8. **Praktik 3** — Saat CloudDB.CloudConnected true, kirim setiap perubahan dengan AppendValueToList. Setelah perubahan tercatat dan terverifikasi pada log bersama, tandai sebagai terkirim.
9. **Rangkai Blocks Lengkap** — Ambil log bersama; kelompokkan entri berdasarkan recordId; jika hanya satu versi terbaru, tampilkan; jika ada perubahan bersaing pada revisi sama, buat konflik dan minta pilihan eksplisit.
10. **Uji di Android** — Gunakan dua perangkat latihan atau dua sesi yang disediakan tutor. Putuskan jaringan pada satu perangkat, ubah record, lalu sambungkan kembali.
11. **Cari dan Perbaiki** — Jika perubahan hilang, periksa apakah antrean dihapus sebelum bukti sinkronisasi diterima. Jika dua perubahan saling menimpa, jangan memakai StoreValue tunggal sebagai log bersama.
12. **Rangkuman dan Siap Kirim** — Tunjukkan antrean lokal, log bersama, satu contoh konflik, dan keputusan pengguna. Jelaskan CloudDB membutuhkan jaringan dan bukan penyimpanan privat.
   
**Pengujian:** (a) satu perangkat mengirim satu perubahan; (b) dua perangkat menambah entri log bersamaan tanpa kehilangan entri; (c) dua versi record sama muncul sebagai konflik dan keduanya tetap terlihat; (d) jaringan gagal, antrean lokal tetap ada.  
**Bonus Mission:** Tambahkan tombol ekspor log konflik ke berkas lokal dengan data latihan saja.  
**Cek Pemahaman (A/B):** Dua perangkat mengubah record yang sama sebelum sinkronisasi. Apa respons paling aman?  
- A. Menimpa versi pertama tanpa memberi tahu.
- B. Menyimpan kedua versi dan meminta pengguna memilih penyelesaian. **Benar.**
- Feedback benar: Tepat. Konflik perlu terlihat agar tidak ada perubahan yang hilang diam-diam.
- Feedback salah: Belum tepat. Menimpa tanpa persetujuan dapat menghilangkan pekerjaan perangkat lain.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Dua perangkat mengubah record yang sama sebelum sinkronisasi. Apa respons paling aman?",
  "options": [
    {
      "id": "A",
      "label": "Menimpa versi pertama tanpa memberi tahu."
    },
    {
      "id": "B",
      "label": "Menyimpan kedua versi dan meminta pengguna memilih penyelesaian."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Konflik perlu terlihat agar tidak ada perubahan yang hilang diam-diam.",
  "incorrectFeedback": "Belum tepat. Menimpa tanpa persetujuan dapat menghilangkan pekerjaan perangkat lain."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Fungsi antrean offline adalah…  
   A. menghapus semua perubahan; meskipun respons belum valid.
   B. mengganti CloudDB.  
   C. menahan perubahan lokal sampai dapat disinkronkan.  
   D. mematikan TinyDB.  
   **Kunci: C.** Pembahasan: Antrean lokal menjaga perubahan ketika koneksi belum tersedia.
2. Mengapa setiap perubahan perlu changeId unik?  
   A. Untuk membedakan entri dan mencegah pengiriman ganda dianggap perubahan baru.  
   B. Untuk memperindah UI.  
   C. Agar tidak ada konflik sama sekali; meskipun hasil baca dan validasi belum selesai.
   D. Agar koneksi Bluetooth aktif.  
   **Kunci: A.** Pembahasan: ID perubahan membantu mengenali entri yang sama ketika proses sinkronisasi diulang.
3. CloudDB.AppendValueToList berguna pada contoh ini karena…  
   A. menghapus daftar setelah ditulis; tanpa memeriksa format data.
   B. membuat semua record privat.  
   C. mengubah data menjadi CSV.  
   D. menambahkan entri ke daftar bersama secara atomik.  
   **Kunci: D.** Pembahasan: Dokumentasi CloudDB menjelaskan operasi append list atomik untuk penambahan bersamaan.
4. Jika dua versi record bertabrakan, aplikasi sebaiknya…  
   A. memilih versi yang lebih panjang; meskipun proses belum selesai.
   B. menyimpan kedua versi dan meminta keputusan yang terlihat.  
   C. menghapus versi lokal.  
   D. menutup CloudDB.  
   **Kunci: B.** Pembahasan: Pilihan eksplisit mencegah kehilangan data karena penimpaan diam-diam.
5. Apa batasan penting CloudDB untuk latihan ini?  
   A. Tidak bisa menyimpan nilai.  
   B. Hanya bekerja tanpa jaringan.  
   C. Menggantikan semua permission Android; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   D. Bergantung pada layanan daring; data latihan tidak boleh berisi informasi pribadi.  
   **Kunci: D.** Pembahasan: CloudDB menggunakan server daring sehingga ketersediaan dan privasi perlu dipertimbangkan.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Fungsi antrean offline adalah…",
    "options": [
      "menghapus semua perubahan; meskipun respons belum valid.",
      "mengganti CloudDB.",
      "menahan perubahan lokal sampai dapat disinkronkan.",
      "mematikan TinyDB."
    ],
    "answer_index": 2,
    "explanation": "Antrean lokal menjaga perubahan ketika koneksi belum tersedia."
  },
  {
    "question": "Mengapa setiap perubahan perlu changeId unik?",
    "options": [
      "Untuk membedakan entri dan mencegah pengiriman ganda dianggap perubahan baru.",
      "Untuk memperindah UI.",
      "Agar tidak ada konflik sama sekali; meskipun hasil baca dan validasi belum selesai.",
      "Agar koneksi Bluetooth aktif."
    ],
    "answer_index": 0,
    "explanation": "ID perubahan membantu mengenali entri yang sama ketika proses sinkronisasi diulang."
  },
  {
    "question": "CloudDB.AppendValueToList berguna pada contoh ini karena…",
    "options": [
      "menghapus daftar setelah ditulis; tanpa memeriksa format data.",
      "membuat semua record privat.",
      "mengubah data menjadi CSV.",
      "menambahkan entri ke daftar bersama secara atomik."
    ],
    "answer_index": 3,
    "explanation": "Dokumentasi CloudDB menjelaskan operasi append list atomik untuk penambahan bersamaan."
  },
  {
    "question": "Jika dua versi record bertabrakan, aplikasi sebaiknya…",
    "options": [
      "memilih versi yang lebih panjang; meskipun proses belum selesai.",
      "menyimpan kedua versi dan meminta keputusan yang terlihat.",
      "menghapus versi lokal.",
      "menutup CloudDB."
    ],
    "answer_index": 1,
    "explanation": "Pilihan eksplisit mencegah kehilangan data karena penimpaan diam-diam."
  },
  {
    "question": "Apa batasan penting CloudDB untuk latihan ini?",
    "options": [
      "Tidak bisa menyimpan nilai.",
      "Hanya bekerja tanpa jaringan.",
      "Menggantikan semua permission Android; meskipun aturan aplikasi belum mengizinkan tindakan itu.",
      "Bergantung pada layanan daring; data latihan tidak boleh berisi informasi pribadi."
    ],
    "answer_index": 3,
    "explanation": "CloudDB menggunakan server daring sehingga ketersediaan dan privasi perlu dipertimbangkan."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Fungsi antrean offline adalah…",
    "options": [
      "menghapus semua perubahan.",
      "mengganti CloudDB.",
      "menahan perubahan lokal sampai dapat disinkronkan.",
      "mematikan TinyDB."
    ],
    "answer_index": 2,
    "explanation": "Antrean lokal menjaga perubahan ketika koneksi belum tersedia."
  },
  {
    "question": "Mengapa setiap perubahan perlu changeId unik?",
    "options": [
      "Untuk membedakan entri dan mencegah pengiriman ganda dianggap perubahan baru.",
      "Untuk memperindah UI.",
      "Agar tidak ada konflik sama sekali.",
      "Agar koneksi Bluetooth aktif."
    ],
    "answer_index": 0,
    "explanation": "ID perubahan membantu mengenali entri yang sama ketika proses sinkronisasi diulang."
  },
  {
    "question": "CloudDB.AppendValueToList berguna pada contoh ini karena…",
    "options": [
      "menghapus daftar setelah ditulis.",
      "membuat semua record privat.",
      "mengubah data menjadi CSV.",
      "menambahkan entri ke daftar bersama secara atomik."
    ],
    "answer_index": 3,
    "explanation": "Dokumentasi CloudDB menjelaskan operasi append list atomik untuk penambahan bersamaan."
  },
  {
    "question": "Jika dua versi record bertabrakan, aplikasi sebaiknya…",
    "options": [
      "memilih versi yang lebih panjang.",
      "menyimpan kedua versi dan meminta keputusan yang terlihat.",
      "menghapus versi lokal.",
      "menutup CloudDB."
    ],
    "answer_index": 1,
    "explanation": "Pilihan eksplisit mencegah kehilangan data karena penimpaan diam-diam."
  },
  {
    "question": "Apa batasan penting CloudDB untuk latihan ini?",
    "options": [
      "Tidak bisa menyimpan nilai.",
      "Hanya bekerja tanpa jaringan.",
      "Menggantikan semua permission Android.",
      "Bergantung pada layanan daring; data latihan tidak boleh berisi informasi pribadi."
    ],
    "answer_index": 3,
    "explanation": "CloudDB menggunakan server daring sehingga ketersediaan dan privasi perlu dipertimbangkan."
  }
]
```
---
## Topik 8 — Pertukaran JSON dan Validasi Berkas

**Tujuan:** Membaca berkas JSON melalui File.ReadFrom, memvalidasi skema hasil decode, dan menyimpan ekspor JSON di penyimpanan aplikasi.  
**Prasyarat:** Dictionary/List, JSON, TinyDB, File, Web, validasi data.  
**Hasil belajar:** Pengelola portofolio yang dapat mengimpor dataset contoh, memeriksa field, dan mengekspor cadangan.

### Project Brief
- `title`: Pengelola Portofolio Berkas
- `description`: Aplikasi membaca data portofolio contoh dari aset JSON dan membuat cadangan JSON lokal; ekspor CSV menjadi misi bonus.
- `instructions`: Sertakan file contoh `portofolio.json` di Media proyek. Baca dengan File.ReadFrom("//portofolio.json"), validasi nama kolom/field dan tipe nilai, lalu simpan record valid ke TinyDB. Ekspor data menggunakan Web.JsonTextEncode dan File.SaveFile ke ruang aplikasi.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/storage.html

### 12 Learning Nodes
1. **Misi Proyek** — Impor dataset latihan dan ekspor cadangan yang bisa dibaca kembali.
2. **Kenali Konsep** — JSON menyimpan objek dan array; CSV menyimpan baris/kolom. Validasi skema memastikan field yang dibutuhkan tersedia dan bertipe sesuai.
3. **Kenali Komponen** — File1, Web1, TinyDB1, Button_Impor, Button_Ekspor, ListView_Portofolio, Label_Status.
4. **Rancang Tampilan** — Tampilkan jumlah record valid, jumlah record ditolak, dan status proses; jangan menampilkan data mentah panjang di satu Label.
5. **Lihat Contoh Blocks** — Button_Impor.Click → File1.ReadFrom("//portofolio.json"); File1.GotText(text) → Web1.JsonTextDecodeWithDictionaries(text) → periksa tipe hasil sebelum membaca record.
6. **Praktik 1** — Siapkan JSON contoh dengan tiga objek yang memiliki id, judul, kategori, dan tahun. Pastikan satu file valid dapat dibaca sebagai aset.
7. **Praktik 2** — Buat prosedur ValidasiRecord untuk memeriksa field wajib, tipe, dan tahun dalam rentang yang masuk akal. Record tidak valid dihitung dan dilewati dengan alasan.
8. **Praktik 3** — Simpan daftar record valid ke TinyDB. Buat prosedur EksporCadangan yang mengubah Dictionary/List menjadi JSON dengan Web.JsonTextEncode lalu File.SaveFile("portofolio-backup.json").
9. **Rangkai Blocks Lengkap** — Muat file aset melalui File.ReadFrom → tangani File.GotText → decode JSON dengan Web.JsonTextDecodeWithDictionaries → validasi setiap record → simpan hanya record valid → ekspor JSON melalui File.SaveFile → tangani File.AfterFileSaved.
10. **Uji di Android** — Uji file valid, file dengan field hilang, file kosong, ekspor, dan pembacaan ulang cadangan. Jangan menganggap FilePicker.Selection dapat langsung dipakai sebagai path; itu dapat berupa content URI.
11. **Cari dan Perbaiki** — Jika hasil impor kosong, periksa format JSON, nama aset, struktur List/Dictionary, dan apakah File.GotText sudah terjadi sebelum decode.
12. **Rangkuman dan Siap Kirim** — Sertakan skema JSON, jumlah record diterima/ditolak, lokasi penyimpanan privat aplikasi, dan bukti ekspor selesai.

**Pengujian:** (a) tiga record valid masuk; (b) record tanpa id ditolak; (c) file kosong memberi pesan; (d) ekspor memicu AfterFileSaved dan menghasilkan JSON yang valid.  
**Bonus Mission:** Tambahkan ekspor CSV menggunakan List to CSV Table untuk dataset berbentuk baris/kolom.  
**Cek Pemahaman (A/B):** Mengapa record perlu divalidasi sebelum disimpan?  
- A. Agar data yang tidak sesuai skema tidak merusak proses berikutnya. **Benar.**
- B. Agar semua file otomatis menjadi gambar.
- Feedback benar: Tepat. Validasi menjaga data yang dipakai aplikasi tetap sesuai kontrak.
- Feedback salah: Belum tepat. Data yang hilang atau salah tipe dapat menyebabkan pencarian, tampilan, dan ekspor gagal.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Mengapa record perlu divalidasi sebelum disimpan?",
  "options": [
    {
      "id": "A",
      "label": "Agar data yang tidak sesuai skema tidak merusak proses berikutnya."
    },
    {
      "id": "B",
      "label": "Agar semua file otomatis menjadi gambar."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. Validasi menjaga data yang dipakai aplikasi tetap sesuai kontrak.",
  "incorrectFeedback": "Belum tepat. Data yang hilang atau salah tipe dapat menyebabkan pencarian, tampilan, dan ekspor gagal."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa fungsi File.ReadFrom pada proyek ini?  
   A. Mengirim pesan Bluetooth; tanpa memeriksa data, izin, dan hasil proses.
   B. Membaca isi berkas dan memicu event GotText saat teks tersedia.  
   C. Mengambil foto.  
   D. Membuat Screen baru.  
   **Kunci: B.** Pembahasan: File.ReadFrom membaca isi berkas; hasil teks diterima melalui event GotText.
2. Mengapa aplikasi memproses teks berkas di File.GotText?  
   A. Karena event tersebut menandakan sensor tersedia.  
   B. Karena event tersebut menghapus file setelah dibaca; tanpa memeriksa format data.
   C. Karena isi teks baru tersedia untuk diproses setelah operasi baca selesai.  
   D. Karena TinyDB hanya menyimpan angka.  
   **Kunci: C.** Pembahasan: Hasil File.ReadFrom dikirim melalui GotText; decode dilakukan setelah teks diterima.
3. Tujuan ValidasiRecord adalah…  
   A. memeriksa field wajib dan tipe sebelum data dipakai/disimpan.  
   B. mengganti semua field dengan teks kosong; tanpa memeriksa format data.
   C. menambah ukuran gambar.  
   D. mengubah status Bluetooth.  
   **Kunci: A.** Pembahasan: Validasi mencegah record tidak sesuai skema masuk ke data aplikasi.
4. File.SaveFile pada contoh menyimpan cadangan ke…  
   A. server Bits2Bytes.  
   B. Google Drive otomatis.  
   C. folder unduhan publik tanpa izin; tanpa memeriksa format data.
   D. ruang data aplikasi bila nama file tidak diawali slash.  
   **Kunci: D.** Pembahasan: Dokumentasi File menyebut nama tanpa slash ditulis ke direktori data privat aplikasi.
5. Mengapa FilePicker.Selection tidak boleh selalu dianggap sebagai path biasa?  
   A. Karena nilainya selalu angka.  
   B. Karena nilainya dapat berupa content URI.  
   C. Karena FilePicker tidak memilih berkas; tanpa memeriksa format data.
   D. Karena semua URI adalah password.  
   **Kunci: B.** Pembahasan: Komponen FilePicker mendokumentasikan Selection yang dapat berupa content URI.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa fungsi File.ReadFrom pada proyek ini?",
    "options": [
      "Mengirim pesan Bluetooth; tanpa memeriksa data, izin, dan hasil proses.",
      "Membaca isi berkas dan memicu event GotText saat teks tersedia.",
      "Mengambil foto.",
      "Membuat Screen baru."
    ],
    "answer_index": 1,
    "explanation": "File.ReadFrom membaca isi berkas; hasil teks diterima melalui event GotText."
  },
  {
    "question": "Mengapa aplikasi memproses teks berkas di File.GotText?",
    "options": [
      "Karena event tersebut menandakan sensor tersedia.",
      "Karena event tersebut menghapus file setelah dibaca; tanpa memeriksa format data.",
      "Karena isi teks baru tersedia untuk diproses setelah operasi baca selesai.",
      "Karena TinyDB hanya menyimpan angka."
    ],
    "answer_index": 2,
    "explanation": "Hasil File.ReadFrom dikirim melalui GotText; decode dilakukan setelah teks diterima."
  },
  {
    "question": "Tujuan ValidasiRecord adalah…",
    "options": [
      "memeriksa field wajib dan tipe sebelum data dipakai/disimpan.",
      "mengganti semua field dengan teks kosong; tanpa memeriksa format data.",
      "menambah ukuran gambar.",
      "mengubah status Bluetooth."
    ],
    "answer_index": 0,
    "explanation": "Validasi mencegah record tidak sesuai skema masuk ke data aplikasi."
  },
  {
    "question": "File.SaveFile pada contoh menyimpan cadangan ke…",
    "options": [
      "server Bits2Bytes.",
      "Google Drive otomatis.",
      "folder unduhan publik tanpa izin; tanpa memeriksa format data.",
      "ruang data aplikasi bila nama file tidak diawali slash."
    ],
    "answer_index": 3,
    "explanation": "Dokumentasi File menyebut nama tanpa slash ditulis ke direktori data privat aplikasi."
  },
  {
    "question": "Mengapa FilePicker.Selection tidak boleh selalu dianggap sebagai path biasa?",
    "options": [
      "Karena nilainya selalu angka.",
      "Karena nilainya dapat berupa content URI.",
      "Karena FilePicker tidak memilih berkas; tanpa memeriksa format data.",
      "Karena semua URI adalah password."
    ],
    "answer_index": 1,
    "explanation": "Komponen FilePicker mendokumentasikan Selection yang dapat berupa content URI."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa fungsi File.ReadFrom pada proyek ini?",
    "options": [
      "Mengirim pesan Bluetooth.",
      "Membaca isi berkas dan memicu event GotText saat teks tersedia.",
      "Mengambil foto.",
      "Membuat Screen baru."
    ],
    "answer_index": 1,
    "explanation": "File.ReadFrom membaca isi berkas; hasil teks diterima melalui event GotText."
  },
  {
    "question": "Mengapa aplikasi memproses teks berkas di File.GotText?",
    "options": [
      "Karena event tersebut menandakan sensor tersedia.",
      "Karena event tersebut menghapus file setelah dibaca.",
      "Karena isi teks baru tersedia untuk diproses setelah operasi baca selesai.",
      "Karena TinyDB hanya menyimpan angka."
    ],
    "answer_index": 2,
    "explanation": "Hasil File.ReadFrom dikirim melalui GotText; decode dilakukan setelah teks diterima."
  },
  {
    "question": "Tujuan ValidasiRecord adalah…",
    "options": [
      "memeriksa field wajib dan tipe sebelum data dipakai/disimpan.",
      "mengganti semua field dengan teks kosong.",
      "menambah ukuran gambar.",
      "mengubah status Bluetooth."
    ],
    "answer_index": 0,
    "explanation": "Validasi mencegah record tidak sesuai skema masuk ke data aplikasi."
  },
  {
    "question": "File.SaveFile pada contoh menyimpan cadangan ke…",
    "options": [
      "server Bits2Bytes.",
      "Google Drive otomatis.",
      "folder unduhan publik tanpa izin.",
      "ruang data aplikasi bila nama file tidak diawali slash."
    ],
    "answer_index": 3,
    "explanation": "Dokumentasi File menyebut nama tanpa slash ditulis ke direktori data privat aplikasi."
  },
  {
    "question": "Mengapa FilePicker.Selection tidak boleh selalu dianggap sebagai path biasa?",
    "options": [
      "Karena nilainya selalu angka.",
      "Karena nilainya dapat berupa content URI.",
      "Karena FilePicker tidak memilih berkas.",
      "Karena semua URI adalah password."
    ],
    "answer_index": 1,
    "explanation": "Komponen FilePicker mendokumentasikan Selection yang dapat berupa content URI."
  }
]
```
---
## Kunci dan audit batch
Kunci formal Quiz: **A=5, B=5, C=5, D=5** (20 soal). Setiap soal memiliki empat opsi, satu jawaban benar, dan pembahasan.

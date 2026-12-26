# MIT App Inventor Advance — Batch 1 (Topik 1–4)
**Fokus:** Arsitektur aplikasi dan integritas data.  
**Prasyarat batch:** Kompetensi Intermediate.  
**Catatan:** Nama komponen dan prosedur konsisten pada setiap topik. Contoh Blocks ditulis sebagai susunan blok App Inventor yang harus dirakit, bukan kode teks yang ditempel.

---
## Topik 1 — Arsitektur Aplikasi: Pisahkan Tampilan, Data, dan Logika

**Tujuan:** Siswa dapat membagi tanggung jawab antar-Screen dan prosedur, menentukan data yang dikirim, serta mengurangi logika duplikat.  
**Prasyarat:** Multi-screen, StartActivity, GetStartValue, prosedur berparameter, Dictionary, TinyDB.  
**Hasil belajar:** Aplikasi inventaris dua layar dengan data barang konsisten.

### Project Brief
- `title`: Inventaris Laboratorium Mini
- `description`: Aplikasi untuk melihat daftar alat laboratorium fiktif dan membuka detail alat yang dipilih.
- `instructions`: Buat Screen1 sebagai daftar dan ScreenDetail sebagai detail. Simpan record contoh dalam bentuk Dictionary. Kirim ID barang terpilih melalui StartValue, lalu cari record yang sesuai. Pisahkan prosedur pemuatan data, pencarian record, dan pembaruan tampilan pada masing-masing Screen. Jangan menganggap prosedur bisa dipanggil lintas-Screen secara langsung.
- `referenceUrl`: https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html

### 12 Learning Nodes
1. **Misi Proyek** — Hasil akhir: daftar alat yang dapat dibuka menjadi detail. Tunjukkan alur daftar → pilih → detail → kembali.
2. **Kenali Konsep** — Arsitektur berarti memberi tugas yang jelas pada bagian aplikasi. Screen mengatur tampilan/alur layar; prosedur mengelompokkan logika dalam Screen; Dictionary menyimpan satu record.
3. **Kenali Komponen** — Screen1: ListView_Alat, Button_Tambah, TinyDB1. ScreenDetail: Label_Nama, Label_Kategori, Label_Stok, Button_Kembali. Nama ini dipakai konsisten.
4. **Rancang Tampilan** — Screen1 menampilkan daftar nama alat. ScreenDetail menampilkan satu alat. Hindari menyalin seluruh data ke teks daftar; simpan ID sebagai penanda pilihan.
5. **Lihat Contoh Blocks** — Screen1.ListView_Alat.AfterPicking → set global idTerpilih ke item terpilih dari daftar ID → open another screen with start value ScreenDetail. ScreenDetail.Initialize → set global idMasuk ke get start value → call MuatDetail(idMasuk).
6. **Praktik 1** — Buat tiga record contoh dengan field id, nama, kategori, stok. Buat daftar label dan daftar ID dengan urutan yang sama. Hasil: tiga alat tampil.
7. **Praktik 2** — Buat prosedur Screen1.BangunDaftar untuk menyusun ListView_Alat.Elements dari record. Hasil: daftar dapat dibangun ulang tanpa menyalin blok ke banyak event.
8. **Praktik 3** — Di ScreenDetail, buat prosedur CariAlat(id) yang mengembalikan record yang cocok; MuatDetail(id) mengisi Label. Jika tidak ditemukan, tampilkan “Data alat tidak ditemukan”.
9. **Rangkai Blocks Lengkap** — Screen1.Initialize → BangunDaftar; AfterPicking → tentukan ID pada indeks yang sama → open ScreenDetail dengan ID. ScreenDetail.Initialize → baca StartValue → CariAlat → isi Label. Button_Kembali menutup Screen.
10. **Uji di Android** — Uji membuka alat pertama/ketiga, kembali, lalu membuka alat berbeda. Nama dan stok harus cocok dengan ID yang dipilih.
11. **Cari dan Perbaiki** — Jika detail selalu menampilkan alat pertama, periksa apakah ID dikirim dan pencarian memakai ID, bukan indeks daftar yang sudah berubah.
12. **Rangkuman dan Siap Kirim** — Pastikan daftar dan detail punya tugas terpisah, ID dikirim eksplisit, prosedur berada pada Screen yang benar, dan tiga record tampil akurat.

**Pengujian:** (a) pilih ID A-03 → detail “Mikroskop”; (b) pilih ID A-01 → detail “Gelas Ukur”; (c) kirim ID tidak dikenal melalui data uji → pesan tidak ditemukan.  
**Bonus Mission:** Tambahkan prosedur FilterKategori pada Screen1 tanpa mengubah cara ScreenDetail menerima ID.  
**Cek Pemahaman (A/B):** Mengapa ScreenDetail menerima ID alat, bukan hanya teks nama yang sedang terlihat?  
- A. Agar detail dapat mencari record yang tepat meskipun label daftar berubah. **Benar.**
- B. Agar ScreenDetail otomatis mewarisi semua prosedur Screen1.
- Feedback benar: Tepat. ID menjadi penanda record; teks tampilan bisa berubah dan prosedur tidak otomatis dibagi lintas-Screen.
- Feedback salah: Belum tepat. Pengiriman ID membantu menemukan data yang tepat; Screen berbeda tidak otomatis berbagi prosedur.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Mengapa ScreenDetail menerima ID alat, bukan hanya teks nama yang sedang terlihat?",
  "options": [
    {
      "id": "A",
      "label": "Agar detail dapat mencari record yang tepat meskipun label daftar berubah."
    },
    {
      "id": "B",
      "label": "Agar ScreenDetail otomatis mewarisi semua prosedur Screen1."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. ID menjadi penanda record; teks tampilan bisa berubah dan prosedur tidak otomatis dibagi lintas-Screen.",
  "incorrectFeedback": "Belum tepat. Pengiriman ID membantu menemukan data yang tepat; Screen berbeda tidak otomatis berbagi prosedur."
}
```
**Refleksi:** Gunakan tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa fungsi utama prosedur BangunDaftar?  
   A. Mengelompokkan langkah penyusunan daftar agar dapat dipanggil ulang.  
   B. Membuka Screen baru secara otomatis; tanpa memeriksa data, izin, dan hasil proses.
   C. Menyimpan semua data ke internet.  
   D. Mengubah ID menjadi password.  
   **Kunci: A.** Pembahasan: Prosedur mengelompokkan langkah yang dapat dipanggil ulang, sehingga logika tidak perlu disalin di banyak event.
2. ScreenDetail perlu menerima ID alat karena…  
   A. semua Screen memakai variabel global yang sama; tanpa memeriksa format data.
   B. ID membantu menemukan record yang benar secara konsisten.  
   C. ListView hanya dapat menampilkan angka.  
   D. StartValue menghapus TinyDB.  
   **Kunci: B.** Pembahasan: ID adalah identitas record, bukan posisi sementara atau label yang bisa berubah.
3. Jika daftar diurutkan ulang, cara paling aman memilih record adalah…  
   A. selalu mengambil item indeks 1.  
   B. memakai nama Screen sebagai kunci.  
   C. mengirim ID record yang dipilih.  
   D. menghapus daftar lama.  
   **Kunci: C.** Pembahasan: Urutan daftar dapat berubah; ID tetap menunjuk record yang sama.
4. Pernyataan yang benar tentang prosedur pada Screen berbeda adalah…  
   A. Semua prosedur otomatis tersedia di seluruh Screen.  
   B. ScreenDetail dapat memanggil prosedur Screen1 tanpa mekanisme apa pun; meskipun respons belum valid.
   C. Prosedur selalu disimpan di TinyDB.  
   D. Setiap Screen memiliki konteks bloknya sendiri; data perlu dikirim melalui alur yang didukung.  
   **Kunci: D.** Pembahasan: Jangan menganggap prosedur lintas-Screen tersedia secara langsung; gunakan kontrak data dan mekanisme navigasi.
5. Bila detail menampilkan stok alat yang salah, pemeriksaan pertama adalah…  
   A. memastikan ID yang dikirim dan record hasil pencarian cocok.  
   B. mengganti warna tombol; tanpa memeriksa data, izin, dan hasil proses.
   C. menambah jumlah Screen.  
   D. menghapus prosedur.  
   **Kunci: A.** Pembahasan: Kesalahan identitas atau pencarian record lebih mungkin menyebabkan data detail tidak sesuai.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa fungsi utama prosedur BangunDaftar?",
    "options": [
      "Mengelompokkan langkah penyusunan daftar agar dapat dipanggil ulang.",
      "Membuka Screen baru secara otomatis; tanpa memeriksa data, izin, dan hasil proses.",
      "Menyimpan semua data ke internet.",
      "Mengubah ID menjadi password."
    ],
    "answer_index": 0,
    "explanation": "Prosedur mengelompokkan langkah yang dapat dipanggil ulang, sehingga logika tidak perlu disalin di banyak event."
  },
  {
    "question": "ScreenDetail perlu menerima ID alat karena…",
    "options": [
      "semua Screen memakai variabel global yang sama; tanpa memeriksa format data.",
      "ID membantu menemukan record yang benar secara konsisten.",
      "ListView hanya dapat menampilkan angka.",
      "StartValue menghapus TinyDB."
    ],
    "answer_index": 1,
    "explanation": "ID adalah identitas record, bukan posisi sementara atau label yang bisa berubah."
  },
  {
    "question": "Jika daftar diurutkan ulang, cara paling aman memilih record adalah…",
    "options": [
      "selalu mengambil item indeks 1.",
      "memakai nama Screen sebagai kunci.",
      "mengirim ID record yang dipilih.",
      "menghapus daftar lama."
    ],
    "answer_index": 2,
    "explanation": "Urutan daftar dapat berubah; ID tetap menunjuk record yang sama."
  },
  {
    "question": "Pernyataan yang benar tentang prosedur pada Screen berbeda adalah…",
    "options": [
      "Semua prosedur otomatis tersedia di seluruh Screen.",
      "ScreenDetail dapat memanggil prosedur Screen1 tanpa mekanisme apa pun; meskipun respons belum valid.",
      "Prosedur selalu disimpan di TinyDB.",
      "Setiap Screen memiliki konteks bloknya sendiri; data perlu dikirim melalui alur yang didukung."
    ],
    "answer_index": 3,
    "explanation": "Jangan menganggap prosedur lintas-Screen tersedia secara langsung; gunakan kontrak data dan mekanisme navigasi."
  },
  {
    "question": "Bila detail menampilkan stok alat yang salah, pemeriksaan pertama adalah…",
    "options": [
      "memastikan ID yang dikirim dan record hasil pencarian cocok.",
      "mengganti warna tombol; tanpa memeriksa data, izin, dan hasil proses.",
      "menambah jumlah Screen.",
      "menghapus prosedur."
    ],
    "answer_index": 0,
    "explanation": "Kesalahan identitas atau pencarian record lebih mungkin menyebabkan data detail tidak sesuai."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa fungsi utama prosedur BangunDaftar?",
    "options": [
      "Mengelompokkan langkah penyusunan daftar agar dapat dipanggil ulang.",
      "Membuka Screen baru secara otomatis.",
      "Menyimpan semua data ke internet.",
      "Mengubah ID menjadi password."
    ],
    "answer_index": 0,
    "explanation": "Prosedur mengelompokkan langkah yang dapat dipanggil ulang, sehingga logika tidak perlu disalin di banyak event."
  },
  {
    "question": "ScreenDetail perlu menerima ID alat karena…",
    "options": [
      "semua Screen memakai variabel global yang sama.",
      "ID membantu menemukan record yang benar secara konsisten.",
      "ListView hanya dapat menampilkan angka.",
      "StartValue menghapus TinyDB."
    ],
    "answer_index": 1,
    "explanation": "ID adalah identitas record, bukan posisi sementara atau label yang bisa berubah."
  },
  {
    "question": "Jika daftar diurutkan ulang, cara paling aman memilih record adalah…",
    "options": [
      "selalu mengambil item indeks 1.",
      "memakai nama Screen sebagai kunci.",
      "mengirim ID record yang dipilih.",
      "menghapus daftar lama."
    ],
    "answer_index": 2,
    "explanation": "Urutan daftar dapat berubah; ID tetap menunjuk record yang sama."
  },
  {
    "question": "Pernyataan yang benar tentang prosedur pada Screen berbeda adalah…",
    "options": [
      "Semua prosedur otomatis tersedia di seluruh Screen.",
      "ScreenDetail dapat memanggil prosedur Screen1 tanpa mekanisme apa pun.",
      "Prosedur selalu disimpan di TinyDB.",
      "Setiap Screen memiliki konteks bloknya sendiri; data perlu dikirim melalui alur yang didukung."
    ],
    "answer_index": 3,
    "explanation": "Jangan menganggap prosedur lintas-Screen tersedia secara langsung; gunakan kontrak data dan mekanisme navigasi."
  },
  {
    "question": "Bila detail menampilkan stok alat yang salah, pemeriksaan pertama adalah…",
    "options": [
      "memastikan ID yang dikirim dan record hasil pencarian cocok.",
      "mengganti warna tombol.",
      "menambah jumlah Screen.",
      "menghapus prosedur."
    ],
    "answer_index": 0,
    "explanation": "Kesalahan identitas atau pencarian record lebih mungkin menyebabkan data detail tidak sesuai."
  }
]
```
---
## Topik 2 — State Machine untuk Alur Aplikasi Kompleks

**Tujuan:** Siswa memodelkan status dan transisi yang sah, lalu mencegah tombol menjalankan aksi yang tidak sesuai status.  
**Prasyarat:** If/else, prosedur result, variabel, Dictionary, validasi input.  
**Hasil belajar:** Aplikasi simulasi peminjaman alat dengan status yang tidak saling bertentangan.

### Project Brief
- `title`: Alur Peminjaman Alat
- `description`: Simulasi pengajuan, peminjaman, pengembalian, dan penyelesaian alat laboratorium.
- `instructions`: Buat status terbatas: Tersedia, Dipinjam, dan MenungguPemeriksaan. Setiap tombol hanya boleh memicu transisi yang sah. Tampilkan status dan alasan ketika aksi ditolak.
- `referenceUrl`: https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html

### 12 Learning Nodes
1. **Misi Proyek** — Buat aplikasi yang tidak mengizinkan alat dipinjam dua kali atau diselesaikan sebelum dikembalikan.
2. **Kenali Konsep** — State machine adalah daftar status dan aturan perpindahan. Event tombol tidak boleh mengubah status secara sembarang.
3. **Kenali Komponen** — Label_Status, Button_Pinjam, Button_Kembalikan, Button_Selesaikan, Label_Pesan, TinyDB1.
4. **Rancang Tampilan** — Status tampil jelas; tombol yang tidak relevan dinonaktifkan atau memberi pesan alasan.
5. **Lihat Contoh Blocks** — prosedur result BolehTransisi(statusLama, aksi) mengembalikan true/false berdasarkan pasangan status dan aksi yang diizinkan.
6. **Praktik 1** — Inisialisasi status menjadi “Tersedia”. Buat prosedur PerbaruiTampilan yang mengubah Label_Status dan Enabled setiap tombol.
7. **Praktik 2** — Buat prosedur ProsesAksi(aksi). Periksa BolehTransisi sebelum mengubah status. Jika tidak sah, jangan ubah data.
8. **Praktik 3** — Susun alur: Pinjam: Tersedia→Dipinjam; Kembalikan: Dipinjam→MenungguPemeriksaan; Selesaikan: MenungguPemeriksaan→Tersedia. Simpan riwayat aksi fiktif.
9. **Rangkai Blocks Lengkap** — Setiap Button.Click hanya memanggil ProsesAksi dengan nama aksi. ProsesAksi memvalidasi status, menetapkan status baru, menyimpan, lalu memanggil PerbaruiTampilan.
10. **Uji di Android** — Tekan Kembalikan saat Tersedia; status harus tetap. Jalankan urutan Pinjam→Kembalikan→Selesaikan.
11. **Cari dan Perbaiki** — Jika status melompat, pastikan semua tombol memakai satu prosedur ProsesAksi dan tidak mengubah variabel status secara langsung.
12. **Rangkuman dan Siap Kirim** — Tampilkan diagram status, daftar transisi yang sah, dan bukti uji jalur sah/tidak sah.

**Pengujian:** (a) Kembalikan ketika Tersedia ditolak; (b) Pinjam lalu Pinjam lagi ditolak; (c) Pinjam→Kembalikan→Selesaikan kembali ke Tersedia.  
**Bonus Mission:** Tambahkan status “Dibatalkan” dengan aturan transisi yang jelas dan tidak merusak status lain.  
**Cek Pemahaman (A/B):** Apa yang harus dilakukan aplikasi jika aksi tidak sesuai status sekarang?  
- A. Tetap mengubah status agar tombol terasa responsif.
- B. Menolak aksi, mempertahankan status, dan menjelaskan alasannya. **Benar.**
- Feedback benar: Betul. Status hanya berubah melalui transisi yang diizinkan.
- Feedback salah: Belum tepat. Aksi tidak sah tidak boleh mengubah data; tampilkan alasan agar pengguna tahu langkah berikutnya.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apa yang harus dilakukan aplikasi jika aksi tidak sesuai status sekarang?",
  "options": [
    {
      "id": "A",
      "label": "Tetap mengubah status agar tombol terasa responsif."
    },
    {
      "id": "B",
      "label": "Menolak aksi, mempertahankan status, dan menjelaskan alasannya."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Betul. Status hanya berubah melalui transisi yang diizinkan.",
  "incorrectFeedback": "Belum tepat. Aksi tidak sah tidak boleh mengubah data; tampilkan alasan agar pengguna tahu langkah berikutnya."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa unsur utama state machine?  
   A. Warna, font, dan gambar; tanpa memeriksa format data.
   B. Status, event/aksi, dan aturan transisi.  
   C. Hanya daftar tombol.  
   D. Hanya Screen tambahan.  
   **Kunci: B.** Pembahasan: Model status menjelaskan keadaan sekarang dan perpindahan yang diperbolehkan akibat aksi.
2. Saat aksi ditolak, aplikasi sebaiknya…  
   A. mengubah status diam-diam; tanpa memeriksa format data.
   B. menghapus riwayat.  
   C. mempertahankan status dan memberi alasan.  
   D. menutup aplikasi.  
   **Kunci: C.** Pembahasan: Penolakan yang aman menjaga konsistensi data dan memberi umpan balik.
3. Mengapa semua tombol memanggil ProsesAksi yang sama?  
   A. Agar validasi transisi terpusat dan konsisten.  
   B. Agar tidak perlu event Click.  
   C. Agar TinyDB tidak dipakai.  
   D. Agar setiap aksi selalu berhasil; tanpa memeriksa format data.
   **Kunci: A.** Pembahasan: Satu jalur perubahan mengurangi aturan yang berbeda-beda pada setiap tombol.
4. Jika status Dipinjam tetapi tombol Pinjam masih aktif, bagian yang perlu diperiksa adalah…  
   A. nama proyek.  
   B. ukuran ikon.  
   C. jumlah Screen; tanpa memeriksa data, izin, dan hasil proses.
   D. prosedur PerbaruiTampilan dan aturan Enabled tombol.  
   **Kunci: D.** Pembahasan: Tampilan tombol harus mengikuti state terbaru, bukan nilai awal.
5. Urutan transisi yang valid untuk contoh proyek adalah…  
   A. Tersedia→Selesai→Dipinjam.  
   B. Tersedia→Dipinjam→MenungguPemeriksaan→Tersedia.  
   C. Dipinjam→Tersedia→MenungguPemeriksaan; tanpa memeriksa format data.
   D. Selesai→Dipinjam tanpa aksi.  
   **Kunci: B.** Pembahasan: Urutan ini mengikuti proses pinjam, pengembalian, pemeriksaan, lalu siap dipakai lagi.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa unsur utama state machine?",
    "options": [
      "Warna, font, dan gambar; tanpa memeriksa format data.",
      "Status, event/aksi, dan aturan transisi.",
      "Hanya daftar tombol.",
      "Hanya Screen tambahan."
    ],
    "answer_index": 1,
    "explanation": "Model status menjelaskan keadaan sekarang dan perpindahan yang diperbolehkan akibat aksi."
  },
  {
    "question": "Saat aksi ditolak, aplikasi sebaiknya…",
    "options": [
      "mengubah status diam-diam; tanpa memeriksa format data.",
      "menghapus riwayat.",
      "mempertahankan status dan memberi alasan.",
      "menutup aplikasi."
    ],
    "answer_index": 2,
    "explanation": "Penolakan yang aman menjaga konsistensi data dan memberi umpan balik."
  },
  {
    "question": "Mengapa semua tombol memanggil ProsesAksi yang sama?",
    "options": [
      "Agar validasi transisi terpusat dan konsisten.",
      "Agar tidak perlu event Click.",
      "Agar TinyDB tidak dipakai.",
      "Agar setiap aksi selalu berhasil; tanpa memeriksa format data."
    ],
    "answer_index": 0,
    "explanation": "Satu jalur perubahan mengurangi aturan yang berbeda-beda pada setiap tombol."
  },
  {
    "question": "Jika status Dipinjam tetapi tombol Pinjam masih aktif, bagian yang perlu diperiksa adalah…",
    "options": [
      "nama proyek.",
      "ukuran ikon.",
      "jumlah Screen; tanpa memeriksa data, izin, dan hasil proses.",
      "prosedur PerbaruiTampilan dan aturan Enabled tombol."
    ],
    "answer_index": 3,
    "explanation": "Tampilan tombol harus mengikuti state terbaru, bukan nilai awal."
  },
  {
    "question": "Urutan transisi yang valid untuk contoh proyek adalah…",
    "options": [
      "Tersedia→Selesai→Dipinjam.",
      "Tersedia→Dipinjam→MenungguPemeriksaan→Tersedia.",
      "Dipinjam→Tersedia→MenungguPemeriksaan; tanpa memeriksa format data.",
      "Selesai→Dipinjam tanpa aksi."
    ],
    "answer_index": 1,
    "explanation": "Urutan ini mengikuti proses pinjam, pengembalian, pemeriksaan, lalu siap dipakai lagi."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa unsur utama state machine?",
    "options": [
      "Warna, font, dan gambar.",
      "Status, event/aksi, dan aturan transisi.",
      "Hanya daftar tombol.",
      "Hanya Screen tambahan."
    ],
    "answer_index": 1,
    "explanation": "Model status menjelaskan keadaan sekarang dan perpindahan yang diperbolehkan akibat aksi."
  },
  {
    "question": "Saat aksi ditolak, aplikasi sebaiknya…",
    "options": [
      "mengubah status diam-diam.",
      "menghapus riwayat.",
      "mempertahankan status dan memberi alasan.",
      "menutup aplikasi."
    ],
    "answer_index": 2,
    "explanation": "Penolakan yang aman menjaga konsistensi data dan memberi umpan balik."
  },
  {
    "question": "Mengapa semua tombol memanggil ProsesAksi yang sama?",
    "options": [
      "Agar validasi transisi terpusat dan konsisten.",
      "Agar tidak perlu event Click.",
      "Agar TinyDB tidak dipakai.",
      "Agar setiap aksi selalu berhasil."
    ],
    "answer_index": 0,
    "explanation": "Satu jalur perubahan mengurangi aturan yang berbeda-beda pada setiap tombol."
  },
  {
    "question": "Jika status Dipinjam tetapi tombol Pinjam masih aktif, bagian yang perlu diperiksa adalah…",
    "options": [
      "nama proyek.",
      "ukuran ikon.",
      "jumlah Screen.",
      "prosedur PerbaruiTampilan dan aturan Enabled tombol."
    ],
    "answer_index": 3,
    "explanation": "Tampilan tombol harus mengikuti state terbaru, bukan nilai awal."
  },
  {
    "question": "Urutan transisi yang valid untuk contoh proyek adalah…",
    "options": [
      "Tersedia→Selesai→Dipinjam.",
      "Tersedia→Dipinjam→MenungguPemeriksaan→Tersedia.",
      "Dipinjam→Tersedia→MenungguPemeriksaan.",
      "Selesai→Dipinjam tanpa aksi."
    ],
    "answer_index": 1,
    "explanation": "Urutan ini mengikuti proses pinjam, pengembalian, pemeriksaan, lalu siap dipakai lagi."
  }
]
```
---
## Topik 3 — Model Data Tangguh dan Aturan Validasi

**Tujuan:** Siswa menyusun skema record, memvalidasi aturan lintas-field, dan menjaga data tetap konsisten.  
**Prasyarat:** Dictionary, List, prosedur result, validasi form.  
**Hasil belajar:** Aplikasi pengelola proyek tim fiktif dengan data tugas yang konsisten.

### Project Brief
- `title`: Pengelola Proyek Tim
- `description`: Aplikasi untuk mengatur tugas, penanggung jawab fiktif, tenggat, dan status.
- `instructions`: Setiap tugas memiliki id, judul, penanggungJawab, prioritas, tenggat, dan status. Validasi bukan hanya field kosong: ID harus unik, prioritas berada pada pilihan yang ditentukan, dan tugas selesai tidak boleh kembali ke status aktif tanpa aksi pembukaan ulang.
- `referenceUrl`: https://ai2a.appinventor.mit.edu/reference/blocks/dictionaries.html

### 12 Learning Nodes
1. **Misi Proyek** — Buat daftar tugas yang dapat ditambah dan diperiksa konsistensinya.
2. **Kenali Konsep** — Skema data adalah kesepakatan field dan tipe nilai. Invariant adalah aturan yang harus selalu benar pada semua record.
3. **Kenali Komponen** — TextBox_Judul, TextBox_PIC, Spinner_Prioritas, DatePicker_Tenggat, ListView_Tugas, Label_Pesan, TinyDB1.
4. **Rancang Tampilan** — Form input dipisahkan dari daftar; detail tugas menampilkan semua field dengan label yang jelas.
5. **Lihat Contoh Blocks** — prosedur result ValidasiTugas(recordBaru) memeriksa field wajib, prioritas yang sah, format ID, dan keunikan ID terhadap daftar.
6. **Praktik 1** — Buat satu Dictionary contoh dengan enam field dan tipe konsisten. Tampilkan field dari Dictionary menggunakan lookup.
7. **Praktik 2** — Buat prosedur BuatID sederhana dari penghitung lokal; sebelum menyimpan, periksa apakah ID sudah ada.
8. **Praktik 3** — Terapkan aturan: judul dan PIC tidak kosong; prioritas hanya Rendah/Sedang/Tinggi; status hanya Aktif/Selesai.
9. **Rangkai Blocks Lengkap** — Tombol Simpan membentuk Dictionary → ValidasiTugas → jika true tambahkan ke list dan TinyDB → perbarui ListView; jika false tampilkan alasan spesifik.
10. **Uji di Android** — Coba judul kosong, prioritas tak dikenal dari data uji, ID ganda, dan record valid.
11. **Cari dan Perbaiki** — Jika data ganda lolos, pastikan pengecekan ID dilakukan sebelum penambahan dan membandingkan seluruh record.
12. **Rangkuman dan Siap Kirim** — Sertakan tabel skema field, tipe, aturan validasi, dan bukti uji setiap invariant.

**Pengujian:** (a) judul kosong ditolak; (b) ID yang sudah ada ditolak; (c) record valid tersimpan dan muncul satu kali.  
**Bonus Mission:** Tambahkan prosedur PeriksaKonsistensiSemua yang memindai seluruh record dan menandai data yang tidak memenuhi skema.  
**Cek Pemahaman (A/B):** Apa perbedaan validasi field dan invariant data?
- A. Validasi field memeriksa satu nilai; invariant menjaga aturan yang harus benar pada keseluruhan data/alur. **Benar.**
- B. Keduanya hanya memeriksa warna tampilan.
- Feedback benar: Tepat. Field dapat terlihat benar sendiri, tetapi aturan lintas-record atau lintas-status tetap perlu dijaga.
- Feedback salah: Belum tepat. Invariant adalah aturan konsistensi yang harus tetap benar setelah setiap perubahan.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apa perbedaan validasi field dan invariant data?",
  "options": [
    {
      "id": "A",
      "label": "Validasi field memeriksa satu nilai; invariant menjaga aturan yang harus benar pada keseluruhan data/alur."
    },
    {
      "id": "B",
      "label": "Keduanya hanya memeriksa warna tampilan."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. Field dapat terlihat benar sendiri, tetapi aturan lintas-record atau lintas-status tetap perlu dijaga.",
  "incorrectFeedback": "Belum tepat. Invariant adalah aturan konsistensi yang harus tetap benar setelah setiap perubahan."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa yang dimaksud invariant pada model data?  
   A. Aturan konsistensi yang harus tetap benar.  
   B. Warna latar form; meskipun proses belum selesai.
   C. Nama aplikasi.  
   D. Jumlah tombol.  
   **Kunci: A.** Pembahasan: Invariant melindungi data dari kombinasi nilai atau perubahan yang tidak sah.
2. Mengapa ID unik diperlukan?  
   A. Supaya judul lebih panjang.  
   B. Agar setiap record dapat dibedakan dan dirujuk dengan tepat.  
   C. Agar semua tugas memiliki status sama; tanpa memeriksa format data.
   D. Agar aplikasi selalu online.  
   **Kunci: B.** Pembahasan: ID unik mencegah dua record berbeda tertukar saat dibaca atau diperbarui.
3. Kapan ValidasiTugas dipanggil?  
   A. Setelah record terlanjur disimpan; meskipun proses belum selesai.
   B. Hanya ketika aplikasi ditutup.  
   C. Sebelum record baru ditambahkan atau mengganti record lama.  
   D. Hanya ketika warna tombol berubah.  
   **Kunci: C.** Pembahasan: Validasi harus mendahului perubahan agar data tidak valid tidak masuk ke penyimpanan.
4. Jika status “Selesai” tidak boleh berubah ke “Aktif” tanpa pembukaan ulang, aturan itu adalah…  
   A. aturan dekorasi; meskipun proses belum selesai.
   B. label UI.  
   C. nilai default.  
   D. invariant/transisi yang harus divalidasi.  
   **Kunci: D.** Pembahasan: Aturan tersebut membatasi perubahan status agar riwayat kerja tetap masuk akal.
5. Cara terbaik menangani input yang tidak valid adalah…  
   A. menyimpan lalu berharap data bisa diperbaiki; tanpa memeriksa format data.
   B. menghapus semua tugas.  
   C. mengabaikan pesan kesalahan.  
   D. menolak penyimpanan dan menyebut field/aturan yang perlu diperbaiki.  
   **Kunci: D.** Pembahasan: Pesan spesifik membantu pengguna memperbaiki input sebelum data disimpan.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa yang dimaksud invariant pada model data?",
    "options": [
      "Aturan konsistensi yang harus tetap benar.",
      "Warna latar form; meskipun proses belum selesai.",
      "Nama aplikasi.",
      "Jumlah tombol."
    ],
    "answer_index": 0,
    "explanation": "Invariant melindungi data dari kombinasi nilai atau perubahan yang tidak sah."
  },
  {
    "question": "Mengapa ID unik diperlukan?",
    "options": [
      "Supaya judul lebih panjang.",
      "Agar setiap record dapat dibedakan dan dirujuk dengan tepat.",
      "Agar semua tugas memiliki status sama; tanpa memeriksa format data.",
      "Agar aplikasi selalu online."
    ],
    "answer_index": 1,
    "explanation": "ID unik mencegah dua record berbeda tertukar saat dibaca atau diperbarui."
  },
  {
    "question": "Kapan ValidasiTugas dipanggil?",
    "options": [
      "Setelah record terlanjur disimpan; meskipun proses belum selesai.",
      "Hanya ketika aplikasi ditutup.",
      "Sebelum record baru ditambahkan atau mengganti record lama.",
      "Hanya ketika warna tombol berubah."
    ],
    "answer_index": 2,
    "explanation": "Validasi harus mendahului perubahan agar data tidak valid tidak masuk ke penyimpanan."
  },
  {
    "question": "Jika status “Selesai” tidak boleh berubah ke “Aktif” tanpa pembukaan ulang, aturan itu adalah…",
    "options": [
      "aturan dekorasi; meskipun proses belum selesai.",
      "label UI.",
      "nilai default.",
      "invariant/transisi yang harus divalidasi."
    ],
    "answer_index": 3,
    "explanation": "Aturan tersebut membatasi perubahan status agar riwayat kerja tetap masuk akal."
  },
  {
    "question": "Cara terbaik menangani input yang tidak valid adalah…",
    "options": [
      "menyimpan lalu berharap data bisa diperbaiki; tanpa memeriksa format data.",
      "menghapus semua tugas.",
      "mengabaikan pesan kesalahan.",
      "menolak penyimpanan dan menyebut field/aturan yang perlu diperbaiki."
    ],
    "answer_index": 3,
    "explanation": "Pesan spesifik membantu pengguna memperbaiki input sebelum data disimpan."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa yang dimaksud invariant pada model data?",
    "options": [
      "Aturan konsistensi yang harus tetap benar.",
      "Warna latar form.",
      "Nama aplikasi.",
      "Jumlah tombol."
    ],
    "answer_index": 0,
    "explanation": "Invariant melindungi data dari kombinasi nilai atau perubahan yang tidak sah."
  },
  {
    "question": "Mengapa ID unik diperlukan?",
    "options": [
      "Supaya judul lebih panjang.",
      "Agar setiap record dapat dibedakan dan dirujuk dengan tepat.",
      "Agar semua tugas memiliki status sama.",
      "Agar aplikasi selalu online."
    ],
    "answer_index": 1,
    "explanation": "ID unik mencegah dua record berbeda tertukar saat dibaca atau diperbarui."
  },
  {
    "question": "Kapan ValidasiTugas dipanggil?",
    "options": [
      "Setelah record terlanjur disimpan.",
      "Hanya ketika aplikasi ditutup.",
      "Sebelum record baru ditambahkan atau mengganti record lama.",
      "Hanya ketika warna tombol berubah."
    ],
    "answer_index": 2,
    "explanation": "Validasi harus mendahului perubahan agar data tidak valid tidak masuk ke penyimpanan."
  },
  {
    "question": "Jika status “Selesai” tidak boleh berubah ke “Aktif” tanpa pembukaan ulang, aturan itu adalah…",
    "options": [
      "aturan dekorasi.",
      "label UI.",
      "nilai default.",
      "invariant/transisi yang harus divalidasi."
    ],
    "answer_index": 3,
    "explanation": "Aturan tersebut membatasi perubahan status agar riwayat kerja tetap masuk akal."
  },
  {
    "question": "Cara terbaik menangani input yang tidak valid adalah…",
    "options": [
      "menyimpan lalu berharap data bisa diperbaiki.",
      "menghapus semua tugas.",
      "mengabaikan pesan kesalahan.",
      "menolak penyimpanan dan menyebut field/aturan yang perlu diperbaiki."
    ],
    "answer_index": 3,
    "explanation": "Pesan spesifik membantu pengguna memperbaiki input sebelum data disimpan."
  }
]
```
---
## Topik 4 — Evolusi Data Lokal dan Migrasi Versi

**Tujuan:** Siswa menjaga data TinyDB lama ketika struktur aplikasi berubah.  
**Prasyarat:** TinyDB StoreValue/GetValue, Dictionary, List, prosedur, validasi.  
**Hasil belajar:** Aplikasi portofolio offline yang dapat membaca data versi lama dan mengubahnya ke skema baru tanpa menghilangkan catatan.

### Project Brief
- `title`: Portofolio Offline
- `description`: Aplikasi menyimpan karya dan catatan lokal dengan format data yang dapat diperbarui.
- `instructions`: Versi 1 menyimpan record dengan field judul dan catatan. Versi 2 menambahkan kategori dan tanggal. Simpan penanda versi. Saat aplikasi dibuka, periksa versi, migrasikan record lama satu per satu, verifikasi hasil, dan baru tetapkan versi baru jika seluruh proses berhasil.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/storage.html

### 12 Learning Nodes
1. **Misi Proyek** — Data portofolio tetap dapat dibuka setelah aplikasi diperbarui.
2. **Kenali Konsep** — Skema data dapat berubah. Migrasi mengubah format lama ke format baru; proses harus aman jika gagal di tengah jalan.
3. **Kenali Komponen** — TinyDB1, ListView_Karya, TextBox_Judul, TextBox_Catatan, Spinner_Kategori, Label_Versi, Button_Simpan.
4. **Rancang Tampilan** — Siswa dapat melihat jumlah karya dan versi data yang terdeteksi; jangan tampilkan detail internal yang membingungkan.
5. **Lihat Contoh Blocks** — TinyDB.GetValue("schemaVersion",1); jika versi 1, panggil MigrasiV1KeV2; jika versi 2, muat data; jika versi tidak dikenal, hentikan perubahan dan tampilkan pesan.
6. **Praktik 1** — Simpan dataset contoh versi 1 pada tag portofolioV1. Buat prosedur BacaDataLama untuk memeriksa bentuk list/record.
7. **Praktik 2** — Buat prosedur KonversiRecord yang menyalin judul/catatan dan menambahkan kategori “Belum dikategorikan” serta tanggal kosong.
8. **Praktik 3** — Simpan hasil ke tag portofolioV2. Hitung jumlah record sebelum/sesudah; bandingkan jumlah dan field wajib.
9. **Rangkai Blocks Lengkap** — Backup tag lama → konversi → validasi hasil → simpan V2 → baca ulang dan verifikasi → set schemaVersion=2. Jangan menghapus tag lama sebelum verifikasi sukses.
10. **Uji di Android** — Uji instalasi baru, data V1, data V2, data rusak, dan versi lebih tinggi yang tidak dikenal.
11. **Cari dan Perbaiki** — Jika jumlah karya berkurang, jangan menimpa tag lama; periksa record yang gagal dikonversi dan tampilkan laporan jumlah berhasil/gagal.
12. **Rangkuman dan Siap Kirim** — Sertakan tabel migrasi field lama→baru, bukti jumlah record, dan aturan kapan versi skema boleh dinaikkan.

**Pengujian:** (a) 3 record V1 menjadi 3 record V2; (b) satu record rusak tidak menyebabkan tag sumber terhapus; (c) versi 2 dibuka tanpa migrasi ulang.  
**Bonus Mission:** Tambahkan migrasi V2→V3 yang menambahkan field favorit dengan nilai default false.  
**Cek Pemahaman (A/B):** Kapan penanda schemaVersion boleh diperbarui?  
- A. Sebelum proses migrasi dimulai.
- B. Setelah data hasil migrasi disimpan dan diverifikasi berhasil. **Benar.**
- Feedback benar: Tepat. Versi baru hanya boleh dicatat setelah hasilnya lolos pemeriksaan.
- Feedback salah: Belum tepat. Jika versi dinaikkan terlalu awal, aplikasi bisa menganggap data sudah baru padahal migrasi belum selesai.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Kapan penanda schemaVersion boleh diperbarui?",
  "options": [
    {
      "id": "A",
      "label": "Sebelum proses migrasi dimulai."
    },
    {
      "id": "B",
      "label": "Setelah data hasil migrasi disimpan dan diverifikasi berhasil."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Versi baru hanya boleh dicatat setelah hasilnya lolos pemeriksaan.",
  "incorrectFeedback": "Belum tepat. Jika versi dinaikkan terlalu awal, aplikasi bisa menganggap data sudah baru padahal migrasi belum selesai."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa tujuan schemaVersion?  
   A. Mengubah warna aplikasi.  
   B. Menghitung jumlah Screen; tanpa memeriksa status dan data.
   C. Menandai format data yang sedang digunakan aplikasi.  
   D. Menentukan ukuran APK.  
   **Kunci: C.** Pembahasan: Penanda versi membantu aplikasi memilih proses baca atau migrasi yang sesuai.
2. Mengapa data lama perlu dipertahankan sampai verifikasi selesai?  
   A. Agar dapat dipulihkan jika konversi gagal.  
   B. Agar aplikasi selalu memakai dua format; tanpa memeriksa format data.
   C. Agar TinyDB tidak perlu dibaca.  
   D. Agar semua record menjadi kosong.  
   **Kunci: A.** Pembahasan: Sumber lama menjadi cadangan selama hasil migrasi belum terbukti lengkap.
3. Jika 5 record lama hanya menghasilkan 4 record baru, tindakan aman adalah…  
   A. menaikkan versi dan menghapus sumber; tanpa memeriksa format data.
   B. menganggap migrasi berhasil.  
   C. mengulang tanpa memeriksa penyebab.  
   D. menahan perubahan versi dan menelusuri record yang gagal.  
   **Kunci: D.** Pembahasan: Jumlah tidak cocok menandakan migrasi belum lengkap.
4. Field baru yang belum ada pada data versi 1 sebaiknya…  
   A. dibiarkan tanpa aturan.  
   B. diberi nilai default yang ditentukan skema.  
   C. diisi dengan data pribadi pengguna lain; tanpa memeriksa format data.
   D. membuat aplikasi berhenti selamanya.  
   **Kunci: B.** Pembahasan: Nilai default yang jelas menjaga record lama memenuhi skema baru.
5. Mengapa migrasi perlu diuji pada versi baru dan data rusak?  
   A. Untuk membuktikan hanya tampilan yang berubah; tanpa memeriksa data, izin, dan hasil proses.
   B. Karena data rusak selalu aman diabaikan.  
   C. Untuk memastikan aplikasi tidak merusak data dan menangani format yang tidak dikenal.  
   D. Agar pengguna tidak dapat menyimpan karya.  
   **Kunci: C.** Pembahasan: Pengujian kondisi tepi membuktikan jalur gagal tidak menghilangkan data.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa tujuan schemaVersion?",
    "options": [
      "Mengubah warna aplikasi.",
      "Menghitung jumlah Screen; tanpa memeriksa status dan data.",
      "Menandai format data yang sedang digunakan aplikasi.",
      "Menentukan ukuran APK."
    ],
    "answer_index": 2,
    "explanation": "Penanda versi membantu aplikasi memilih proses baca atau migrasi yang sesuai."
  },
  {
    "question": "Mengapa data lama perlu dipertahankan sampai verifikasi selesai?",
    "options": [
      "Agar dapat dipulihkan jika konversi gagal.",
      "Agar aplikasi selalu memakai dua format; tanpa memeriksa format data.",
      "Agar TinyDB tidak perlu dibaca.",
      "Agar semua record menjadi kosong."
    ],
    "answer_index": 0,
    "explanation": "Sumber lama menjadi cadangan selama hasil migrasi belum terbukti lengkap."
  },
  {
    "question": "Jika 5 record lama hanya menghasilkan 4 record baru, tindakan aman adalah…",
    "options": [
      "menaikkan versi dan menghapus sumber; tanpa memeriksa format data.",
      "menganggap migrasi berhasil.",
      "mengulang tanpa memeriksa penyebab.",
      "menahan perubahan versi dan menelusuri record yang gagal."
    ],
    "answer_index": 3,
    "explanation": "Jumlah tidak cocok menandakan migrasi belum lengkap."
  },
  {
    "question": "Field baru yang belum ada pada data versi 1 sebaiknya…",
    "options": [
      "dibiarkan tanpa aturan.",
      "diberi nilai default yang ditentukan skema.",
      "diisi dengan data pribadi pengguna lain; tanpa memeriksa format data.",
      "membuat aplikasi berhenti selamanya."
    ],
    "answer_index": 1,
    "explanation": "Nilai default yang jelas menjaga record lama memenuhi skema baru."
  },
  {
    "question": "Mengapa migrasi perlu diuji pada versi baru dan data rusak?",
    "options": [
      "Untuk membuktikan hanya tampilan yang berubah; tanpa memeriksa data, izin, dan hasil proses.",
      "Karena data rusak selalu aman diabaikan.",
      "Untuk memastikan aplikasi tidak merusak data dan menangani format yang tidak dikenal.",
      "Agar pengguna tidak dapat menyimpan karya."
    ],
    "answer_index": 2,
    "explanation": "Pengujian kondisi tepi membuktikan jalur gagal tidak menghilangkan data."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa tujuan schemaVersion?",
    "options": [
      "Mengubah warna aplikasi.",
      "Menghitung jumlah Screen.",
      "Menandai format data yang sedang digunakan aplikasi.",
      "Menentukan ukuran APK."
    ],
    "answer_index": 2,
    "explanation": "Penanda versi membantu aplikasi memilih proses baca atau migrasi yang sesuai."
  },
  {
    "question": "Mengapa data lama perlu dipertahankan sampai verifikasi selesai?",
    "options": [
      "Agar dapat dipulihkan jika konversi gagal.",
      "Agar aplikasi selalu memakai dua format.",
      "Agar TinyDB tidak perlu dibaca.",
      "Agar semua record menjadi kosong."
    ],
    "answer_index": 0,
    "explanation": "Sumber lama menjadi cadangan selama hasil migrasi belum terbukti lengkap."
  },
  {
    "question": "Jika 5 record lama hanya menghasilkan 4 record baru, tindakan aman adalah…",
    "options": [
      "menaikkan versi dan menghapus sumber.",
      "menganggap migrasi berhasil.",
      "mengulang tanpa memeriksa penyebab.",
      "menahan perubahan versi dan menelusuri record yang gagal."
    ],
    "answer_index": 3,
    "explanation": "Jumlah tidak cocok menandakan migrasi belum lengkap."
  },
  {
    "question": "Field baru yang belum ada pada data versi 1 sebaiknya…",
    "options": [
      "dibiarkan tanpa aturan.",
      "diberi nilai default yang ditentukan skema.",
      "diisi dengan data pribadi pengguna lain.",
      "membuat aplikasi berhenti selamanya."
    ],
    "answer_index": 1,
    "explanation": "Nilai default yang jelas menjaga record lama memenuhi skema baru."
  },
  {
    "question": "Mengapa migrasi perlu diuji pada versi baru dan data rusak?",
    "options": [
      "Untuk membuktikan hanya tampilan yang berubah.",
      "Karena data rusak selalu aman diabaikan.",
      "Untuk memastikan aplikasi tidak merusak data dan menangani format yang tidak dikenal.",
      "Agar pengguna tidak dapat menyimpan karya."
    ],
    "answer_index": 2,
    "explanation": "Pengujian kondisi tepi membuktikan jalur gagal tidak menghilangkan data."
  }
]
```
---
## Kunci dan audit batch
Kunci formal Quiz: **A=5, B=5, C=5, D=5** (20 soal). Setiap soal memiliki empat opsi, satu jawaban benar, dan pembahasan.

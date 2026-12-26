# MIT App Inventor Advance — Batch 4 (Topik 13–16)
**Fokus:** Performa, aksesibilitas, strategi pengujian, dan capstone.

---
## Topik 13 — Performa, Siklus Hidup, dan Efisiensi Aplikasi

**Tujuan:** Mengurangi pekerjaan berulang, mengelola Clock/event, dan menjaga aplikasi tetap responsif.  
**Prasyarat:** Event, Clock, List/Dictionary, prosedur, sensor, Web.  
**Hasil belajar:** Dashboard yang hanya memperbarui data saat perlu dan menghentikan timer ketika tidak digunakan.

### Project Brief
- `title`: Dashboard Ringkas yang Efisien
- `description`: Dashboard lokal yang menampilkan ringkasan tugas dan pembaruan berkala dengan penggunaan timer terkendali.
- `instructions`: Gunakan Clock dengan interval yang masuk akal, hentikan timer ketika Screen tidak aktif atau pengguna menekan Berhenti, dan hindari memuat ulang seluruh daftar untuk perubahan satu item. Bandingkan jumlah pembaruan sebelum/sesudah optimasi.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/sensors.html

### 12 Learning Nodes
1. **Misi Proyek** — Dashboard tetap responsif dan tidak memperbarui UI secara berlebihan.
2. **Kenali Konsep** — Performa dipengaruhi jumlah event, operasi list, jaringan, timer, dan pembaruan tampilan.
3. **Kenali Komponen** — Clock1, ListView_Tugas, Label_Ringkasan, Button_Mulai, Button_Berhenti, TinyDB1.
4. **Rancang Tampilan** — Ringkasan angka dipisahkan dari daftar; status timer ditampilkan jelas.
5. **Lihat Contoh Blocks** — Clock.Timer hanya melakukan pekerjaan ketika global sedangAktif true; atur TimerEnabled sesuai kebutuhan.
6. **Praktik 1** — Buat dataset 30 tugas fiktif. Ukur jumlah event pembaruan UI dengan penghitung diagnostik.
7. **Praktik 2** — Ganti pemuatan ulang penuh dengan prosedur PerbaruiRingkasan dan perbarui item yang berubah bila memungkinkan.
8. **Praktik 3** — Atur interval Clock dan hentikan ketika sesi selesai; pastikan tidak ada dua timer aktif yang menjalankan pekerjaan sama.
9. **Rangkai Blocks Lengkap** — Mulai mengaktifkan Clock; Timer memeriksa status; perubahan data memanggil pembaruan terarah; Berhenti menonaktifkan Clock dan membersihkan status sesi.
10. **Uji di Android** — Uji sesi pendek/panjang, pindah Screen, tombol berhenti, dan daftar besar.
11. **Cari dan Perbaiki** — Jika UI terasa lambat, periksa event yang berulang, operasi seluruh list, dan timer yang tetap aktif tanpa kebutuhan.
12. **Rangkuman dan Siap Kirim** — Sertakan catatan sebelum/sesudah: frekuensi event, timer aktif, dan perilaku UI.

**Pengujian:** (a) satu timer aktif; (b) tombol berhenti menghentikan event; (c) perubahan satu tugas tidak memuat ulang data yang tidak terkait; (d) UI tetap merespons.  
**Bonus Mission:** Tambahkan mode hemat yang memperpanjang interval ketika aplikasi hanya menampilkan ringkasan.  
**Cek Pemahaman (A/B):** Apa manfaat menonaktifkan Clock saat pembaruan berkala tidak diperlukan?  
- A. Mengurangi event dan pekerjaan yang tidak memberi manfaat. **Benar.**
- B. Membuat semua data otomatis tersinkron.
- Feedback benar: Tepat. Timer sebaiknya aktif hanya ketika ada pekerjaan yang memang dibutuhkan.
- Feedback salah: Belum tepat. Timer yang terus berjalan dapat melakukan pekerjaan berulang walau pengguna tidak membutuhkannya.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apa manfaat menonaktifkan Clock saat pembaruan berkala tidak diperlukan?",
  "options": [
    {
      "id": "A",
      "label": "Mengurangi event dan pekerjaan yang tidak memberi manfaat."
    },
    {
      "id": "B",
      "label": "Membuat semua data otomatis tersinkron."
    }
  ],
  "correctOption": "A",
  "correctFeedback": "Tepat. Timer sebaiknya aktif hanya ketika ada pekerjaan yang memang dibutuhkan.",
  "incorrectFeedback": "Belum tepat. Timer yang terus berjalan dapat melakukan pekerjaan berulang walau pengguna tidak membutuhkannya."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Mengapa Clock perlu dikendalikan?  
   A. Agar aplikasi selalu online.  
   B. Karena Clock menghapus data.  
   C. Agar semua Screen menjadi satu; tanpa memeriksa format data.
   D. Agar event berkala hanya berjalan ketika dibutuhkan.  
   **Kunci: D.** Pembahasan: Timer yang aktif tanpa kebutuhan menambah pekerjaan dan dapat mengganggu respons aplikasi.
2. Jika satu item berubah, pilihan efisien adalah…  
   A. memuat ulang semua data tanpa alasan; tanpa memeriksa format data.
   B. menutup aplikasi.  
   C. memperbarui bagian yang terdampak jika memungkinkan.  
   D. menghapus seluruh TinyDB.  
   **Kunci: C.** Pembahasan: Pembaruan terarah mengurangi pekerjaan yang tidak perlu.
3. Apa risiko dua timer menjalankan pekerjaan yang sama?  
   A. Tidak ada risiko apa pun; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   B. Semua event berhenti.  
   C. Ukuran layar berubah.  
   D. Pekerjaan berulang dapat terjadi dua kali dan membuat UI tidak stabil.  
   **Kunci: D.** Pembahasan: Satu tugas berkala sebaiknya memiliki satu pengendali yang jelas.
4. Cara sederhana mengukur optimasi adalah…  
   A. mencatat frekuensi event/pembaruan sebelum dan sesudah perubahan.  
   B. mengganti nama aplikasi; meskipun hasil baca dan validasi belum selesai.
   C. mengubah warna latar.  
   D. menambah gambar.  
   **Kunci: A.** Pembahasan: Pengukuran sebelum/sesudah memberi bukti bahwa perubahan mengurangi pekerjaan.
5. Kapan timer sebaiknya dinonaktifkan?  
   A. Hanya saat baterai 100%.  
   B. Saat aplikasi tidak lagi membutuhkan pekerjaan berkala.  
   C. Setiap kali Label berubah; tanpa memeriksa data, izin, dan hasil proses.
   D. Tidak pernah.  
   **Kunci: B.** Pembahasan: Siklus hidup timer harus mengikuti kebutuhan fitur dan status aplikasi.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa Clock perlu dikendalikan?",
    "options": [
      "Agar aplikasi selalu online.",
      "Karena Clock menghapus data.",
      "Agar semua Screen menjadi satu; tanpa memeriksa format data.",
      "Agar event berkala hanya berjalan ketika dibutuhkan."
    ],
    "answer_index": 3,
    "explanation": "Timer yang aktif tanpa kebutuhan menambah pekerjaan dan dapat mengganggu respons aplikasi."
  },
  {
    "question": "Jika satu item berubah, pilihan efisien adalah…",
    "options": [
      "memuat ulang semua data tanpa alasan; tanpa memeriksa format data.",
      "menutup aplikasi.",
      "memperbarui bagian yang terdampak jika memungkinkan.",
      "menghapus seluruh TinyDB."
    ],
    "answer_index": 2,
    "explanation": "Pembaruan terarah mengurangi pekerjaan yang tidak perlu."
  },
  {
    "question": "Apa risiko dua timer menjalankan pekerjaan yang sama?",
    "options": [
      "Tidak ada risiko apa pun; meskipun aturan aplikasi belum mengizinkan tindakan itu.",
      "Semua event berhenti.",
      "Ukuran layar berubah.",
      "Pekerjaan berulang dapat terjadi dua kali dan membuat UI tidak stabil."
    ],
    "answer_index": 3,
    "explanation": "Satu tugas berkala sebaiknya memiliki satu pengendali yang jelas."
  },
  {
    "question": "Cara sederhana mengukur optimasi adalah…",
    "options": [
      "mencatat frekuensi event/pembaruan sebelum dan sesudah perubahan.",
      "mengganti nama aplikasi; meskipun hasil baca dan validasi belum selesai.",
      "mengubah warna latar.",
      "menambah gambar."
    ],
    "answer_index": 0,
    "explanation": "Pengukuran sebelum/sesudah memberi bukti bahwa perubahan mengurangi pekerjaan."
  },
  {
    "question": "Kapan timer sebaiknya dinonaktifkan?",
    "options": [
      "Hanya saat baterai 100%.",
      "Saat aplikasi tidak lagi membutuhkan pekerjaan berkala.",
      "Setiap kali Label berubah; tanpa memeriksa data, izin, dan hasil proses.",
      "Tidak pernah."
    ],
    "answer_index": 1,
    "explanation": "Siklus hidup timer harus mengikuti kebutuhan fitur dan status aplikasi."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Mengapa Clock perlu dikendalikan?",
    "options": [
      "Agar aplikasi selalu online.",
      "Karena Clock menghapus data.",
      "Agar semua Screen menjadi satu.",
      "Agar event berkala hanya berjalan ketika dibutuhkan."
    ],
    "answer_index": 3,
    "explanation": "Timer yang aktif tanpa kebutuhan menambah pekerjaan dan dapat mengganggu respons aplikasi."
  },
  {
    "question": "Jika satu item berubah, pilihan efisien adalah…",
    "options": [
      "memuat ulang semua data tanpa alasan.",
      "menutup aplikasi.",
      "memperbarui bagian yang terdampak jika memungkinkan.",
      "menghapus seluruh TinyDB."
    ],
    "answer_index": 2,
    "explanation": "Pembaruan terarah mengurangi pekerjaan yang tidak perlu."
  },
  {
    "question": "Apa risiko dua timer menjalankan pekerjaan yang sama?",
    "options": [
      "Tidak ada risiko apa pun.",
      "Semua event berhenti.",
      "Ukuran layar berubah.",
      "Pekerjaan berulang dapat terjadi dua kali dan membuat UI tidak stabil."
    ],
    "answer_index": 3,
    "explanation": "Satu tugas berkala sebaiknya memiliki satu pengendali yang jelas."
  },
  {
    "question": "Cara sederhana mengukur optimasi adalah…",
    "options": [
      "mencatat frekuensi event/pembaruan sebelum dan sesudah perubahan.",
      "mengganti nama aplikasi.",
      "mengubah warna latar.",
      "menambah gambar."
    ],
    "answer_index": 0,
    "explanation": "Pengukuran sebelum/sesudah memberi bukti bahwa perubahan mengurangi pekerjaan."
  },
  {
    "question": "Kapan timer sebaiknya dinonaktifkan?",
    "options": [
      "Hanya saat baterai 100%.",
      "Saat aplikasi tidak lagi membutuhkan pekerjaan berkala.",
      "Setiap kali Label berubah.",
      "Tidak pernah."
    ],
    "answer_index": 1,
    "explanation": "Siklus hidup timer harus mengikuti kebutuhan fitur dan status aplikasi."
  }
]
```
---
## Topik 14 — Aksesibilitas, Lokalisasi, dan Ketahanan Antarmuka

**Tujuan:** Membuat UI dengan label yang jelas, kontras, ukuran teks yang dapat dibaca, dan format lokal yang konsisten.  
**Prasyarat:** Designer, komponen UI, event, validasi, prosedur.  
**Hasil belajar:** Aplikasi informasi inklusif yang dapat digunakan pada ukuran layar dan preferensi bahasa berbeda.

### Project Brief
- `title`: Aplikasi Informasi Inklusif
- `description`: Aplikasi informasi kegiatan yang mudah dibaca dan digunakan oleh lebih banyak pengguna.
- `instructions`: Buat dua pilihan bahasa, gunakan label yang menjelaskan tujuan tombol, pastikan teks tidak hanya dibedakan dengan warna, dan uji ukuran teks/layar. Format angka/tanggal ditampilkan secara konsisten.
- `referenceUrl`: https://ai2.appinventor.mit.edu/reference/components/userinterface.html

### 12 Learning Nodes
1. **Misi Proyek** — Buat UI yang tetap jelas ketika ukuran teks atau layar berubah.
2. **Kenali Konsep** — Aksesibilitas membantu lebih banyak orang menggunakan aplikasi; lokalisasi menyesuaikan bahasa dan format.
3. **Kenali Komponen** — Label_Judul, Button_Bahasa, Button_Simpan, Label_Status, VerticalArrangement_Konten, Notifier1.
4. **Rancang Tampilan** — Pakai ukuran teks yang terbaca, kontras cukup, jarak tombol, dan urutan fokus yang logis. Hindari instruksi “tekan tombol hijau” sebagai satu-satunya petunjuk.
5. **Lihat Contoh Blocks** — prosedur AturBahasa(kode) memilih teks dari Dictionary kamusID/kamusEN dan memperbarui semua Label/Button.
6. **Praktik 1** — Buat Dictionary terjemahan untuk judul, aksi, pesan berhasil, dan pesan gagal.
7. **Praktik 2** — Pastikan tombol punya teks yang menjelaskan aksi; pesan status memakai kata, bukan hanya warna atau ikon.
8. **Praktik 3** — Uji ukuran teks, layar kecil, teks panjang, dan pergantian bahasa. Tangani label yang terpotong dengan pengaturan ukuran/arrangement yang sesuai.
9. **Rangkai Blocks Lengkap** — Simpan preferensi bahasa lokal; saat Screen dibuka, muat bahasa dan panggil AturBahasa; setiap perubahan bahasa memperbarui seluruh komponen terkait.
10. **Uji di Android** — Uji dua bahasa, ukuran teks berbeda, layar kecil, pesan panjang, dan navigasi tanpa bergantung pada warna.
11. **Cari dan Perbaiki** — Jika teks terpotong, periksa Width/Height, sizing, alignment, dan panjang terjemahan; jangan sekadar mengecilkan semua font.
12. **Rangkuman dan Siap Kirim** — Sertakan checklist aksesibilitas, screenshot dua bahasa, dan hasil uji ukuran layar.

**Pengujian:** (a) seluruh teks berubah ketika bahasa diganti; (b) status dapat dipahami tanpa warna; (c) teks panjang tidak tertutup; (d) tombol memiliki label bermakna.  
**Bonus Mission:** Tambahkan opsi ringkas/padat untuk pengguna yang ingin melihat lebih banyak informasi sekaligus.  
**Cek Pemahaman (A/B):** Mengapa status tidak boleh dibedakan hanya dengan warna?  
- A. Karena semua pengguna melihat warna dengan cara yang sama.
- B. Agar informasi tetap dipahami melalui teks/label oleh pengguna dengan kebutuhan visual berbeda. **Benar.**
- Feedback benar: Tepat. Label teks dan bentuk informasi tambahan membuat status tidak bergantung pada warna saja.
- Feedback salah: Belum tepat. Warna sebaiknya menjadi petunjuk tambahan, bukan satu-satunya cara menyampaikan makna.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Mengapa status tidak boleh dibedakan hanya dengan warna?",
  "options": [
    {
      "id": "A",
      "label": "Karena semua pengguna melihat warna dengan cara yang sama."
    },
    {
      "id": "B",
      "label": "Agar informasi tetap dipahami melalui teks/label oleh pengguna dengan kebutuhan visual berbeda."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Label teks dan bentuk informasi tambahan membuat status tidak bergantung pada warna saja.",
  "incorrectFeedback": "Belum tepat. Warna sebaiknya menjadi petunjuk tambahan, bukan satu-satunya cara menyampaikan makna."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Apa tujuan lokalisasi?  
   A. Menyesuaikan bahasa dan format agar sesuai pengguna.  
   B. Menghapus semua Label; tanpa memeriksa data, izin, dan hasil proses.
   C. Mengunci ukuran layar.  
   D. Mematikan aplikasi.  
   **Kunci: A.** Pembahasan: Lokalisasi menyesuaikan bahasa dan representasi informasi untuk konteks pengguna.
2. Mengapa tombol perlu memiliki label yang jelas?  
   A. Agar warnanya selalu hijau.  
   B. Agar pengguna memahami tindakan tanpa menebak ikon.  
   C. Agar tombol tidak memiliki event.  
   D. Agar aplikasi memakai lebih banyak memori; tanpa memeriksa format data.
   **Kunci: B.** Pembahasan: Label yang bermakna menjelaskan tujuan aksi.
3. Jika teks terpotong, langkah pertama yang tepat adalah…  
   A. menghapus terjemahan.  
   B. mengecilkan semua font sampai sekecil mungkin; tanpa memeriksa format data.
   C. memeriksa ukuran komponen, arrangement, dan panjang teks.  
   D. menghapus tombol.  
   **Kunci: C.** Pembahasan: Masalah layout perlu diperiksa sebelum mengorbankan keterbacaan.
4. Mengapa status tidak boleh bergantung pada warna saja?  
   A. Karena warna selalu salah.  
   B. Karena Label tidak tersedia; tanpa mencatat hasil pengujian dan memastikan alur pemulihan berjalan.
   C. Karena semua warna dilarang.  
   D. Karena teks/label memberi informasi yang tetap dapat dipahami tanpa membedakan warna.  
   **Kunci: D.** Pembahasan: Aksesibilitas memerlukan lebih dari satu cara menyampaikan status.
5. Apa yang perlu diuji setelah bahasa diganti?  
   A. Apakah semua komponen terkait ikut berubah dan teks tetap muat.  
   B. Apakah aplikasi kehilangan TinyDB; tanpa memeriksa data, izin, dan hasil proses.
   C. Apakah sensor Bluetooth aktif.  
   D. Apakah APK otomatis terbit.  
   **Kunci: A.** Pembahasan: Pergantian bahasa harus konsisten dan tidak merusak layout.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa tujuan lokalisasi?",
    "options": [
      "Menyesuaikan bahasa dan format agar sesuai pengguna.",
      "Menghapus semua Label; tanpa memeriksa data, izin, dan hasil proses.",
      "Mengunci ukuran layar.",
      "Mematikan aplikasi."
    ],
    "answer_index": 0,
    "explanation": "Lokalisasi menyesuaikan bahasa dan representasi informasi untuk konteks pengguna."
  },
  {
    "question": "Mengapa tombol perlu memiliki label yang jelas?",
    "options": [
      "Agar warnanya selalu hijau.",
      "Agar pengguna memahami tindakan tanpa menebak ikon.",
      "Agar tombol tidak memiliki event.",
      "Agar aplikasi memakai lebih banyak memori; tanpa memeriksa format data."
    ],
    "answer_index": 1,
    "explanation": "Label yang bermakna menjelaskan tujuan aksi."
  },
  {
    "question": "Jika teks terpotong, langkah pertama yang tepat adalah…",
    "options": [
      "menghapus terjemahan.",
      "mengecilkan semua font sampai sekecil mungkin; tanpa memeriksa format data.",
      "memeriksa ukuran komponen, arrangement, dan panjang teks.",
      "menghapus tombol."
    ],
    "answer_index": 2,
    "explanation": "Masalah layout perlu diperiksa sebelum mengorbankan keterbacaan."
  },
  {
    "question": "Mengapa status tidak boleh bergantung pada warna saja?",
    "options": [
      "Karena warna selalu salah.",
      "Karena Label tidak tersedia; tanpa mencatat hasil pengujian dan memastikan alur pemulihan berjalan.",
      "Karena semua warna dilarang.",
      "Karena teks/label memberi informasi yang tetap dapat dipahami tanpa membedakan warna."
    ],
    "answer_index": 3,
    "explanation": "Aksesibilitas memerlukan lebih dari satu cara menyampaikan status."
  },
  {
    "question": "Apa yang perlu diuji setelah bahasa diganti?",
    "options": [
      "Apakah semua komponen terkait ikut berubah dan teks tetap muat.",
      "Apakah aplikasi kehilangan TinyDB; tanpa memeriksa data, izin, dan hasil proses.",
      "Apakah sensor Bluetooth aktif.",
      "Apakah APK otomatis terbit."
    ],
    "answer_index": 0,
    "explanation": "Pergantian bahasa harus konsisten dan tidak merusak layout."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Apa tujuan lokalisasi?",
    "options": [
      "Menyesuaikan bahasa dan format agar sesuai pengguna.",
      "Menghapus semua Label.",
      "Mengunci ukuran layar.",
      "Mematikan aplikasi."
    ],
    "answer_index": 0,
    "explanation": "Lokalisasi menyesuaikan bahasa dan representasi informasi untuk konteks pengguna."
  },
  {
    "question": "Mengapa tombol perlu memiliki label yang jelas?",
    "options": [
      "Agar warnanya selalu hijau.",
      "Agar pengguna memahami tindakan tanpa menebak ikon.",
      "Agar tombol tidak memiliki event.",
      "Agar aplikasi memakai lebih banyak memori."
    ],
    "answer_index": 1,
    "explanation": "Label yang bermakna menjelaskan tujuan aksi."
  },
  {
    "question": "Jika teks terpotong, langkah pertama yang tepat adalah…",
    "options": [
      "menghapus terjemahan.",
      "mengecilkan semua font sampai sekecil mungkin.",
      "memeriksa ukuran komponen, arrangement, dan panjang teks.",
      "menghapus tombol."
    ],
    "answer_index": 2,
    "explanation": "Masalah layout perlu diperiksa sebelum mengorbankan keterbacaan."
  },
  {
    "question": "Mengapa status tidak boleh bergantung pada warna saja?",
    "options": [
      "Karena warna selalu salah.",
      "Karena Label tidak tersedia.",
      "Karena semua warna dilarang.",
      "Karena teks/label memberi informasi yang tetap dapat dipahami tanpa membedakan warna."
    ],
    "answer_index": 3,
    "explanation": "Aksesibilitas memerlukan lebih dari satu cara menyampaikan status."
  },
  {
    "question": "Apa yang perlu diuji setelah bahasa diganti?",
    "options": [
      "Apakah semua komponen terkait ikut berubah dan teks tetap muat.",
      "Apakah aplikasi kehilangan TinyDB.",
      "Apakah sensor Bluetooth aktif.",
      "Apakah APK otomatis terbit."
    ],
    "answer_index": 0,
    "explanation": "Pergantian bahasa harus konsisten dan tidak merusak layout."
  }
]
```
---
## Topik 15 — Strategi Pengujian, Diagnostik, dan Persiapan Rilis

**Tujuan:** Membuat test matrix, menguji kondisi normal/tepi, mencatat defect, dan memeriksa metadata build APK.  
**Prasyarat:** Seluruh konsep Intermediate, proyek multi-fitur, debugging.  
**Hasil belajar:** Kandidat rilis aplikasi dengan bukti uji dan daftar defect yang terkelola.

### Project Brief
- `title`: Paket Uji dan Kandidat Rilis Aplikasi
- `description`: Siswa menyiapkan satu aplikasi latihan untuk diuji secara sistematis sebelum dibagikan.
- `instructions`: Buat test matrix yang berisi ID kasus, prasyarat, langkah, hasil harapan, hasil aktual, dan status. Catat defect dengan langkah reproduksi. Periksa nama aplikasi, package, version name/code, ikon, dan izin sebelum build. Jangan mengunggah APK atau membagikan aplikasi ke publik.
- `referenceUrl`: https://appinventor.mit.edu/explore/ai2/support

### 12 Learning Nodes
1. **Misi Proyek** — Buktikan aplikasi siap diuji dengan daftar skenario dan hasil aktual.
2. **Kenali Konsep** — Test case menjelaskan kondisi dan hasil yang diharapkan; defect adalah perilaku yang berbeda dari hasil harapan.
3. **Kenali Komponen** — Aplikasi yang diuji, TinyDB untuk data uji, Label_Hasil, Button_ResetDataUji, dan dokumen test matrix di luar aplikasi.
4. **Rancang Tampilan** — Tambahkan halaman diagnostik yang hanya menampilkan status fitur dan versi; jangan menampilkan data sensitif.
5. **Lihat Contoh Blocks** — prosedur ResetDataUji menghapus hanya tag latihan yang diketahui, bukan ClearAll pada penyimpanan pengguna tanpa konfirmasi.
6. **Praktik 1** — Tulis test case normal: input valid, simpan, tutup, buka, baca kembali.
7. **Praktik 2** — Tambahkan kondisi tepi: kosong, batas minimum/maksimum, data rusak, jaringan gagal, izin ditolak, dan perangkat tidak tersedia.
8. **Praktik 3** — Catat defect dengan langkah reproduksi, hasil harapan, hasil aktual, tingkat dampak, dan status perbaikan.
9. **Rangkai Blocks Lengkap** — Buat halaman diagnostik dengan versi aplikasi dan status komponen; siapkan metadata build yang konsisten; lakukan build APK hanya setelah pemeriksaan.
10. **Uji di Android** — Uji Companion dan APK hasil build secara terpisah. Catat perangkat, versi Android, versi editor, langkah, dan hasil.
11. **Cari dan Perbaiki** — Jika hasil Companion berbeda dari APK, buat defect terpisah dan reproduksi pada APK; jangan menyimpulkan keduanya identik.
12. **Rangkuman dan Siap Kirim** — Kirim test matrix, daftar defect terbuka/selesai, metadata build, dan keputusan “siap diuji” atau “belum siap”.

**Pengujian:** (a) seluruh test case memiliki hasil aktual; (b) defect dapat direproduksi; (c) metadata build konsisten; (d) APK diuji terpisah dari Companion.  
**Bonus Mission:** Buat regression checklist untuk memastikan perbaikan tidak merusak fitur yang sebelumnya lulus.  
**Cek Pemahaman (A/B):** Apakah test di AI2 Companion otomatis membuktikan APK akhir bekerja sama?  
- A. Ya, keduanya selalu identik tanpa perlu diuji.
- B. Tidak. APK harus diuji terpisah pada perangkat target. **Benar.**
- Feedback benar: Tepat. Lingkungan Companion dan APK terpasang dapat berbeda; catat hasil masing-masing.
- Feedback salah: Belum tepat. Pengujian Companion penting, tetapi bukan pengganti uji APK.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apakah test di AI2 Companion otomatis membuktikan APK akhir bekerja sama?",
  "options": [
    {
      "id": "A",
      "label": "Ya, keduanya selalu identik tanpa perlu diuji."
    },
    {
      "id": "B",
      "label": "Tidak. APK harus diuji terpisah pada perangkat target."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Lingkungan Companion dan APK terpasang dapat berbeda; catat hasil masing-masing.",
  "incorrectFeedback": "Belum tepat. Pengujian Companion penting, tetapi bukan pengganti uji APK."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Test case yang baik mencakup…  
   A. hanya nama aplikasi; tanpa memeriksa data, izin, dan hasil proses.
   B. warna dan ikon.  
   C. prasyarat, langkah, hasil harapan, dan hasil aktual.  
   D. hanya screenshot.  
   **Kunci: C.** Pembahasan: Rincian tersebut membuat pengujian dapat diulang dan dibandingkan.
2. Apa informasi penting pada laporan defect?  
   A. Langkah reproduksi dan perbedaan hasil harapan/aktual.  
   B. Nama panggilan teman; tanpa memeriksa data, izin, dan hasil proses.
   C. Password aplikasi.  
   D. Jumlah stiker.  
   **Kunci: A.** Pembahasan: Defect harus dapat dipahami dan direproduksi oleh orang lain.
3. Mengapa APK harus diuji terpisah dari Companion?  
   A. Companion tidak bisa menjalankan proyek; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   B. APK selalu gagal.  
   C. APK tidak punya versi.  
   D. Lingkungan runtime dapat berbeda sehingga hasil Companion bukan bukti otomatis untuk APK.  
   **Kunci: D.** Pembahasan: Build yang dipasang adalah artefak berbeda dan perlu diuji langsung.
4. Mengapa ResetDataUji tidak boleh memakai ClearAll tanpa pertimbangan?  
   A. Karena ClearAll hanya menghapus warna.  
   B. Karena dapat menghapus data lain yang tidak dimaksudkan untuk dibersihkan.  
   C. Karena TinyDB tidak menyimpan data.  
   D. Karena tombol tidak dapat memanggil prosedur; tanpa memeriksa data, izin, dan hasil proses.
   **Kunci: B.** Pembahasan: Pembersihan harus dibatasi pada tag latihan agar tidak menghilangkan data pengguna.
5. Apa tujuan regression checklist?  
   A. Mengganti semua test case.  
   B. Menghapus defect yang belum diperbaiki.  
   C. Memeriksa fitur lama setelah perubahan agar tidak rusak.  
   D. Membuat aplikasi otomatis dipublikasikan; tanpa memeriksa format data.
   **Kunci: C.** Pembahasan: Regression testing memastikan perbaikan baru tidak menimbulkan masalah lama.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Test case yang baik mencakup…",
    "options": [
      "hanya nama aplikasi; tanpa memeriksa data, izin, dan hasil proses.",
      "warna dan ikon.",
      "prasyarat, langkah, hasil harapan, dan hasil aktual.",
      "hanya screenshot."
    ],
    "answer_index": 2,
    "explanation": "Rincian tersebut membuat pengujian dapat diulang dan dibandingkan."
  },
  {
    "question": "Apa informasi penting pada laporan defect?",
    "options": [
      "Langkah reproduksi dan perbedaan hasil harapan/aktual.",
      "Nama panggilan teman; tanpa memeriksa data, izin, dan hasil proses.",
      "Password aplikasi.",
      "Jumlah stiker."
    ],
    "answer_index": 0,
    "explanation": "Defect harus dapat dipahami dan direproduksi oleh orang lain."
  },
  {
    "question": "Mengapa APK harus diuji terpisah dari Companion?",
    "options": [
      "Companion tidak bisa menjalankan proyek; meskipun aturan aplikasi belum mengizinkan tindakan itu.",
      "APK selalu gagal.",
      "APK tidak punya versi.",
      "Lingkungan runtime dapat berbeda sehingga hasil Companion bukan bukti otomatis untuk APK."
    ],
    "answer_index": 3,
    "explanation": "Build yang dipasang adalah artefak berbeda dan perlu diuji langsung."
  },
  {
    "question": "Mengapa ResetDataUji tidak boleh memakai ClearAll tanpa pertimbangan?",
    "options": [
      "Karena ClearAll hanya menghapus warna.",
      "Karena dapat menghapus data lain yang tidak dimaksudkan untuk dibersihkan.",
      "Karena TinyDB tidak menyimpan data.",
      "Karena tombol tidak dapat memanggil prosedur; tanpa memeriksa data, izin, dan hasil proses."
    ],
    "answer_index": 1,
    "explanation": "Pembersihan harus dibatasi pada tag latihan agar tidak menghilangkan data pengguna."
  },
  {
    "question": "Apa tujuan regression checklist?",
    "options": [
      "Mengganti semua test case.",
      "Menghapus defect yang belum diperbaiki.",
      "Memeriksa fitur lama setelah perubahan agar tidak rusak.",
      "Membuat aplikasi otomatis dipublikasikan; tanpa memeriksa format data."
    ],
    "answer_index": 2,
    "explanation": "Regression testing memastikan perbaikan baru tidak menimbulkan masalah lama."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Test case yang baik mencakup…",
    "options": [
      "hanya nama aplikasi.",
      "warna dan ikon.",
      "prasyarat, langkah, hasil harapan, dan hasil aktual.",
      "hanya screenshot."
    ],
    "answer_index": 2,
    "explanation": "Rincian tersebut membuat pengujian dapat diulang dan dibandingkan."
  },
  {
    "question": "Apa informasi penting pada laporan defect?",
    "options": [
      "Langkah reproduksi dan perbedaan hasil harapan/aktual.",
      "Nama panggilan teman.",
      "Password aplikasi.",
      "Jumlah stiker."
    ],
    "answer_index": 0,
    "explanation": "Defect harus dapat dipahami dan direproduksi oleh orang lain."
  },
  {
    "question": "Mengapa APK harus diuji terpisah dari Companion?",
    "options": [
      "Companion tidak bisa menjalankan proyek.",
      "APK selalu gagal.",
      "APK tidak punya versi.",
      "Lingkungan runtime dapat berbeda sehingga hasil Companion bukan bukti otomatis untuk APK."
    ],
    "answer_index": 3,
    "explanation": "Build yang dipasang adalah artefak berbeda dan perlu diuji langsung."
  },
  {
    "question": "Mengapa ResetDataUji tidak boleh memakai ClearAll tanpa pertimbangan?",
    "options": [
      "Karena ClearAll hanya menghapus warna.",
      "Karena dapat menghapus data lain yang tidak dimaksudkan untuk dibersihkan.",
      "Karena TinyDB tidak menyimpan data.",
      "Karena tombol tidak dapat memanggil prosedur."
    ],
    "answer_index": 1,
    "explanation": "Pembersihan harus dibatasi pada tag latihan agar tidak menghilangkan data pengguna."
  },
  {
    "question": "Apa tujuan regression checklist?",
    "options": [
      "Mengganti semua test case.",
      "Menghapus defect yang belum diperbaiki.",
      "Memeriksa fitur lama setelah perubahan agar tidak rusak.",
      "Membuat aplikasi otomatis dipublikasikan."
    ],
    "answer_index": 2,
    "explanation": "Regression testing memastikan perbaikan baru tidak menimbulkan masalah lama."
  }
]
```
---
## Topik 16 — Capstone: Rancang dan Bangun Aplikasi Terintegrasi

**Tujuan:** Menggabungkan arsitektur, state, data tervalidasi, penyimpanan, satu integrasi lanjutan, aksesibilitas, dan pengujian dalam proyek mandiri.  
**Prasyarat:** Seluruh topik 1–15 atau kompetensi setara.  
**Hasil belajar:** Produk aplikasi yang menyelesaikan masalah nyata yang aman, dengan bukti desain, implementasi, dan pengujian.

### Project Brief
- `title`: Capstone Aplikasi Solusi Pilihan Siswa
- `description`: Siswa memilih masalah sederhana yang aman dan membangun aplikasi Android dengan keputusan desain yang dapat dijelaskan.
- `instructions`: Tentukan pengguna dan masalah tanpa mengumpulkan data pribadi. Rancang model data, alur status, Screen, prosedur, penyimpanan lokal, dan satu fitur lanjutan yang relevan (CloudDB latihan, Web API publik, Bluetooth perangkat sekolah, sensor, media, atau lokasi simulasi). Buat fallback, test matrix, dan presentasi keputusan desain.
- `referenceUrl`: https://appinventor.mit.edu/explore/ai2/support

### 12 Learning Nodes
1. **Misi Proyek** — Pilih masalah dan tunjukkan aplikasi yang akan menyelesaikannya.
2. **Kenali Konsep** — Capstone bukan kumpulan fitur sebanyak mungkin; setiap fitur harus mendukung kebutuhan pengguna dan dapat diuji.
3. **Kenali Komponen** — Pilih komponen berdasarkan rancangan: Screen, UI, TinyDB, Web/CloudDB atau sensor/perangkat yang relevan.
4. **Rancang Tampilan** — Buat sketsa layar, alur pengguna, model data, dan state machine sebelum merakit Blocks.
5. **Lihat Contoh Blocks** — Tinjau pola umum: event → validasi → prosedur bisnis lokal → simpan/perbarui data → tampilkan hasil/status.
6. **Praktik 1** — Buat kerangka Screen dan navigasi; tetapkan tanggung jawab setiap Screen serta data yang dikirim.
7. **Praktik 2** — Implementasikan model data, validasi, dan penyimpanan lokal. Sertakan skema dan aturan konsistensi.
8. **Praktik 3** — Tambahkan satu fitur Advance pilihan. Tangani kegagalan dan sediakan fallback yang tetap membuat aplikasi dapat didemonstrasikan.
9. **Rangkai Blocks Lengkap** — Sajikan diagram komponen dan urutan blok utama yang benar-benar dipakai proyek; jangan menyalin contoh yang tidak sesuai produk.
10. **Uji di Android** — Jalankan test matrix minimal: jalur utama, input tidak valid, kegagalan fitur lanjutan, data setelah restart, dan ukuran layar.
11. **Cari dan Perbaiki** — Prioritaskan defect berdasarkan dampak; perbaiki, ulangi kasus terkait, dan catat regresi.
12. **Rangkuman dan Siap Kirim** — Serahkan aplikasi, brief, model data, diagram alur, test matrix, hasil aktual, daftar keterbatasan, dan presentasi singkat.

**Pengujian:** (a) jalur utama berhasil; (b) input tidak valid ditolak; (c) data lokal tetap ada setelah restart; (d) fitur lanjutan memiliki fallback; (e) hasil uji APK dicatat terpisah.  
**Bonus Mission:** Buat rencana versi berikutnya berisi tiga peningkatan berdasarkan masukan pengguna uji, tanpa menambah data sensitif.  
**Cek Pemahaman (A/B):** Apa yang membuat capstone disebut aplikasi terintegrasi yang baik?  
- A. Memakai sebanyak mungkin komponen tanpa tujuan.
- B. Fitur dipilih berdasarkan kebutuhan, terhubung konsisten, dan dibuktikan dengan pengujian. **Benar.**
- Feedback benar: Tepat. Kualitas capstone ditentukan oleh kesesuaian solusi, konsistensi, dan bukti uji.
- Feedback salah: Belum tepat. Banyak fitur tidak otomatis berarti aplikasi baik; tiap fitur harus punya alasan dan diuji.

**Payload runtime `formativeCheck`:**

```json
{
  "question": "Apa yang membuat capstone disebut aplikasi terintegrasi yang baik?",
  "options": [
    {
      "id": "A",
      "label": "Memakai sebanyak mungkin komponen tanpa tujuan."
    },
    {
      "id": "B",
      "label": "Fitur dipilih berdasarkan kebutuhan, terhubung konsisten, dan dibuktikan dengan pengujian."
    }
  ],
  "correctOption": "B",
  "correctFeedback": "Tepat. Kualitas capstone ditentukan oleh kesesuaian solusi, konsistensi, dan bukti uji.",
  "incorrectFeedback": "Belum tepat. Banyak fitur tidak otomatis berarti aplikasi baik; tiap fitur harus punya alasan dan diuji."
}
```
**Refleksi:** Tiga prompt refleksi standar setelah Cek Pemahaman.

### Formal Quiz — 5 soal
1. Langkah awal capstone adalah…  
   A. menentukan masalah/pengguna dan hasil yang ingin dicapai.  
   B. menambahkan semua komponen yang tersedia; tanpa memeriksa format data.
   C. membuat APK sebelum desain.  
   D. meminta data pribadi pengguna.  
   **Kunci: A.** Pembahasan: Kebutuhan pengguna menentukan fitur dan struktur yang memang diperlukan.
2. Mengapa fitur lanjutan perlu fallback?  
   A. Agar fitur tidak perlu diuji.  
   B. Agar aplikasi tetap dapat didemonstrasikan saat perangkat/jaringan tidak tersedia.  
   C. Agar semua data menjadi publik.  
   D. Agar aplikasi selalu memakai lokasi; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   **Kunci: B.** Pembahasan: Fallback menjaga pengalaman tetap bermakna ketika ketergantungan eksternal gagal.
3. Apa bukti yang paling kuat bahwa proyek selesai?  
   A. Judul proyek yang menarik; meskipun aturan aplikasi belum mengizinkan tindakan itu.
   B. Banyaknya Screen.  
   C. Aplikasi berjalan sesuai kriteria dan test matrix memiliki hasil aktual.  
   D. Screenshot Designer saja.  
   **Kunci: C.** Pembahasan: Hasil harus dibuktikan melalui perilaku aplikasi dan pengujian yang dapat diulang.
4. Mengapa model data dan state machine dirancang sebelum Blocks lengkap?  
   A. Supaya tidak perlu validasi.  
   B. Agar semua fitur dibuat acak; tanpa memeriksa data, izin, dan hasil proses.
   C. Agar tidak perlu menguji.  
   D. Agar alur dan aturan konsistensi jelas sebelum implementasi.  
   **Kunci: D.** Pembahasan: Rancangan awal mengurangi perubahan besar akibat aturan data yang belum jelas.
5. Apa yang sebaiknya dilakukan setelah memperbaiki defect?  
   A. Menghapus test case.  
   B. Menjalankan ulang test terkait dan regression checklist.  
   C. Langsung membagikan APK publik; meskipun proses belum selesai.
   D. Mengabaikan hasil aktual.  
   **Kunci: B.** Pembahasan: Perbaikan perlu diverifikasi dan dipastikan tidak merusak fitur yang sudah lulus.



**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Langkah awal capstone adalah…",
    "options": [
      "menentukan masalah/pengguna dan hasil yang ingin dicapai.",
      "menambahkan semua komponen yang tersedia; tanpa memeriksa format data.",
      "membuat APK sebelum desain.",
      "meminta data pribadi pengguna."
    ],
    "answer_index": 0,
    "explanation": "Kebutuhan pengguna menentukan fitur dan struktur yang memang diperlukan."
  },
  {
    "question": "Mengapa fitur lanjutan perlu fallback?",
    "options": [
      "Agar fitur tidak perlu diuji.",
      "Agar aplikasi tetap dapat didemonstrasikan saat perangkat/jaringan tidak tersedia.",
      "Agar semua data menjadi publik.",
      "Agar aplikasi selalu memakai lokasi; meskipun aturan aplikasi belum mengizinkan tindakan itu."
    ],
    "answer_index": 1,
    "explanation": "Fallback menjaga pengalaman tetap bermakna ketika ketergantungan eksternal gagal."
  },
  {
    "question": "Apa bukti yang paling kuat bahwa proyek selesai?",
    "options": [
      "Judul proyek yang menarik; meskipun aturan aplikasi belum mengizinkan tindakan itu.",
      "Banyaknya Screen.",
      "Aplikasi berjalan sesuai kriteria dan test matrix memiliki hasil aktual.",
      "Screenshot Designer saja."
    ],
    "answer_index": 2,
    "explanation": "Hasil harus dibuktikan melalui perilaku aplikasi dan pengujian yang dapat diulang."
  },
  {
    "question": "Mengapa model data dan state machine dirancang sebelum Blocks lengkap?",
    "options": [
      "Supaya tidak perlu validasi.",
      "Agar semua fitur dibuat acak; tanpa memeriksa data, izin, dan hasil proses.",
      "Agar tidak perlu menguji.",
      "Agar alur dan aturan konsistensi jelas sebelum implementasi."
    ],
    "answer_index": 3,
    "explanation": "Rancangan awal mengurangi perubahan besar akibat aturan data yang belum jelas."
  },
  {
    "question": "Apa yang sebaiknya dilakukan setelah memperbaiki defect?",
    "options": [
      "Menghapus test case.",
      "Menjalankan ulang test terkait dan regression checklist.",
      "Langsung membagikan APK publik; meskipun proses belum selesai.",
      "Mengabaikan hasil aktual."
    ],
    "answer_index": 1,
    "explanation": "Perbaikan perlu diverifikasi dan dipastikan tidak merusak fitur yang sudah lulus."
  }
]
```
**Payload runtime `quiz` (5 soal):**

```json
[
  {
    "question": "Langkah awal capstone adalah…",
    "options": [
      "menentukan masalah/pengguna dan hasil yang ingin dicapai.",
      "menambahkan semua komponen yang tersedia.",
      "membuat APK sebelum desain.",
      "meminta data pribadi pengguna."
    ],
    "answer_index": 0,
    "explanation": "Kebutuhan pengguna menentukan fitur dan struktur yang memang diperlukan."
  },
  {
    "question": "Mengapa fitur lanjutan perlu fallback?",
    "options": [
      "Agar fitur tidak perlu diuji.",
      "Agar aplikasi tetap dapat didemonstrasikan saat perangkat/jaringan tidak tersedia.",
      "Agar semua data menjadi publik.",
      "Agar aplikasi selalu memakai lokasi."
    ],
    "answer_index": 1,
    "explanation": "Fallback menjaga pengalaman tetap bermakna ketika ketergantungan eksternal gagal."
  },
  {
    "question": "Apa bukti yang paling kuat bahwa proyek selesai?",
    "options": [
      "Judul proyek yang menarik.",
      "Banyaknya Screen.",
      "Aplikasi berjalan sesuai kriteria dan test matrix memiliki hasil aktual.",
      "Screenshot Designer saja."
    ],
    "answer_index": 2,
    "explanation": "Hasil harus dibuktikan melalui perilaku aplikasi dan pengujian yang dapat diulang."
  },
  {
    "question": "Mengapa model data dan state machine dirancang sebelum Blocks lengkap?",
    "options": [
      "Supaya tidak perlu validasi.",
      "Agar semua fitur dibuat acak.",
      "Agar tidak perlu menguji.",
      "Agar alur dan aturan konsistensi jelas sebelum implementasi."
    ],
    "answer_index": 3,
    "explanation": "Rancangan awal mengurangi perubahan besar akibat aturan data yang belum jelas."
  },
  {
    "question": "Apa yang sebaiknya dilakukan setelah memperbaiki defect?",
    "options": [
      "Menghapus test case.",
      "Menjalankan ulang test terkait dan regression checklist.",
      "Langsung membagikan APK publik.",
      "Mengabaikan hasil aktual."
    ],
    "answer_index": 1,
    "explanation": "Perbaikan perlu diverifikasi dan dipastikan tidak merusak fitur yang sudah lulus."
  }
]
```
---
## Kunci dan audit batch
Kunci formal Quiz: **A=5, B=5, C=5, D=5** (20 soal). Setiap soal memiliki empat opsi, satu jawaban benar, dan pembahasan.

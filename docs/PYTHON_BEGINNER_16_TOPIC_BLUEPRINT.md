# Python Beginner — Blueprint 16 Topik

**Status:** Python Beginner FINAL untuk kurikulum dan dokumentasi; 16 topik, asesmen, Capstone, dan audit editorial/struktural telah ditutup. Lihat `PYTHON_BEGINNER_STATIC_AUDIT.md`. Intermediate belum diauthor.  
**Tanggal:** 2026-12-26  
**Sasaran:** Kelas 4–6 SD.  
**Prasyarat:** Mampu membaca instruksi sederhana, menggunakan keyboard, dan melakukan operasi hitung dasar. Tidak perlu pengalaman pemrograman.  
**Baseline teknis materi:** Python 3.12 atau lebih baru; contoh Beginner menggunakan sintaks yang kompatibel dengan Python 3.12 dan standard library saja (tanpa instalasi package eksternal).  
**Ruang lingkup:** Kurikulum dan materi. Bukan editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, atau integrasi eksekusi kode Bits2Bytes.

## 2A. Standar tampilan kode Python

Python adalah bahasa pemrograman berbasis teks. Semua materi Beginner, Intermediate, dan Advance harus mempertahankan bentuk kode sebagai teks Python biasa, bukan balok visual seperti Scratch.

- Tampilkan kode dalam blok teks `python` yang dapat disalin dan dijalankan.
- Jangan menerapkan warna kategori balok Scratch pada setiap baris, kata kunci, variabel, atau fungsi.
- Pisahkan label penjelas (misalnya **Contoh Program**, **Output**, atau **Hasil**) dari kode; label bukan bagian kode.
- Pisahkan kode dan hasil terminal ke blok berbeda: `python` untuk kode, `text` untuk output.
- Pertahankan sintaks Python asli, indentasi, dan tanda baca. Jangan menyulap kode menjadi pseudocode atau balok visual.
- Gunakan penjelasan baris demi baris di luar blok kode bila diperlukan; jangan menyisipkan label non-kode ke dalam program.


## 1. Profil lulusan

Setelah menyelesaikan modul, peserta diharapkan mampu:
1. Membaca dan menjelaskan program Python pendek.
2. Menampilkan informasi, menerima input, dan menyimpan nilai dalam variabel.
3. Menggunakan tipe data dasar dan konversi sederhana.
4. Membuat perhitungan serta ekspresi perbandingan/logika.
5. Menulis percabangan dan perulangan sederhana.
6. Mengolah teks dan kumpulan data sederhana dengan string dan list.
7. Membuat serta memanggil fungsi sederhana.
8. Menelusuri kesalahan umum, menguji beberapa skenario, dan memperbaiki program.
9. Merancang program berbasis teks dengan input, proses, output, dan alur yang jelas.

## 2. Batas cakupan Beginner

**Termasuk:** `print()`, komentar, literal, `int`, `float`, `str`, `bool`, variabel, `input()`, konversi tipe, operator aritmetika/perbandingan/logika, `if/elif/else`, `while`, `for`, `range()`, `break` dan `continue` secara sederhana, string, list, fungsi dengan parameter dan `return` sederhana, membaca pesan error dasar, pengujian input-output.

**Tidak menjadi target penguasaan:** OOP, class, inheritance, recursion, comprehension kompleks, lambda, decorator, generator, iterator khusus, type hints formal, file/database, API, async, package pihak ketiga, GUI, web framework, machine learning, dan algoritma kompleks. Materi tersebut ditunda ke tingkat berikutnya bila relevan.

## 3. Peta 16 topik

| No. | Topik | Kompetensi inti | Proyek/hasil praktik utama |
|---:|---|---|---|
| 1 | Kenalan dengan Python: Program Pertamaku | Memahami program sebagai instruksi berurutan; memakai `print()` dan komentar; membaca output sederhana. | Kartu perkenalan berbasis teks. |
| 2 | Mengenal Nilai dan Tipe Data | Membedakan teks, bilangan bulat, desimal, dan nilai benar/salah; mengenali tipe nilai sederhana. | Papan informasi profil dengan beberapa jenis nilai. |
| 3 | Variabel: Menyimpan Informasi | Membuat, memberi nama, dan memperbarui variabel; memahami assignment dan penggunaan nilai. | Kartu profil yang dapat diperbarui. |
| 4 | Input dan Output: Program Bisa Bertanya | Mengambil jawaban dengan `input()`, menampilkan respons, dan mengubah input menjadi angka saat diperlukan. | Formulir tanya-jawab sederhana. |
| 5 | Berhitung dengan Python | Menggunakan tambah, kurang, kali, bagi, pembagian bulat, sisa bagi, dan urutan operasi. | Kalkulator kebutuhan atau uang saku. |
| 6 | Membandingkan Nilai dan Logika | Menggunakan operator perbandingan dan `and`, `or`, `not` dalam ekspresi sederhana. | Pemeriksa syarat permainan. |
| 7 | Membuat Keputusan dengan if | Memakai `if`, `elif`, dan `else`; memahami kondisi dan cabang yang dipilih. | Penentu kategori nilai atau level permainan. |
| 8 | Keputusan Bertingkat dan Input Aman | Menggabungkan kondisi secara terbatas; memvalidasi rentang input sederhana; memberi pesan yang ramah saat input tidak sesuai. | Pemeriksa tiket/usia atau pilihan menu tervalidasi. |
| 9 | Perulangan while: Ulangi Sampai Selesai | Mengulang selama kondisi benar; memperbarui kondisi agar loop berhenti. | Permainan tebak angka dengan batas percobaan sederhana. |
| 10 | Perulangan for dan range | Mengulang sejumlah langkah; memahami nilai awal/akhir pada `range()`. | Generator tabel perkalian atau daftar hitung. |
| 11 | Mengendalikan dan Menelusuri Perulangan | Menggunakan `break` dan `continue` secara sederhana; menelusuri perubahan nilai tiap putaran. | Simulasi pengumpulan poin dengan aturan berhenti. |
| 12 | Mengolah Teks dengan String | Menggabungkan teks, mengambil panjang, mengakses karakter, mengubah huruf, dan memeriksa potongan teks sederhana. | Pembuat username atau pesan personal. |
| 13 | Menyimpan Banyak Data dengan List | Membuat list, membaca indeks, menambah/mengubah/menghapus item, dan menelusuri isi list. | Daftar belanja atau daftar tugas sederhana. |
| 14 | Fungsi: Membuat Bagian Program yang Bisa Dipakai Lagi | Mendefinisikan dan memanggil fungsi; memakai parameter dan `return` sederhana; membedakan input fungsi dan outputnya. | Kumpulan fungsi untuk menghitung dan menampilkan informasi. |
| 15 | Berpikir Sistematis: Uji dan Perbaiki Program | Memecah masalah menjadi langkah; membaca traceback sederhana; membedakan kesalahan sintaks dan logika; menguji kasus normal dan batas. | Misi memperbaiki program yang sengaja memiliki beberapa bug pemula. |
| 16 | Capstone: Aplikasi Teks Interaktif | Menggabungkan variabel, input, kondisi, loop, string/list, dan fungsi dalam satu solusi terstruktur. | Aplikasi teks pilihan peserta: pengelola tugas, kuis mini, atau pencatat poin. |

## 4. Alur prasyarat dan progresi

- Topik 1–3 membangun model mental: instruksi, nilai, dan penyimpanan nilai.
- Topik 4–5 menghubungkan input dengan proses perhitungan.
- Topik 6–8 mengajarkan program mengambil keputusan dan menjaga input sederhana.
- Topik 9–11 membangun pengulangan yang terkontrol dan dapat ditelusuri.
- Topik 12–13 memperkenalkan pengolahan teks dan kumpulan data.
- Topik 14 mengajarkan pemecahan program menjadi bagian yang dapat digunakan kembali.
- Topik 15 melatih pengujian dan debugging sebelum capstone.
- Topik 16 mengintegrasikan kompetensi tanpa memperkenalkan konsep lanjutan yang belum diajarkan.

Topik sebelumnya menjadi prasyarat bertahap. Topik 16 boleh mengulang konsep untuk integrasi. Materi boleh memberi pratinjau kecil atas konsep yang akan diajarkan pada topik berikutnya, selama saat pertama digunakan ada penjelasan singkat, konkret, dan ramah anak. Pratinjau tidak boleh menjadi prasyarat tersembunyi, menggantikan pelajaran utama, atau memperluas target penguasaan Beginner. OOP, file, API, dan package eksternal tetap tidak boleh menjadi syarat keberhasilan capstone.

## 5. Desain praktik dan proyek

Setiap topik akan memiliki satu proyek utama yang:
- Dapat dibuat menggunakan konsep yang sudah diperkenalkan sampai topik tersebut.
- Memiliki satu tujuan yang dapat dijelaskan anak.
- Menggunakan input-output teks.
- Menyertakan contoh input dan output yang konsisten dengan kode.
- Menyediakan minimal skenario uji normal dan satu skenario batas/kesalahan yang sesuai topik.
- Tidak membutuhkan akun, koneksi internet, data pribadi, API key, atau instalasi package.

Bonus Mission bersifat opsional dan memperluas proyek tanpa menjadi prasyarat topik berikutnya. Proyek tidak boleh bergantung pada editor khusus Bits2Bytes.

## 6. Format setiap topik

Gunakan standar repository:
- 12 learning nodes dengan adaptasi Python pada `docs/PYTHON_CURRICULUM_STANDARD_AUDIT.md`.
- Project Brief tepat empat field: `title`, `description`, `instructions`, `referenceUrl`.
- Satu proyek utama dan satu Bonus Mission opsional.
- Satu Cek Pemahaman A/B.
- Refleksi setelah Cek Pemahaman.
- Lima Formal Quiz empat opsi.
- Proyek dan kode lengkap/tahapan yang dapat dirakit.
- Contoh input-output, test cases, kriteria keberhasilan, kesalahan umum, dan debugging.

## 7. Prinsip penulisan untuk kelas 4–6 SD

- Gunakan kalimat pendek dan satu gagasan baru dalam satu langkah.
- Kenalkan istilah teknis dengan arti sehari-hari dan contoh langsung.
- Gunakan tema dekat dengan anak: permainan, hobi, hewan, sekolah, koleksi, dan aktivitas harian.
- Hindari contoh yang mengumpulkan nama lengkap, alamat, nomor telepon, lokasi, password, atau data sensitif anak.
- Jangan menyuruh anak menginstal software atau mengatur terminal sebagai bagian dari kompetensi kurikulum.
- Berikan kode yang ringkas dan output yang dapat dibandingkan.
- Jelaskan pesan error sebagai petunjuk, bukan hukuman.
- Jangan menyamakan kemampuan mengetik cepat dengan pemahaman pemrograman.



## 7A. Pratinjau konsep dari topik mendatang

- Konsep yang dijadwalkan pada topik berikutnya boleh muncul lebih awal sebagai pemanasan singkat.
- Beri penjelasan satu atau dua kalimat yang konkret saat konsep pertama kali digunakan.
- Jangan mengandalkan konsep pratinjau sebagai syarat keberhasilan tugas utama.
- Pembahasan lengkap tetap berada pada topik yang dijadwalkan.
- Keputusan ini berlaku untuk penulisan materi berikutnya; tidak memerintahkan revisi retroaktif terhadap topik yang telah selesai.

## 8. Standar kode dan validasi

- Baseline sintaks: Python 3.12+.
- Beginner hanya memakai built-in dan standard library yang sudah dijelaskan; sebisa mungkin tanpa import.
- Setiap code listing harus lengkap dalam konteksnya, berindentasi konsisten, dan memiliki output yang benar bila deterministik.
- Untuk input interaktif, berikan contoh sesi input/output.
- Uji nilai batas yang relevan: nol, angka negatif jika diperbolehkan, string kosong, pilihan tidak dikenal, list kosong, dan kondisi loop berhenti.
- Audit statis dan eksekusi interpreter dicatat terpisah. Jangan memberi status runtime PASS tanpa bukti eksekusi.

## 9. Standar asesmen

Untuk satu modul penuh:
- 16 topik × 12 nodes = 192 learning nodes.
- 16 Project Brief, 16 proyek utama, 16 Bonus Mission, 16 Cek Pemahaman, 16 refleksi.
- 16 × 5 = 80 Formal Quiz.
- 20 Final Boss.
- Kunci Formal Quiz A/B/C/D masing-masing 20; Final Boss masing-masing 5.
- Jawaban benar tidak boleh konsisten menjadi opsi terpanjang.
- Setiap soal memiliki satu jawaban benar dan penjelasan pedagogis.

## 10. Batas dan status

Blueprint ini tidak membuat atau mengubah:
- Source aplikasi, editor, IDE, terminal produk, interpreter/runtime Bits2Bytes, sandbox, atau code execution.
- Database/Supabase, Auth/MPIN, module/topic IDs, seed, migration, enrollment, assignment, publication, atau student access.
- CI/CD, Vercel, infrastruktur, deployment, atau merge.

**Status saat blueprint pertama diselesaikan (historis, sudah disupersede):** struktur 16 topik dan peta kompetensi telah dirancang, sedangkan materi dan pengujian belum dibuat. Status terkini: Python Beginner 16/16 topik dan Final Boss telah selesai, seluruh 100 soal telah ditinjau, Capstone telah diperiksa, dan validasi struktural/runtime lulus. Python Beginner FINAL; tahap berikutnya Python Intermediate. Lihat `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.

# Python Advance — Blueprint 16 Topik

**Status:** Perancangan blueprint awal; authoring dan audit materi belum dimulai.
**Tanggal:** 2026-12-26
**Sasaran:** SMA.
**Prasyarat:** Menyelesaikan Python Intermediate atau memiliki kemampuan setara: fungsi terstruktur, modul, exception, file teks, JSON/CSV, struktur data, OOP dasar, dan pengujian sederhana.
**Baseline:** Python 3.12+; standard library saja. Tidak membutuhkan akun, API key, layanan internet, package pihak ketiga, atau server.
**Ruang lingkup:** Kurikulum dan materi. Bukan editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, integrasi, database, atau layanan eksekusi kode Bits2Bytes.

## 1. Profil lulusan

Setelah menyelesaikan Python Advance, siswa diharapkan mampu:
1. Merancang program yang modular, teruji, dan mudah dipelihara.
2. Menggunakan type hints, dataclass, dan kontrak fungsi untuk memperjelas struktur program.
3. Memanfaatkan comprehension, iterator, generator, dan lazy evaluation secara tepat.
4. Memahami decorator dan context manager serta menerapkannya pada kebutuhan sederhana.
5. Memilih algoritma dan struktur data dengan mempertimbangkan kompleksitas waktu/ruang.
6. Mengolah teks terstruktur dengan regular expression dan memproses file/folder secara aman.
7. Menulis pengujian lebih sistematis, termasuk mock sederhana dan pengujian properti berbatas.
8. Memahami concurrency dasar dan memilih pendekatan yang sesuai tanpa mengasumsikan peningkatan kecepatan otomatis.
9. Mengembangkan aplikasi CLI lokal yang modular, tervalidasi, terdokumentasi, dan memiliki pengujian.

## 2. Batas cakupan

**Termasuk:** type hints dasar hingga generics sederhana yang kompatibel Python 3.12; dataclass; comprehension; iterator dan generator; yield/from; decorator; context manager; recursion dengan batas; analisis kompleksitas Big-O intuitif; pencarian dan pengurutan; stack/queue; heapq; regular expression; pathlib dan pemrosesan batch file; logging; unittest lanjutan dan mock; profiling sederhana dengan timeit/cProfile; concurrency dasar dengan threading/concurrent.futures untuk tugas I/O simulatif; asyncio konseptual dan tugas lokal; arsitektur CLI; konfigurasi dan validasi; refactoring dan dokumentasi.

**Tidak menjadi target penguasaan:** eksploitasi keamanan, malware, scraping agresif, bypass autentikasi, reverse engineering, deployment server, API berbayar, database server, GUI framework, machine learning/deep learning, distributed systems, metaclass, descriptor kompleks, C extension, multiprocessing intensif, dan optimasi prematur. Topik sensitif keamanan hanya dibahas sebagai praktik defensif dan etis.

## 3. Peta 16 topik

| No. | Topik | Kompetensi inti | Proyek utama |
|---:|---|---|---|
| 1 | Merancang Program Modular dan Kontrak Fungsi | Memisahkan tanggung jawab, merancang antarmuka fungsi, validasi input, dan alur data. | Sistem Registrasi Kegiatan Modular |
| 2 | Type Hints dan Dataclass | Menambahkan anotasi tipe, Optional/Union modern, koleksi bertipe, dan dataclass. | Katalog Aset Terstruktur |
| 3 | Comprehension dan Transformasi Data | Memakai list/dict/set comprehension, nested comprehension terbatas, dan ekspresi generator. | Penganalisis Data Nilai |
| 4 | Iterator dan Generator | Memahami iter(), next(), StopIteration, yield, yield from, serta pemrosesan lazy. | Pembaca Log Bertahap |
| 5 | Decorator untuk Perilaku yang Dapat Digunakan Ulang | Membuat decorator sederhana, functools.wraps, parameter decorator, dan pembungkus fungsi. | Pencatat Durasi Fungsi |
| 6 | Context Manager dan Pengelolaan Sumber Daya | Memakai with, contextlib, dan membuat context manager sederhana. | Pengelola Sesi Berkas |
| 7 | Rekursi dan Pemecahan Masalah | Menentukan base case, recursive case, batas kedalaman, dan membandingkan solusi iteratif. | Penjelajah Struktur Folder Simulasi |
| 8 | Kompleksitas Algoritma dan Struktur Data | Memahami Big-O intuitif, trade-off list/set/dict, stack, queue, dan heap. | Pengatur Prioritas Tugas |
| 9 | Pencarian dan Pengurutan Data | Menerapkan linear/binary search, key function, dan memahami kapan data harus terurut. | Mesin Pencari Koleksi Buku |
| 10 | Regular Expression untuk Validasi dan Ekstraksi | Menggunakan re, raw string, grup, pencarian, substitusi, dan batas validasi. | Penganalisis Catatan Terstruktur |
| 11 | Pemrosesan File dan Folder secara Aman | Memakai pathlib, glob, metadata, penamaan aman, dan operasi batch pada direktori latihan. | Pengatur Arsip Digital Lokal |
| 12 | Logging dan Diagnostik Program | Mengatur logger, level, format, exception logging, dan membedakan log dari print. | Monitor Proses Data |
| 13 | Pengujian Lanjutan dan Mock | Menggunakan unittest, setUp, subTest, mock, pengujian batas, dan isolasi dependensi. | Laboratorium Pengujian Aplikasi |
| 14 | Mengukur Kinerja dan Refactoring | Menggunakan timeit/cProfile, membaca hasil, menghindari optimasi prematur, dan menjaga perilaku. | Optimasi Pengolah Data |
| 15 | Concurrency: Threading dan Asyncio Dasar | Memahami I/O-bound, race condition, thread-safe sharing, futures, dan async/await secara terbatas. | Pengumpul Hasil Tugas Simulasi |
| 16 | Capstone: Aplikasi Pengelola Data Terintegrasi | Menggabungkan arsitektur modular, dataclass, generator, file, logging, pengujian, dan CLI. | Aplikasi Manajemen Proyek Lokal |

## 4. Adaptasi 12 learning nodes

Setiap topik memakai urutan baku Python:
1. Misi Proyek
2. Kenali Konsep
3. Kenali Sintaks
4. Baca dan Telusuri Kode
5. Rancang Solusi
6. Praktik 1
7. Praktik 2
8. Praktik 3
9. Rangkai Program Lengkap
10. Uji Program
11. Debugging
12. Rangkuman dan Siap Kirim

Node pembelajaran bukan workflow stage aplikasi. Materi tetap kompatibel dengan lesson engine yang sudah ada; tidak menambahkan stage atau fitur runtime.

## 5. Standar konten per topik

- Satu Project Brief dengan tepat empat field: `title`, `description`, `instructions`, `referenceUrl`.
- Satu proyek utama yang dapat dijalankan secara lokal.
- Satu Bonus Mission opsional.
- Satu Cek Pemahaman dengan tepat dua opsi A/B, satu kunci, dan feedback beralasan.
- Satu Refleksi setelah Cek Pemahaman, dengan tiga prompt standar:
  1. Apa hal baru yang kamu pelajari hari ini?
  2. Bagian mana yang paling kamu suka?
  3. Bagian mana yang masih terasa sulit?
- Lima Formal Quiz per topik, empat opsi A/B/C/D, satu kunci, dan penjelasan.
- Kode berupa teks Python biasa. Pisahkan kode dari output dan label penjelas.
- Gunakan data fiktif; jangan meminta identitas, kata sandi, token, API key, atau rahasia siswa.
- Setiap proyek harus memiliki skenario uji normal, batas, dan input tidak valid yang relevan.
- Kode harus kompatibel dengan Python 3.12+ dan tidak memerlukan paket eksternal.

## 6. Rencana asesmen

- 16 topik × 5 Formal Quiz = 80 soal.
- Distribusi kunci Formal Quiz global: A/B/C/D = 20/20/20/20.
- Final Boss: 20 soal integratif dengan distribusi A/B/C/D = 5/5/5/5.
- Kunci benar tidak boleh secara sistematis menjadi opsi terpanjang.
- Penjelasan mengajarkan alasan dan konsep, bukan hanya menyatakan benar/salah.
- Formal Quiz menguji konsep topik terkait; Final Boss menguji transfer lintas topik.

## 7. Batas teknis dan etika

- Semua contoh harus berjalan dengan Python 3.12+ dan standard library.
- Contoh concurrency memakai pekerjaan simulasi lokal; tidak mengirim request ke layanan luar.
- Contoh pemrosesan file hanya bekerja pada folder latihan yang ditentukan; jangan menghapus atau mengubah file di luar folder tersebut.
- Regex untuk validasi tidak boleh diklaim sebagai pengganti validasi bisnis menyeluruh.
- Logging tidak boleh mencatat password, token, atau data pribadi.
- Threading/asyncio dijelaskan dengan batas dan trade-off; tidak menjanjikan semua tugas menjadi lebih cepat.
- Pengujian mock tidak boleh dianggap bukti bahwa integrasi eksternal sungguhan bekerja.

## 8. QA dan status

Audit dipisah menjadi:
1. Editorial dan kesesuaian jenjang SMA.
2. Struktur/payload: 16 topik, 192 nodes, brief, proyek, bonus, cek, refleksi, 80 quiz, 20 Final Boss.
3. Semantik asesmen: kunci dan penjelasan.
4. Static code: sintaks dan import.
5. Runtime: versi Python, skenario, hasil, dan keterbatasan.

Status blueprint ini **DRAFT**. Tidak ada klaim authoring selesai sebelum seluruh batch, Final Boss, dan audit ditutup. Tidak ada pembuatan module/topic ID, data runtime, aktivasi, publikasi, penugasan, integrasi, CI/CD, deployment, atau merge.

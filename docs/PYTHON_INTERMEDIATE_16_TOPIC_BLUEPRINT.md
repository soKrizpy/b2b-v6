# Python Intermediate — Blueprint 16 Topik

**Status:** Authoring 16/16 topik selesai; audit editorial/struktur/semantik lulus; runtime 128/128 blok lulus pada Python 3.13.5; review manual contoh kode/output selesai, tetapi rekonsiliasi menyeluruh setiap blok Output belum dilakukan. Modul tetap DRAFT menunggu verifikasi Python 3.12.
**Tanggal:** 2026-12-26
**Sasaran:** SMP kelas 7–9.
**Prasyarat:** Menyelesaikan Python Beginner atau menunjukkan kemampuan setara: variabel, tipe data dasar, input/output, operator, kondisi, perulangan, string, list, fungsi dasar, dan debugging pemula.
**Baseline:** Python 3.12+; standard library saja. Tidak membutuhkan package pihak ketiga, akun, koneksi internet, API key, atau layanan eksternal.
**Ruang lingkup:** Kurikulum dan materi. Bukan editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, integrasi, database, atau layanan eksekusi kode Bits2Bytes.

## 1. Profil lulusan

Setelah menyelesaikan Python Intermediate, siswa diharapkan mampu:
1. Memecah masalah yang lebih besar menjadi langkah dan struktur data yang tepat.
2. Memilih tuple, set, dictionary, dan struktur data bersarang sesuai kebutuhan.
3. Menulis fungsi yang lebih terstruktur dengan parameter default/keyword dan nilai balik yang jelas.
4. Membagi program menjadi modul yang dapat digunakan kembali.
5. Menangani kesalahan input, operasi, dan file secara terencana.
6. Membaca dan menulis file teks serta data terstruktur JSON/CSV.
7. Memahami class, object, atribut, method, dan hubungan sederhana ant objek.
8. Menguji, menelusuri, dan merapikan program secara sistematis.
9. Membuat aplikasi teks yang mengelola data secara konsisten dan menyimpan data lokal.

## 2. Batas cakupan

**Termasuk:** algoritma dan dekomposisi masalah; f-string dan pemrosesan string lanjutan; tuple dan unpacking; set dan operasi himpunan; dictionary; list/dictionary bersarang; fungsi dengan default dan keyword arguments; scope sederhana; modul dan import; exception handling (try, except, else, finally, raise terbatas); file teks dengan with dan pathlib; JSON; CSV; OOP dasar (class, object, __init__, atribut, method, komposisi); unit testing dasar dengan unittest; refactoring dan pengujian batas.

**Belum menjadi target penguasaan:** inheritance kompleks, polymorphism mendalam, decorator, generator, async, concurrency, metaclass, ORM, database server, API/web framework, GUI, machine learning, deployment, autentikasi, enkripsi produksi, dan package pihak ketiga. Topik tersebut dapat dipertimbangkan untuk Advance bila relevan.

## 3. Peta 16 topik

| No. | Topik | Kompetensi inti | Proyek utama |
|---:|---|---|---|
| 1 | Merancang Algoritma dan Memecah Masalah | Menentukan input, proses, output; membuat pseudocode; menelusuri langkah dan kasus batas. | Perencana Turnamen Mini |
| 2 | Mengolah Teks dan Membuat Format Dinamis | Menggunakan f-string, split(), join(), replace(), startswith(), dan endswith() sesuai kebutuhan. | Pembuat Kartu Acara |
| 3 | Tuple: Data Berurutan yang Tetap | Membuat tuple, mengakses item, unpacking, dan memahami kapan data tidak perlu diubah. | Peta Koordinat Jelajah |
| 4 | Set: Mengelola Data Unik | Menghapus duplikasi dan memakai union, intersection, difference, serta membership. | Pencocok Minat Klub |
| 5 | Dictionary: Data dengan Pasangan Kunci dan Nilai | Membuat, membaca, memperbarui, menghapus, dan menelusuri key-value. | Katalog Peralatan |
| 6 | Struktur Data Bersarang | Mengelola list of dictionaries, menelusuri record, mencari, dan memperbarui data. | Papan Skor Liga Mini |
| 7 | Fungsi Lebih Fleksibel dan Terstruktur | Memakai default arguments, keyword arguments, return yang konsisten, dan scope sederhana. | Kalkulator Biaya Kegiatan |
| 8 | Memecah Program Menjadi Modul | Menggunakan import, membuat modul sendiri, dan memisahkan logika dari antarmuka teks. | Aplikasi Agenda Modular |
| 9 | Menangani Kesalahan dengan Exception | Memakai try/except/else/finally secara tepat, menangani exception spesifik, dan menaikkan ValueError terbatas untuk input tidak valid. | Pemeriksa Data Pendaftaran |
| 10 | Membaca dan Menulis File Teks | Menggunakan with open(), encoding UTF-8, dan pathlib untuk file lokal. | Arsip Catatan Klub |
| 11 | Menyimpan Data Terstruktur dengan JSON | Mengubah list/dictionary ke JSON dan membacanya kembali; memeriksa bentuk data dasar. | Penyimpan Konfigurasi Permainan |
| 12 | Mengolah Data CSV | Membaca/menulis tabel dengan csv.reader, DictReader, writer, atau DictWriter. | Rekap Hasil Kuis |
| 13 | OOP Dasar: Class dan Object | Membuat class, instance, __init__, dan atribut untuk mewakili objek. | Kartu Karakter Permainan |
| 14 | Method dan Hubungan Antarobjek | Menulis instance method, mengelola state, dan memakai komposisi sederhana tanpa inheritance kompleks. | Inventaris Peralatan Klub |
| 15 | Pengujian, Debugging, dan Refactoring | Menulis test sederhana dengan unittest, menguji batas, membaca kegagalan, dan merapikan kode tanpa mengubah perilaku. | Laboratorium Uji Program |
| 16 | Capstone: Pengelola Perpustakaan Mini | Mengintegrasikan struktur data, fungsi/modul, exception, file JSON, OOP, dan pengujian. | Aplikasi teks katalog dan peminjaman buku fiktif. |

## 4. Alur prasyarat dan progresi

- Topik 1–2 memperkuat cara merancang solusi dan mengolah teks yang akan dipakai pada proyek lebih besar.
- Topik 3–6 memperluas pilihan struktur data dari list menjadi tuple, set, dictionary, dan record bersarang.
- Topik 7–8 mengembangkan fungsi Beginner menjadi program modular yang lebih mudah dirawat.
- Topik 9–12 membangun ketahanan program dan persistensi data lokal melalui exception, file teks, JSON, dan CSV.
- Topik 13–14 memperkenalkan pemodelan objek dan hubungan antarobjek.
- Topik 15 mengajarkan pengujian otomatis dasar dan refactoring sebelum proyek integratif.
- Topik 16 menggabungkan kompetensi yang telah diajarkan; tidak boleh bergantung pada fitur Advance.

Konsep dari topik mendatang boleh diperkenalkan sebagai pratinjau kecil bila disertai penjelasan singkat, konkret, dan ramah siswa saat pertama digunakan. Pratinjau tidak boleh menjadi prasyarat tersembunyi atau menggantikan pengajaran penuh pada topik yang dijadwalkan.

## 5. Format setiap topik

Setiap topik mengikuti kontrak kurikulum Bits2Bytes:
- 12 learning nodes dengan urutan adaptasi Python: Misi Proyek; Kenali Konsep; Kenali Sintaks; Baca dan Telusuri Kode; Rancang Solusi; Praktik 1; Praktik 2; Praktik 3; Rangkai Program Lengkap; Uji Program; Debugging; Rangkuman dan Siap Kirim.
- Project Brief tepat empat field: title, description, instructions, referenceUrl.
- Satu proyek utama yang runnable dan satu Bonus Mission opsional.
- Satu Cek Pemahaman A/B dengan satu jawaban benar dan feedback benar/salah.
- Satu Refleksi setelah Cek Pemahaman dengan tiga prompt standar.
- Lima Formal Quiz per topik, masing-masing empat opsi, satu jawaban benar, dan penjelasan.
- Satu Final Boss 20 soal untuk keseluruhan modul.

## 6. Standar penulisan dan proyek untuk SMP

- Gunakan bahasa Indonesia yang jelas, hangat, dan menghargai kemampuan remaja; tidak kekanak-kanakan dan tidak terlalu akademis.
- Jelaskan istilah teknis dalam bahasa sederhana saat pertama digunakan.
- Praktik dan pemecahan masalah lebih dominan daripada uraian teori panjang.
- Setiap node praktik memiliki satu tujuan utama, langkah bernomor, dan hasil yang dapat diamati.
- Gunakan konteks dekat dengan siswa SMP: klub, turnamen, koleksi, perpustakaan, kegiatan sekolah fiktif, dan simulasi data.
- Gunakan data fiktif. Jangan meminta nama lengkap, alamat, nomor telepon, lokasi, kredensial, password, token, atau informasi pribadi siswa.
- File latihan harus berada pada folder proyek lokal yang dibuat khusus; jangan menyuruh siswa mengubah atau menghapus file pribadi.
- Tangani file hilang, data rusak, input kosong, format salah, dan pilihan tidak dikenal dengan pesan yang membantu.
- Tidak ada ketergantungan pada internet, akun, API, atau package pihak ketiga.
- Setiap proyek memuat contoh input/output atau sesi penggunaan, skenario uji normal dan batas, kriteria keberhasilan, dan troubleshooting.

## 7. Standar kode Python

Python tetap bahasa pemrograman berbasis teks, bukan Scratch blocks.
- Gunakan blok python biasa yang dapat disalin dan dijalankan.
- Jangan memberi warna kategori pada keyword, variabel, fungsi, atau baris kode seperti balok Scratch.
- Pisahkan label seperti Contoh Program, Output, dan Hasil dari blok kode.
- Pisahkan source code dan output terminal.
- Pertahankan sintaks Python asli, indentasi, dan tanda baca.
- Contoh menggunakan Python 3.12+ dan standard library saja.
- Kode proyek harus runnable pada lingkungan Python terpisah; jangan mengasumsikan adanya editor/runtime Bits2Bytes.

## 8. Standar asesmen dan QA

- Formal Quiz 80 soal: kunci A/B/C/D masing-masing tepat 20. Gunakan rotasi posisi kunci per topik agar seimbang: Topik 1 A-B-C-D-A; Topik 2 B-C-D-A-B; Topik 3 C-D-A-B-C; Topik 4 D-A-B-C-D; ulangi pola setiap empat topik.
- Final Boss 20 soal: kunci A/B/C/D masing-masing tepat 5.
- Jawaban benar tidak boleh konsisten menjadi opsi terpanjang atau memiliki petunjuk gaya.
- Distraktor harus masuk akal tetapi tidak ambigu atau menjadi jawaban benar kedua.
- Audit empat lapis: editorial, struktural/payload, teknis statis, dan runtime.
- Catat versi interpreter dan bukti pengujian. Jangan mengklaim runtime PASS bila belum benar-benar dijalankan.
- Static review tidak membuktikan semua jalur runtime. Kasus yang belum dijalankan harus diberi status Belum diuji.

## 9. Batas otorisasi

Pekerjaan ini hanya kurikulum, materi, contoh kode, proyek, asesmen, audit, dan dokumentasi. Tidak termasuk editor/IDE/terminal produk, Python runtime/interpreter aplikasi, sandbox, layanan eksekusi kode, source aplikasi, integrasi fitur, database/Supabase, schema/migration/seed, module/topic IDs, enrollment, assignment, progress, assessment runtime writes, Auth/MPIN, secrets/environment, CI/CD, Vercel, infrastruktur, deployment, merge, atau student release.

Python Beginner dinyatakan FINAL pada 2026-12-26. Python Intermediate adalah tahap aktif; Batch 01–04 (Topik 01–08) telah ditulis sebagai draft. Python Advance menunggu Intermediate selesai.

## 12. Status authoring diperbarui — Batch 05 (2026-12-26)

- Batch 01: Topik 01–02; Batch 02: Topik 03–04; Batch 03: Topik 05–06; Batch 04: Topik 07–08; Batch 05: Topik 09–10.
- Progress authoring: 10/16 topik (62,5%). Batch 05 memiliki hitung struktur awal 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek A/B, dua Refleksi, dan 10 Formal Quiz.
- Proyek utama Batch 05 diuji pada Python 3.13.5 dengan enam skenario Topik 09 dan empat skenario Topik 10. Audit runtime seluruh snippet belum dilakukan.
- Batch 05 masih draft; audit editorial dan teknis menyeluruh masih terbuka.
- Batch 06 berikutnya: Topik 11–12, Menyimpan Data Terstruktur dengan JSON dan Mengolah Data CSV.
- Python Advance tetap menunggu Python Intermediate selesai.


## 13. Status authoring diperbarui — Batch 06 (2026-12-26)

- Batch 06: Topik 11–12, Menyimpan Data Terstruktur dengan JSON dan Mengolah Data CSV.
- Progress authoring: 12/16 topik (75%). Struktur batch: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Kunci Formal Quiz: Topik 11 A-B-C-D-A; Topik 12 B-C-D-A-B.
- Runtime Python 3.13.5: proyek JSON diuji dengan empat skenario; proyek CSV diuji dengan tujuh skenario. Pengujian terbatas pada skenario yang disebut, bukan seluruh snippet dan jalur.
- Batch 06 masih draft; audit editorial dan teknis menyeluruh modul Intermediate tetap terbuka.
- Batch 07 berikutnya: Topik 13–14, OOP Dasar: Class dan Object; Method dan Hubungan Antarobjek.
- Python Advance tetap menunggu Python Intermediate selesai.


## 14. Status authoring diperbarui — Batch 07 (2026-12-26)

- Batch 07: Topik 13–14, OOP Dasar: Class dan Object; Method dan Hubungan Antarobjek.
- Progress authoring: 14/16 topik (87,5%). Struktur batch: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Kunci Formal Quiz: Topik 13 A-B-C-D-A; Topik 14 B-C-D-A-B.
- Runtime Python 3.13.5: kedua proyek utama dijalankan; validasi object/attribute Topik 13 dan relasi object, validasi tipe, energi, serta daftar anggota Topik 14 diperiksa. Hanya skenario yang disebut yang diuji.
- Batch 07 masih draft; audit editorial dan teknis menyeluruh modul Intermediate tetap terbuka.
- Batch 08 berikutnya: Topik 15–16 sesuai blueprint, kemudian audit akhir dan Final Boss.
- Python Advance tetap menunggu Python Intermediate final.


## 15. Status authoring diperbarui — Batch 08 (2026-12-26)

- Batch 08: Topik 15 Pengujian, Debugging, dan Refactoring; Topik 16 Capstone: Pengelola Perpustakaan Mini.
- Authoring materi mencapai 16/16 topik (100%). Ini status seluruh materi awal sudah ditulis, bukan status modul FINAL.
- Struktur Batch 08: 24 learning nodes; dua Project Brief empat field; dua proyek utama; dua Bonus Mission; dua Cek Pemahaman A/B; dua Refleksi; 10 Formal Quiz.
- Rotasi kunci: Topik 15 C-D-A-B-C; Topik 16 D-A-B-C-D.
- Runtime Python 3.13.5: delapan unit test proyek Topik 15 lulus. Capstone diuji pada skenario terpilih: katalog kosong, penambahan dua buku, ID duplikat, peminjaman dan penolakan peminjaman ulang, pengembalian, simpan/muat ulang, serta JSON rusak.
- Catatan runtime pada tahap authoring ini telah diperbarui oleh Bagian 17: seluruh 128 blok telah dieksekusi pada Python 3.13.5. Review manual contoh kode/output telah dilakukan, tetapi rekonsiliasi menyeluruh setiap blok Output belum dilakukan. Verifikasi Python 3.12 tetap BLOCKED.
- Python Advance tetap menunggu Python Intermediate dinyatakan FINAL.


## 16. Status audit struktural dan rotasi kunci (2026-12-26)

- Authoring: 16/16 topik (100%).
- Audit struktur PASS: 192 learning nodes; 16 Project Brief empat field; 16 proyek utama; 16 Bonus Mission; 16 Cek Pemahaman A/B; 16 Refleksi tiga prompt; 80 Formal Quiz.
- Rotasi kunci global diperiksa ulang dan dikoreksi pada Batch 04, 06, dan 07. Distribusi akhir: A=20, B=20, C=20, D=20.
- Final Boss 20 soal tersedia; distribusi kunci A/B/C/D masing-masing 5.
- Hasil dan gate yang belum selesai dicatat di `docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md`.
- Catatan status awal ini superseded oleh Bagian 17: audit editorial/semantik, runtime 128/128 telah selesai; rekonsiliasi output menyeluruh dan verifikasi Python 3.12 masih BLOCKED.
- Python Advance tetap ditunda sampai Intermediate FINAL.


## 17. Status audit terkini — 2026-12-26

- Authoring: 16/16 topik (100%); seluruh review editorial dan semantik lulus.
- Struktur dan asesmen: 192 nodes; 16 brief empat field; 16 proyek; 16 bonus; 16 Cek A/B; 16 refleksi; 80 Formal Quiz; Final Boss 20 soal. Distribusi kunci telah diverifikasi.
- Pemeriksaan sintaks AST: 128/128 blok kode Python lulus pada Python 3.13.5.
- Runtime: seluruh 128 blok Python dari Batch 01–08 dieksekusi pada Python 3.13.5 tanpa exception; skenario terpilih pada seluruh 16 proyek utama juga lulus. Contoh kode/output telah ditinjau manual di seluruh batch, tetapi rekonsiliasi menyeluruh setiap blok Output belum dilakukan.
- Baseline tetap Python 3.12+. Runtime Python 3.12 belum diverifikasi langsung; kompatibilitas lintas versi masih terbuka.
- Modul tetap **DRAFT, belum FINAL** karena interpreter Python 3.12 (baseline minimum) tidak tersedia untuk verifikasi langsung. Python Advance tetap ditunda sampai gate tersebut ditutup dengan bukti.


### Pembaruan runtime seluruh Python Intermediate — 2026-12-26

- Seluruh 128 blok kode Python dari Batch 01–08 telah dieksekusi pada Python 3.13.5 tanpa exception. Snippet yang bergantung pada konteks node sebelumnya dijalankan sebagai rangkaian.
- Pengujian file I/O memakai direktori sementara terisolasi. Skenario runtime terpilih pada seluruh 16 proyek utama juga telah diuji.
- Contoh kode/output telah ditinjau manual di seluruh batch, tetapi belum dilakukan rekonsiliasi menyeluruh setiap blok Output. Skenario batas yang tercantum pada tabel uji proyek utama telah diuji.
- Interpreter Python 3.12 tidak tersedia, sehingga verifikasi baseline minimum masih BLOCKED. Jangan menyebut modul FINAL sebelum ada bukti runtime Python 3.12.
- Rincian per batch dan batas interpretasi: docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md.


## Python Intermediate — status audit terbaru (2026-12-26)

- Rekonsiliasi manual sumber-ke-output untuk seluruh delapan batch (Topik 01–16) telah selesai. Output terminal, sesi interaktif, dan isi file hasil program diperiksa terhadap kode; pseudocode, perintah terminal, dan ringkasan test runner dipisahkan dari output program.
- Ditemukan satu ketidaksesuaian transkrip pada capstone Topik 16: menu tidak ditampilkan ulang pada setiap iterasi dan jarak baris belum mencerminkan kode. Transkrip telah diperbaiki pada `docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md` (commit `6388c01fd7237b0b588cd1629e3c9163a996a8b4`).
- Tidak dilakukan automated character-by-character diff dan tidak dicantumkan angka total output yang cocok karena blok teks mencakup beberapa kategori berbeda. Jangan mengklaim semua kombinasi input atau semua jalur runtime telah diuji.
- Runtime terverifikasi: Python 3.13.5; 128/128 blok Python telah dieksekusi tanpa exception dan skenario terpilih pada 16 proyek utama lulus.
- Python 3.12 belum tersedia untuk uji langsung. Pemeriksaan interpreter terpasang melalui uv hanya menemukan Python 3.13.5; Docker juga tidak tersedia pada environment ini. Tidak menggunakan CI/CD untuk menutup keterbatasan tersebut.
- **Status modul tetap DRAFT, belum FINAL.** Gate tersisa: verifikasi kompatibilitas Python 3.12 pada environment yang menyediakan interpreter tersebut. Python Advance belum dimulai.


## Verifikasi statis kompatibilitas Python 3.12 — 2026-12-26

Seluruh delapan dokumen batch diambil ulang dari branch `preview`, lalu 128 fenced Python blocks dipindai untuk fitur sintaks dan API yang diketahui baru tersedia pada Python 3.13. Pemeriksaan mencakup antara lain:
- sintaks default parameter tipe pada generic function/class (PEP 696);
- `copy.replace()`, `compression.zstd`, `dbm.sqlite3`, dan `PythonFinalizationError`;
- `warnings.deprecated`, API typing baru `ReadOnly`/`TypeIs`/`NoDefault`, `math.fma()`, `asyncio.Queue.shutdown()`, `os.reload_environ()`, serta `pathlib.Path.info`.

**Hasil:** tidak ditemukan penggunaan fitur-fitur tersebut pada 128 blok. Import yang terdeteksi adalah modul standard library yang tersedia sebelum atau pada Python 3.12 (`csv`, `json`, `math`, `pathlib`, `random`, `unittest`) serta modul lokal yang dibuat dalam proyek latihan (`agenda_tools`, `kalkulasi`, `perpustakaan`, `salam_tools`).

**Batas pemeriksaan:** ini adalah pemindaian statis berbasis pola untuk fitur 3.13 yang dikenal, bukan bukti runtime Python 3.12 dan bukan audit menyeluruh seluruh API standard library. Pemeriksaan grammar Python 3.12 dan eksekusi interpreter 3.12 belum dapat dilakukan pada environment ini. Python 3.12 tidak terpasang; `uv python install 3.12 --offline` gagal karena paket interpreter tidak tersedia dalam cache dan jaringan dinonaktifkan. Docker juga tidak tersedia.

**Kesimpulan gate:** tidak ada indikasi statis yang ditemukan bahwa materi sengaja bergantung pada fitur Python 3.13, tetapi kompatibilitas Python 3.12 belum terbukti. Status Intermediate tetap **DRAFT** sampai seluruh kode diuji dengan interpreter Python 3.12 pada environment yang menyediakannya.

## Checkpoint kompatibilitas Python 3.12.7

Pengguna melaporkan skrip pemeriksaan `compile()` untuk blok kode Batch 01–08 berhasil dijalankan menggunakan Python 3.12.7. Ini menutup pemeriksaan sintaks versi minimum berdasarkan laporan pengguna, bukan pengujian runtime. Python Intermediate tetap DRAFT sampai skenario runtime Python 3.12.7 diverifikasi; Python Advance belum dimulai.

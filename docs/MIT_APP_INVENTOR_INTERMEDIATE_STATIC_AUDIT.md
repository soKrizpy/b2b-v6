# MIT App Inventor Intermediate — Audit Statis dan Rencana Validasi

**Tanggal:** 2026-12-25  
**Branch:** `preview`  
**Status:** Audit struktur, editorial statis, dan pemeriksaan teknis statis terhadap instruksi Blocks/komponen selesai. Validasi di App Inventor Editor, AI2 Companion, perangkat Android, dan APK belum dilakukan.

## 1. Ringkasan hasil

| Area | Hasil pemeriksaan |
|---|---|
| Blueprint dan urutan topik | 16 topik sesuai urutan blueprint |
| Learning nodes | 192/192; 12 per topik |
| Project Brief | 16/16; empat field wajib per brief |
| Produk utama | 16/16 |
| Bonus Mission | 16/16 |
| Cek Pemahaman | 16/16; format A/B dan feedback benar/salah |
| Refleksi | 16/16; tiga prompt baku setelah Cek |
| Quiz Formal | 80/80; lima per topik |
| Quiz options dan pembahasan | Empat opsi dan pembahasan pada setiap soal |
| Kunci Quiz Formal | A/B/C/D = 20/20/20/20 |
| Final Boss | 20/20 soal; 80 opsi; satu jawaban benar per soal |
| Kunci Final Boss | A/B/C/D = 5/5/5/5 |
| Runtime | Belum diuji; tidak dinyatakan lulus |

Audit Final Boss memeriksa nomor soal 1–20, jumlah opsi, penanda jawaban benar, dan tabel kunci. Distribusi dihitung dari jawaban yang benar-benar ditandai pada soal, bukan hanya dari ringkasan kunci.

## 2. Cakupan dokumen

- [Blueprint 16 Topik](MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md)
- [Batch 1 — Topik 1–4](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md)
- [Batch 2 — Topik 5–8](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md)
- [Batch 3 — Topik 9–12](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md)
- [Batch 4 — Topik 13–16](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md)
- [Final Boss 20 Soal](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md)
- [Curriculum Master Rules](CURRICULUM_MASTER_RULES.md)

## 3. Pemeriksaan teknis terhadap dokumentasi MIT

### 3.1 Multi-Screen, ListView, dan TinyDB

- `ListView.SelectionIndex` dimulai dari 1; nilai 0 berarti tidak ada item terpilih. Karena itu, indeks tampilan tidak boleh dipakai sebagai ID permanen record.
- TinyDB menyimpan data secara persisten untuk aplikasi dan dapat digunakan lintas-Screen dalam satu aplikasi.
- Saat memakai AI2 Companion, beberapa proyek yang berjalan melalui Companion dapat berbagi TinyDB. Gunakan namespace/tag unik dan bersihkan data pengembangan secara terkontrol; jangan memakai `ClearAll` untuk menghapus satu record.
- Referensi: https://punya.appinventor.mit.edu/reference/components/userinterface.html#ListView dan https://ai2a.appinventor.mit.edu/reference/components/storage.html#TinyDB

### 3.2 Web API, JSON, timeout, dan cache

- Event `GotText` membawa `responseCode`, `responseType`, dan `responseContent`; respons harus diperiksa sebelum diperlakukan sebagai sukses.
- `Web.Timeout` menggunakan milidetik; nilai 0 berarti menunggu tanpa batas waktu. `TimedOut(url)` tersedia untuk penanganan timeout.
- `JsonTextDecodeWithDictionaries` mengubah objek JSON menjadi Dictionary sehingga key dapat digunakan untuk mengambil field.
- API hanya menjadi pengayaan pada capstone. Data inti katalog harus tetap dapat dikelola secara lokal.
- Referensi: https://punya.appinventor.mit.edu/reference/components/connectivity.html#Web

### 3.3 Accelerometer

- `Available` memeriksa keberadaan sensor; `Enabled` mengaktifkan sensor.
- `AccelerationChanged(xAccel, yAccel, zAccel)` memberikan nilai pada tiga sumbu. Arah X/Y mengikuti orientasi perangkat; uji pada perangkat nyata tetap wajib.
- Materi menggunakan kalibrasi, dead zone, batas perubahan gerak, tombol alternatif, dan event `ImageSprite.CollidedWith(other)` untuk mengembalikan bola ke koordinat sebelumnya saat menyentuh dinding. Collision ImageSprite berbasis bounding rectangle; dinding dibuat persegi panjang dan sprite tidak diputar.
- Referensi: https://appinventor.mit.edu/explore/content/sensors dan https://appinventor.mit.edu/explore/content/animation

### 3.4 File dan CSV

- `File.ReadFrom(fileName)` membaca file dan mengirim teks melalui event `File.GotText(text)`. `File.SaveFile(text,fileName)` menulis file; `AfterFileSaved(fileName)` menandakan konten telah ditulis.
- Lokasi file dipengaruhi Scope, Companion atau APK, dan versi Android. Scope App merupakan default yang direkomendasikan untuk kebanyakan aplikasi; Assets bersifat read-only.
- `DataFile` membaca CSV/JSON secara asinkron ke properti Rows, Columns, dan ColumnNames; dokumentasi menyatakan DataFile tidak memiliki event selesai.
- Nama blok CSV resmi: `list to csv table` untuk ekspor tabel dan `list from csv table` untuk impor tabel. `list from csv table` menerima teks CSV, sehingga pemanggilannya harus dilakukan dari `File.GotText(text)` setelah `ReadFrom` selesai. Pemisahan teks berdasarkan koma secara manual tidak boleh digunakan sebagai parser CSV.
- Uji round-trip untuk koma, tanda kutip, baris baru, header salah, jumlah kolom tidak sesuai, dan tipe data tidak valid sebelum memakai data impor untuk mengganti koleksi.
- Referensi: https://ai2a.appinventor.mit.edu/reference/components/storage.html dan https://appinventor.mit.edu/explore/ai2/support/blocks/lists.html


### 3.5 Procedures, Dictionary, dan List blocks

- `procedure result` mengembalikan nilai melalui soket hasil (`result`) pada blok prosedur. Tidak ada blok `return` terpisah; ekspresi perhitungan dipasang pada soket hasil tersebut.
- Untuk Dictionary kosong gunakan `create empty dictionary`; `make a dictionary` digunakan untuk membentuk pasangan key-value. `get value for key`, `set value for key`, dan `is key in dictionary?` adalah blok yang sesuai untuk membaca, memperbarui, dan memeriksa field.
- `select list item` dan operasi indeks List memakai indeks mulai dari 1. `add items to list` menerima item sebagai argumen terpisah, sedangkan `append to list` menerima satu List untuk ditambahkan.
- Referensi: https://ai2.appinventor.mit.edu/reference/blocks/procedures.html, https://ai2.appinventor.mit.edu/reference/blocks/dictionaries.html, dan https://ai2.appinventor.mit.edu/reference/blocks/lists.html

## 4. Koreksi yang dilakukan selama audit

1. Istilah blok CSV pada Batch 4 diselaraskan dengan nama resmi: `list to csv table` dan `list from csv table`.
2. Alur impor CSV diperjelas: `File.ReadFrom("//kegiatan_contoh.csv")` → `File.GotText(text)` → `list from csv table(text)` → validasi header/kolom/tipe → pratinjau → konfirmasi → simpan. File contoh harus ditambahkan ke Assets.
3. Catatan DataFile diperjelas: pemrosesan asinkron dan tidak menyediakan event selesai; jangan membaca Rows/Columns sebelum sumber selesai diproses.
4. Catatan File menegaskan bahwa lokasi Companion dan APK dapat berbeda, Assets tidak dapat ditulis, dan status berhasil baru ditampilkan setelah AfterFileSaved.
5. Blok Dictionary kosong pada Batch 1 dan Batch 3 diperbaiki menjadi blok resmi `create empty dictionary`.
6. Topik 13 memperjelas pemeriksaan `AccelerometerSensor.Available` dan pengaktifan `Enabled` sebelum membaca event sensor, dengan kontrol tombol sebagai fallback.
7. Topik 15 diperjelas menjadi starter app katalog satu layar yang dapat dibangun dari awal, dengan prosedur validasi/simpan/muat/pesan dan matriks uji yang sesuai.
8. Topik 16 menstandarkan nama `ScreenBeranda`/`ScreenDetail`, komponen form, mode `NEW`/edit, pemetaan ID, validasi CRUD, konfirmasi hapus, dan pemuatan ulang setelah Screen ditutup.
9. Audit kunci Batch 4 menemukan distribusi aktual sebelumnya A/B/C/D = 4/5/7/4. Dua posisi jawaban benar dipindahkan tanpa mengubah makna jawaban; kunci per topik diselaraskan dan distribusi sekarang 5/5/5/5.
10. Judul `Reflection` pada Batch 4 diseragamkan menjadi `Refleksi`.
11. Final Boss tetap terpisah. Penjelasan Final Boss opsional sesuai aturan pemilik.

## 5. Matriks uji runtime — belum dijalankan

| ID | Area | Skenario minimum | Status |
|---|---|---|---|
| RT-01 | Multi-Screen | Buka detail record terpilih, kembali, dan pastikan ID/data tidak tertukar | Belum diuji |
| RT-02 | TinyDB | Simpan, tutup, buka ulang; verifikasi data tetap ada | Belum diuji |
| RT-03 | Companion | Periksa isolasi tag/namespace saat beberapa proyek diuji lewat Companion | Belum diuji |
| RT-04 | ListView | Uji daftar kosong, SelectionIndex 0, indeks 1, dan indeks setelah filter/sort | Belum diuji |
| RT-05 | CRUD | Tambah, lihat, ubah, hapus satu record dengan ID unik | Belum diuji |
| RT-06 | Validasi | Field kosong, angka tidak valid, nilai batas, dan ID duplikat | Belum diuji |
| RT-07 | Filter | Ganti filter berulang; setiap filter harus dimulai dari sumber data utama | Belum diuji |
| RT-08 | Web API | Respons sukses, 404, timeout, jaringan mati, dan cache tersedia/tidak tersedia | Belum diuji |
| RT-09 | Accelerometer | Sensor tersedia/tidak tersedia, kalibrasi, empat arah, dead zone, jeda, dan tombol alternatif | Belum diuji |
| RT-10 | CSV ekspor | Data normal dan nilai dengan koma/tanda kutip/baris baru; periksa hasil file | Belum diuji |
| RT-11 | CSV impor | File tidak ditemukan, header salah, kolom kurang/lebih, tipe salah, batal, dan konfirmasi impor | Belum diuji |
| RT-12 | File scope | Uji Assets, App scope, Companion, dan APK pada perangkat/versi Android target | Belum diuji |
| RT-13 | Aksesibilitas | Kontras, ukuran teks, teks panjang, label tindakan, status tidak hanya dibedakan warna | Belum diuji |
| RT-14 | Capstone offline | Semua fungsi inti katalog tetap bekerja tanpa internet | Belum diuji |
| RT-15 | Regresi | Jalankan ulang alur CRUD, pencarian, navigasi, dan restart setelah setiap perbaikan | Belum diuji |

## 6. Keputusan dan batas rilis

- Authoring Intermediate lengkap: 16 topik, 192 nodes, 80 Quiz Formal, dan 20 Final Boss.
- Audit editorial dan teknis statis dokumen selesai; ini bukan bukti aplikasi berjalan atau seluruh blok telah dieksekusi.
- Tidak ada ambang kelulusan Final Boss yang ditetapkan dalam dokumen ini; jangan mengarang ambang skor. Ikuti kebijakan asesmen Bits2Bytes yang berlaku.
- Audit editorial statis dan audit teknis statis atas alur proyek, nama komponen/event/metode, susunan Blocks acuan, dan keterkaitan praktik–produk–test case telah dilakukan. Pengujian dengan menyusun seluruh proyek di editor, uji perangkat, dan review tutor/siswa tetap belum dilakukan.
- Sebelum modul dinyatakan siap dipakai, jalankan matriks RT-01 sampai RT-15 dan catat perangkat, versi Android, versi Companion/editor, hasil aktual, serta bukti.
- Tidak ada module ID/topic ID Intermediate, runtime row, Supabase/database mutation, enrollment, assignment, publication, student access, deployment, atau Production change dalam pekerjaan ini.

14. Brief Topik 13 diselaraskan dengan nama komponen dan aset yang dipakai pada node: Canvas1, ImageSprite_Bola, ImageSprite_Dinding1–3, AccelerometerSensor1, tombol kontrol, `bola.png`, dan `dinding.png`.

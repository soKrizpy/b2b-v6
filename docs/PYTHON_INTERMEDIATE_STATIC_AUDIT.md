# Python Intermediate — Audit Struktural dan Asesmen

**Status:** Struktur, editorial, semantik, sintaks, dan runtime seluruh 128 blok lulus pada Python 3.13.5. Contoh kode/output telah ditinjau manual di seluruh batch, tetapi belum ada rekonsiliasi otomatis menyeluruh terhadap setiap output. Verifikasi kompatibilitas Python 3.12 masih BLOCKED karena interpreter tidak tersedia; modul tetap DRAFT.  
**Tanggal pemeriksaan:** 2026-12-26  
**Branch:** `preview`  
**Baseline kurikulum:** Python 3.12+, standard library saja.

## 1. Cakupan dokumen

- `PYTHON_INTERMEDIATE_BATCH_01_TOPICS_01-02.md`
- `PYTHON_INTERMEDIATE_BATCH_02_TOPICS_03-04.md`
- `PYTHON_INTERMEDIATE_BATCH_03_TOPICS_05-06.md`
- `PYTHON_INTERMEDIATE_BATCH_04_TOPICS_07-08.md`
- `PYTHON_INTERMEDIATE_BATCH_05_TOPICS_09-10.md`
- `PYTHON_INTERMEDIATE_BATCH_06_TOPICS_11-12.md`
- `PYTHON_INTERMEDIATE_BATCH_07_TOPICS_13-14.md`
- `PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md`
- `PYTHON_INTERMEDIATE_FINAL_BOSS_20_QUESTIONS.md`

## 2. Audit struktur — PASS

Pemeriksaan struktur dilakukan pada seluruh 16 bagian topik.

| Elemen | Target | Hasil |
|---|---:|---:|
| Topik | 16 | 16 |
| Learning nodes | 12/topik; 192 total | 192 |
| Project Brief | 1/topik | 16 |
| Field Project Brief | 4/brief | 4 pada seluruh brief |
| Proyek utama | 1/topik | 16 |
| Bonus Mission | 1/topik | 16 |
| Cek Pemahaman | 1/topik | 16 |
| Opsi Cek Pemahaman | A/B saja | 2 opsi pada setiap topik |
| Refleksi | 1/topik | 16 |
| Prompt refleksi | 3/topik | 3 pada setiap topik |
| Formal Quiz | 5/topik; 80 total | 80 |

## 3. Audit rotasi kunci Formal Quiz — PASS

Blueprint menetapkan rotasi global berdasarkan nomor topik, bukan rotasi yang diulang dari awal pada setiap batch:

| Nomor topik | Urutan kunci |
|---|---|
| 01, 05, 09, 13 | A-B-C-D-A |
| 02, 06, 10, 14 | B-C-D-A-B |
| 03, 07, 11, 15 | C-D-A-B-C |
| 04, 08, 12, 16 | D-A-B-C-D |

Pemeriksaan awal menemukan beberapa batch mengikuti rotasi lokal batch. Label opsi dan kunci pada Batch 04, 06, dan 07 telah diselaraskan dengan rotasi global; isi opsi dan penjelasan dipertahankan. Satu kunci terakhir Topik 08 juga dikoreksi setelah pemeriksaan ulang.

Distribusi final setelah koreksi:

- A = 20
- B = 20
- C = 20
- D = 20
- Total = 80

## 4. Final Boss — pemeriksaan struktur PASS

File: `PYTHON_INTERMEDIATE_FINAL_BOSS_20_QUESTIONS.md`

- 20 soal pilihan ganda.
- Empat opsi pada setiap soal.
- Kunci: A=5, B=5, C=5, D=5.
- Setiap soal memiliki penjelasan.
- Panjang opsi benar diperiksa secara sederhana; jawaban benar tidak selalu menjadi opsi terpanjang.
- Review editorial dan verifikasi silang seluruh 20 soal terhadap materi Topik 01–16 telah dilakukan; seluruh kunci dan alasan jawaban sesuai.

## 5. Koreksi yang dilakukan selama audit

1. Batch 06: memperbaiki kunci yang tidak sesuai dengan jawaban benar pada soal JSON dan CSV, lalu menata posisi opsi agar mengikuti rotasi global.
2. Batch 04: menyelaraskan kunci Topik 07–08 dengan rotasi global; satu kunci Topik 08 yang tidak ikut berubah karena format penulisan berbeda dikoreksi terpisah.
3. Batch 07: menyelaraskan kunci Topik 13–14 dengan rotasi global.
4. Batch 08: catatan QA diperbarui agar mencerminkan urutan kunci Topik 16 yang benar.
5. Final Boss: dibuat 20 soal dan diperiksa distribusi kunci serta panjang opsi secara sederhana.

## 6. Status runtime dan teknis

**Tambahan verifikasi langsung pada Python 3.13.5 selama audit ini:** delapan program proyek utama Batch 01–04 dijalankan. Seluruhnya selesai dengan exit code 0 dan output utama sesuai contoh materi. Untuk proyek modular Topik 08, `main.py` dan file helper dijalankan terpisah; helper juga diimpor dan dipastikan tidak menjalankan blok demo saat hanya diimpor.

Runtime yang telah tercatat pada materi batch menggunakan Python 3.13.5 dan mencakup skenario proyek utama terpilih:

- Batch 02: proyek tuple dan set; skenario utama dan operasi perwakilan.
- Batch 03: proyek dictionary dan struktur bersarang; skenario utama dan operasi perwakilan.
- Batch 04: kalkulator fungsi dan aplikasi agenda modular; skenario utama.
- Batch 05: proyek exception dan file teks; enam skenario Topik 09 dan empat skenario Topik 10.
- Batch 06: proyek JSON empat skenario dan CSV tujuh skenario.
- Batch 07: proyek class/object dan hubungan antarobjek; skenario utama terpilih.
- Batch 08: delapan unit test Topik 15 lulus; capstone diuji pada skenario terpilih.

Batas pengujian:
- Seluruh 128 fenced Python blocks dari delapan batch telah dieksekusi pada Python 3.13.5; rincian ada di Bagian 15.
- Contoh kode dan output pada seluruh batch telah ditinjau manual. Namun, belum ada automated character-by-character diff atau rekonsiliasi menyeluruh yang menghitung semua blok Output; jangan mengklaim jumlah output yang telah dicocokkan.
- Skenario runtime terpilih pada 16 proyek utama dan kasus batas yang relevan telah diuji; hasil ini tidak menyatakan semua kombinasi input yang mungkin telah diuji.
- Verifikasi kompatibilitas runtime Python 3.12 masih BLOCKED karena interpreter tidak tersedia.
- Batch 01: kedua proyek utama dijalankan pada audit ini; proyek interaktif diuji dengan satu sesi input contoh.

### Pemeriksaan sintaks seluruh blok kode — PASS

Pada pemeriksaan ulang delapan file batch di branch `preview`, ditemukan **128 fenced code blocks berlabel Python**. Seluruh 128 blok diperiksa dengan parser AST Python 3.13.5:

- 128/128 berhasil diparse.
- 0 syntax error.
- Pemeriksaan ini hanya membuktikan sintaks valid; tidak otomatis membuktikan snippet berjalan sendiri, output benar, atau jalur interaktif/file berhasil.
- Sebagian snippet memang berupa potongan lanjutan yang memakai variabel/class dari node sebelumnya, membutuhkan file contoh, atau mengimpor modul yang dibuat pada bagian lain. Karena itu, pengujian runtime harus dilakukan dalam konteks topik/proyek yang tepat, bukan menganggap setiap potongan sebagai program mandiri.

## 7. Audit editorial tahap 1 — Topik 01–04

Pemeriksaan editorial dan semantik tahap pertama mencakup Batch 01 dan Batch 02, yaitu seluruh 24 learning nodes serta 20 soal Formal Quiz.

Hasil:
- Alur konsep Topik 01–04 sesuai urutan prasyarat dan sasaran SMP kelas 7–9.
- Istilah input/proses/output, pseudocode, string, tuple, dan set digunakan secara konsisten.
- Contoh kode dan output diperiksa untuk kesesuaian sintaks serta hasil yang dijelaskan.
- Seluruh 20 kunci Formal Quiz diperiksa berdasarkan makna soal dan opsi; 20/20 sesuai dengan jawaban yang benar sekaligus tetap mengikuti rotasi global.
- Cek Pemahaman tetap menggunakan tepat dua opsi A/B dan feedback menjelaskan alasan.
- Data contoh bersifat rekaan; tidak meminta informasi pribadi siswa.
- Ditemukan satu ketidaksesuaian di Topik 02 Praktik 3: uraian menyebut replace(), tetapi kode belum memakainya. Contoh diperbaiki agar benar-benar menjalankan replace() dan output diperbarui.
- Verifikasi Python 3.13.5 tambahan: contoh replace() yang diperbaiki, empat kasus hitung tim Topik 01, empat sesi interaktif Topik 02 (normalisasi spasi, akhiran huruf besar/kecil, kategori, input kosong), pasangan tuple/zip Topik 03, serta operasi set dan irisan kosong Topik 04 lulus assertion.

Status tahap ini: **PASS untuk review editorial dan semantik Topik 01–04**. Pengujian runtime tetap bersifat terpilih; ini bukan klaim bahwa seluruh snippet atau semua jalur input telah dijalankan.

## 8. Audit editorial tahap 2 — Topik 05–08

Pemeriksaan editorial dan semantik tahap kedua mencakup Batch 03 dan Batch 04, yaitu seluruh 24 learning nodes serta 20 soal Formal Quiz.

Hasil:
- Topik 05–06: konsep dictionary, key/value, list of dictionaries, pencarian record, pembaruan data, dan ringkasan poin diperiksa.
- Topik 07–08: parameter default, keyword arguments, return, scope sederhana, modul, import, dan blok pemanggilan utama diperiksa.
- Contoh kode dan output ditinjau; alur proyek utama konsisten dengan skenario yang dijelaskan.
- Seluruh 20 kunci Formal Quiz diperiksa secara semantik; 20/20 benar dan sesuai rotasi global.
- Cek Pemahaman tetap memiliki tepat dua opsi A/B dan feedback menjelaskan konsep.
- Pratinjau lower(), max(), dan akumulasi diberi konteks singkat. Peringatan mutable default pada Topik 07 diperjelas agar alasan teknisnya dapat dipahami siswa.
- Verifikasi Python 3.13.5 tambahan: operasi dictionary bersarang, pencarian/pembaruan record dan kondisi data kosong, fungsi dengan argumen default/keyword, serta impor modul dan perilaku blok __main__ lulus assertion.

Status tahap ini: **PASS untuk review editorial dan semantik Topik 05–08**. Runtime tetap berupa skenario terpilih; belum berarti semua snippet dan seluruh jalur input telah dijalankan.

## 9. Audit editorial tahap 3 — Topik 09–12

Pemeriksaan editorial dan semantik tahap ketiga mencakup Batch 05 dan Batch 06, yaitu seluruh 24 learning nodes serta 20 soal Formal Quiz.

Temuan dan perbaikan:
- Topik 09: contoh output proyek menampilkan label yang berbeda dari kode. Output diselaraskan menjadi "Jumlah sesi terdaftar". Skenario input kosong pada tabel uji juga diperjelas sesuai pesan aktual program.
- Topik 10: Cek Pemahaman semula memiliki empat opsi. Diperbaiki menjadi tepat dua opsi A/B sesuai standar modul; jawaban benar tetap menguji mode append.
- Topik 11: alur awal proyek semula selalu menulis konfigurasi default setiap kali program dijalankan, sehingga dapat menimpa pengaturan lama. Kini konfigurasi awal hanya dibuat jika file belum ada; pengaturan tersimpan dibaca kembali tanpa ditimpa.
- Topik 12: struktur CSV, validasi header/nama/skor, konversi angka, ringkasan, dan output DictWriter diperiksa.
- Seluruh 20 kunci Formal Quiz Topik 09–12 diperiksa secara semantik; 20/20 benar dan sesuai rotasi global.
- Cek Pemahaman pada kedua topik Batch 06 sudah tepat dua opsi A/B. Refleksi dan Project Brief mengikuti format standar.

Verifikasi Python 3.13.5 tambahan:
- Topik 09: input valid, batas usia di luar rentang, teks, kosong, dan sesi di luar rentang.
- Topik 10: arsip belum ada, append beberapa catatan, input kosong, pembacaan ulang, dan keluar.
- Topik 11: konfigurasi awal, perubahan nilai yang bertahan pada pembacaan berikutnya, serta deteksi JSON rusak.
- Topik 12: file hilang, data valid, header salah, nama kosong, skor nonangka, skor di luar rentang, dan file tanpa record.
Seluruh skenario terpilih tersebut lulus.

Status tahap ini: **PASS untuk review editorial dan semantik Topik 09–12**. Pengujian runtime masih merupakan sampel terarah, bukan klaim bahwa seluruh snippet dan seluruh jalur input telah diuji.

## 10. Audit editorial tahap 4 — Topik 13–16 dan Final Boss

Pemeriksaan tahap keempat mencakup Batch 07, Batch 08, serta seluruh 20 soal Final Boss.

Hasil:
- Topik 13–14: class/object, constructor, attribute, method, validasi, hubungan antarobject, dan komposisi diperiksa.
- Topik 15–16: unittest, kasus batas, refactoring, integrasi modul, JSON, OOP, serta aturan katalog/peminjaman diperiksa.
- Seluruh 20 kunci Formal Quiz Topik 13–16 diperiksa secara semantik; 20/20 benar dan sesuai rotasi global.
- Topik 15 semula belum memberi penjelasan pada lima soal Formal Quiz. Penjelasan alasan untuk seluruh lima kunci telah ditambahkan agar konsisten dengan standar asesmen.
- Seluruh 20 soal Final Boss diperiksa terhadap materi Topik 01–16. Kunci A/B/C/D = 5/5/5/5 benar; penjelasan sesuai dengan konsep dan contoh kode.
- Cek Pemahaman seluruh topik tetap dua opsi A/B; refleksi dan Project Brief mengikuti standar.
- Pemeriksaan struktur pasca-perbaikan pada delapan file batch: 16/16 Cek Pemahaman memiliki tepat opsi A/B; 16 topik memiliki masing-masing lima Formal Quiz; urutan kunci sesuai blueprint dan distribusi tetap A/B/C/D = 20/20/20/20; seluruh 80 soal memiliki penjelasan.
- Ditemukan ketidaksesuaian pada Topik 16: Project Brief meminta pemisahan `perpustakaan.py` dan `main.py`, sedangkan contoh program sebelumnya menempatkan class dan menu dalam satu file. Node 9 diperbaiki menjadi dua file dengan import yang eksplisit.
- Contoh dua modul hasil perbaikan dijalankan: tambah buku, pinjam, simpan, muat ulang, kembalikan, dan deteksi JSON rusak tanpa menimpa file. Skenario terpilih lain untuk Topik 13–15 juga lulus pada Python 3.13.5.

Status tahap ini: **PASS untuk review editorial dan semantik Topik 13–16 serta Final Boss**. Pengujian runtime tetap terpilih; belum semua snippet praktik/bonus dijalankan.

## 11. Pekerjaan yang masih wajib sebelum status FINAL

- [x] Audit editorial baris demi baris untuk 16 topik: ketepatan konsep, urutan belajar, bahasa SMP, dan konsistensi istilah.
- [x] Review semantik seluruh 80 kunci Formal Quiz dan penjelasannya; seluruh kunci cocok dengan opsi yang benar dan rotasi global.
- [x] Pemeriksaan manual contoh kode, label source/output, dan konsistensi output pada seluruh batch.
- [x] Review manual contoh kode dan output pada seluruh batch.
- [ ] Rekonsiliasi output terukur untuk setiap blok Output belum dilakukan; tidak ada klaim 69/69 untuk Intermediate.
- [x] Jalankan skenario runtime terpilih pada seluruh 16 proyek utama, termasuk kasus batas/negatif yang relevan untuk setiap proyek.
- [x] Eksekusi seluruh 128 blok Python pada delapan batch telah dilakukan pada Python 3.13.5; snippet yang bergantung pada node sebelumnya dijalankan dalam rangkaian konteks yang sesuai.
- [ ] **BLOCKED — verifikasi Python 3.12.** Runtime langsung yang tersedia hanya Python 3.13.5; executable Python 3.12/3.14/PyPy tidak tersedia. Tidak menjalankan CI/CD atau mengubah baseline untuk menutupi keterbatasan ini.
- [x] Review editorial Final Boss dan kesesuaian cakupan dengan seluruh materi.
- [x] Perbarui README, AI_HANDOFF, blueprint, dan audit standar dengan status QA terbaru; penetapan FINAL tetap menunggu gate runtime dan kompatibilitas.

## 12. Batas scope

Pekerjaan ini hanya menyentuh kurikulum, materi, dan dokumentasi pada branch `preview`. Tidak ada perubahan editor/runtime aplikasi, layanan eksekusi, backend, database/Supabase, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge.

**Kesimpulan saat ini:** Struktur 16 topik, audit editorial/semantik, dan runtime 128/128 blok telah lulus pada Python 3.13.5. Review manual contoh kode/output telah dilakukan, tetapi rekonsiliasi output menyeluruh belum ditutup. Python Intermediate tetap DRAFT karena baseline minimum Python 3.12 belum dapat diuji langsung.


## 13. Runtime audit tambahan — Batch 01–03 (2026-12-26)

Pengujian ulang dilakukan pada Python 3.13.5 terhadap seluruh blok Python dalam tiga dokumen batch pertama:

| Batch | Topik | Blok Python dijalankan | Hasil |
|---|---|---:|---|
| 01 | 01–02 | 12 | 12/12 selesai tanpa exception |
| 02 | 03–04 | 17 | 17/17 selesai tanpa exception |
| 03 | 05–06 | 22 | 22/22 selesai tanpa exception |
| **Total** | **01–06** | **51** | **51/51 selesai** |

Catatan pengujian:
- Snippet yang memang bergantung pada variabel dari contoh sebelumnya dijalankan dengan konteks urutan yang benar.
- Dua proyek lengkap per batch yang tampil sebagai contoh berulang tetap dijalankan; duplikasi ini tidak dihitung sebagai topik tambahan.
- Topik 02 diuji dengan judul/tema normal, spasi berlebih, variasi kapitalisasi, dan input kosong. Input kosong memang diterima sesuai instruksi materi dan menghasilkan bagian kartu yang kosong.
- Topik 03 dan 04 menjalankan tuple, unpacking, set unik, operasi himpunan, dan dua contoh program utama.
- Topik 05 dan 06 menjalankan akses/perubahan dictionary, nested dictionary, pencarian dan pembaruan record, serta contoh papan skor.
- Hasil di atas membuktikan eksekusi tanpa exception untuk 51 blok tersebut. Perbandingan otomatis karakter-per-karakter terhadap semua blok Output belum dilakukan.
- Untuk Batch 01–03, 51/51 blok telah dieksekusi tanpa exception. Rekap seluruh delapan batch dan 128 blok tersedia pada Bagian 15.

## 14. Ketersediaan interpreter lintas versi

- Runtime aktif: Python 3.13.5.
- Pemeriksaan environment menunjukkan executable Python 3.12, 3.14, dan PyPy tidak tersedia.
- Tidak ada klaim kompatibilitas runtime langsung pada Python 3.12. Baseline materi tetap Python 3.12+; verifikasi versi tambahan belum dapat ditutup di environment ini.



## 15. Runtime audit seluruh batch — status 2026-12-26

Seluruh 128 fenced Python code blocks dari delapan dokumen batch telah dieksekusi pada Python 3.13.5. Hasil per batch:

| Batch | Topik | Blok | Hasil eksekusi |
|---|---|---:|---|
| 01 | 01–02 | 12 | 12/12 tanpa exception |
| 02 | 03–04 | 17 | 17/17 tanpa exception |
| 03 | 05–06 | 22 | 22/22 tanpa exception |
| 04 | 07–08 | 21 | 21/21 tanpa exception |
| 05 | 09–10 | 16 | 16/16 tanpa exception |
| 06 | 11–12 | 12 | 12/12 tanpa exception |
| 07 | 13–14 | 12 | 12/12 tanpa exception |
| 08 | 15–16 | 16 | 16/16 tanpa exception, termasuk snippet kontekstual yang dijalankan berurutan |
| **Total** | **01–16** | **128** | **128/128** |

Batas interpretasi hasil:
- Uji ini mencatat keberhasilan eksekusi dan ketiadaan exception untuk blok kode. Beberapa potongan yang merupakan lanjutan dari definisi atau data pada node sebelumnya dijalankan bersama konteks yang diperlukan.
- Proyek file I/O dijalankan di direktori sementara yang terisolasi; file JSON/CSV dan arsip teks tidak menyentuh data pengguna.
- Contoh kode dan output telah ditinjau manual pada seluruh batch, tetapi belum dilakukan rekonsiliasi menyeluruh yang menghitung setiap blok Output atau automated character-by-character diff.
- Jalur runtime terpilih untuk seluruh 16 proyek utama, termasuk kasus batas/negatif yang relevan dan tercatat pada tabel uji topik, telah diuji. Ini bukan jaminan seluruh kombinasi input yang mungkin.
- Versi runtime yang terbukti hanya Python 3.13.5. Python 3.12+ masih baseline yang dituju; interpreter Python 3.12 belum tersedia untuk uji langsung.



## 16. Rekonsiliasi output — progres 2026-12-26

Pemeriksaan output dilakukan dengan membedakan:
- output program yang memang ditampilkan ke terminal;
- transkrip sesi interaktif yang juga memuat input pengguna;
- isi file hasil program (misalnya JSON/CSV);
- perintah terminal dan ringkasan test runner;
- pseudocode atau blok teks instruksional yang bukan output program.

Karena itu, jumlah fenced block berlabel `text` tidak boleh langsung dianggap sebagai jumlah output yang harus dicocokkan.

**Batch 04–08 — review manual selesai pada tahap ini:**
- Batch 04: contoh fungsi, argumen, scope, import, dan agenda diperiksa terhadap kode sumber; output yang ditampilkan sesuai.
- Batch 05: contoh exception, validasi input, dan sesi arsip file diperiksa; transkrip sesuai dengan alur input yang ditampilkan.
- Batch 06: contoh JSON/CSV, termasuk isi file dan hasil ringkasan, diperiksa terhadap operasi baca/tulis serta perhitungan; hasil yang ditampilkan sesuai.
- Batch 07: output contoh class/object dan komposisi diperiksa terhadap method, validasi, serta perubahan state; hasil sesuai.
- Batch 08: contoh test runner, kalkulasi, object, katalog, dan sesi capstone diperiksa. Ditemukan satu ketidaksesuaian pada transkrip capstone Topik 16: menu seharusnya tampil kembali pada setiap iterasi loop dan ada baris kosong sebelum menu/katalog. Transkrip telah diperbaiki agar mengikuti perilaku kode.

**Perbaikan Batch 08:**
- File: `PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md`
- Commit: `6388c01fd7237b0b588cd1629e3c9163a996a8b4`
- Transkrip kini menampilkan menu sebelum setiap pilihan 2, 3, 1, dan 5, serta jarak baris yang dicetak oleh program.
- Contoh `unittest` menyederhanakan detail durasi; materi sudah menyatakan bahwa jumlah test dan durasi dapat berbeda. Status akhir `OK` adalah indikator utama.

**Status gate:** setelah review Batch 01–03, rekonsiliasi manual sumber-ke-output untuk seluruh delapan batch telah dituntaskan. Pemeriksaan mencakup output literal, transkrip interaktif, dan isi file yang dicontohkan; pseudocode, perintah terminal, serta ringkasan test runner diklasifikasikan terpisah agar tidak salah dihitung sebagai output program. Satu ketidaksesuaian transkrip capstone Batch 08 telah diperbaiki. Belum ada automated character-by-character diff dan tidak dicantumkan angka total output yang cocok karena blok teks memiliki beberapa fungsi berbeda. Intermediate tetap DRAFT sampai gate kompatibilitas Python 3.12 ditutup.


## Verifikasi statis kompatibilitas Python 3.12 — 2026-12-26

Seluruh delapan dokumen batch diambil ulang dari branch `preview`, lalu 128 fenced Python blocks dipindai untuk fitur sintaks dan API yang diketahui baru tersedia pada Python 3.13. Pemeriksaan mencakup antara lain:
- sintaks default parameter tipe pada generic function/class (PEP 696);
- `copy.replace()`, `compression.zstd`, `dbm.sqlite3`, dan `PythonFinalizationError`;
- `warnings.deprecated`, API typing baru `ReadOnly`/`TypeIs`/`NoDefault`, `math.fma()`, `asyncio.Queue.shutdown()`, `os.reload_environ()`, serta `pathlib.Path.info`.

**Hasil:** tidak ditemukan penggunaan fitur-fitur tersebut pada 128 blok. Import yang terdeteksi adalah modul standard library yang tersedia sebelum atau pada Python 3.12 (`csv`, `json`, `math`, `pathlib`, `random`, `unittest`) serta modul lokal yang dibuat dalam proyek latihan (`agenda_tools`, `kalkulasi`, `perpustakaan`, `salam_tools`).

**Batas pemeriksaan:** ini adalah pemindaian statis berbasis pola untuk fitur 3.13 yang dikenal, bukan bukti runtime Python 3.12 dan bukan audit menyeluruh seluruh API standard library. Pemeriksaan grammar Python 3.12 dan eksekusi interpreter 3.12 belum dapat dilakukan pada environment ini. Python 3.12 tidak terpasang; `uv python install 3.12 --offline` gagal karena paket interpreter tidak tersedia dalam cache dan jaringan dinonaktifkan. Docker juga tidak tersedia.

**Kesimpulan gate:** tidak ada indikasi statis yang ditemukan bahwa materi sengaja bergantung pada fitur Python 3.13, tetapi kompatibilitas Python 3.12 belum terbukti. Status Intermediate tetap **DRAFT** sampai seluruh kode diuji dengan interpreter Python 3.12 pada environment yang menyediakannya.

## 24. Verifikasi sintaks pada Python 3.12.7 — laporan pengguna

Pengguna melaporkan telah memasang Python 3.12.7 dan berhasil menjalankan skrip pemeriksaan sintaks untuk delapan dokumen Batch 01–08. Skrip menghitung target 128 fenced Python blocks, menjalankan `compile()` pada setiap blok, dan melaporkan tidak ada kesalahan sintaks.

**Status bukti:** PASS berdasarkan hasil yang dilaporkan pengguna; output terminal lengkap tidak tersimpan di sesi ini sehingga jumlah blok dan hasil rinci belum diverifikasi ulang secara independen.

**Yang dibuktikan:** grammar/sintaks seluruh blok yang terambil dapat dikompilasi oleh interpreter Python 3.12.7.

**Yang belum dibuktikan:** eksekusi runtime seluruh 128 blok dan skenario proyek utama pada Python 3.12.7. Runtime 128/128 sebelumnya terbukti pada Python 3.13.5; hasil itu tidak boleh dilabeli sebagai runtime Python 3.12.

**Status modul:** tetap DRAFT. Gate runtime Python 3.12.7 harus ditutup sebelum Intermediate dinyatakan FINAL. Tidak ada perubahan CI/CD, deployment, database, atau aplikasi.


## Penutupan checkpoint — 2026-12-26

Koreksi status environment: pengguna telah memasang Python 3.12.7 dan melaporkan pemeriksaan sintaks melalui `compile()` berhasil. Pernyataan sebelumnya bahwa Python 3.12 belum terpasang hanya menggambarkan environment pengujian asisten, bukan komputer pengguna. Tidak ada permintaan untuk melanjutkan uji runtime Python 3.12.7; pekerjaan tambahan tersebut dihentikan. Karena itu, status Intermediate tetap **DRAFT / materi selesai, verifikasi runtime Python 3.12.7 belum dikonfirmasi**. Jangan menganggapnya FINAL secara teknis. Tidak ada perubahan aplikasi, database, CI/CD, deployment, atau branch utama.



## Authoritative runtime activation update — 2026-12-27

This section supersedes earlier status snapshots in this file that described modules 36 and 38–40 as inactive/draft or described Python topic imports as outstanding.

| Module ID | Curriculum | Active | Topics | Published | Final Boss assessment |
|---:|---|---:|---:|---:|---:|
| 33 | Python Beginner | yes | 16 | 16 | Existing |
| 34 | Scratch Advance | yes | 16 | 16 | Existing |
| 36 | MIT App Inventor Beginner | yes | 16 | 16 | ID 7 — 20 questions |
| 37 | MIT App Inventor Intermediate | yes | 16 | 16 | ID 8 — 20 questions |
| 38 | MIT App Inventor Advance | yes | 16 | 16 | ID 9 — 20 questions |
| 39 | Python Intermediate | yes | 16 | 16 | ID 10 — 20 questions |
| 40 | Python Advance | yes | 16 | 16 | ID 11 — 20 questions |

Verified for modules 36, 38, 39, and 40: 16/16 topics each; 12 learning nodes/topic; five formal Quiz questions/topic; valid two-option A/B formative checks with feedback; four-field Project Briefs; Bonus Mission arrays; and review summaries. Formal Quiz keys are A/B/C/D = 20/20/20/20 per module. Final Boss keys are A/B/C/D = 5/5/5/5 per assessment. Python modules 39 and 40 now contain all 16 topics each and their Final Boss assessment records.

**Validation caveats remain explicit:** MIT App Inventor Editor/AI2 Companion/physical Android/APK execution has not been completed; these curricula are activated for a supervised pilot, not represented as device-runtime validated. Python Intermediate has 128/128 code blocks and selected project/runtime cases verified on Python 3.13.5; the owner reports Python 3.12.7 syntax compilation succeeded, but a full Python 3.12 runtime suite is not claimed. Python Advance structural/assessment checks are complete, while full syntax/runtime code QA remains open. Do not hide these caveats or automatically make the outstanding Python 3.12 local runtime check a deployment blocker without a real compatibility failure or a policy requirement.

No student enrollment/assignment/schedule rows were created or changed in this activation pass. Student access remains subject to the existing assignment and release gates. Admin → Materi & Proyek source already includes Python-prefixed modules and MIT App Inventor modules; this is source-level visibility only until the automatically queued Preview deployment is READY and tested with an authenticated Admin session. No merge to main or manual/production deployment was performed. Git integration automatically queued a Preview deployment for the updated preview commit; it is not yet READY.

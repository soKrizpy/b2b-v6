# Checklist QA Python Intermediate (39) dan Python Advance (40)

**Tujuan:** mencatat bukti sintaks/runtime kurikulum Python 39–40 tanpa mengubah aplikasi atau menyentuh database. Hasil Python Advance (modul 40) yang tercatat di bawah diverifikasi pada Python 3.11.2; verifikasi penuh pada Python 3.12.7 dan 3.13.5 masih terbuka.

## Batas aman

- Jalankan di komputer pemilik repo dengan Python 3.12.7 atau interpreter Python 3.12 yang disepakati.
- Gunakan hanya standard library. Jangan memasang package pihak ketiga untuk QA ini.
- Jalankan proyek file-I/O di folder sementara yang dibuat khusus untuk test. Jangan gunakan folder kerja pribadi, folder repo yang berisi data pengguna, atau drive non-proyek.
- Jangan gunakan Supabase, database, API, akun siswa, MPIN, secrets, environment produksi, atau jaringan.
- Skrip `scripts/qa/check_python_curriculum_syntax.py` hanya membaca dokumen Markdown dan memanggil `compile()`; skrip **tidak menjalankan** kode contoh.

## Status awal berdasarkan audit dokumen

| Modul | Struktur | Sintaks | Runtime | Yang masih perlu ditutup |
|---|---|---|---|---|
| Python Intermediate (39) | 16 topik; 192 nodes; 80 Quiz; Final Boss 20 — tercatat lengkap | 128 blok batch pernah lolos parser Python 3.13.5. Pemilik melaporkan 128 blok berhasil dikompilasi pada Python 3.12.7; bukti terminal belum tersimpan di repo. | 128/128 blok pernah dieksekusi pada Python 3.13.5; skenario proyek utama dan kasus batas terpilih lulus. Runtime penuh pada 3.12.7 belum dikonfirmasi. | Ulangi sintaks terukur termasuk 7 blok kode Final Boss; jalankan proyek/skenario pada Python 3.12.7; simpan ringkasan versi dan hasil. |
| Python Advance (40) | 16 topik; 192 nodes; 80 Quiz; Final Boss 20 — tercatat lengkap | **Python 3.11.2: 53/53 blok (Batch 01–08, Topik 01–16) Syntax PASS; 0 error.** | **Python 3.11.2: PASS, 0 fail** untuk blok mandiri, termasuk unittest/Mock (Topik 13), asyncio/ThreadPoolExecutor (Topik 15), dan integrasi Capstone Topik 16 (`models` + `services` + `storage` round-trip serta import `main.py`). Lima blok berupa snippet/input dilewati untuk eksekusi langsung. | Verifikasi penuh Python 3.12.7 dan 3.13.5 untuk modul 39 & 40 masih terbuka. |

## Menjalankan pemeriksaan sintaks

Dari root repository pada Windows PowerShell:

```powershell
py -3.12 --version
py -3.12 scripts/qa/check_python_curriculum_syntax.py --module intermediate
py -3.12 scripts/qa/check_python_curriculum_syntax.py --module advance
py -3.12 scripts/qa/check_python_curriculum_syntax.py --module both
```

Target saat checklist ini dibuat:
- Intermediate: **135 blok** — 128 blok dari delapan batch + 7 blok pada Final Boss.
- Advance: **53 blok** — delapan batch; dokumen Final Boss tidak memiliki fenced Python block.
- Pemeriksaan `compile()` membuktikan sintaks dapat dikompilasi oleh interpreter tersebut. Ini tidak membuktikan import, output, perilaku, atau runtime benar.

Simpan output terminal yang mencakup versi interpreter, jumlah blok, dan jumlah error. Jangan mengubah expected count skrip hanya untuk membuat hasil hijau; periksa sumber Markdown dahulu bila jumlah blok berubah.

## Python Intermediate (modul 39) — cakupan runtime

Semua 128 blok batch telah memiliki hasil eksekusi Python 3.13.5 di audit terdahulu. Ulangi jalur yang relevan pada Python 3.12.7, dengan menjalankan snippet berurutan bila bergantung pada variabel/class dari node sebelumnya.

| Batch | Topik | Fokus runtime (verifikasi penuh Python 3.12.7 / 3.13.5 masih terbuka) |
|---|---|---|
| 01 | 01 Algoritma; 02 pemrosesan teks | pembagian bulat/sisa, input batas, whitespace, kapitalisasi, string kosong |
| 02 | 03 Tuple; 04 Set | unpacking, zip, tuple kosong, duplikasi, operasi himpunan dan irisan kosong |
| 03 | 05 Dictionary; 06 struktur bersarang | key hilang, nested records, pencarian/update, data kosong |
| 04 | 07 Fungsi; 08 modul | default/keyword arguments, scope, import lokal, `__main__`, import tanpa menjalankan demo |
| 05 | 09 Exception; 10 file teks | input invalid, ValueError, file hilang/kosong, append/read, path lokal |
| 06 | 11 JSON; 12 CSV | JSON rusak/tidak sesuai bentuk, file belum ada, header salah, nilai nonangka, CSV kosong |
| 07 | 13 Class/object; 14 relasi antarobjek | validasi atribut, banyak objek, komposisi, relasi kosong/tidak valid |
| 08 | 15 unittest/refactoring; 16 capstone perpustakaan | kasus batas, test runner, import multi-file, simpan/muat JSON, data rusak tidak menimpa data lama |

Tambahkan verifikasi terarah untuk:
- Seluruh 16 proyek utama, khususnya proyek file/modul dan capstone multi-file.
- Setiap skenario negatif/batas yang sudah tercantum di bagian **Uji Program** dan **Debugging** pada batch terkait.
- Ketujuh contoh kode pada Final Boss: kompilasi sintaks; jalankan hanya jika contoh memang program mandiri dan memiliki input/data yang aman.
- Output manual dibandingkan dengan output aktual. Untuk output yang bergantung pada waktu, path, atau platform, catat bagian variabelnya; jangan memaksakan perbandingan string identik.

## Python Advance (modul 40) — cakupan sintaks dan runtime

**Hasil aktual Python 3.11.2:** seluruh 53 blok Python Advance (Batch 01–08, Topik 01–16) memperoleh **Syntax PASS (0 error)**. Runtime blok mandiri **PASS (0 fail)**, termasuk `unittest`/`Mock` (Topik 13), `asyncio`/`ThreadPoolExecutor` (Topik 15), serta integrasi Capstone Topik 16 (`models` + `services` + `storage` round-trip dan import `main.py`). Lima blok yang berupa snippet/input dilewati untuk eksekusi langsung.

Catatan minor non-blocking:
1. **Topik 01:** `kegiatan_valid` memakai satu parameter di Blok 2 & 5, tetapi dipanggil dengan dua argumen di Blok 4 (`Praktik 2`).
2. **Topik 02, Blok 9:** `LAB-03 | Kabel rusak | 0` (nonaktif) tetap tercetak karena `aset_valid()` hanya mengecek `jumlah >= 0`. Total aset aktif **12** sudah benar.
3. **Topik 16 (`storage.py`):** validasi kunci JSON memakai `<=`, sehingga field ekstra memicu `TypeError`; kondisi ini sudah tertangkap dengan aman di `main.py`.

Hasil Python 3.11.2 di atas tidak menggantikan verifikasi penuh pada Python 3.12.7 / 3.13.5. Status kedua versi tersebut untuk modul 39 & 40 tetap terbuka. Snippet yang merupakan potongan lanjutan tidak boleh dipaksa berjalan sendirian.

| Batch | Topik | Fokus runtime Python 3.12.7 |
|---|---|---|
| 01 | 01 kontrak fungsi modular; 02 type hints/dataclass | validasi argumen, field/default dataclass, record tidak valid, import antar-file |
| 02 | 03 comprehension; 04 iterator/generator | input kosong, filter/transform, iterator habis, generator lazy, `yield from` |
| 03 | 05 decorator; 06 context manager | metadata `functools.wraps`, decorator berparameter, cleanup normal maupun saat exception |
| 04 | 07 recursion; 08 kompleksitas/struktur data | base case, input kecil/besar yang aman, batas kedalaman, stack/queue/heap kosong dan penuh |
| 05 | 09 search/sort; 10 regex | data kosong/duplikat, binary search pada data terurut, full match, grup ekstraksi, substitusi |
| 06 | 11 file/folder; 12 logging | path relatif, folder kosong, metadata, file hilang, named logger, exception logging tanpa data sensitif |
| 07 | 13 unittest/mock; 14 profiling/refactoring | setUp/subTest, mock return/call, kesetaraan hasil sebelum-sesudah refactor, timeit/cProfile tanpa ambang waktu rapuh |
| 08 | 15 threading/asyncio; 16 capstone terintegrasi | future exception, urutan thread yang tidak deterministik, coroutine/error/cancellation, persistence JSON, import, test capstone |

Tambahkan verifikasi terarah untuk:
- Semua 16 proyek utama dan seluruh blok praktik/bonus yang berlabel Python.
- Semua import standard library pada Python 3.12.7; tidak boleh bergantung pada API yang baru hadir di Python 3.13.
- File I/O hanya dalam `tempfile.TemporaryDirectory()`; uji pemulihan file JSON rusak tanpa menghapus/menimpa sumber data yang valid.
- Concurrency: periksa hasil dan penanganan error, bukan urutan output thread atau waktu eksekusi yang harus selalu sama.
- Logging: pastikan tidak ada password, token, MPIN, atau data pribadi di contoh log.

## Bukti penutupan yang perlu disimpan

- [ ] Versi interpreter Python 3.11.2 untuk QA Advance tercatat.
- [x] Python Advance (40), Python 3.11.2: 53/53 Syntax PASS, 0 error.
- [x] Python Advance (40), Python 3.11.2: runtime blok mandiri PASS, 0 fail; lima snippet/input dilewati untuk eksekusi langsung.
- [ ] Verifikasi penuh Python 3.12.7 dan 3.13.5 untuk modul 39 & 40 — **masih terbuka**.
- [ ] Runtime Python 3.12.7 Intermediate dicatat per batch/proyek; jangan menyamakan hasil lintas versi interpreter.
- [ ] Runtime Python 3.12.7 / 3.13.5 Advance dicatat per batch/proyek.
- [ ] Kasus batas, file rusak, input kosong/invalid, import, dan exception dicatat.
- [ ] Output yang bergantung platform/waktu diberi catatan, bukan dipalsukan menjadi output deterministik.
- [ ] Tidak ada koneksi database, mutasi data, akses secrets, atau perubahan aplikasi selama QA.

**Status QA tercatat:** Python Advance (modul 40) telah diverifikasi pada Python 3.11.2 sesuai hasil di atas. Verifikasi penuh Python 3.12.7 / 3.13.5 untuk modul 39 & 40 tetap **OPEN**. Checklist dan skrip tidak mengubah status aktivasi modul, publikasi, assignment, atau akses siswa.


## Catatan eksekusi environment — 2026-12-30

**Inventaris interpreter yang benar-benar diperiksa pada environment eksekusi ChatGPT:**

| Perintah | Hasil aktual | Status |
|---|---|---|
| `python3 --version` | Python 3.13.5 | Tersedia |
| `python3.13 --version` | Python 3.13.5 | Tersedia |
| `python --version` | Python 3.13.5 | Tersedia |
| `py -3.12 --version` | Launcher `py` tidak tersedia | BLOCKED |
| `py -3.13 --version` | Launcher `py` tidak tersedia | BLOCKED |
| `python3.12 --version` | Executable tidak tersedia | BLOCKED |

**Percobaan menjalankan skrip:** `python3 scripts/qa/check_python_curriculum_syntax.py --module both` dijalankan dengan interpreter Python 3.13.5, tetapi environment ini tidak memiliki checkout repository pada working directory (`/home/oai/scripts/qa/check_python_curriculum_syntax.py` tidak ditemukan). Clone GitHub juga tidak dapat dilakukan dari environment tersebut karena resolusi jaringan GitHub tidak tersedia.

**Status hasil skrip untuk sesi ini: BLOCKED — bukan syntax FAIL.** Tidak ada blok yang dipindai, sehingga jumlah blok PASS/FAIL untuk modul 39 dan 40 pada sesi ini **belum dapat dihitung**. Tidak ada daftar file/topik bermasalah karena parser tidak sempat dijalankan. Python 3.12.7 juga **BLOCKED** karena interpreter tersebut tidak tersedia. Jangan menafsirkan riwayat hasil 3.11.2/3.13.5 di atas sebagai hasil eksekusi ulang pada sesi ini.

Tindak lanjut: jalankan skrip dari checkout repository pada environment yang menyediakan Python 3.13.5 dan, bila diperlukan untuk target 3.12.7, siapkan interpreter tersebut; simpan output lengkap sebelum mengubah status checklist. Tidak ada materi kurikulum yang diubah.

# Audit Standar Kurikulum Python — Bits2Bytes v6

**Tanggal:** 2026-12-26  
**Status:** Snapshot Tahap 1 — audit standar awal selesai pada 2026-12-26. Status authoring dan QA terbaru dicatat di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.  
**Branch acuan:** `preview` (tree identik dengan `main` saat audit).  
**Batas:** dokumentasi kurikulum saja. Tidak ada editor, IDE, terminal produk, Python runtime aplikasi, interpreter, sandbox, code execution service, integrasi, database/Supabase, Auth, infrastruktur, aktivasi, publikasi, deployment, atau perubahan konten modul yang dikerjakan.

## 1. Mandat dan status

Atas instruksi pemilik pada 2026-12-26, ChatGPT mempersiapkan tiga kurikulum editorial yang terpisah:
- Python Beginner
- Python Intermediate
- Python Advance

Persetujuan ini mencakup perancangan, penulisan, audit, dan dokumentasi materi. Ini **bukan** persetujuan membuat runtime module/topic records, module ID, integrasi aplikasi, editor Python, atau akses siswa. Sampai ada otorisasi terpisah, ketiga kurikulum berstatus **draft editorial dalam repository** dan bukan modul aktif.

## 2. Sumber repository yang diperiksa

Audit dilakukan secara read-only pada branch `main` dan `preview`, termasuk:
- `AGENTS.md`, `README.md`
- `docs/AI_AGENT_RESPONSIBILITIES.md`, `docs/AI_HANDOFF.md`, `docs/DECISION_LOG.md`
- `docs/CURRICULUM_MASTER_RULES.md`, `docs/CURRICULUM_AUTHORITY.md`
- `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`, `docs/LESSON_ENGINE_CONTRACT.md`
- Blueprint dan audit MIT App Inventor Beginner, Intermediate, dan Advance
- Blueprint Scratch Intermediate dan Advance
- `src/lib/lesson-engine/student.ts`, `quiz.ts`, `reflection.ts`, `final-boss.ts`, `storage.ts`, serta `src/lib/constants/curriculum.ts`
- `docs/v6/TESTING_AND_E2E_POLICY.md`

Branch `main` berada pada `ea9e670c3601148a5e539bd4bd485ad20c688706`; `preview` berada pada `9a99520941d38a178ac91aa87a27a9a43751d0cd`. Keduanya memiliki tree yang sama saat audit.

Catatan: data konten aktif Scratch Beginner disimpan sebagai runtime data Supabase dan tidak dibaca atau diubah dalam audit ini. Dokumen otoritas repository menyatakan modul 29 sebagai referensi aktif dengan 16 topik, 12 learning nodes/topik, 5 formal Quiz/topik, dan Final Boss 20 soal. Tidak ada asumsi bahwa dokumen lama atau snapshot backup menggantikan data runtime otoritatif.

## 3. Standar Bits2Bytes yang diwarisi

| Elemen | Standar |
|---|---|
| Struktur | 16 topik = 16 pertemuan per modul |
| Learning nodes | 12 node authored per topik; bukan enam workflow stages |
| Project Brief | Tepat empat field: `title`, `description`, `instructions`, `referenceUrl` |
| Proyek | Satu proyek utama yang dapat diselesaikan dan diuji per topik |
| Bonus | Satu Bonus Mission opsional; bukan syarat menyelesaikan proyek utama |
| Cek Pemahaman | Satu soal formatif A/B, tepat dua opsi, satu kunci, feedback benar/salah yang menjelaskan alasan |
| Refleksi | Satu refleksi setelah Cek Pemahaman; tiga prompt standar |
| Formal Quiz | Lima soal/topik; empat opsi string; satu kunci; penjelasan |
| Final Boss | 20 soal integratif per modul |
| Distribusi kunci | Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5 |
| Bahasa | Indonesia jelas, hangat, konkret, ringkas, sesuai usia/jenjang yang ditetapkan |
| Kualitas | Editorial, struktural/payload, teknis, dan runtime harus dilaporkan terpisah |

Enam workflow stages Lesson Engine (Brief, Materi, Praktik, Cek, Tantangan, Kirim Tugas) adalah alur aplikasi, bukan pengganti 12 learning nodes. Python cukup menulis konten yang cocok dengan kerangka yang sudah ada; tidak membuat lesson engine atau stage baru.

## 4. Adaptasi 12 learning nodes untuk Python

Urutan App Inventor tidak boleh disalin mentah karena Python adalah bahasa teks, bukan pemrograman berbasis Designer/Blocks. Gunakan urutan pedagogis Python berikut:

1. **Misi Proyek** — hasil program yang akan dibuat dan kegunaannya.
2. **Kenali Konsep** — ide utama dengan contoh konkret.
3. **Kenali Sintaks** — kata kunci, fungsi, operator, atau struktur Python yang diperlukan.
4. **Baca dan Telusuri Kode** — contoh pendek, penjelasan baris demi baris, serta prediksi output.
5. **Rancang Solusi** — tentukan input, proses, output, dan langkah algoritma.
6. **Praktik 1** — tulis bagian pertama program.
7. **Praktik 2** — tambahkan logika/fitur berikutnya.
8. **Praktik 3** — hubungkan fitur dan tangani variasi input.
9. **Rangkai Program Lengkap** — satu program utuh yang konsisten dengan node praktik.
10. **Uji Program** — skenario input-output, kondisi normal, batas, dan kasus gagal yang relevan.
11. **Debugging** — gejala, penyebab, cara membaca pesan kesalahan, dan perbaikan.
12. **Rangkuman dan Siap Kirim** — cek kriteria keberhasilan, jelaskan solusi, dan siapkan hasil tugas.

Node 10 adalah aktivitas pembelajaran dan spesifikasi uji program. Node ini **tidak** mengharuskan pembangunan atau integrasi editor/runtime Python di Bits2Bytes. Materi boleh menyebut penggunaan Python pada lingkungan belajar yang tersedia secara terpisah tanpa memilih, membangun, atau mengintegrasikan IDE tertentu.

## 5. Kontrak materi dan kode Python

Setiap contoh kode wajib:
- Berupa kode Python yang valid untuk versi Python yang dinyatakan dalam blueprint.
- Memiliki indentasi konsisten dan nama variabel yang bermakna.
- Menjelaskan input, proses, dan output.
- Menyertakan output yang benar bila deterministik.
- Menyebutkan asumsi atau variasi output bila hasil tidak deterministik.
- Tidak mengandalkan library eksternal sebelum library tersebut diajarkan.
- Tidak menyajikan pseudocode sebagai kode Python yang siap dijalankan.
- Memastikan potongan lanjutan jelas menyebut bagian program yang harus dipertahankan; node 9 tetap menyajikan program lengkap.
- Menampilkan kode sebagai **teks Python biasa (text-based coding)**. Jangan mengubah baris kode menjadi balok visual warna-warni atau meniru kategori blok Scratch.
- Jangan memberi warna kategori Scratch pada kata kunci, variabel, fungsi, atau baris kode. Kode harus tetap terbaca sebagai sintaks teks Python.
- Pisahkan label penjelas seperti `Contoh Program:`, `Sprite:`, `Output:`, atau `Hasil:` dari blok kode; label bukan bagian dari kode kecuali memang ditulis sebagai komentar Python.
- Pisahkan kode dan output ke blok masing-masing. Gunakan fence `python` untuk kode Python dan `text` untuk output terminal; jangan memasukkan output ke dalam blok kode.
- Setiap contoh harus mempertahankan sintaks asli Python dan dapat disalin sebagai teks; jangan mengganti sintaks dengan pseudocode visual.

Setiap proyek utama harus berisi tujuan, fitur, Project Brief, langkah pengerjaan, kode lengkap/bertahap, contoh input-output, test cases, kriteria keberhasilan, diagnosis kesalahan, dan satu arah pengembangan opsional. Gunakan data fiktif; jangan meminta data pribadi anak, token, password, API key, atau secret.

Contoh kode dapat diuji dengan interpreter Python standar dalam proses QA editorial yang terpisah. Hal tersebut bukan pembuatan runtime produk. Catat versi Python dan hasil eksekusi; jika hanya ditinjau tanpa dieksekusi, tandai **Belum diuji runtime**.

## 6. Kontrak asesmen dan payload yang diperiksa

### Cek Pemahaman
`lesson_content.formativeCheck` menggunakan:
- `question`
- `options`: tepat dua objek dengan `id` A dan B serta `label`
- `correctOption`: A atau B
- `correctFeedback`
- `incorrectFeedback`

### Formal Quiz
`lesson_content.quiz` berisi tepat lima objek per topik:
- `question`
- `options`: empat string
- `answer_index`: integer 0–3
- `explanation`

### Refleksi
Satu refleksi setelah Cek Pemahaman, menggunakan tiga prompt standar:
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Final Boss
Dokumen editorial menyimpan 20 soal integratif. Kunci jawaban harus seimbang A/B/C/D masing-masing lima. Bentuk penyimpanan runtime Final Boss yang dipakai aplikasi saat ini berbeda dari payload formal Quiz; jangan mengubah kontrak aplikasi atau database dalam pekerjaan editorial ini.

### Kualitas soal
- Tepat satu jawaban benar.
- Distraktor masuk akal dan tidak ambigu.
- Menguji pemahaman serta penerapan, bukan hafalan istilah saja.
- Kunci seimbang dan tidak membentuk pola mudah ditebak.
- Jawaban benar tidak selalu menjadi opsi terpanjang atau paling rinci.
- Penjelasan menerangkan alasan dan miskonsepsi utama.

## 7. Pembedaan tingkat Python

Pembedaan harus didasarkan pada kompleksitas masalah, kemandirian, struktur solusi, dan kualitas rekayasa—bukan sekadar banyaknya sintaks.

| Tingkat | Fokus kompetensi | Bentuk hasil |
|---|---|---|
| Beginner | Membaca dan menulis program sederhana; variabel, input/output, kondisi, loop, string/list dasar, fungsi dasar, debugging awal | Program berbasis teks sederhana dengan satu alur utama |
| Intermediate | Mengelola struktur data, fungsi dan modul, file, exception, algoritma dasar, OOP dasar, dan beberapa fitur yang saling terhubung | Aplikasi berbasis teks/data yang terstruktur dan memiliki beberapa fitur |
| Advance | Desain sistem, OOP lebih matang, iterator/generator/decorator sesuai kebutuhan, type hints, testing, kompleksitas, async/API, arsitektur, optimasi | Aplikasi terintegrasi yang dirancang, diuji, dan dijelaskan secara mandiri |

Aturan antartingkat:
- Konsep yang sudah dikuasai boleh dipakai sebagai prasyarat, tetapi jangan mengulang seluruh pelajarannya.
- Topik Intermediate harus menambah struktur data/abstraksi/persistensi/rekayasa dibanding Beginner.
- Topik Advance harus menambah desain, reliabilitas, pengujian, kinerja, dan integrasi dibanding Intermediate.
- Jangan memasukkan topik lanjutan hanya untuk mengejar istilah populer; pastikan ada tujuan belajar dan proyek yang realistis.

## 8. Keputusan yang perlu dikunci pada blueprint

Informasi berikut belum ditentukan eksplisit oleh instruksi pemilik dan harus ditetapkan secara transparan dalam blueprint sebelum authoring penuh:
- Sasaran usia/kelas untuk tiap tingkat.
- Versi minimum Python yang digunakan sebagai baseline.
- Batas penggunaan standard library dan library eksternal per tingkat.
- Apakah topik Advance tentang API/asynchronous memerlukan endpoint publik tertentu; bila ya, verifikasi ketersediaan, privasi, dan fallback sebelum materi ditulis.

Jangan mengarang target usia atau menjadikan akses ke layanan pihak ketiga sebagai prasyarat tersembunyi. Usulkan pilihan yang masuk akal beserta alasannya untuk persetujuan pemilik bila keputusan tersebut memengaruhi cakupan secara material.

## 9. Audit mutu dan status pengujian

Setiap modul harus melewati empat audit terpisah:
1. **Editorial:** bahasa, usia, urutan, kedalaman, kejelasan, duplikasi, dan relevansi proyek.
2. **Struktural:** 16 topik, 192 node, 16 brief/proyek/bonus/check/refleksi, 80 Quiz, 20 Final Boss, serta distribusi kunci.
3. **Teknis:** sintaks, API standard library/library yang digunakan, asumsi versi, tipe data, algoritma, error handling, keamanan data, dan ketepatan output.
4. **Runtime kode:** jalankan contoh dan proyek dengan versi Python yang dinyatakan; catat perintah, input, output aktual, dan hasil. Jangan menyebut pemeriksaan statis sebagai runtime PASS.

Status harus jujur: **PASS**, **FAIL**, **SKIPPED**, **BLOCKED**, **N/A**, atau **Belum diuji** dengan alasan/bukti. Pengujian ini hanya memverifikasi materi Python, bukan editor atau runtime Bits2Bytes.

## 10. Batas perubahan

- Authoring selanjutnya hanya di dokumentasi kurikulum pada branch `preview`.
- Jangan mengubah modul Scratch/App Inventor yang sudah ada.
- Jangan mengubah source aplikasi, editor, IDE, terminal, runtime/interpreter produk, code execution, sandbox, API, backend, database/Supabase, Auth/MPIN, secrets, CI/CD, Vercel, atau infrastruktur.
- Jangan membuat module ID/topic ID, row, migration, seed, enrollment, assignment, publication, atau student release.
- Jangan deploy atau merge ke `main` tanpa persetujuan terpisah.
- Jika di masa depan ada kebutuhan integrasi yang tidak dapat dipenuhi oleh kontrak yang sudah ada, dokumentasikan sebagai blocker dan minta persetujuan; jangan membuat workaround.

## 11. Hasil Tahap 1

- Standar Bits2Bytes dan kontrak Lesson Engine untuk materi telah ditinjau.
- Adaptasi 12 learning nodes untuk Python ditetapkan sebagai usulan kerja editorial.
- Kontrak asesmen dan bentuk payload terdokumentasi.
- Batas tiga tingkat dan empat lapis QA ditetapkan.
- **Catatan historis:** pada saat audit standar awal ini dibuat, belum ada topik Python yang diauthor. Status terkini telah berubah: Beginner 16/16 topik selesai; hasil struktur, runtime, dan output reconciliation ada di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.

**Urutan kerja yang berlaku:** tuntaskan audit editorial mendalam Beginner terlebih dahulu. Setelah Beginner dinyatakan selesai, baru mulai Intermediate, lalu Advance.


## 11. Pratinjau konsep dari topik mendatang

Atas keputusan pemilik pada 2026-12-26, materi Python yang ditulis berikutnya boleh memperkenalkan konsep kecil dari topik yang akan datang sebagai pemanasan. Setiap penggunaan pertama wajib disertai penjelasan singkat, konkret, dan sesuai jenjang. Pratinjau tidak boleh menjadi prasyarat tersembunyi, menggantikan pembelajaran utama, atau menaikkan target kompetensi topik. Pembahasan lengkap tetap dilakukan pada topik yang dijadwalkan. Keputusan ini berlaku ke depan dan tidak mewajibkan revisi retroaktif pada materi yang telah ditulis.


## 12. Penutupan Python Beginner — 2026-12-26

Python Beginner dinyatakan **FINAL untuk kurikulum dan dokumentasi** setelah audit manual 80 Formal Quiz, 20 Final Boss, Capstone Topik 16, konsistensi lintas dokumen, struktur 16 topik/192 nodes, distribusi kunci, dan bukti runtime Python 3.13.5 ditutup. Tidak ada kunci salah atau jawaban benar kedua yang memerlukan perubahan substansi. Satu redaksi Topik 09 Formal Quiz Q3 diperjelas agar asumsi jumlah pemanggilan print pada setiap iterasi tertulis eksplisit.

Tahap kurikulum berikutnya adalah Python Intermediate untuk kelas 7–9 SMP. Python Advance (SMA) menunggu Intermediate selesai. Batas kerja tetap kurikulum, materi, dan dokumentasi; bukan editor/runtime aplikasi, integrasi, database, aktivasi, publikasi, atau pelepasan akses siswa.


## 13. Python Intermediate — blueprint and initial authoring (2026-12-26)

Python Beginner has been closed as FINAL for curriculum and documentation. The next approved sequence is Python Intermediate for SMP grades 7–9, followed later by Python Advance for SMA.

- Blueprint: `docs/PYTHON_INTERMEDIATE_16_TOPIC_BLUEPRINT.md` (16 topics).
- Initial draft: `docs/PYTHON_INTERMEDIATE_BATCH_01_TOPICS_01-02.md` (2/16 topics).
- Scope: Python 3.12+, standard library only, text-based code examples, no Bits2Bytes editor/runtime or application integration.
- Planned progression includes tuples, sets, dictionaries, nested structures, advanced functions, modules, exceptions, text files, JSON, CSV, OOP basics, testing, and an integrated local-data capstone.
- Intermediate remains in draft authoring. Editorial, structural, technical, and runtime audits are pending; do not mark the new batch final or runtime-tested until evidence is recorded.
- No module/topic IDs, database records, activation, publication, enrollment, assignment, student release, deployment, or merge.


## 14. Python Intermediate Batch 02 — initial structural and runtime check (2026-12-26)

Batch 02 has been authored in `docs/PYTHON_INTERMEDIATE_BATCH_02_TOPICS_03-04.md`.

- Topic 03: Tuple — tuple creation, indexing, unpacking, single-item tuple, immutable sequence choice.
- Topic 04: Set — uniqueness, membership, add/discard, union/intersection/difference, and sorted display.
- Structural result: 2/2 topics; 24/24 learning nodes; 2/2 Project Briefs with exactly four fields; 2/2 main projects; 2/2 Bonus Missions; 2/2 A/B comprehension checks; 2/2 reflections; 10/10 Formal Quiz questions.
- Quiz key positions: Topic 03 C-D-A-B-C; Topic 04 D-A-B-C-D. This follows the four-topic rotation in the Intermediate blueprint.
- Both complete main project scripts were executed successfully with Python 3.13.5. Representative tuple and set operations were also asserted successfully.
- Runtime scope is limited to the two main projects and listed representative operations. This does not establish that every example, every learner exercise, or every possible input path has been executed.
- Editorial review and broader static/runtime QA for the whole Intermediate module remain pending. Batch 02 remains draft, not final.
- No application/runtime integration, database, IDs, activation, publication, student access, deployment, or merge was performed.


## 15. Python Intermediate Batch 03 — Topik 05–06 (2026-12-26)

Batch 03 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_03_TOPICS_05-06.md`.

- Topik 05: Dictionary — key/value, membaca dan memperbarui data, `get()`, `pop()`, `del`, `items()`, dan dictionary bersarang.
- Topik 06: Struktur Data Bersarang — list of dictionaries, akses bertingkat, penelusuran record, pencarian, pembaruan, dan ringkasan nilai.
- Pemeriksaan struktur: 2 topik; 24/24 learning nodes; 2 Project Brief; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Project Brief ditulis dengan empat field standar. Posisi kunci Formal Quiz: Topik 05 A-B-C-D-A dan Topik 06 B-C-D-A-B.
- Kedua proyek utama dijalankan pada Python 3.13.5 dan menghasilkan output sesuai contoh yang ditulis.
- Runtime yang dikonfirmasi terbatas pada dua proyek utama. Seluruh snippet praktik, semua variasi input, dan seluruh jalur batas belum diuji; jangan menyatakan runtime QA batch lengkap.
- Batch 03 masih draft. Audit editorial, distraktor, teknis seluruh snippet, dan runtime yang lebih luas masih perlu dilakukan. Progress authoring Intermediate menjadi 6/16 topik.
- Tidak ada perubahan aplikasi, editor/runtime, database, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


## 16. Python Intermediate Batch 04 — Topik 07–08 (2026-12-26)

Batch 04 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_04_TOPICS_07-08.md`.

- Topik 07: Fungsi Lebih Fleksibel dan Terstruktur — parameter default, keyword arguments, return, dan scope sederhana.
- Topik 08: Memecah Program Menjadi Modul — standard library, modul buatan sendiri, import, dan blok `if __name__ == "__main__":`.
- Pemeriksaan struktur awal: 2 topik; 24 learning nodes; 2 Project Brief; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Project Brief memakai empat field standar. Rotasi kunci Formal Quiz: Topik 07 A-B-C-D-A; Topik 08 B-C-D-A-B.
- Runtime Python 3.13.5: kalkulator biaya diuji untuk kasus default, biaya tambahan, peserta nol, dan output ringkasan. Aplikasi agenda modular diuji dengan menjalankan main.py, menjalankan agenda_tools.py langsung, serta memastikan import tidak menjalankan demo helper.
- Pengujian runtime tersebut terbatas pada skenario yang disebut; tidak membuktikan semua listing, seluruh jalur, atau seluruh kasus batas.
- Batch 04 masih draft. Audit editorial, distraktor, teknis seluruh snippet, dan QA lebih luas masih terbuka. Progress authoring Intermediate menjadi 8/16 topik.
- Tidak ada perubahan aplikasi, editor/runtime, database, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.

## 17. Python Intermediate Batch 05 — Topik 09–10 (2026-12-26)

Batch 05 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_05_TOPICS_09-10.md`.

- Topik 09: Menangani Kesalahan dengan Exception — `try`, `except` spesifik, `else`, `finally`, validasi, dan `raise ValueError`.
- Topik 10: Membaca dan Menulis File Teks — mode `r/w/a`, `with open()`, UTF-8, `pathlib.Path`, dan `FileNotFoundError`.
- Pemeriksaan struktur awal: 2 topik; 24/24 learning nodes; 2 Project Brief dengan empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Posisi kunci Formal Quiz: Topik 09 A-B-C-D-A; Topik 10 B-C-D-A-B. Konsisten dengan rotasi empat topik pada blueprint.
- Runtime Python 3.13.5: enam skenario proyek Topik 09 dan empat skenario proyek Topik 10 dijalankan di folder sementara. Semua skenario terpilih selesai tanpa crash; pemeriksaan batas/input dan perilaku append sesuai harapan.
- Runtime belum mencakup semua listing praktik/bonus, seluruh jalur input, atau versi interpreter lain. Tidak mengklaim QA runtime lengkap.
- Batch 05 masih draft; audit editorial, distraktor, teknis seluruh snippet, dan QA lebih luas tetap terbuka. Progress authoring Intermediate menjadi 10/16 topik.
- Tidak ada perubahan aplikasi, editor/runtime, database, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


## 18. Python Intermediate Batch 06 — Topik 11–12 (2026-12-26)

Batch 06 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_06_TOPICS_11-12.md`.

- Topik 11: Menyimpan Data Terstruktur dengan JSON — `json.dump()`, `json.load()`, pemeriksaan bentuk dictionary dan key wajib, serta penanganan file hilang/JSON rusak.
- Topik 12: Mengolah Data CSV — `csv.DictReader()`, `csv.DictWriter()`, validasi header/nama/skor, perhitungan ringkasan, dan penulisan CSV.
- Pemeriksaan struktur: 2 topik; 24 learning nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Rotasi kunci: Topik 11 A-B-C-D-A; Topik 12 B-C-D-A-B.
- Runtime Python 3.13.5: proyek JSON lulus empat skenario (simpan/baca valid, JSON rusak, tipe data bukan dictionary, key wajib hilang). Proyek CSV lulus tujuh skenario (file hilang, data valid dan ringkasan terverifikasi, header salah, nama kosong, skor teks, skor di luar rentang, tanpa record).
- Pengujian dilakukan pada folder sementara. Hasil ini terbatas pada dua proyek utama dan skenario yang disebut; tidak membuktikan seluruh snippet, semua variasi jalur, atau kompatibilitas lintas versi.
- Batch 06 masih draft; audit editorial dan teknis menyeluruh modul Intermediate tetap terbuka. Progress authoring menjadi 12/16 topik (75%).
- Tidak ada perubahan aplikasi, editor/runtime, database, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


## 19. Python Intermediate Batch 07 — Topik 13–14 (2026-12-26)

Batch 07 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_07_TOPICS_13-14.md`.

- Topik 13: OOP Dasar — Class dan Object, attribute, `__init__()`, `self`, validasi object.
- Topik 14: Method dan Hubungan Antarobjek — method instance, perubahan attribute, object sebagai argumen, komposisi sederhana menggunakan list object.
- Pemeriksaan struktur: 2 topik; 24 learning nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Rotasi kunci: Topik 13 A-B-C-D-A; Topik 14 B-C-D-A-B.
- Runtime Python 3.13.5: proyek Topik 13 dijalankan dan output valid serta penolakan nama kosong/energi di luar rentang diverifikasi. Proyek Topik 14 dijalankan dan kondisi tim kosong, penambahan object, penolakan tipe salah, energi cukup/tidak cukup, serta daftar akhir diverifikasi.
- Hasil runtime terbatas pada proyek utama dan skenario yang disebut. Seluruh snippet praktik/bonus, seluruh jalur, dan kompatibilitas lintas versi belum diklaim.
- Batch 07 masih draft; audit editorial dan teknis menyeluruh Intermediate tetap terbuka. Progress authoring menjadi 14/16 topik (87,5%).
- Tidak ada perubahan aplikasi, editor/runtime, database, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


## 20. Python Intermediate Batch 08 — Topik 15–16 (2026-12-26)

Batch 08 ditambahkan pada `docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md`.

- Topik 15: Pengujian, Debugging, dan Refactoring — `unittest`, assertion, test normal/batas, pembacaan kegagalan, refactoring.
- Topik 16: Capstone Pengelola Perpustakaan Mini — struktur data, class/object, method, modul, exception, pathlib, JSON, dan aplikasi teks.
- Pemeriksaan struktur: 2 topik; 24 learning nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek Pemahaman A/B; 2 Refleksi; 10 Formal Quiz.
- Rotasi kunci: Topik 15 C-D-A-B-C; Topik 16 D-A-B-C-D.
- Runtime Python 3.13.5: delapan unit test proyek Topik 15 lulus. Capstone diuji pada skenario terpilih: katalog awal kosong, dua buku, ID duplikat ditolak, peminjaman dan pinjam ulang ditolak, pengembalian, simpan/muat ulang, dan JSON rusak ditolak tanpa menimpa file.
- Pengujian tidak membuktikan seluruh jalur menu, seluruh variasi data rusak, seluruh snippet praktik/bonus, atau kompatibilitas lintas versi.
- Authoring materi mencapai 16/16 topik (100%), tetapi modul masih DRAFT sampai audit akhir seluruh topik, 80 Formal Quiz, distribusi kunci A/B/C/D 20 masing-masing, Final Boss 20 soal (5 per huruf), serta audit editorial/teknis/runtime selesai.
- Tidak ada perubahan aplikasi, editor/runtime, database, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


## 21. Python Intermediate — audit struktural dan rotasi kunci (2026-12-26)

- Audit struktur PASS: 16 topik, 192 nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission, 16 Cek A/B, 16 Refleksi tiga prompt, 80 Formal Quiz.
- Rotasi kunci global diselaraskan pada Batch 04, 06, dan 07. Distribusi seluruh 80 Formal Quiz: A=20, B=20, C=20, D=20.
- Final Boss 20 soal dibuat dengan distribusi kunci A/B/C/D = 5/5/5/5.
- Lihat `docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md` untuk bukti struktur dan daftar gate tersisa.
- Status modul tetap DRAFT: audit editorial, review semantik kunci/distraktor, pemeriksaan seluruh snippet/output, dan runtime tests yang belum tercatat masih terbuka.


- Pemeriksaan ulang 16 bagian topik setelah koreksi: struktur lengkap 192 nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission, 16 Cek A/B, 16 Refleksi tiga prompt, dan 80 Formal Quiz.
- Delapan proyek utama Batch 01–04 dijalankan pada Python 3.13.5; semuanya exit code 0 dan output utama cocok dengan contoh. Topik 08 juga menjalani uji pemisahan modul dan import-only.
- Final Boss 20 soal: empat opsi per soal, 20 kunci, distribusi A/B/C/D = 5 masing-masing. Audit editorial dan review semantik masih terbuka.


## 22. Python Intermediate — status QA terbaru (2026-12-26)

- Editorial dan semantik: PASS untuk 16/16 topik, 80/80 Formal Quiz, dan 20/20 Final Boss.
- Struktur: PASS untuk 16 topik/192 nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission, 16 Cek A/B, 16 Refleksi, 80 Quiz, dan Final Boss 20.
- Kunci Formal Quiz seimbang A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Penjelasan tersedia untuk seluruh 80 Formal Quiz dan 20 Final Boss.
- Pemeriksaan sintaks AST seluruh 128 fenced Python code blocks: 128/128 lulus pada Python 3.13.5.
- Catatan status awal ini superseded oleh Bagian 23: seluruh 128 blok Python telah dieksekusi pada Python 3.13.5. Tidak diklaim semua kombinasi input telah diuji.
- Baseline Python 3.12+; verifikasi interpreter 3.12 belum tersedia. Status Intermediate **DRAFT, belum FINAL**. Python Advance menunggu semua gate di docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md selesai.
- Tidak ada perubahan aplikasi, editor/runtime produk, database, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


### Pembaruan runtime seluruh Python Intermediate — 2026-12-26

- Seluruh 128 blok kode Python dari Batch 01–08 telah dieksekusi pada Python 3.13.5 tanpa exception. Snippet yang bergantung pada konteks node sebelumnya dijalankan sebagai rangkaian.
- Pengujian file I/O memakai direktori sementara terisolasi. Skenario runtime terpilih pada seluruh 16 proyek utama juga telah diuji.
- Batas bukti: belum dilakukan perbandingan otomatis karakter-per-karakter terhadap seluruh blok Output; jalur input-edge tambahan masih perlu direview.
- Interpreter Python 3.12 tidak tersedia, sehingga kompatibilitas lintas versi belum terverifikasi langsung. Jangan menyebut modul FINAL sebelum gate ini dan review output ditutup.
- Rincian per batch dan batas interpretasi: docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md.


## 23. Python Intermediate — checkpoint QA runtime (2026-12-26)

- Authoring: 16/16 topik; audit struktur, editorial, dan semantik lulus.
- Struktur: 192 learning nodes; 16 Project Brief empat field; 16 proyek utama; 16 Bonus Mission; 16 Cek Pemahaman A/B; 16 Refleksi; 80 Formal Quiz; Final Boss 20 soal.
- Distribusi kunci: Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5.
- Python 3.13.5: 128/128 fenced Python blocks dieksekusi tanpa exception; contoh kode/output ditinjau manual di seluruh batch, tetapi rekonsiliasi menyeluruh setiap blok Output belum dilakukan. Skenario runtime terpilih pada 16 proyek utama lulus.
- Batas bukti: review contoh kode/output dilakukan manual; rekonsiliasi menyeluruh setiap blok Output belum dilakukan, dan tidak diklaim semua kombinasi input yang mungkin telah diuji.
- **BLOCKED:** verifikasi runtime pada Python 3.12 karena interpreter tidak tersedia. Baseline blueprint tetap Python 3.12+; tidak ada klaim kompatibilitas Python 3.12.
- Status Python Intermediate tetap **DRAFT, belum FINAL** sampai verifikasi versi minimum ditutup. Python Advance tetap menunggu Intermediate FINAL.
- Scope hanya kurikulum/materi/dokumentasi pada branch `preview`; tidak ada perubahan aplikasi, editor/runtime, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment/student release, CI/CD, deployment, atau merge.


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

## Checkpoint Python Intermediate — Python 3.12.7

Pengguna melaporkan pemeriksaan sintaks seluruh blok Python Intermediate berhasil menggunakan Python 3.12.7. Catatan ini membuktikan pemeriksaan grammar melalui `compile()` berdasarkan laporan pengguna; bukan bukti eksekusi runtime. Intermediate tetap DRAFT sampai uji runtime Python 3.12.7 selesai. Python Advance menunggu Intermediate FINAL.


## Penutupan checkpoint Intermediate — 2026-12-26

Pengguna telah memasang Python 3.12.7 dan melaporkan pemeriksaan sintaks berhasil. Uji runtime Python 3.12.7 tidak dilanjutkan atas keputusan pengguna. Dengan demikian, Intermediate tetap **DRAFT**: penyusunan materi dan audit statis selesai, tetapi verifikasi runtime khusus Python 3.12.7 belum dikonfirmasi. Python Advance tetap menunggu keputusan untuk memulai setelah status Intermediate disepakati. Tidak ada perubahan aplikasi, database, CI/CD, atau deployment.

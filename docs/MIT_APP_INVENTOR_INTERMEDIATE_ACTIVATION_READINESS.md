# MIT App Inventor Intermediate — Activation Readiness

**Status:** Konten Intermediate telah diimpor dan diverifikasi di Supabase sebagai draft. Modul belum diaktifkan, belum ada topik dipublikasikan, belum ditugaskan, dan belum tersedia untuk siswa.


## 0. Runtime import — verified 2026-12-26

- Supabase project: `enfqoofluceqrlcjemfu`.
- Module: **ID 37**, `MIT App Inventor Intermediate — 16 Topik`, level `intermediate`, gamification `mimo`, `is_active = false`.
- Topics: **IDs 264–279**, order index 0–15, all `status = draft`.
- Imported content: **192 learning nodes**, 16 four-field Project Briefs, 16 A/B checks with feedback, 16 three-prompt reflections, 16 Bonus Missions, and **80 Formal Quiz** questions with explanations.
- Formal Quiz answer-key distribution: A/B/C/D = 20/20/20/20.
- Final Boss: assessment **ID 8**, 20 questions; answer-key distribution A/B/C/D = 5/5/5/5. The existing assessment-question schema has no explanation column; Final Boss explanations remain in the editorial source and are not a runtime requirement.
- Verification query confirmed 16/16 topics populated, 16/16 draft, 0 published, module inactive, and all assessment counts above.
- Import does **not** activate the module, publish topics, enroll/assign students, or release access.

## 1. Sumber konten kanonis

- [Blueprint 16 Topik](MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md)
- [Batch 1 — Topik 1–4](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md)
- [Batch 2 — Topik 5–8](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md)
- [Batch 3 — Topik 9–12](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md)
- [Batch 4 — Topik 13–16](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md)
- [Final Boss 20 Soal](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md)
- [Audit Statis](MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md)

Konten tervalidasi secara statis: 16 topik, 192 learning nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission opsional, 16 Cek Pemahaman A/B, 16 Refleksi, 80 Quiz formal dengan pembahasan, dan 20 soal Final Boss. Editor MIT, Companion, perangkat Android, dan APK belum diuji; sesuai batas tugas sebelumnya, pengujian tersebut tidak termasuk persiapan ini.

## 2. Dukungan aplikasi yang sudah tersedia

Pemeriksaan source pada branch preview menunjukkan jalur aplikasi berikut sudah berbasis data modul/topik, bukan ID Scratch yang tetap:

- Admin → Materi & Proyek mengambil modul dengan judul berawalan MIT App Inventor dan menampilkan topiknya read-only. Modul Intermediate akan muncul di Admin setelah record modul dan topiknya tersedia di runtime.
- Staff Topic Preview sudah membaca project, learningPath, formativeCheck, challenge, quiz, dan review dari lesson_content.
- Student enrollment dan Quest Map memilih modul berdasarkan enrollment aktif. Workspace mengambil module_id dari topic yang dibuka.
- Formal Quiz memvalidasi lima soal per topik, empat opsi, answer_index 0–3, dan explanation; ini cocok dengan struktur Intermediate.
- Final Boss mengambil assessment dari modul terpilih dan memerlukan tepat 20 soal.
- Tidak diperlukan koneksi/API/akun/sinkronisasi ke platform MIT App Inventor.

Perbaikan presentasi yang disertakan dalam persiapan ini menghilangkan label Scratch Beginner yang sebelumnya masih muncul pada Quest Map, pesan Tutor, dashboard, dan umpan balik Final Boss generik.

## 3. Kontrak data runtime untuk tim database

Tidak ada ID yang boleh ditebak. Tim pemilik database perlu memeriksa pola import modul App Inventor Beginner (module 36) dan membuat Intermediate menggunakan skema serta proses yang sudah disetujui. Persyaratan kontennya:

### Module

- Judul: MIT App Inventor Intermediate — 16 Topik.
- Level: intermediate; deskripsi dan metadata audiens mengikuti blueprint (SMP kelas 7–9).
- Awalnya is_active = false; jangan aktifkan hanya karena data berhasil diimpor.
- Kembalikan module ID runtime yang benar setelah import.

### Topics

- Tepat 16 topic rows, urutan order_index 0–15, masing-masing terhubung ke module ID yang dikembalikan database.
- Gunakan ID topic hasil database dan engine_topic_id unik yang stabil; jangan menyalin ID Beginner atau Scratch.
- Saat persiapan/import awal: status draft, belum ada published_at, tidak ada jadwal, assignment, enrollment, release, atau progress siswa.
- Setiap lesson_content harus memuat:
  - project: title, description, instructions, referenceUrl.
  - learningPath: tepat 12 node berurutan sesuai batch topik.
  - formativeCheck: satu pertanyaan, tepat dua opsi A/B, correctOption, correctFeedback, incorrectFeedback.
  - challenge: Bonus Mission spesifik dan opsional.
  - quiz: tepat lima objek; tiap objek memiliki question, empat string options, answer_index integer 0–3, dan explanation.
  - review: ringkasan learned dan/atau keyConcepts sesuai dokumen sumber.

### Final Boss

- Buat satu assessment yang terhubung ke module ID hasil database, berisi tepat 20 soal berurutan.
- Gunakan skema assessment/answer-key yang sudah ada di runtime; jangan menebak nama kolom kunci jawaban atau membuat tabel/RPC/migration baru.
- Verifikasi kunci dari dokumen Final Boss: A/B/C/D = 5/5/5/5.

## 4. Urutan aktivasi setelah handoff

1. Tim database memeriksa schema, constraints, dan import module 36; menyiapkan/import Intermediate sebagai draft sesuai kontrak di atas, lalu memberikan module ID dan 16 topic ID yang benar.
2. ChatGPT memverifikasi record melalui jalur aplikasi yang sudah tersedia dan melakukan audit Admin Preview read-only untuk seluruh 16 topik, termasuk Quiz/Final Boss presentation. Tidak menulis data runtime.
3. Jalankan Typecheck, Unit, Production Build, dan Playwright E2E pada exact Preview SHA. Catat skenario yang benar-benar dijalankan.
4. Lakukan review pemilik terhadap modul dan hasil runtime. Publikasi topik, is_active, Final Boss availability, enrollment, assignment, jadwal, dan release siswa adalah operasi data terpisah oleh pemilik database setelah persetujuan eksplisit.
5. Hanya setelah pemilik memberi instruksi aktivasi yang spesifik, tim berwenang menjalankan perubahan status/publikasi dan assignment sesuai prosedur keamanan yang ada.

## 5. Batas yang tidak dikerjakan dalam persiapan ini

- Tidak membuat atau mengubah module/topic/assessment rows, schema, SQL, migration, RPC, trigger, RLS, Storage, atau data siswa.
- Tidak menebak module ID/topic ID.
- Tidak mengaktifkan, memublikasikan, menjadwalkan, meng-enroll, meng-assign, atau merilis topik kepada siswa.
- Tidak mengubah Auth/MPIN, secrets, backend authorization, CI/CD, Vercel, merge, atau Production.
- Tidak membuat fallback mock/localStorage dan tidak menghubungkan aplikasi ke layanan MIT eksternal.

**Definition of ready:** kode aplikasi dapat menyajikan konten Intermediate melalui kontrak yang sama setelah data draft valid tersedia; aktivasi runtime tetap menunggu import oleh pemilik database, verifikasi exact IDs, QA, dan persetujuan aktivasi.


## 6. Temuan integrasi lintas-role — handoff wajib

Audit source Preview menemukan satu ketergantungan backend yang belum boleh diubah oleh ChatGPT:

- `src/app/api/tutor/reports/[meetingId]/[studentId]/route.ts` mengisi `module_name: "Scratch Beginner"` secara tetap saat menyimpan ke tabel operasional `session_reports`.
- Untuk sesi Intermediate, nilai metadata laporan berpotensi salah walaupun judul topik dan alur Tutor sudah module-driven.
- Pemilik backend perlu mengubahnya agar nama modul berasal dari relasi topik/modul yang sudah diverifikasi oleh `getTutorReportDetail` (atau read path server yang setara), dengan validasi akses yang tetap sama. Jangan menebak nama modul dari input klien.
- Ini menyentuh API/backend dan penulisan data laporan, sehingga ChatGPT tidak mengubahnya. Handoff ini bukan izin untuk migrasi/schema atau mutasi data.

Perbaikan presentasi yang aman pada Preview: empty state daftar Laporan Tutor menggunakan istilah netral “modul yang aktif”, bukan Scratch Beginner.

Sebelum Intermediate dinyatakan siap operasional, pemilik backend harus menyelesaikan dan menguji handoff tersebut. Tidak ada runtime data Intermediate yang dibuat oleh perubahan ini.

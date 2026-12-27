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

- Admin → Materi & Proyek mengambil modul dengan judul berawalan MIT App Inventor dan menampilkan topiknya read-only. Record module 37 dan 16 topiknya tersedia; source-level audit untuk daftar Admin dan route preview lulus. Visual audit dengan sesi Admin nyata belum dapat dilakukan.
- Staff Topic Preview sudah membaca project, learningPath, formativeCheck, challenge, quiz, dan review dari lesson_content.
- Student enrollment dan Quest Map memilih modul berdasarkan enrollment aktif. Workspace mengambil module_id dari topic yang dibuka.
- Formal Quiz memvalidasi lima soal per topik, empat opsi, answer_index 0–3, dan explanation; ini cocok dengan struktur Intermediate.
- Final Boss mengambil assessment dari modul terpilih dan memerlukan tepat 20 soal.
- Tidak diperlukan koneksi/API/akun/sinkronisasi ke platform MIT App Inventor.

Perbaikan presentasi yang disertakan dalam persiapan ini menghilangkan label Scratch Beginner yang sebelumnya masih muncul pada Quest Map, pesan Tutor, dashboard, dan umpan balik Final Boss generik.

## 3. Kontrak data runtime — hasil import

Kontrak berikut telah dipenuhi dengan pola schema module 36. Tidak ada schema baru atau migration dibuat. Persyaratan dan hasil import:

### Module

- Judul: MIT App Inventor Intermediate — 16 Topik.
- Level: intermediate; deskripsi dan metadata audiens mengikuti blueprint (SMP kelas 7–9).
- Awalnya is_active = false; jangan aktifkan hanya karena data berhasil diimpor.
- Hasil: module ID **37**.

### Topics

- Tepat 16 topic rows, urutan order_index 0–15, masing-masing terhubung ke module ID yang dikembalikan database.
- Hasil: topic IDs **264–279**, masing-masing menggunakan engine_topic_id UUID unik yang dibuat database; tidak menyalin ID Beginner atau Scratch.
- Saat persiapan/import awal: status draft, belum ada published_at, tidak ada jadwal, assignment, enrollment, release, atau progress siswa.
- Setiap lesson_content harus memuat:
  - project: title, description, instructions, referenceUrl.
  - learningPath: tepat 12 node berurutan sesuai batch topik.
  - formativeCheck: satu pertanyaan, tepat dua opsi A/B, correctOption, correctFeedback, incorrectFeedback.
  - challenge: Bonus Mission spesifik dan opsional.
  - quiz: tepat lima objek; tiap objek memiliki question, empat string options, answer_index integer 0–3, dan explanation.
  - review: ringkasan learned dan/atau keyConcepts sesuai dokumen sumber.

### Final Boss

- Hasil: assessment ID **8**, terhubung ke module 37, berisi tepat 20 soal berurutan.
- Gunakan skema assessment/answer-key yang sudah ada di runtime; jangan menebak nama kolom kunci jawaban atau membuat tabel/RPC/migration baru.
- Verifikasi kunci dari dokumen Final Boss: A/B/C/D = 5/5/5/5.

## 4. Langkah tersisa sebelum aktivasi

1. Source-level audit Admin dan Staff Topic Preview selesai; visual audit memakai akun Admin/Tutor nyata dan pengujian interaktif Student masih tersisa. Tutor preview memang mensyaratkan topik published serta meeting milik Tutor, sehingga belum dapat dibuka untuk topik draft.
2. Selesaikan handoff Tutor Reports API yang masih mengisi module_name Scratch Beginner secara tetap; backend owner harus menyelesaikannya dengan relasi topik→modul terverifikasi.
3. Pada Preview SHA `e3236dc0acda4dced15900447999e6ab579b0e41`, Typecheck, Unit, Production Build, Migration Smoke, Playwright E2E, dan PR E2E Gate telah lulus; deployment Preview berstatus READY. Setiap commit baru tetap memerlukan CI/E2E exact-SHA.
4. Lakukan review pemilik terhadap konten dan hasil runtime. Publikasi topik, is_active, Final Boss availability, enrollment, assignment, jadwal, dan release siswa adalah operasi data terpisah yang membutuhkan persetujuan eksplisit.
5. Hanya setelah pemilik memberi instruksi aktivasi yang spesifik, lakukan perubahan status/publikasi dan assignment sesuai prosedur keamanan yang ada.

## 5. Batas yang tidak dikerjakan dalam persiapan ini

- Tidak mengubah schema, SQL/migration, RPC, trigger, RLS, Storage, atau data siswa di luar import konten yang secara khusus diotorisasi untuk module 37, topic 264–279, dan assessment 8.
- ID module/topic/assessment telah diverifikasi; jangan membuat ulang atau menggandakan record.
- Tidak mengaktifkan, memublikasikan, menjadwalkan, meng-enroll, meng-assign, atau merilis topik kepada siswa.
- Tidak mengubah Auth/MPIN, secrets, backend authorization, CI/CD, Vercel, merge, atau Production.
- Tidak membuat fallback mock/localStorage dan tidak menghubungkan aplikasi ke layanan MIT eksternal.

**Definition of ready:** data runtime lengkap dan terverifikasi sebagai draft. Modul belum siap dibuka untuk siswa sampai Admin/Staff/Student preview diaudit, handoff Tutor Reports diselesaikan, CI/E2E exact-SHA lulus, dan pemilik memberi persetujuan aktivasi/publikasi.


## 6. Temuan integrasi lintas-role — handoff wajib

Audit source Preview menemukan satu ketergantungan backend yang belum boleh diubah oleh ChatGPT:

- `src/app/api/tutor/reports/[meetingId]/[studentId]/route.ts` mengisi `module_name: "Scratch Beginner"` secara tetap saat menyimpan ke tabel operasional `session_reports`.
- Untuk sesi Intermediate, nilai metadata laporan berpotensi salah walaupun judul topik dan alur Tutor sudah module-driven.
- Pemilik backend perlu mengubahnya agar nama modul berasal dari relasi topik/modul yang sudah diverifikasi oleh `getTutorReportDetail` (atau read path server yang setara), dengan validasi akses yang tetap sama. Jangan menebak nama modul dari input klien.
- Ini menyentuh API/backend dan penulisan data laporan, sehingga ChatGPT tidak mengubahnya. Handoff ini bukan izin untuk migrasi/schema atau mutasi data.

Perbaikan presentasi yang aman pada Preview: empty state daftar Laporan Tutor menggunakan istilah netral “modul yang aktif”, bukan Scratch Beginner.

Sebelum Intermediate dinyatakan siap operasional, pemilik backend harus menyelesaikan dan menguji handoff tersebut. Runtime content sudah diimpor ke module 37; batasan ini hanya menyangkut ketepatan metadata Tutor Reports.


## 7. Audit runtime dan alur preview — 2026-12-26

### Validasi data Supabase

Query agregat terbaru pada module 37 mengonfirmasi:

- Module 37 tetap `is_active = false`.
- 16/16 topik ada dan seluruhnya `draft`; 0 published.
- 16/16 memiliki tepat 12 learning nodes.
- 16/16 memiliki Project Brief dengan empat field wajib.
- 16/16 memiliki Cek Pemahaman A/B dengan kunci dan kedua feedback.
- 16/16 memiliki lima soal Formal Quiz.
- 16/16 memiliki Bonus Mission.
- 16/16 memiliki `review.learned` dan `review.keyConcepts`.
- Final Boss assessment 8 memiliki 20 soal.

### Pemeriksaan source Admin/Staff/Student

- `src/app/admin/lessons/page.tsx` mengambil modul dengan filter `title.ilike."MIT App Inventor%"`; topik non-archived ditampilkan, dan modul MIT App Inventor memakai editor read-only. Dengan demikian module 37 akan masuk ke daftar Admin tanpa aktivasi.
- `src/app/admin/lessons/[topicId]/preview/page.tsx` dapat memuat topik draft untuk pratinjau Admin.
- `src/components/lesson-engine/staff-topic-preview.tsx` menampilkan Project Brief, seluruh learningPath, Cek Pemahaman dan feedback, tiga pertanyaan Refleksi, Bonus Mission, Formal Quiz beserta pembahasan untuk Admin, dan Rangkuman.
- `src/app/tutor/lessons/[topicId]/preview/page.tsx` hanya menerima topik published dengan `published_at` dan meeting yang dimiliki Tutor. Karena Intermediate masih draft dan belum dijadwalkan, route Tutor preview memang belum dapat digunakan; ini bukan bug yang perlu diakali.
- `src/app/student/lessons/[topicId]/workspace.tsx` menampilkan tiga prompt Refleksi setelah Cek Pemahaman dan menyimpan jawaban melalui endpoint refleksi. Pertanyaan runtime yang digunakan adalah: “Apa hal baru yang kamu pelajari hari ini?”, “Bagian mana yang paling kamu sukai?”, dan “Bagian mana yang masih terasa sulit?”. Prompt ini berasal dari UI bersama, bukan field refleksi per-topik di `lesson_content`.

### Batas verifikasi visual

Deployment Preview merespons HTTP 200 pada `/admin/lessons`, tetapi request tanpa sesi aplikasi Admin menampilkan halaman **Akses Ditolak**. Karena tidak ada sesi Admin/Tutor/Student yang tersedia dalam audit ini, tampilan setelah login dan interaksi real-user belum diverifikasi. Jangan menyebut source-level audit sebagai pengganti uji visual/E2E role nyata.

### Status setelah audit

Struktur data dan kompatibilitas source-level untuk Admin/Staff/Student telah diperiksa. Modul masih **belum siap diaktifkan** karena visual/role-based runtime audit belum dilakukan dan metadata Tutor Reports API masih hardcoded ke Scratch Beginner. Tidak ada status modul/topik yang diubah selama audit ini.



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

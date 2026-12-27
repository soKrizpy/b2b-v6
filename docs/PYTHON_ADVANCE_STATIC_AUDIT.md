# Python Advance — Static Audit

**Tanggal authoring:** 2026-12-26  
**Sasaran:** SMA · **Branch:** `preview`  
**Status:** AUTHORING COMPLETE · STRUCTURAL + ASSESSMENT REVIEW COMPLETE · CODE QA OPEN.

## 1. Dokumen

- Blueprint: `docs/PYTHON_ADVANCE_16_TOPIC_BLUEPRINT.md`
- Batch 01–08: `docs/PYTHON_ADVANCE_BATCH_01_TOPICS_01-02.md` hingga `docs/PYTHON_ADVANCE_BATCH_08_TOPICS_15-16.md`
- Final Boss: `docs/PYTHON_ADVANCE_FINAL_BOSS_20_QUESTIONS.md`

## 2. Hasil pemeriksaan struktur

Seluruh delapan batch dibaca dan dihitung ulang.

| Elemen | Target | Hasil |
|---|---:|---:|
| Topik | 16 | 16 |
| Learning nodes | 192 | 192 |
| Project Brief | 16 | 16 |
| Field per Project Brief | 4 | 4 |
| Proyek utama | 16 | 16 |
| Bonus Mission | 16 | 16 |
| Cek Pemahaman A/B | 16 | 16 |
| Refleksi | 16 | 16 |
| Formal Quiz | 80 | 80 |
| Final Boss | 20 | 20 |

Setiap topik memiliki 12 nodes sesuai pola Python: misi, konsep, sintaks, telusur kode, rancangan, tiga praktik, program lengkap, pengujian, debugging, dan rangkuman.

## 3. Hasil pemeriksaan distribusi kunci

- Formal Quiz: 80 kunci dihitung dari seluruh batch; A/B/C/D = **20/20/20/20**.
- Final Boss: 20 kunci; A/B/C/D = **5/5/5/5**.
- Opsi seluruh soal disusun berurutan A/B/C/D; satu urutan opsi yang tidak konsisten pada Batch 08 Topik 15 telah diperbaiki.
- Review semantik atas 80 Formal Quiz dan 20 Final Boss telah dilakukan; kunci dan alasan jawaban konsisten dengan konsep yang diuji.

## 4. Perbaikan dan catatan yang sudah dilakukan

- Topik 11 ukuran file contoh dikoreksi menjadi 19, 15, dan 11 byte untuk teks UTF-8 yang ditulis program.
- Capstone Topik 16 loader JSON diperketat dengan pemeriksaan tipe field dan nilai status sebelum membentuk objek.
- Capstone mempertahankan file data lama ketika JSON gagal dibaca; program tidak otomatis mengganti data rusak dengan list kosong.
- Materi concurrency menjelaskan batas GIL pada build standar dan tidak menjanjikan percepatan otomatis.
- Kode Python ditampilkan sebagai teks biasa; output dipisahkan.
- Contoh menggunakan data fiktif dan operasi file diarahkan ke folder latihan.

## 5. QA yang masih terbuka

1. Final pass editorial lintas 16 topik untuk konsistensi istilah, progresi konsep, dan keterbacaan.
2. Static syntax/import check seluruh blok Python pada Python 3.12+.
3. Runtime execution proyek dan skenario batas pada interpreter yang sesuai.
4. Rekonsiliasi output contoh yang masih bergantung pada waktu, platform, atau metadata sistem.

Belum ada klaim bahwa kode Advance telah lulus static syntax check atau runtime execution. Penghitungan struktur dan distribusi kunci bukan pengganti pengujian kode.

## 6. Standar teknis dan batas proyek

- Baseline Python 3.12+, standard library only.
- Tidak memerlukan package pihak ketiga, akun, API key, atau layanan internet.
- Operasi file hanya pada folder latihan yang ditentukan.
- Log tidak boleh menyimpan password, token, atau data pribadi.
- Pekerjaan ini hanya kurikulum dan dokumentasi. Tidak membuat module/topic ID, runtime records, editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, code-execution service, integrasi, database/Supabase, Auth/MPIN, aktivasi, publikasi, enrollment, assignment, student access, CI/CD, deployment, atau merge.

## 7. Kesimpulan

**Authoring Python Advance selesai 16/16 topik, 192/192 learning nodes, 80/80 Formal Quiz, dan 20/20 Final Boss. Pemeriksaan struktur, distribusi kunci, dan review semantik asesmen selesai. Status kurikulum belum FINAL karena final pass editorial lintas topik serta pemeriksaan sintaks/runtime kode masih terbuka.**

Catatan runtime yang belum diverifikasi merupakan batas QA yang transparan; sesuai keputusan pemilik proyek, pengujian runtime tambahan tidak boleh otomatis dijadikan blocker deployment ke `main` tanpa kegagalan kompatibilitas nyata atau kebijakan rilis yang mensyaratkannya.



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

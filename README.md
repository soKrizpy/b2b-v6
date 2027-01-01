# Bits2Bytes v6 — Project Authority


> **Snapshot kurikulum runtime terakhir yang terdokumentasi: 2026-12-27.** Daftar ini mengikuti catatan aktivasi pada repository, bukan query langsung ke database. Jangan menganggap status publikasi/akses siswa baru diverifikasi oleh audit dokumentasi ini.

## Navigasi singkat
- [Status kurikulum runtime](#status-kurikulum-runtime-2026-12-27)
- [Project dan infrastruktur](#project-and-infrastructure)
- [Konsistensi Formal Quiz](#formal-quiz-consistency-and-versioning)
- [Pembagian tanggung jawab AI](#ai-agent-boundaries)
- [Kebijakan kualitas dan perubahan](#quality-and-change-policy)
- [Arsip dan riwayat perubahan](#arsip-riwayat-perubahan)

## Certificate template and Admin preview — 2026-12-31

- Admin certificate printing and the Admin-only sample preview share `src/components/certificates/CertificateTemplate.tsx` and its CSS module. The sheet is A4 landscape (297 × 210 mm), with a three-column footer, Asia/Jakarta issue date, QR from the existing `qrcode` package, and exact print-color adjustment.
- Visible English titles/labels: Certificate of Excellence / Excellent, Certificate of Achievement / Achievement, Certificate of Completion / Completion, and Certificate of Participation / Participation. The internal `participant` key remains unchanged for database/RPC compatibility.
- Preview Achievement score is 76/100. Completion hides the numeric score in the template, Admin registry, and public verification page.
- Tier accents harmonize with navy `#102B55`: gold/amber (Excellent), lime/emerald (Achievement), teal (Completion), and steel/slate (Participation).
- The signer fallback is Dwi Santoso S.T. / Tim Akademik Bits2Bytes; a specific stored issuer name is retained. Admin can upload/replace/preview/delete PNG/WebP signature images up to 1 MiB.
- A task-scoped owner-approved additive migration `supabase/migrations/20261231190000_certificate_signature_storage.sql` provisions the private `b2b-certificate-assets` bucket, enables Storage object RLS, and grants policy access only to `service_role`. No application table is added. **The migration is committed but not yet applied to Supabase**; apply it through the approved migration workflow before the first upload. See [signature storage setup](docs/CERTIFICATE_SIGNATURE_STORAGE.md).
- Existing `public.certificates` rows/schema, Final Boss RPC, Auth/MPIN, secrets, environment variables, dependencies, and Production are unchanged. The feature uses existing Supabase Storage and remains suitable for Free Tier quotas.
- Work remains on `preview`; PR #45 is open and must not be merged without separate approval. No Production deployment is authorized.

## Status kurikulum runtime — 2026-12-27

Scratch Beginner (modul 29) tetap menjadi **baseline/referensi struktur pembelajaran**, bukan satu-satunya modul aktif. Snapshot status aktif yang tercatat:

| Modul ID | Kurikulum | Topik | Published | Final Boss |
|---:|---|---:|---:|---|
| 29 | Scratch Beginner | 16 | 16 | 20 soal |
| 33 | Python Beginner | 16 | 16 | Existing |
| 34 | Scratch Advance | 16 | 16 | Existing |
| 36 | MIT App Inventor Beginner | 16 | 16 | ID 7 — 20 soal |
| 37 | MIT App Inventor Intermediate | 16 | 16 | ID 8 — 20 soal |
| 38 | MIT App Inventor Advance | 16 | 16 | ID 9 — 20 soal |
| 39 | Python Intermediate | 16 | 16 | ID 10 — 20 soal |
| 40 | Python Advance | 16 | 16 | ID 11 — 20 soal |

Untuk Python Intermediate (39), laporan terdokumentasi mencatat 128 blok kode dieksekusi pada Python 3.13.5 dan sintaks Python 3.12.7 dilaporkan berhasil oleh pemilik; runtime penuh Python 3.12.7 belum dikonfirmasi. Untuk Python Advance (40), QA sintaks/runtime kode masih terbuka. Lihat [checklist QA Python 39–40](docs/PYTHON_39_40_RUNTIME_QA_CHECKLIST.md).


## Admin navigation and staff session refresh — 2026-12-29

- Fixed the Admin Pengguna active-state mismatch: the menu route `/admin/users` redirects to the canonical `/admin/students` route, so the navigation item now explicitly matches that canonical route and its descendants. Beranda remains active only at the exact `/admin` route.
- Added route-resolution unit coverage and an authenticated Playwright assertion that clicks Pengguna, follows the redirect, and checks `aria-current`.
- Added a persistent Supabase browser-client subscription to the Admin and Tutor workspace shells. This keeps the cookie-backed browser client alive after the transient login form unmounts, allowing Supabase JS's built-in foreground `autoRefreshToken` process to continue. No custom sign-out timer or forced refresh loop was added.
- Added a unit test for the workspace session subscription lifecycle.
- No database, Supabase Auth settings, user/session records, MPIN, secrets, or Production deployment were changed. The keepalive does not override Supabase's configured inactivity or maximum-session limits; those settings are not exposed by the connected project-inspection tool.
- Verification is pending on the exact Preview commit; authenticated E2E must use the configured dummy accounts and the isolated Preview URL, never Production.

## Shared logout stale-session recovery — 2026-12-28

- Shared `POST /api/session/logout` still calls Supabase `signOut({ scope: "local" })` and preserves the same-origin guard.
- If Supabase specifically reports `refresh_token_not_found`, the session is already invalid; the route now expires only this project's Supabase auth-token cookie and numbered chunks, then returns logout success so the user can reach login.
- Other Supabase failures remain errors. No role checks, login behavior, MPIN, database, student data, Supabase configuration, secrets, or Production deployment were changed.
- Added unit coverage for stale chunk cleanup and strengthened authenticated Playwright logout assertions to verify the redirect and cookie removal instead of clearing browser cookies in the test.

## Admin MPIN detail UI regression fix — 2026-12-28

- Fixed over-escaped digit-validation and sanitization patterns in the Admin student-detail MPIN component. Valid six-digit values, including leading zeroes, are accepted; non-digits are filtered from new MPIN input.
- Added unit regression coverage and an authenticated Playwright UI check using a mocked reveal response. The E2E check does not reveal or mutate a real student's MPIN.
- Frontend validation/UI-test scope only. No API, authorization, encryption, environment, Supabase, student data, or key changes. Exact-SHA Preview CI run #2382 passed: typecheck, 586 unit tests, Playwright E2E (4 passed), and migration smoke; Vercel Preview is READY. Production remains unchanged pending separate owner authorization.

## MPIN Production rollout — 2026-12-27

- Status: Production deployment is live on commit `4930391da84e7655462f2173b7a4187a4e12d342` at https://bits2bytes.vercel.app.
- Admin student detail now supports separate WhatsApp editing and authorized MPIN reveal/replacement. MPIN values remain AES-256-GCM envelope-encrypted; plaintext is never stored.
- `MPIN_V5_ADMIN_ENABLED=true` and `MPIN_V5_LOGIN_ENABLED=true` are configured for Production and Preview. Login requires an encrypted envelope and does not fall back to bcrypt when the gate is enabled.
- Production and Preview use the same Supabase project/database. The active key ID `k2026-12-01` matches all 9 existing encrypted student envelopes. The server-only keyring remains a Vercel Sensitive variable.
- Read-only account snapshot: 13 students; 9 encrypted envelopes; 4 without envelopes. The owner confirmed the four unenrolled accounts are inactive; they are intentionally left unchanged. No bulk MPIN reset was performed.
- The database migration `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` is already applied. When Admin sets a new MPIN, the encrypted envelope is saved and that student's legacy bcrypt value is cleared atomically.
- Production build: 104 test files / 582 unit tests passed; Next.js compilation, lint/type checks, and static generation completed. Preview CI run `52062594917` passed validation, migration smoke, and Playwright E2E.
- **Recovery follow-up:** the active key was preserved and not rotated. A verified encrypted backup artifact/restore test was not found during this release audit. Do not rotate, replace, or remove the active KEK until the encrypted backup is generated and restore-tested with the separately held recovery key.


> **Mandatory curriculum rulebook:** [docs/CURRICULUM_MASTER_RULES.md](docs/CURRICULUM_MASTER_RULES.md). Read this before any curriculum design, authoring, audit, or integration. Scratch Beginner (module 29) is the reference model for Bits2Bytes learning structure; MIT App Inventor has three separate levels: Beginner → Intermediate → Advance. These are separate curricula and must not copy Scratch subject matter.



Scratch Beginner (module 29), Scratch Intermediate (module 32), and Scratch Advance (module 34) code examples use Scratch-category colors. Supported categories include Event, Motion, Looks, Sound, Control, Sensing, Operator, Variable/List, Pen, and My Blocks. Nested sensing, operator, and List reporters retain their own category color; a `pergi ke x: ...` command followed by `y: ...` stays one unwrapped Motion block. Sprite labels and explanatory context remain plain text; copied source code is unchanged. Non-Scratch modules keep their existing code presentation.

> **Curriculum authority:** [docs/CURRICULUM_AUTHORITY.md](docs/CURRICULUM_AUTHORITY.md). Scratch Beginner (module 29) adalah referensi struktur dengan 16 topik/16 pertemuan. Status modul runtime aktif terbaru yang terdokumentasi ada pada tabel di bagian atas; jangan gunakan JSON 12-pertemuan atau draft lama.

### MIT App Inventor Intermediate — activation readiness

The full curriculum is now imported into the existing Supabase project as draft: module **37**, topic IDs **264–279**, and Final Boss assessment **8**. It contains 192 learning nodes, 80 Formal Quiz questions, and 20 Final Boss questions. The module remains inactive, all 16 topics remain draft, and no student access has been released. See [activation readiness and runtime verification](docs/MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md). Activation, publication, enrollment, assignment, and student release remain separate owner-approved actions.
## Project and infrastructure

- Repository: `soKrizpy/b2b-v6`.
- Branches: `preview` for development/release candidates; `main` for Production.
- Existing Vercel project: `bits2bytes`; preserve `https://bits2bytes.vercel.app`.
- Existing Supabase project: `enfqoofluceqrlcjemfu`. Never create or relink a replacement project.
- No merge to `main`, Production deployment, Vercel relink, or domain change without explicit owner approval.

## Active curriculum — single source of truth

- Read [Curriculum Authority](docs/CURRICULUM_AUTHORITY.md) before any curriculum work. For the complete end-to-end implementation checklist, known Quiz blocker, and required tests, follow [Curriculum Completion Runbook](docs/CURRICULUM_COMPLETION_RUNBOOK.md).
- Snapshot aktivasi 2026-12-27 mencatat modul aktif: `29`, `33`, `34`, `36`, `37`, `38`, `39`, dan `40` (lihat tabel di atas). Catatan lama yang menyebut modul 36 sebagai draft/inactive telah disupersede oleh snapshot tersebut.
- Audience: kelas kecil, termasuk kelas 1 SD; keep the content simple and age-appropriate.
- Exactly 16 topics = 16 learning meetings.
- Each topic has one formative **Cek Pemahaman** multiple-choice question with exactly two options (A/B); it is unscored and separate from the formal Quiz.
- Verified database state: 16 published topics, 12 learning nodes per topic, 5 formal quiz questions per topic (80 total), and a 20-question Final Boss.
- Runtime curriculum data lives in Supabase module 29. Preserve its IDs, order, mappings, content, quizzes, assessment, and progress unless the owner approves a specific change.
- Admin → Materi & Proyek juga menampilkan konten Scratch Intermediate (module 32) untuk pengelolaan editorial; visibilitas Admin tidak dengan sendirinya membuktikan assignment siswa. Scratch Advance tercatat aktif sebagai module 34 pada snapshot 2026-12-27.
- Old curriculum drafts and the obsolete `scratch-beginner-12-pertemuan.json` are not sources of truth.

### MIT App Inventor Intermediate — editorial curriculum status

- **Authoring complete:** 16/16 topics, 192/192 learning nodes, 16 Project Briefs, 16 main projects, 16 optional Bonus Missions, 16 Cek Pemahaman A/B, and 16 Reflections.
- **Formal Quiz:** 80/80 questions (five per topic), each with four options and an explanation; answer keys A/B/C/D = 20/20/20/20.
- **Final Boss:** 20/20 integrative questions; answer keys A/B/C/D = 5/5/5/5. Final Boss explanations are optional.
- **Static editorial and technical audit:** complete; see [blueprint](docs/MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md) and [static audit](docs/MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).
- **Audience/prerequisite:** SMP kelas 7–9; Beginner completion or equivalent skills.
- **Status runtime:** module 37 tercatat aktif dengan 16 topik terpublikasi pada snapshot 2026-12-27. Catatan authoring dan static audit di atas tidak menggantikan pengujian editor/AI2 Companion/Android, maupun verifikasi assignment dan release siswa.

### MIT App Inventor Advance — editorial curriculum status

- **Authoring complete:** 16/16 topics, 192/192 learning nodes, 16 Project Briefs, 16 main projects, 16 optional Bonus Missions, 16 Cek Pemahaman A/B, and 16 post-check Reflections.
- **Formal Quiz:** 80/80 questions (five per topic), four options and an explanation each; answer keys A/B/C/D = 20/20/20/20. Correct options are not the longest in any question.
- **Final Boss:** 20/20 integrative questions; answer keys A/B/C/D = 5/5/5/5. Correct options are not the longest in any question.
- **Block Recipes:** 16 project assembly guides received a follow-up cross-check against official MIT component contracts. They remain untested in the editor/Companion/Android/APK.
- **Deep implementation pass:** Topic 3 uses a persistent local ID counter; Topic 5 correlates Web responses using active request URLs; Topic 7 deduplicates CloudDB retries by `changeId` and detects conflicts with `baseRevision`; Topic 9 includes FilePicker PDF references and ImagePicker retention limits; Topic 13 uses `TimerEnabled`/`TimerAlwaysFires` without assuming Screen lifecycle blocks; Topic 14 includes optional TalkBack checks without promising universal support. Runtime/device tests remain pending.
- **Additional component-contract pass:** Topic 6 handles Web timeout/stale/empty-page cases; Topic 8 uses `Web.JsonObjectEncode` and explicit file error handling; Topic 10 supports partial sensor availability and azimuth wrap-around; Topic 11 clarifies paired-device selection, Android 12+ permissions, and Clock polling lifecycle; Topic 12 uses the exact three-argument `LocationChanged` event plus `HasLongitudeLatitude`/`HasAccuracy`. Runtime/device tests remain pending.
- **Audience/prerequisite:** SMA or learners who completed MIT App Inventor Intermediate / equivalent readiness.
- **Status runtime:** module 38 tercatat aktif dengan 16 topik terpublikasi pada snapshot 2026-12-27. Validasi MIT App Inventor Editor, AI2 Companion, perangkat Android, dan APK tetap belum terverifikasi. Lihat [blueprint](docs/MIT_APP_INVENTOR_ADVANCE_16_TOPIC_BLUEPRINT.md), [batch topics](docs/MIT_APP_INVENTOR_ADVANCE_BATCH_01_TOPICS_01-04.md), [Final Boss](docs/MIT_APP_INVENTOR_ADVANCE_FINAL_BOSS_20.md), dan [static audit](docs/MIT_APP_INVENTOR_ADVANCE_STATIC_AUDIT.md).

## Formal Quiz consistency and versioning

- Each formal Quiz has 5 questions, 4 options per question, and a maximum of 2 attempts. Server-side RPCs are the authority for feedback, answer keys, and scoring.
- An unfinished attempt is bound to the currently published Quiz content. If the published Quiz array changes, the database trigger atomically resets only unfinished feedback progress before another answer can be accepted. The student resumes from question 1.
- Completed attempts and their immutable question snapshots are preserved; editing a Quiz must never rewrite a student's historical score or explanations.
- The trigger serializes Quiz edits with feedback/scoring RPCs using the same student/topic advisory lock. Never remove this synchronization or replace it with a client-only stale-feedback check.
- Regression coverage: supabase/tests/lesson_engine_operational_smoke.sql verifies that editing question content mid-attempt resets unfinished progress while the two-attempt flow and completed snapshots remain intact.

## AI agent boundaries

**Keputusan pemilik proyek — 25 Desember 2026 (berlaku): ChatGPT adalah penanggung jawab utama KURIKULUM sekaligus UI/UX Bits2Bytes.** Ini bukan sekadar bantuan atau review. ChatGPT memimpin riset, perancangan, penulisan, audit, revisi, dokumentasi, dan pemeliharaan kurikulum; juga memimpin audit serta implementasi UI/UX dan frontend presentational yang diizinkan.

ChatGPT juga berwenang mengerjakan **integrasi internal kurikulum di aplikasi Bits2Bytes**: application-level read/query paths, content-contract mapping, Admin module visibility/editor presentation, serta wiring ke Lesson Engine dan alur asesmen/refleksi yang sudah ada. Tidak diperlukan integrasi eksternal/API/akun/sinkronisasi dengan MIT App Inventor atau platform belajar lain.

**Batas tanggung jawab yang tetap:** agent pengembang utama menangani backend di luar integrasi konten yang disetujui, database/Supabase dan seluruh mutasinya, Auth/authorization/security (termasuk implementasi MPIN di luar keputusan owner yang terdokumentasi), secrets/environment, Vercel/infrastruktur, CI/CD, serta integrasi lintas-layer yang sensitif terhadap keamanan. ChatGPT tidak boleh mengubah area tersebut tanpa otorisasi owner yang eksplisit dan spesifik per tugas. Satu pengecualian yang disetujui pada 31 Desember 2026 adalah migrasi Storage sertifikat yang strictly additive untuk bucket tanda tangan Admin sebagaimana didokumentasikan di bawah; pengecualian ini tidak memberi otorisasi untuk mutasi Supabase lain. Jangan membuat atau mengubah schema/table/column/row, SQL/migration/RPC/trigger/RLS/Storage, data siswa, credential, atau konfigurasi deployment di luar persetujuan spesifik tersebut. Jika kebutuhan kurikulum/UI memerlukan perubahan area lain, siapkan spesifikasi dan berhenti untuk meminta otorisasi terpisah.

**Pengecualian owner terbatas:** (1) 26 Desember 2026 — perbaikan `Tutor Reports API` hanya agar `session_reports.module_name` berasal dari judul modul pada relasi topik→modul yang sudah diverifikasi server; (2) 31 Desember 2026 — migrasi Storage strictly additive untuk bucket tanda tangan sertifikat Admin, tanpa tabel baru dan belum diterapkan ke Supabase. Kedua pengecualian hanya berlaku pada tugas yang disebut, tidak mengubah batas Auth/security/MPIN, secrets, CI/CD, merge, atau Production deployment. Detail sertifikat ada di [Certificate Signature Storage](docs/CERTIFICATE_SIGNATURE_STORAGE.md), [AI Handoff](docs/AI_HANDOFF.md), dan [Decision Log](docs/DECISION_LOG.md).

Semua pekerjaan proyek dilakukan di branch `preview`; merge ke `main` dan promosi Production memerlukan persetujuan eksplisit. Pengecualian MPIN: pemilik memberi persetujuan eksplisit untuk rilis Production khusus MPIN pada 27 Desember 2026. Rilis tersebut sudah aktif; status dan batas pemulihan kunci tercatat pada bagian MPIN Production rollout di atas.

Dokumen otoritatif: [AI Agent Responsibilities](docs/AI_AGENT_RESPONSIBILITIES.md), [AI Handoff](docs/AI_HANDOFF.md), dan [Decision Log](docs/DECISION_LOG.md). Otoritas GAS dan Claude untuk proyek ini dicabut. ChatGPT adalah satu-satunya pemilik pelaksana untuk kurikulum dan UI/UX beserta integrasi internal yang telah disetujui. Agent pengembang utama tetap memegang batas teknis backend/infrastruktur yang tercantum di atas.


- Read `AGENTS.md` and [AI Agent Responsibilities](docs/AI_AGENT_RESPONSIBILITIES.md).
- ChatGPT owns curriculum, UI/UX, and the explicitly owner-approved INTERNAL Bits2Bytes curriculum integration: application-level read/query paths, content mapping, Admin module visibility/editor presentation, and reuse of the existing Lesson Engine.
- This does not mean connecting Bits2Bytes to MIT App Inventor. Students open MIT App Inventor independently for practice.
- ChatGPT must not mutate Supabase or create/change database objects/data, SQL/migrations/RPC/triggers/RLS/Storage, Auth/authorization/security, secrets, infrastructure, CI/CD, or Production without explicit owner approval. The owner explicitly authorized the MPIN Production rollout described in [docs/AUTH_AND_MPIN.md](docs/AUTH_AND_MPIN.md); the four inactive accounts without envelopes remain untouched, and no bulk reset is allowed.
- The primary development agent retains ownership of other database/Supabase operations, Auth/security, secrets/environment, infrastructure, CI/CD, and security-sensitive cross-layer integration. MPIN Production operations are limited to the explicitly approved rollout and must preserve the recovery constraint in `docs/MPIN_KEY_MANAGEMENT.md`.

## Quality and change policy

- Student Workspace must display Scratch Beginner topic numbers as 1–16 (`order_index + 1`); keep database order unchanged. Show workflow-stage completion separately from current slide position and topic/module evaluation progress.

- Read [Testing and E2E Policy](docs/v6/TESTING_AND_E2E_POLICY.md) for behavior changes.
- Playwright runs on every `preview` push; PRs from `preview` to `main` require a successful E2E run for the exact PR head SHA. PR code never receives E2E secrets.
- Inspect the current Preview branch and exact commit before modifying files.
- Prefer one coherent Preview change over repeated builds/deploys. Report actual CI/deployment results; never infer success.
- Update README, AI handoff, and the curriculum authority when relevant.
- Keep the existing database backup schema `backup_curriculum_cleanup_20261216`; do not restore or delete it without owner approval.

## Arsip / riwayat perubahan

> Bagian bertanggal setelah heading ini dipertahankan sebagai catatan historis. Snapshot lama, termasuk status modul sebelum 2026-12-27, tidak mengalahkan tabel status runtime terbaru di bagian atas. Fakta dan keputusan historis tidak dihapus; gunakan tanggal dan catatan supersession untuk memahami konteksnya.

### 2026-12-16 — Cleanup state (arsip historis)

The Supabase cleanup has been completed and verified. Only module 29 remains. Other module/topic/assignment/progress/quiz/challenge/assessment/certificate data was removed after explicit owner approval. Historical meeting rows were preserved and detached from deleted curriculum references. A pre-deletion snapshot is retained in the backup schema above.

For the current handoff, read [docs/AI_HANDOFF.md](docs/AI_HANDOFF.md). Historical implementation details are not active curriculum instructions.

## 2026-12-17 — Student hero CTA and dark-mode color
- Removed the hero's fallback adventure CTA ("Lanjutkan Petualangan" / "Mulai Petualangan") when there is no currently joinable class. The "Masuk Kelas" and "Lihat Misi" actions remain available only when a joinable class exists.
- **Approved Student hero palette:** Light Mode uses a blue hero; Dark Mode uses a violet/purple gradient (`#7C3AED` → `#6D28D9` → `#5B21B6`), never a lime hero. Hero copy stays white; the progress panel is translucent violet and the progress fill may use light lime as a small accent for contrast. This component-specific rule overrides older Student-hero color notes in historical docs. Dark Mode's general semantic Primary, progress, completed states, stars, and practice accents use violet. Lime is reserved for the brand numeral; the Student hero's approved progress fill is a component-specific exception.
- Added a server-rendered page test to ensure the hero does not show an adventure CTA when no class is joinable.
- Preview only; no database, authentication, MPIN, secrets, or Production changes.

## 2026-12-17 — Approved Blue/Violet palette with limited Lime accents

- Light Mode primary is Blue (`#1677E8`); Dark Mode primary is Violet (`#A78BFA`). Buttons, active navigation, links, and focus accents follow those primary colors.
- Lime (`#B7E432`) remains the Bits2Bytes brand numeral color and is now the mandatory fill for every progress bar in both Light and Dark Mode, including Student hero, shared ProgressBar, Quest Map, Lesson Workspace, Tutor preview, and Parent Hub.
- Progress tracks use a subtle mode-appropriate surface with a darker lime outline (`#6B8E0B`) so the lime fill remains distinguishable on light and dark surfaces. Progress labels retain their normal text contrast.
- Stars use yellow fill (`#FACC15`) with a golden outline (`#A16207` in Light, `#D4A017` in Dark). Logout/Exit actions remain danger red in every workspace and appearance mode.
- Lime is not a general success, navigation, card, or primary-button color. Do not create gamification features as part of a palette-only task.
- Keep `src/app/globals.css`, `src/styles/v6-tokens.css`, and `docs/v6/DESIGN-SYSTEM.md` aligned. This decision supersedes earlier Dark-Lime-primary notes.


## 2026-12-17 — Brand variants, collapsible sidebar, and clean Student progress panel

- Wordmark numeral `2` stays lime in both appearance modes: use a darker accessible lime on Light surfaces and bright lime (`#B7E432`) on Dark surfaces.
- Use the supplied `/logo/b2b-green-128.webp` logo mark in Light Mode and `/logo/b2b-white-128.webp` in Dark Mode. Keep both variants paired with the lowercase `bits2bytes` wordmark.
- Admin, Tutor, and Student desktop sidebars can collapse to an icon-only rail and expand again. Persist each workspace preference independently in local storage under `bits2bytes-sidebar-admin`, `bits2bytes-sidebar-tutor`, or `bits2bytes-sidebar-student`; keep accessible labels/tooltips and keyboard focus. Compact mobile navigation remains unchanged and does not expose the desktop collapse control.
- Student dashboard `Progres petualangan` panel has no visible outline in either mode. Keep its translucent surface, readable text, and progress indicator; do not add a border back through mode-specific overrides.
- UI-only change: do not alter navigation destinations, role permissions, lesson progression, data, Auth/MPIN, or Supabase.


## Responsive brand and navigation
- The Light workspace wordmark uses Bits2Bytes blue; the numeral `2` remains lime. Dark mode uses a white wordmark and white logo asset.
- Only one logo image variant may be visible at a time: green on Light, white on Dark.
- Manual sidebar collapse is available only on laptop/desktop viewports (1024px and wider). Tablet widths use an automatic compact icon rail; mobile uses the compact mobile navigation.
- On smartphone (<=760px), Admin, Tutor, and Student bottom navigation is icon-only with no visible labels and a solid opaque background; no transparency or backdrop blur.
- Sidebar collapse preferences are read and saved only on laptop/desktop viewports.


## 2026-12-18 — Topic-specific Lesson Experience
- Student Lesson Workspace now surfaces the active topic's own project title and description as its mission outcome, sourced from the existing module 29 lesson content.
- Code examples in lesson nodes have an accessible copy action so students can transfer the topic-specific example into Scratch and experiment with it.
- Existing lesson nodes, six workflow stages, progress persistence, submission, Quiz gates, and all database content remain unchanged. No Supabase, Auth/MPIN, secrets, or Production changes.


## 2026-12-18 — Topic-specific Bonus Challenges
- Student Lesson Workspace now presents each existing topic challenge as a named bonus mission, retaining the database-authored instructions and XP value.
- Challenge framing encourages experimentation and asking the Tutor for help; the existing optional-skip behavior and stage progress contract are unchanged.
- No curriculum records, XP award logic, Supabase schema, Auth/MPIN, or production settings were changed.


## Refleksi Lesson Engine — Preview

- Refleksi siswa adalah aktivitas opsional setelah Cek Pemahaman, dengan tiga jawaban terbuka yang disimpan terpisah dari `check_answers`.
- Refleksi tidak memiliki skor dan tidak memengaruhi XP, Lives, penyelesaian topik, Quiz, atau Final Boss.
- Migration `20261218100000_lesson_engine_student_topic_reflections.sql` disiapkan bersama smoke test least-privilege. Jangan menerapkannya ke Supabase Production; database staging terpisah diperlukan untuk uji persistensi dan otorisasi lintas-role.


## 2026-12-18 — Student lesson flow simplification
- Student Workspace now pairs lesson explanations with the related practice/code nodes in the same guided slide. The six persisted workflow stages remain intact; Materials + Practice are completed together in the existing progress contract.
- Historical note (superseded 2026-12-20): long secondary paragraphs were initially collapsed behind a “Baca penjelasan tambahan” disclosure. The disclosure and collapse behavior have since been removed; all lesson explanation paragraphs now render inline with the material.
- Reflection curriculum nodes are filtered from the pre-check learning path. The single optional Reflection activity remains after Cek Pemahaman.
- No curriculum records, database schema, API, Auth/MPIN, or student progress data were changed.


## 2026-12-18 — Lesson Workspace adopts the reference lesson sequence
- Student Workspace now renders stored learning nodes in authored order as individual guided steps instead of heuristically grouping practice/code nodes under lesson nodes.
- Brief surfaces the existing project outcome and project instructions when present. Nodes titled Tips/Variasi and Kode Lengkap receive matching labels; code retains its Copy action.
- Challenge nodes keep topic-specific instructions/code; Cek Pemahaman and the single optional Refleksi remain separate from the formal five-question Quiz.
- Existing six persisted workflow stages, project submission, Tutor report gate, Quiz gate, topic IDs/content, and student progress contract are unchanged. UI, regression test, and documentation only; no database/API/Auth/MPIN/Production changes.


## UI/UX polish — 2026-12-18
- Student Experience includes the Student Dashboard, 16-topic Quest Map, reference-led Lesson Workspace with distinct Materi and Praktik stages, separate optional Reflection, and topic-specific bonus challenges. Preserve the six-stage persisted progress contract and all existing server-owned access/progress rules.
- Operational Experience includes Parent Hub, Tutor Workspace, and Admin operations workspace. Keep the compact mobile header consistent across roles: Bits2Bytes wordmark at left, then the learning tagline and Light/Dark control at right.
- Responsive role screenshots and authenticated workflow assertions are part of the Preview quality gate; see `docs/v6/TESTING_AND_E2E_POLICY.md`.


## 2026-12-18 — Semantic status colors
- Shared v6 UI tokens distinguish warning, danger, and encourage for both appearance modes. Encourage is reserved for supportive learning feedback; system errors and access denial use danger.
- Access Denied uses the approved appearance-specific logo asset. Workspace legacy color consumers are being migrated incrementally; do not remove their palette layer until all consumers are covered by regression tests.


## 2026-12-18 — Owner-approved shared accent rules

- Every progress bar, including the Student hero and all shared/specialized progress indicators, uses lime fill `#B7E432` in both Light and Dark Mode. Keep the surrounding track subtle and use the darker lime outline `#6B8E0B` for edge definition.
- Filled stars are yellow `#FACC15` with a golden outline; use `#A16207` in Light and `#D4A017` in Dark. Empty stars retain the gold outline.
- Every Exit/Logout/Keluar action is danger red in both modes. Its icon and text share the danger color.
- When an Admin, Tutor, or Student desktop sidebar is manually collapsed, navigation links, the collapse toggle, and logout display icons only; accessible labels and tooltips remain available. Expanded state restores the text labels. Tablet/mobile behavior remains unchanged.
- This owner-approved decision supersedes earlier notes that assigned Dark Mode progress bars or stars to violet.


## 2026-12-18 — Centered login brand header
- Student and Tutor/Admin login share one centered identity block above the login card: theme-aware logo mark, lowercase `bits2bytes` wordmark with lime numeral `2`, and the tagline “Belajar · Praktik · Berkarya”.
- Keep the appearance switcher at the upper-right. Desktop retains the existing decorative learning illustration beside the centered login column; mobile presents the brand and card in one readable vertical flow.
- Light Mode uses the green logo asset; Dark Mode uses the white logo asset. The login card remains the primary focus with a 24–28px brand-to-card gap.
- Presentation and regression tests only. Student and Tutor/Admin login forms, role tabs, validation, MPIN/password handling, and authentication behavior are unchanged.


## 2026-12-18 — Brand and placeholder refinement
- Light Mode wordmark: `bits` and `bytes` use navy `#142B4F`; numeral `2` remains lime `#84CC16`.
- Dark Mode logo mark switches to the alternate green asset `/logo/b2b-green-128.webp`; wordmark lettering remains light and the numeral remains lime.
- Placeholder text is softened consistently: `#667085` in Light Mode and `#9B8FB3` in Dark Mode. Entered input values and focus behavior are unchanged.
- UI/CSS, regression tests, and documentation only. No form submission, navigation, Auth/MPIN, API, database, Supabase, secrets, or deployment configuration changes.


## 2026-12-18 — Interactive login mascot and press-to-reveal staff password
- The login companion uses four optimized WebP poses from `public/mascot/`: idle, typing, cover-eyes, and peek.
- Focusing/typing in the identity field selects Typing; focusing the password/MPIN field selects Cover Eyes; holding the visibility control selects Peek; releasing restores Cover Eyes.
- Tutor and Admin password visibility now uses the same press-and-hold interaction as Student MPIN. The password is hidden automatically on pointer release, cancellation, leaving the control, or blur.
- Dark Mode login brand uses the white logo asset. Login/authentication requests, credentials, sessions, role checks, and MPIN logic are unchanged.
- Playwright public login coverage verifies all four mascot states and hold/release behavior for Student and Staff without authenticating.


## 2026-12-18 — Login mascot idle behavior

- Mascot remains in `idle.webp` on initial page load, field focus, and browser autofill.
- `typing.webp` and `cover-eyes.webp` are triggered by deliberate keyboard input in the identity and password/MPIN fields, respectively; eye hold continues to use `peek.webp`.
- This is presentation-only. Login values, form submission, password visibility, authentication, and session behavior are unchanged.
- No new dependencies, images, network requests, timers, or background work are introduced.


### Authenticated Playwright safeguards

- Keep long cross-role scenarios on a test-specific timeout; do not raise the timeout for the entire suite to accommodate one flow.
- Run credential-bearing scenarios in a dedicated Playwright project with tracing disabled; trace action parameters can contain values entered with `locator.fill()`. Keep responsive screenshots and failure context as the diagnostic artifacts for those flows. Public/credential-free tests retain the retry trace.


## 2026-12-19 — Admin mobile navigation correction
- Admin navigation at viewport widths up to 760px is a fixed six-column bottom bar: five existing destinations plus one Keluar control. The desktop sidebar and its collapse behavior remain unchanged.
- The single SessionLogoutButton is shared across desktop and mobile layouts; it is no longer duplicated in the DOM. Mobile content reserves bottom space including the device safe area.
- Smartphone bottom navigation for Admin, Tutor, and Student is icon-only with no visible text labels. The bottom bar is opaque/solid (no transparency or backdrop blur); preserve accessible names/tooltips and touch targets.
- Admin Dark Mode uses the approved white logo asset; Light Mode keeps the green asset. Tutor and Student navigation/branding are unchanged.
- UI-only. Routes, role permissions, logout/session behavior, data, APIs, Auth/MPIN, Supabase, dependencies, and deployment settings are unchanged.


## 2026-12-19 — Admin header and Light Mode navigation cleanup
- Removed the repeated “RUANG ADMIN” subtitle from the Admin brand lockup; the page title “Ruang Admin” remains the single workspace/page descriptor beside the divider.
- In Light Mode, inactive Admin navigation destinations have no visible outline at all supported viewport widths, matching the clean Dark Mode treatment. The active destination border and keyboard focus-visible indicator remain intact.
- Added source regression coverage and authenticated Playwright assertions for mobile (390px) and desktop (1280px).
- Presentation-only on Admin. Routes, role access, Tutor/Student navigation, logout/session behavior, APIs, database, Supabase, Auth/MPIN, secrets, and deployment settings are unchanged.

## 2026-12-20 — Student Lesson color enrichment
- Preserved the existing student Lesson Workspace layout, authored slide order, one-slide-at-a-time navigation, workflow stages, and all learning/progress behavior.
- Enriched the visual language only: stronger but restrained blue-led Light Mode and violet-led Dark Mode slide surfaces, plus distinct semantic accents for concept, practice, code, check, reflection, challenge, and submission content. Teal and warm yellow are supporting accents; text contrast and existing responsive geometry remain priorities.
- CSS-only presentation change in `src/app/globals.css`; no JSX/markup, navigation, curriculum data, database, API, Auth/MPIN, student progress, or backend changes.


## 2026-12-20 — Student Lesson code surface refinement
- Reduced the green/teal emphasis on practice cards in favor of a calmer blue accent.
- Scratch code examples now use a consistent dark-gray reading surface in both Light and Dark modes, with light neutral text and a distinct charcoal header.
- Presentation-only CSS; lesson content, slide flow, navigation, curriculum, progress, data, APIs, Auth/MPIN, and backend behavior are unchanged.


## 2026-12-20 — Student Lesson Cek Pemahaman answer states
- The selected answer option and its immediate feedback panel use a clear semantic state: soft green background with green outline for a correct answer, soft red background with red outline for an incorrect answer.
- Unselected options remain neutral. Light Mode uses deeper green/red outlines; Dark Mode uses brighter accessible variants.
- Presentation-only. Question content, correct-answer logic, progress persistence, scoring, quiz attempts, navigation, APIs, Auth/MPIN, database, and Production are unchanged.

## 2026-12-20 — Student Lesson save confirmation
- Removed the transient “Tersimpan” success popup after ordinary slide transitions. Progress continues to save normally in the background.
- Error feedback remains visible when saving fails; other task-specific confirmations are unchanged.
- UI feedback only. No change to persistence, progress rules, curriculum, APIs, Auth/MPIN, database, or Production.

## Shared Student Lesson visual standard — 2026-12-20
- The enriched Student Lesson visual system is the shared Lesson Engine standard, not a Scratch Beginner/topic-specific skin. All topics rendered by `src/app/student/lessons/[topicId]/workspace.tsx` inherit the same slide surfaces, semantic color accents, code panel, copy confirmation, and correct/incorrect Cek Pemahaman states.
- Future curriculum modules must reuse this shared Workspace and its semantic stage/node styling. Module-specific content, titles, node order, quizzes, and learning goals remain data-driven and distinct; do not fork or duplicate the visual system per topic/module.
- Preserve Light Mode blue-led and Dark Mode violet-led identities with lime accents, readable contrast, and the approved slide flow. Any future visual adjustment should be made centrally in shared Workspace/CSS and reviewed across representative topics/modules in both themes and responsive sizes.


## Approved future curriculum preparation — 2026-12-20

- Owner-approved draft: **Scratch Intermediate — 16 Topik**, planned for larger students (working target: kelas 4–6 SD).
- Blueprint: [docs/SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](docs/SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md).
- This is preparation only. **Scratch Beginner module 29 remains the only active runtime curriculum.**
- No module/topic records, IDs, assignments, enrollments, student progress, runtime quizzes, Final Boss data, or database changes are included.
- The future module is intended to reuse the shared Lesson Engine structure and approved Student Lesson styling while retaining distinct Intermediate content.
- Content authoring, Scratch-editor verification, and learner validation remain draft work. Runtime integration/activation and Production release require separate approval.


## 2026-12-20 — Student Lesson explanations always visible
- Removed the “Baca penjelasan tambahan” disclosure from the shared Student Lesson Workspace.
- Every paragraph in a lesson node's main content and its explanation is now rendered directly in the same guided slide sequence. No lesson explanation is hidden behind an expand/collapse control.
- The existing “💡 INGAT!” callout remains visually distinct but is part of the same reading sequence; slide order, navigation, progress persistence, curriculum content, and workflow stages are unchanged.
- Shared UI change applies to Scratch Beginner module 29 and any future module using the same Workspace.
- Existing runtime lesson records do not currently provide a structured illustration/image field. Do not insert unrelated or decorative stock images as substitutes; topic-specific visuals need to be authored and mapped to the corresponding concept before they are displayed.


## 2026-12-20 — Scratch bonus challenges support code examples
- Student Lesson bonus challenges can now display an optional Scratch block-code example in the same readable code panel used by lesson nodes, including the short “Tersalin” copy feedback.
- Scratch Beginner Topic 8 (database topic ID 153), “Bintang di Tempat Acak”, now includes a complete starter script showing random safe positioning and score-based responses (Skor > 5).
- The challenge asks students to test scores 4, 5, and 6, making the comparison boundary explicit, then optionally customize the random range.
- This adds no new workflow stage and does not change student progress, quiz rules, or the project’s main submission.


## 2026-12-20 — Scratch Beginner Topic 8 node-by-node code audit
- Audited all 12 learning nodes in Module 29 Topic 8, “Operator, Perbandingan, dan Angka Acak”.
- Added copyable Scratch code examples to the concept, demonstration, practice, and troubleshooting nodes that ask learners to assemble or test blocks: nodes 2–10 except the existing intro to the final reflection; the reflection and introductory/summary nodes remain text-led intentionally.
- The “Uji Acak” node now includes explicit expected outcomes for Skor 4, 5, and 6 alongside the condition code.
- Shared Workspace already renders `code` on lesson/practice nodes; regression coverage now checks both node types.


## 2026-12-20 — Scratch Beginner: audit contoh kode seluruh 16 topik
- Audit dilakukan pada 192 learning nodes di seluruh 16 topik Module 29.
- Contoh kode Scratch ditambahkan pada langkah konsep/praktik yang meminta siswa menyusun, mencoba, mengubah, atau memperbaiki blok. Contoh juga ditambahkan pada 14 dari 16 Misi Bonus yang berupa proyek Scratch.
- Topik 12 (Game Design) dan Topik 15 (Playtesting/Showcase) tetap berorientasi pada rancangan, skenario uji, observasi, dan catatan; tidak diberi kode Scratch yang tidak relevan. Keduanya tetap memiliki contoh non-kode yang sesuai.
- Node pengantar, refleksi tertulis, perencanaan, dan rangkuman tidak dipaksa memiliki kode.
- Shared Lesson Workspace menampilkan panel kode pada node Materi/Praktik dan Misi Bonus. Regression test mencakup kode pada node lesson dan practice.

- Final coverage check: 123 of 192 learning nodes have a code/example panel; 14 of 16 bonus challenges have Scratch starter code. The only challenge exceptions are the paper-based Game Design topic and Playtesting/Showcase topic. Remaining practice nodes without code are written recall/reflection, planning, or testing tasks.


## 2026-12-21 — Sidebar desktop/tablet diseragamkan
- Admin, Tutor, dan Student memakai satu aturan desktop/tablet bersama: ikon 22px di kiri, label 13px di kanan, tinggi item 58px, jarak ikon-label 12px, dan tanpa deskripsi.
- Ikon normal tidak memakai kotak permukaan; status aktif memakai permukaan soft sesuai primary mode. Hover memakai campuran warna primary yang lembut agar tetap terlihat pada sidebar putih maupun ungu gelap.
- Label aktif menggunakan token `--palette-primary-text` untuk menjaga kontras. Focus keyboard tetap memakai outline primary; logout tetap danger red.
- Aturan tablet yang sebelumnya menghidupkan kembali deskripsi dihapus. Aturan navbar bawah pada lebar <=760px dan perilaku collapse desktop tidak diubah.
- CSS-only pada `src/app/globals.css`; tidak mengubah route, role, permission, logout action, data, backend, Auth/MPIN, atau Supabase.


## 2026-12-22 — Scratch Beginner lesson audit
- The 16 runtime topics remain in database order (topic IDs 146–156, 190–193, 157; `order_index` 0–15), all published, with 12 authored learning nodes each.
- Student Workspace folds the first `Ini yang Akan Kamu Buat!` node into the existing Brief and keeps its topic-specific content; it no longer renders a second overview slide or repeated Brief heading.
- Hands-on `Coba Dulu!` nodes are routed to Praktik even where the stored type is `lesson`. Explanation and code-demonstration nodes remain in Materi. Topic-specific Refleksi nodes are displayed inside the single optional Reflection activity rather than discarded.
- Stable `engine_topic_id` values are not required to be numerically sequential: Topic 16 retains `scratch-foundation-12`, while Topics 12–15 use IDs 13–16. Display order remains `order_index + 1`; do not renumber stable IDs to match display order.
- Read-only status check confirms module 29 is active and all 16 topics are published. No Supabase rows, quiz keys, student progress, or module status were changed.
- Read-only node audit found 13 `Coba Dulu!` nodes stored as `type: lesson`; the shared Workspace classifies these by learning purpose as Praktik without changing database records. There are 123 non-empty instructional code examples across 192 nodes; all 16 topics have a named project brief and challenge instructions, with starter code on 14 challenges. The design-only Topic 12 and playtesting Topic 15 intentionally do not use Scratch challenge code.


## 2026-12-22 — Student Lesson semantic colors
- Replaced faint card gradients with visibly tinted semantic surfaces: stage cards use a 9px color edge and 26% Light / 24% Dark tint; learning nodes use a 7px edge and 22% tint.
- Palette: Brief/Materi blue, code indigo, Praktik green, Coba Dulu! vivid orange, Cek Pemahaman purple, Refleksi teal, Challenge rose, and submission blue.
- Dark Mode uses brighter matching hues on its purple-led base. Code editor surfaces remain neutral/dark.
- Presentation-only: no lesson content, slide order, navigation, progress, Quiz gates, API, database, Auth/MPIN, or backend behavior changed.


## 2026-12-22 — Brief lesson dibuat lebih ringkas
- Student Lesson Workspace tidak lagi menampilkan panel **Petunjuk Brief** yang memuat instruksi proyek panjang.
- Hasil misi (judul dan deskripsi) tetap tampil. Data instruksi proyek, referensi, materi, node praktik, dan instruksi tantangan tidak diubah.
- Perubahan berada pada renderer bersama, sehingga berlaku konsisten untuk semua topik yang menggunakan Lesson Workspace, tanpa perubahan database atau isi kurikulum.


## 2026-12-22 — Scratch syntax highlighting
- Student Lesson Workspace dan pratinjau topik Admin/Tutor memakai satu renderer ringan untuk memberi warna pada nama perintah Scratch berdasarkan kategori aslinya.
- Warna kategori tetap sama pada Light/Dark Mode; parameter, angka, dan teks lain tetap netral. Bentuk kode, font, latar, salin kode, dan susunan baris tidak diubah.
- Implementasi memakai pencocokan regex per baris dan CSS statis; tidak menambah dependency, JavaScript highlighter, request, atau proses database.


## 2026-12-22 — Scratch code context labels and command coverage
- Scratch command highlighting recognizes the full green-flag event phrase and additional command forms while keeping parameters and values neutral.
- Structural closing markers such as "akhir" are shown as muted syntax, not mistaken for a Scratch category.
- Sprite/Objek/Karakter labels are rendered as separate context chips, visually distinct from executable code. Existing code layout and copy behavior remain unchanged.


## 2026-12-22 — Scratch suffix highlighting and hidden editor markers
- Syntax highlighting colors command words across the full line, including modifiers after bracketed or parenthesized inputs. Input values remain neutral.
- The editor-only closing marker "akhir" is omitted from the student-facing code preview to avoid confusion; line breaks and copied source remain unchanged.

## 2026-12-24 — Scratch block visuals across Scratch Beginner
- Student Lesson Workspace now renders every code example in active Scratch Beginner module 29 (all 16 topics) with the shared lightweight HTML/CSS Scratch-style visual block preview, including lesson, practice, code, and challenge nodes that expose a code example.
- Sprite/Objek/Karakter/Latar labels and explanatory prose remain plain context text rather than executable blocks. Recognized Scratch commands use semantic block colors; unknown lines stay readable as neutral context.
- The original source string and existing copy action remain unchanged. Non-module-29 workspaces retain plain-text code rendering. No drag-and-drop editor, interpreter, dependency, curriculum content, API, database, or student progress change.


## 2026-12-24 — Scratch Advance preparation for SMP

- Preparation approved for Scratch Advance, targeted at SMP students.
- Blueprint: [docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md](docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md).
- Use the complete Module 29 system unchanged: 16 topics/meetings; 12 learning nodes/topic; same four-field Project Brief; one main project and one optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek with the same three prompts; five formal Quiz questions/topic with four options and balanced A/B/C/D keys across 80 questions; 20-question Final Boss with five keys per option.
- This is editorial preparation only. No runtime module/topic IDs, Supabase rows, assignments, enrollments, progress, schedules, certificates, or Production changes.


## 2026-12-24 — Scratch Advance authoring progress

- Authored Batch 1 (topics 1–4): `docs/SCRATCH_ADVANCE_BATCH_01_TOPICS_01-04.md`.
- Progress: 48/192 learning nodes (25%); 4/16 briefs, projects, bonus missions, A/B checks, and reflections; 20/80 formal Quiz questions.
- Quiz correct-answer distribution in this batch: A=5, B=5, C=5, D=5.
- Final Boss remains pending until all 16 topics are authored. Scratch Editor verification remains pending.
- Editorial draft only; no database/runtime/enrollment/student-progress changes.


## 2026-12-24 — Scratch Advance authoring progress (Batch 2)

- Authored Batch 2 (topics 5–8): [docs/SCRATCH_ADVANCE_BATCH_02_TOPICS_05-08.md](docs/SCRATCH_ADVANCE_BATCH_02_TOPICS_05-08.md).
- Cumulative progress: 96/192 learning nodes (50%); 8/16 Project Briefs, main projects, bonus missions, A/B checks, and Reflections; 40/80 formal Quiz questions.
- Cumulative Quiz key distribution across Batches 1–2: A=10, B=10, C=10, D=10.
- Final Boss remains pending until all 16 topics are authored. Scratch Editor verification and full technical audit remain pending.
- Editorial draft only; no database/runtime/enrollment/student-progress changes.


## 2026-12-24 — Scratch Advance authoring progress (Batch 3)

- Authored Batch 3 (topics 9–12): [docs/SCRATCH_ADVANCE_BATCH_03_TOPICS_09-12.md](docs/SCRATCH_ADVANCE_BATCH_03_TOPICS_09-12.md).
- Cumulative progress: 144/192 learning nodes (75%); 12/16 Project Briefs, main projects, bonus missions, A/B checks, and Reflections; 60/80 formal Quiz questions.
- Cumulative Quiz key distribution across Batches 1–3: A=15, B=15, C=15, D=15.
- Final Boss remains pending until all 16 topics are authored. Scratch Editor verification and full technical audit remain pending.
- Editorial draft only; no database/runtime/enrollment/student-progress changes.

## Scratch Advance — Status Persiapan Kurikulum (24 Desember 2026)
- Seluruh 16 topik telah disusun dalam empat batch dokumentasi: 192/192 learning nodes; 16/16 Project Brief empat field, proyek utama, Misi Bonus, Cek Pemahaman, dan Refleksi; 80/80 Quiz Formal.
- Final Boss telah disusun: 20/20 soal dengan empat opsi; distribusi kunci terverifikasi A=5, B=5, C=5, D=5.
- Audit struktur lintas empat batch: 16 topik; 12 learning nodes/topik; lima Quiz Formal/topik; Refleksi memakai tiga prompt standar dan ditempatkan setelah Cek Pemahaman; kunci Quiz Formal seimbang A=20, B=20, C=20, D=20. Judul topik diselaraskan dengan blueprint.
- Belum dilakukan validasi eksekusi proyek di Scratch Editor. Audit editorial/akurasi teknis lanjutan masih diperlukan sebelum materi dinyatakan final.
- Status hanya persiapan dokumentasi pada branch preview; belum diaktifkan di website, database, enrollment, assignment, atau progres siswa. Tidak ada perubahan Supabase/Production.

## 2026-12-24 — Scratch Advance audit (tahap editorial 1)
- Audit menemukan Batch 2–4 semula memiliki dua soal Cek Pemahaman per topik; sudah diselaraskan menjadi tepat satu soal A/B per topik dengan umpan balik. Standar Modul 29 dipertahankan.
- Pembahasan Quiz Formal sudah tersedia pada Batch 1 dan ditambahkan pada Batch 4 (20 soal). Pembahasan Final Boss ditambahkan untuk 20 soal.
- Temuan yang masih harus dituntaskan: 40 Quiz Formal pada Batch 2–3 belum memiliki pembahasan; 12 Project Brief pada Batch 1–3 memiliki `referenceUrl` kosong; audit isi/akurasi teknis seluruh proyek dan validasi Scratch Editor belum selesai.
- Audit struktur dasar tetap: 16 topik, 192 nodes, 80 Quiz Formal, Final Boss 20 soal; kunci formal dan Final Boss seimbang.
- Status dokumentasi branch preview saja; tidak ada perubahan website/runtime, database, Supabase, atau Production.

## 2026-12-24 — Scratch Advance audit (tahap editorial 2)
- Pembahasan Quiz Formal Batch 2 dan 3 telah ditambahkan: 40/40. Kini seluruh 80 Quiz Formal pada empat batch memiliki pembahasan.
- Ringkasan kunci per topik Batch 3 yang tidak cocok dengan jawaban aktual telah diperbaiki; hasil verifikasi ulang: 20 soal, empat opsi/soal, 20 pembahasan, distribusi A/B/C/D = 5/5/5/5.
- Audit teknis memperjelas bahwa blok acak bawaan Scratch tidak menyediakan seed; hasil peta perlu disimpan atau memakai generator pseudo-acak sendiri bila seed diperlukan.
- Topik 9 ditegaskan sebagai sistem keputusan berbasis aturan/utility, bukan model machine learning. Topik 12 diperjelas sebagai berbagi skor/permainan bergiliran, bukan sinkronisasi game real-time; Cloud Variables hanya numerik, data interaksi dapat terlihat, dan akses bergantung status akun.
- Masih perlu audit rinci isi/proyek Batch 1 dan Batch 4, validasi langsung di Scratch Editor, serta peninjauan 12 `referenceUrl` kosong pada Batch 1–3. Tidak ada perubahan runtime, database, Supabase, atau Production.

## 2026-12-24 — Scratch Advance audit (tahap editorial 3)
- Audit ulang seluruh Quiz Formal menemukan 20 pembahasan Batch 4 semula tertukar konteks antar-soal; seluruhnya telah ditulis ulang sesuai pertanyaan masing-masing.
- Verifikasi kumulatif: 16 topik; 192 learning nodes; 16 Cek Pemahaman dengan dua opsi dan feedback; 16 Refleksi dengan tiga prompt baku; 80 Quiz Formal, masing-masing lima soal dan empat opsi; 80 pembahasan; distribusi kunci formal A/B/C/D = 20/20/20/20.
- Final Boss diverifikasi: 20 soal, 80 opsi, 20 pembahasan, distribusi kunci 5/5/5/5; tabel kunci cocok dengan kunci pada setiap soal.
- Batch 1–3 masih memiliki 12 `referenceUrl` kosong. Field tetap ada; jangan mengisi dengan tautan acak. Perlu diputuskan apakah rujukan eksternal yang benar-benar relevan dibutuhkan.
- Review isi Batch 1 dan Batch 4 dilakukan; validasi langsung seluruh proyek di Scratch Editor masih belum dilakukan. Materi tetap draft dokumentasi pada preview, bukan modul live.


## 2026-12-24 — Scratch Advance audit teknis proyek (pass 4)
- Batch 1: operasi Undo pada stack diperjelas agar bukan sekadar menampilkan aksi terakhir; proyek harus menyimpan data aksi yang cukup dan menjalankan kebalikan aksi untuk memulihkan keadaan.
- Batch 2: prosedur fraktal diperjelas memakai parameter per pemanggilan; rumus indeks grid 10 kolom ditegaskan; BFS kini menentukan isi antrean, waktu penandaan visited, penyimpanan parent, dan pembalikan urutan rekonstruksi; variabel gerak clone harus diinisialisasi pada skrip clone.
- Batch 3: antrean event Scratch ditegaskan sebagai implementasi List FIFO buatan sendiri (tambah di akhir, ambil/hapus item pertama, tangani kosong, satu pengendali memiliki antrean).
- Verifikasi ini adalah audit dokumen dan konsistensi algoritma, bukan eksekusi proyek di Scratch Editor. Pengujian runtime tetap pending; `referenceUrl` kosong Batch 1–3 juga belum diputuskan.
- Perubahan hanya dokumentasi pada branch `preview`; tidak ada perubahan runtime, database, Supabase, enrollment, assignment, atau Production.


## 2026-12-24 — Scratch Advance audit integrasi proyek (pass 5)
- Batch 1 diperjelas: List kosong ditangani sebelum pembacaan item; State machine memakai satu pengendali, satu transisi per putaran, serta pelepasan tombol untuk mencegah input tertahan; Undo dibatasi pada operasi Tambah/Proses dengan aksi kebalikan yang konkret; Bubble Sort memakai batas putaran dan penanda pertukaran.
- Batch 4 diperjelas: Scratch tidak memiliki profiler performa atau framework unit-test bawaan; pengukuran dilakukan dengan timer/penghitung proyek dan test case manual yang dapat diulang. Catatan aksesibilitas dibatasi pada fitur yang dapat dibangun dan diuji di dalam proyek, tanpa klaim dukungan universal screen reader/platform.
- Rujukan Scratch Foundation diperiksa untuk custom blocks, parameter, broadcast, list, dan clone independence. Ini menguatkan kelayakan konsep di level fitur, bukan membuktikan setiap proyek berjalan.
- Struktur kurikulum tidak diubah: 16 topik dan 192 node tetap utuh. Validasi langsung di Scratch Editor untuk seluruh proyek masih pending; 12 referenceUrl Batch 1–3 masih kosong dan perlu keputusan kurasi.
- Dokumentasi saja pada branch preview; tidak ada perubahan runtime, database, Supabase, assignment/enrollment, atau Production.


## 2026-12-24 — Scratch Advance audit integrasi proyek (pass 6)
- Audit lintas proyek memperjelas: generator grid Topik 6 menyisakan koridor valid sebelum randomisasi (agar tidak bergantung pada BFS yang baru diajarkan di Topik 7); utility AI menyaring aksi yang tidak valid, menormalkan faktor, dan menetapkan pemecah seri; dashboard memakai dua List sejajar dan menangani data kosong; antrean event menyimpan nama/payload dalam dua List sejajar; Cloud Variables dibatasi pada angka dan update tidak dikirim setiap frame.
- Batch 4 diperjelas dengan pengukuran performa berulang pada skenario setara dan kepemilikan variabel skor/status oleh satu pengendali.
- Pemeriksaan dokumen menghitung 4 topik per batch, 4 bagian Quiz per batch, 20 pembahasan per batch, serta 20 pembahasan Final Boss. Ini verifikasi struktur dokumen, bukan bukti semua skrip berjalan.
- Catatan historis pada bagian sebelumnya yang menyebut 40 Quiz Batch 2–3 belum memiliki pembahasan sudah tidak mencerminkan isi terkini: kedua batch kini masing-masing memuat 20 pembahasan.
- Tetap pending: uji langsung proyek di Scratch Editor 3.0, kurasi 12 `referenceUrl` kosong Batch 1–3, serta pengujian dengan siswa SMP. Tidak ada perubahan runtime, database, Supabase, enrollment, assignment, atau Production.
- Perubahan dokumentasi saja pada branch `preview`.


## 2026-12-24 — Scratch Advance Admin integration preparation
- Admin → Materi & Proyek now includes a module row whose title starts with `Scratch Advance`, while retaining the existing Beginner (29) and Intermediate (32) modules. The section appears only when the corresponding module row exists.
- Admin → Edit Data Siswa already reads active modules dynamically and keeps enrollment explicit through the existing `Daftarkan & Aktifkan` action. Student Workspace remains enrollment-driven through `student_modules`; this change adds no automatic assignment.
- Preview and Production share one Supabase database. No database rows, migrations, enrollments, assignments, student progress, Auth, or Production settings were changed. Consequently, Scratch Advance is not yet visible until its curriculum records are added through a separately approved operation.
- Scratch Editor execution and runtime curriculum validation remain pending.

- The shared Quest Map and Final Boss flow now resolve the assessment by the currently active enrolled module, verify that module's own assessment exists before unlocking, and save attempts against that assessment ID. This is code preparation only; no module assessment rows were created.

## MIT App Inventor Beginner — approved curriculum preparation (2026-12-25)

- Owner approved an editorial draft for **MIT App Inventor Beginner — 16 Topik**, targeting kelas 4–6 SD.
- Editorial authoring and static audit are complete. Runtime data was separately imported with owner authorization as module 36 (inactive) and topics 248–263 (all draft). ChatGPT is authorized for internal Bits2Bytes read/query integration, Admin visibility/read-only presentation, and existing Lesson Engine wiring. This is not an external MIT platform connection. No student access exists until publication/release and explicit enrollment are separately authorized and completed; Scratch Beginner (module 29) remains the only active default student curriculum.
- Blueprint: [docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md](docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md).
- Batch 1 topics 1–4 are authored in [docs/MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md): 48 learning nodes, 4 main products, 4 optional bonus missions, 4 A/B checks, 4 reflections, and 20 formal Quiz questions.
- Keep the Scratch Bits2Bytes learning contract: 12 nodes/topic; four-field Project Brief; one main product and optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek with the three standard prompts; five formal Quiz questions/topic with four options and explanations; module Final Boss 20 questions after all topics are authored.
- Target outcome: students test with MIT AI2 Companion and, by the final project, build an APK and install/run it on an Android phone. Topic 16 includes a fully guided Kuis Pintar example followed by a student-chosen project.
- Do not guess a module ID or mutate Supabase/database objects or data. If required runtime records are absent, stop and request separate owner authorization for that database operation. No auto-enrollment, student progress/enrollment changes, Auth/MPIN changes, merge, deployment, or Production activation are authorized.
- Authoring plan: Batch 1 (1–4), Batch 2 (5–8), Batch 3 (9–12), Batch 4 (13–16).

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 2)

- Batch 2 topics 5–8: [docs/MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md).
- Cumulative: 8/16 topics, 96/192 learning nodes (50%), 8/16 products/briefs/bonus/Cek/Refleksi, and 40/80 formal Quiz questions.
- Cumulative Quiz keys across 40 questions: A/B/C/D = 10/10/10/10.
- Technical validation in MIT App Inventor/AI2 Companion remains pending; documentation does not mean runtime activation.

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 3)

- Batch 3 topics 9–12: [docs/MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md).
- Cumulative: 12/16 topics, 144/192 learning nodes (75%), 12/16 products/briefs/bonus/Cek/Refleksi, and 60/80 formal Quiz questions.
- Cumulative Quiz keys across 60 questions: A/B/C/D = 15/15/15/15.
- Technical validation in MIT App Inventor/AI2 Companion remains pending; documentation does not mean runtime activation.

## 2026-12-25 — MIT App Inventor Beginner authoring completed (editorial draft)

- All four batches are authored: 16/16 topics, 192/192 learning nodes, 16/16 main products, Bonus Missions, A/B checks, and Reflections.
- Formal Quiz: 80 questions with balanced A/B/C/D keys = 20/20/20/20.
- Final Boss: 20 integrative questions with balanced A/B/C/D keys = 5/5/5/5.
- Batch files: [Batch 1](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md), [Batch 2](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md), [Batch 3](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md), [Batch 4](docs/MIT_APP_INVENTOR_BEGINNER_BATCH_04_TOPICS_13-16.md). Blueprint: [docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md](docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md). Final Boss: [docs/MIT_APP_INVENTOR_BEGINNER_FINAL_BOSS_20.md](docs/MIT_APP_INVENTOR_BEGINNER_FINAL_BOSS_20.md).
- At this authoring checkpoint the material was an editorial draft. The later owner-authorized import is recorded below. MIT App Inventor/AI2 Companion, Android device, APK install, tutor/learner, and student-runtime validation remain pending. Scratch Beginner remains the only active default student curriculum.

## 2026-12-25 — MIT App Inventor technical audit

- Batch 1 Topics 1–4 passed static documentation review after calculator input validation was clarified and corrected.
- Runtime validation in MIT App Inventor/AI2 Companion, Android devices, and APK build/install remains pending.
- Audit log: [docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).

## 2026-12-25 — MIT App Inventor technical audit (Batch 2)

- Batch 2 Topics 5–8 passed static review after clarifying quiz state, guessing-game input validation, ListView data flow, and Sound/Player guidance.
- Runtime validation in AI2 Companion, Android devices, and APK build/install remains pending. See [technical audit log](docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).

## 2026-12-25 — MIT App Inventor technical audit (Batch 3)

- Batch 3 Topics 9–12 passed static review. Clarified Canvas drawing coordinates, Camera photo paths, TinyDB/Companion behavior, and game sprite bounds/timing.
- Runtime validation in AI2 Companion, Android devices, and APK build/install remains pending. See [technical audit log](docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).

## 2026-12-25 — MIT App Inventor technical audit (Batch 4)

- Batch 4 Topics 13–16 passed static review after clarifying game movement/timers/collisions and the final quiz state/score/result flow.
- All four batches have now passed static review. Actual AI2 Companion, Android-device, and APK build/install validation remain pending. See [technical audit log](docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).


## Multi-program curriculum roadmap

Bits2Bytes is planned as a multi-program learning platform. The roadmap includes MIT App Inventor (Beginner/Intermediate/Advance), Python (Beginner/Intermediate/Advance), Roblox Studio (Beginner/Intermediate/Advance), plus future HTML/CSS/Web Development, Godot/Game Development, and additional subjects. Each program has its own level progression and modular curriculum documents. Scratch Beginner (module 29) remains the reference for Bits2Bytes learning structure and quality—not a source for copying Scratch-specific subject matter. Read [Curriculum Master Rules](docs/CURRICULUM_MASTER_RULES.md) for the canonical hierarchy and rules. Roadmap entries are plans, not proof of runtime modules or student availability.


## 2026-12-25 — MIT App Inventor Beginner runtime data created (draft only)

- Owner explicitly authorized the scoped creation of MIT App Inventor Beginner curriculum data in Supabase. The module row is **ID 36**, title **MIT App Inventor Beginner — 16 Topik**, level beginner, is_active=false.
- Created 16 topic rows **IDs 248–263**, order indexes 0–15. Every topic is draft, has no published_at, and uses a database-generated unique engine_topic_id; these values were not guessed or copied from Scratch.
- Imported 192 learning nodes, 16 four-field Project Briefs, 16 A/B formative checks, 16 bonus missions, and 80 formal Quiz questions into topics.lesson_content. Quiz keys verified A/B/C/D = 20/20/20/20.
- Created Final Boss assessment **ID 7** with 20 questions. Keys verified A/B/C/D = 5/5/5/5. Final Boss explanations are optional under the owner-approved curriculum rule; 20 draft explanations are preserved in lesson_content.finalBossExplanations on Topic 16 as surplus, not a release blocker. Formal Quiz explanations remain mandatory.
- Verified 16 topics, 192 nodes, 80 Quiz questions, 20 Final Boss questions, 16 unique engine IDs, zero student_modules rows, and zero enrollments rows for module 36.
- No topic was published, no student was enrolled/assigned/released, and no student progress, Scratch content, MPIN, Auth, schema, or other database records were changed.
- The Admin Preview source query already includes MIT App Inventor%, but the currently served Preview deployment is older and still shows only Scratch modules. No deployment or merge was performed. AI2 Companion, Android-device, APK, and tutor/learner runtime tests remain **Belum diuji**.


## 2026-12-25 — Assessment explanation rule clarification

- Every formal Quiz question must include a meaningful explanation.
- Final Boss explanations are optional. Final Boss still requires 20 integrative questions per module, four options, one correct answer per question, and balanced answer keys under [Curriculum Master Rules](docs/CURRICULUM_MASTER_RULES.md).
- This is the shared rule for current and future Bits2Bytes programs; do not add schema/runtime work solely to display Final Boss explanations.


## 2026-12-25 — MIT App Inventor Admin read-only integration

- Admin → Materi & Proyek source now includes the `MIT App Inventor%` module prefix. Module 36 and its 16 draft topics can be listed once the updated Preview source is deployed.
- App Inventor topic details are read-only: module delete, topic save, and topic delete controls are hidden. The panel shows the Project Brief and links to the full Staff Topic Preview.
- Staff Topic Preview displays the ordered learningPath, Project Brief, authored A/B formative check and feedback, the three standard Reflection prompts after Cek, optional Bonus Mission, formal Quiz questions/explanations (answer keys only for Admin), and review summary.
- Existing Scratch/legacy preview behavior is preserved for topics without an authored `formativeCheck`.
- Source changes are committed on `preview`; exact-commit CI/E2E is pending. The currently served Preview deployment remains older and does not yet show App Inventor. No deployment or merge was performed in this integration pass.
- No database/schema/row changes, enrollments, assignments, releases, student progress, Auth/MPIN, or Production changes occurred in this UI pass. AI2 Companion, Android, APK, and tutor/learner validation remain **Belum diuji**.


## 2026-12-25 — MIT App Inventor Intermediate curriculum preparation

- Owner requested a separate **MIT App Inventor Intermediate** curriculum for siswa SMP (kelas 7–9), with Beginner completion or equivalent skills as prerequisite.
- Blueprint: [docs/MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md).
- The blueprint maps 16 topics across multi-screen navigation, procedures, Dictionary, TinyDB CRUD, dynamic lists, search/filter, form validation, app state, public Web API/JSON, network error handling/offline cache, accelerometer, CSV, accessibility/testing, and a capstone.
- Historical checkpoint (before Batch 3/4 and Final Boss authoring): only the blueprint and Batches 1–2 had been drafted (8/16 topics, 96/192 learning nodes, 40/80 formal Quiz questions). See the dated 2026-12-25 progress entries below for the current authoring status.


## 2026-12-25 — MIT App Inventor Intermediate Batch 1 authored

- Batch 1 topics 1–4 are drafted in [docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md): 48 learning nodes, four project briefs/products/bonus/checks/reflections, and 20 formal Quiz questions.
- Quiz keys verified A/B/C/D = 5/5/5/5. Full technical audit and App Inventor editor, AI2 Companion, Android, and APK testing remain pending.
- Intermediate remains documentation-only: no module/topic records, student enrollment, assignment, release, or deployment was created.


## 2026-12-25 — MIT App Inventor Intermediate Batch 2 authored

- Batch 2 topics 5–8 are drafted in [docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md): 48 learning nodes, four project briefs/products/bonus/checks/reflections, and 20 formal Quiz questions.
- Quiz keys verified A/B/C/D = 5/5/5/5. Topics cover dynamic ListView, search/filter/sorting, form validation/duplicate prevention, and multi-Screen state synchronization.
- Combined progress: 8/16 topics, 96/192 learning nodes, 40/80 formal Quiz questions. Full technical audit and App Inventor editor, AI2 Companion, Android, and APK tests remain pending.
- Intermediate remains documentation-only: no module/topic runtime records, enrollment, assignment, student release, or deployment was created.


## 2026-12-25 — MIT App Inventor Intermediate progress (Batch 3)

- Batch 3 topics 9–12 authored in [docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md): 48 learning nodes, four Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 20 formal Quiz questions with explanations.
- Quiz key audit corrected the earlier report: Batch 1's marked answers were already balanced 5/5/5/5 but key summaries for Topics 2–4 were inaccurate; summaries now match. Batch 2's marked answers were not balanced and have been corrected by adjusting eight Quiz question option orders; Batch 2 is now 5/5/5/5. Batch 3 is also 5/5/5/5. All per-topic summaries match actual marked correct answers.
- Cumulative: 12/16 topics, 144/192 learning nodes (75%), 12/16 Project Briefs/products/Bonus Missions/Cek/Reflections, and 60/80 formal Quiz questions. Cumulative Quiz keys A/B/C/D = 15/15/15/15.
- Batch 4 (Topics 13–16), Final Boss (20 questions), full editorial/static technical audit, and actual MIT App Inventor Editor/AI2 Companion/Android/APK tests remain pending. Batch 3 API endpoint and component behavior must be verified before claiming technical/runtime pass.
- Intermediate remains documentation-only: no Intermediate module/topic runtime records, database/Supabase changes, enrollment, assignment, student release, deployment, or Production changes.


## 2026-12-25 — MIT App Inventor Intermediate Batch 4 authored

- Batch 4 topics 13–16 are drafted in [docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md): 48 learning nodes, four briefs/products/bonus/checks/reflections, and 20 formal Quiz questions with explanations.
- Structural audit: 16/16 topics, 192/192 learning nodes, 16/16 required topic artifacts, and 80/80 formal Quiz questions authored across all four batches. Actual Quiz answer markers and topic key summaries match; cumulative A/B/C/D distribution is 20/20/20/20.
- Batch 4 adds accelerometer control with calibration and button fallback, CSV import/export with validation, modularity/accessibility/testing, and the Aplikasi Katalog Aktivitas SMP capstone.
- Remaining: 20-question Final Boss, full editorial audit, static technical audit, and actual App Inventor Editor/AI2 Companion/Android/APK testing. Accelerometer and file access are not runtime-tested.
- Intermediate remains documentation-only. No Intermediate module/topic runtime records, Supabase/database changes, enrollment, assignment, publication, deployment, or Production changes occurred.


## 2026-12-25 — MIT App Inventor Intermediate Final Boss authored

- Final Boss 20 soal integratif telah ditulis di [docs/MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md), mencakup kompetensi Topik 1–16. Setiap soal memiliki empat opsi dan satu jawaban benar.
- Audit statis: 20/20 soal, 80 opsi, 20 penanda jawaban benar, 20 baris kunci; distribusi aktual A/B/C/D = 5/5/5/5 dan tabel kunci cocok dengan penanda jawaban.
- Cumulative authoring Intermediate: 16/16 topik, 192/192 learning nodes, 80/80 Quiz Formal, dan 20/20 Final Boss. Kunci Quiz Formal A/B/C/D = 20/20/20/20.
- Authoring kurikulum Intermediate lengkap. Yang tersisa: audit editorial seluruh materi, audit teknis komponen/blocks, serta validasi nyata di App Inventor Editor, AI2 Companion, Android, dan APK. Belum ada klaim uji runtime lulus.
- Tetap dokumentasi di branch preview. Tidak ada module/topic ID atau runtime row Intermediate, perubahan Supabase/database, enrollment, assignment, publikasi, deployment, atau perubahan Production.


## 2026-12-25 — MIT App Inventor Intermediate static audit

- Audit report: [docs/MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md](docs/MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).
- Structural totals and answer keys were checked across 16 topics, 80 formal Quiz questions, and 20 Final Boss questions. Final Boss key distribution is A/B/C/D = 5/5/5/5.
- Selected MIT component references were checked for ListView index behavior, TinyDB/Companion behavior, Web API response/timeout/JSON handling, AccelerometerSensor, File scopes/events, DataFile, and CSV blocks. Batch 4's CSV block names and DataFile notes were corrected.
- This is a structural and selected-reference audit, not a full editorial proofread, exhaustive block-by-block verification, or runtime test. Full editorial review and App Inventor Editor/AI2 Companion/Android/APK tests remain pending.
- Runtime test matrix RT-01–RT-15 is documented. No Intermediate runtime rows, Supabase/database changes, enrollment, assignment, publication, deployment, or Production changes occurred.


## 2026-12-25 — MIT App Inventor Intermediate editorial/static technical audit

- Completed static editorial and technical review for all 16 topics: 192 learning nodes, 16 Project Briefs/products/Bonus Missions/A-B checks/Reflections, 80 formal Quiz questions with explanations, and 20 Final Boss questions.
- Verified actual marked answer positions against per-topic summaries: formal Quiz keys are A/B/C/D = 20/20/20/20; Final Boss keys are 5/5/5/5.
- Corrections: Batch 4 answer-key imbalance fixed; all Batch 4 Reflection headings standardized to **Refleksi**; CSV import clarified as File.ReadFrom → File.GotText → list from csv table; official empty Dictionary block name corrected; Topic 15 starter project and Topic 16 capstone component/screen/CRUD flows made more explicit.
- Relevant official MIT component/block contracts were cross-checked. Full findings and RT-01–RT-15 runtime test matrix: [MIT App Inventor Intermediate Static Audit](docs/MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).
- **Still untested:** project assembly in App Inventor Editor, AI2 Companion, Android device tests, APK build/install, and tutor/learner review. No runtime pass is claimed.
- Intermediate remains documentation-only. No module/topic runtime IDs/rows, Supabase/database changes, enrollment, assignment, publication, student access, deployment, or Production changes were made.


- Final static-audit clarifications: procedure result uses its `result` output socket (not a separate `return` block); the accelerometer maze now specifies the wall sprites/assets and `CollidedWith` rollback behavior. See the [Intermediate Static Audit](docs/MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).

## 2026-12-26 — MIT App Inventor Advance editorial authoring complete

- Added [MIT App Inventor Advance Blueprint](docs/MIT_APP_INVENTOR_ADVANCE_16_TOPIC_BLUEPRINT.md), [Blueprint Audit](docs/MIT_APP_INVENTOR_ADVANCE_BLUEPRINT_AUDIT.md), four content batches (Topics 1–16), [Final Boss 20](docs/MIT_APP_INVENTOR_ADVANCE_FINAL_BOSS_20.md), [Static Audit](docs/MIT_APP_INVENTOR_ADVANCE_STATIC_AUDIT.md), and [Integration Readiness](docs/MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md).
- Structural totals: 16 topics, 192 learning nodes, 16 four-field Project Briefs/main projects/Bonus Missions/A-B checks/reflection placements, 80 formal Quiz questions with explanations, and 20 Final Boss questions.
- Formal Quiz answer keys are balanced A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Each batch includes structured runtime payloads for formativeCheck and five-question quiz.
- Static technical audit checked MIT components/blocks and current Lesson Engine source contracts. BluetoothClient is SPP (not BLE); CloudDB uses fictional training data; file/location/media/sensor/device behavior remains subject to real device tests.
- **Runtime still unverified:** no Advance module/topic/assessment IDs, database rows, activation, publication, enrollment, assignment, or student release. App Inventor Editor, AI2 Companion, Android devices, and APK have not been tested.
- A documentation inconsistency remains in older Beginner/Intermediate records about Intermediate runtime status; verify actual runtime state read-only before any future integration operation. No database mutation, merge to main, or Production deployment occurred.

- Additional implementation prep: [Block Recipes](docs/MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md) for all 16 projects and [Runtime Test Matrix](docs/MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md) (16 platform cases + 9 Bits2Bytes role-flow cases, all **Belum diuji**).
- Post-audit answer-length check: correct answer is not the longest option in 0/80 Formal Quiz and 0/20 Final Boss questions; balanced key distributions remain unchanged.


### MIT App Inventor Advance — staged runtime validation

- Pre-pilot readiness is based on complete editorial, structural/payload, static component-contract, privacy, permission, and fallback audits; known critical/high issues must be resolved.
- AI2 Companion and Android device execution are validated progressively during supervised student learning. All 16 projects do not need completed device tests before a pilot can begin. Untested cases must remain explicitly untested, and device-dependent activities require compatible devices, permissions, safety/privacy guidance, and a documented fallback.
- APK build/install/execution is a separate project milestone and must be recorded independently from AI2 Companion results.
- This staged curriculum-validation approach does not waive Bits2Bytes integration, CI/Playwright, runtime data authorization, activation/publication, enrollment/assignment, or student-release gates. See [Advance Integration Readiness](docs/MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md) and [Runtime Test Matrix](docs/MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md).


### Python Beginner / Intermediate / Advance — persiapan editorial

- Pemilik menginstruksikan tiga kurikulum Python terpisah pada 2026-12-26. Audit standar selesai; Python Beginner FINAL; Python Intermediate berstatus DRAFT dengan materi dan audit statis selesai; Python Advance authoring selesai 16/16 topik, 192 learning nodes, 80 Formal Quiz, dan Final Boss 20 soal. Audit struktur, distribusi kunci 20/20/20/20, dan review semantik asesmen selesai; final pass editorial lintas topik serta syntax/runtime code QA masih terbuka. Lihat `docs/PYTHON_ADVANCE_STATIC_AUDIT.md`.
- Pekerjaan ini khusus kurikulum dan materi: tidak membangun atau mengubah editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, code execution, integrasi, database, aktivasi, atau deployment.
- Ketiga kurikulum akan memakai pola 16 topik, 12 learning nodes/topik, Project Brief empat field, proyek utama, bonus opsional, Cek Pemahaman A/B, Refleksi setelah Cek, 5 Formal Quiz/topik, dan Final Boss 20 soal.
- Lihat [Audit Standar Kurikulum Python](docs/PYTHON_CURRICULUM_STANDARD_AUDIT.md) dan [Audit Python Beginner](docs/PYTHON_BEGINNER_STATIC_AUDIT.md). Status: **Python Beginner FINAL secara editorial dan struktural**. Seluruh 16 topik, 192 learning nodes, 80 Formal Quiz, dan 20 Final Boss telah ditinjau; lihat audit final. Tidak ada module ID/runtime records atau akses siswa yang dibuat.


### Python Beginner — blueprint

- Sasaran Python Beginner disetujui: kelas 4–6 SD. Python Intermediate: SMP kelas 7–9. Python Advance: SMA.
- [Python Beginner 16-Topic Blueprint](docs/PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md) menetapkan kompetensi, prasyarat, batas materi, 16 topik, dan standar praktik.
- Baseline materi yang diusulkan: Python 3.12+ dan built-in/standard library saja untuk Beginner; tidak membutuhkan package eksternal.
- **Standar tampilan kode:** Python ditampilkan sebagai teks kode biasa yang dapat disalin, bukan balok Scratch berwarna. Label penjelas dan output terminal dipisahkan dari blok kode; lihat `docs/PYTHON_CURRICULUM_STANDARD_AUDIT.md`.
- **Status historis saat blueprint diselesaikan (sudah disupersede):** authoring belum dimulai pada tahap tersebut. Beginner kini telah selesai ditulis 16/16 topik dan sedang melalui audit akhir. Tidak ada editor/runtime/integrasi atau perubahan database.


### Python Beginner — authoring Batch 01

- Materi lengkap Topik 01–02 telah ditulis: [Batch 01 — Topik 01–02](docs/PYTHON_BEGINNER_BATCH_01_TOPICS_01-02.md).
- Setiap topik memiliki 12 learning nodes, Project Brief empat field, proyek utama, Bonus Mission, Cek Pemahaman A/B, Refleksi, dan lima Formal Quiz.
- **Snapshot historis saat Batch 01 dibuat (sudah disupersede):** 2/16 topik; runtime belum diuji pada tahap tersebut. Status terbaru dan bukti QA ada di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — authoring Batch 02

- [Batch 02 — Topik 03–04](docs/PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md) telah ditambahkan: variabel, assignment, pembaruan nilai, input/output, dan konversi input angka.
- **Snapshot historis saat Batch 02 dibuat (sudah disupersede):** progress 4/16 dan runtime belum diuji pada tahap itu. Status terkini tercatat di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — authoring Batch 03

- [Batch 03 — Topik 05–08](docs/PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md) ditambahkan: operasi hitung, perbandingan/logika, percabangan, dan validasi input.
- **Snapshot historis saat Batch 03 dibuat (sudah disupersede):** progress 8/16 dan audit runtime belum dilakukan pada tahap itu. Status terkini tercatat di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — authoring Batch 04

- [Batch 04 — Topik 09–12](docs/PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md) telah ditulis: while, for/range, break/continue, dan pengolahan string.
- **Snapshot historis saat Batch 04 dibuat (sudah disupersede):** authoring 12/16; Topik 13–16, Final Boss, dan runtime QA saat itu belum selesai. Status terkini ada di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — authoring Batch 05 selesai

- [Batch 05 — Topik 13–16](docs/PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md) telah ditambahkan: List, Fungsi, Pengujian/Debugging, dan Capstone Aplikasi Teks Interaktif.
- **Authoring 16/16 topik (100%) selesai.** Setiap topik ditulis dengan 12 learning nodes, Project Brief empat field, proyek utama, Bonus Mission, Cek Pemahaman A/B, Refleksi, dan 5 Formal Quiz.
- Final Boss dan audit struktural selesai; 119 listing Python telah dieksekusi/diperiksa pada Python 3.13.5. Tahap tersisa: rekonsiliasi output baris demi baris dan review editorial mendalam. Lihat `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Tidak ada editor/runtime, integrasi, database, aktivasi, deploy, atau merge.



### Python curricula — editorial status (2026-12-26)

- Owner-approved learner bands: Python Beginner kelas 4–6 SD, Intermediate kelas 7–9 SMP, Advance SMA.
- **Python Beginner authoring complete:** 16/16 topics, 192/192 learning nodes, 16 four-field Project Briefs, 16 main projects, 16 optional Bonus Missions, 16 Cek Pemahaman A/B, and 16 post-check Reflections.
- **Formal Quiz:** 80/80 questions; four options and explanations; answer keys A/B/C/D = 20/20/20/20.
- **Final Boss:** 20/20 questions; four options and explanations; answer keys A/B/C/D = 5/5/5/5.
- **Static structural/editorial audit:** see [Python Beginner Static Audit](docs/PYTHON_BEGINNER_STATIC_AUDIT.md). All required counts and key distributions pass. Runtime execution is PASS on Python 3.13.5 for all 119 batch listings.
- Source documents: [Blueprint](docs/PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md), [Batch 01](docs/PYTHON_BEGINNER_BATCH_01_TOPICS_01-02.md), [Batch 02](docs/PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md), [Batch 03](docs/PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md), [Batch 04](docs/PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md), [Batch 05](docs/PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md), and [Final Boss](docs/PYTHON_BEGINNER_FINAL_BOSS_20_QUESTIONS.md).
- **Output and quiz review:** 69/69 explicit output blocks across the five batches were manually checked and matched the code; the other 50 listings have no paired fixed-output block and their described behavior was checked. All 15 Final Boss code listings agree with the answer key. All 80 Formal Quiz questions were reviewed for code/key/explanation consistency, with no incorrect key found. First-pass distractor refinement is complete: 60 wrong options were revised without changing the balanced answer keys. Deep editorial review of wording, age suitability, scaffolding, and practice instructions remains open; see [audit](docs/PYTHON_BEGINNER_STATIC_AUDIT.md).
- **Next quality gate:** complete the remaining deep editorial review of wording, age suitability, scaffolding, practice instructions, and distractor quality. All 69 explicit batch output blocks and 15 Final Boss code listings have been reconciled; 80 Formal Quiz questions passed code/key/explanation consistency review. A prerequisite gap in Topic 14 (`str()` used before explicit teaching) was corrected by simplifying the project and teaching `str()` in Topic 12. Topic 08 input validation was also strengthened from `isdigit()` to `isdecimal()` so values accepted by the check can be converted by `int()`. Do not start Intermediate until Beginner's remaining editorial audit is closed.
- Scope remains curriculum documentation only. No Python editor/runtime, app integration, database/Supabase, activation/publication, enrollment/assignment/student release, deployment, or merge is included.


### Python Beginner — cross-document audit update (2026-12-26)

- Cross-check of all five batches confirms 16 topics, 192 learning nodes, 16 four-field Project Briefs, 16 main projects, 16 Bonus Missions, 16 A/B checks with correct/incorrect feedback, 16 reflections with three prompts, and 80 Formal Quiz questions.
- Formal Quiz keys remain A/B/C/D = 20/20/20/20; Final Boss is numbered 1–20 with A/B/C/D = 5/5/5/5.
- First-pass editorial review has now covered Topics 01–16. The final cross-document assessment review and documentation reconciliation remain open; Beginner is not yet declared editorially final. Do not start Intermediate until that gate closes.
- Owner-approved forward-preview rule is recorded in the decision log and aligned in the Python Beginner blueprint and curriculum standards. This applies to upcoming material only; no completed topic content was retroactively changed.
- Documentation-only on preview; no app/runtime, database, deployment, or merge work.


### Python Beginner — assessment wording clarification (2026-12-26)

- Final cross-review clarified two potentially broad Formal Quiz stems: Topic 07 Q4 now explicitly says a simple `if ... else` without `elif`; Topic 09 Q2 asks why the `while` control variable must be updated. Correct options and answer positions are unchanged; the 80-question A/B/C/D distribution remains 20/20/20/20.
- These are wording-only curriculum edits; no Python code/runtime behavior changed. See `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — final editorial closure (2026-12-26)

- **FINAL — kurikulum dan dokumentasi:** 16/16 topik, 192/192 learning nodes, 16 Project Briefs empat field, 16 proyek utama, 16 Bonus Missions, 16 Cek Pemahaman A/B, dan 16 Refleksi.
- **Asesmen:** 80/80 Formal Quiz dan 20/20 Final Boss selesai ditinjau manual. Kunci tetap seimbang A/B/C/D = 20/20/20/20 dan 5/5/5/5; tidak ditemukan kunci salah atau jawaban benar kedua.
- **Runtime:** 119 listing, 16 proyek utama, 12 kelompok skenario interaktif, dan 15 listing Final Boss telah divalidasi pada Python 3.13.5. Rekonsiliasi output eksplisit 69/69.
- Satu stem Topic 09 Formal Quiz Q3 diperjelas agar menyebut eksplisit perintah print pada setiap putaran; kunci dan hasil tetap 3 kali.
- Python Intermediate (SMP kelas 7–9) adalah tahap kurikulum berikutnya. Python Advance (SMA) tetap menunggu Intermediate.
- Pekerjaan ini hanya kurikulum/dokumentasi. Tidak ada runtime aplikasi, database, module/topic IDs, aktivasi, publikasi, assignment, akses siswa, deployment, atau merge. Branch preview tetap terpisah dari main.
- Rincian dan batas validasi: [Python Beginner Static Audit](docs/PYTHON_BEGINNER_STATIC_AUDIT.md).


### Python Intermediate — blueprint and authoring start (2026-12-26)

- **Sasaran:** SMP kelas 7–9; prasyarat Python Beginner atau kompetensi setara.
- **Blueprint:** [Python Intermediate 16 Topic Blueprint](docs/PYTHON_INTERMEDIATE_16_TOPIC_BLUEPRINT.md) — 16 topik dari algoritma/pemecahan masalah, struktur data, fungsi dan modul, exception, file teks, JSON/CSV, OOP dasar, testing/refactoring, hingga capstone.
- **Batch 01:** [Topik 01–02](docs/PYTHON_INTERMEDIATE_BATCH_01_TOPICS_01-02.md) — Merancang Algoritma dan Memecah Masalah; Mengolah Teks dan Membuat Format Dinamis.
- **Batch 02:** [Topik 03–04](docs/PYTHON_INTERMEDIATE_BATCH_02_TOPICS_03-04.md) — Tuple: Data Berurutan yang Tetap; Set: Mengelola Data Unik.
- Catatan status awal ini superseded oleh bagian `Python Intermediate — status audit terbaru` di bawah: 128/128 blok telah dieksekusi pada Python 3.13.5. Verifikasi Python 3.12 masih BLOCKED; rekonsiliasi output menyeluruh belum dilakukan.
- Baseline Python 3.12+, standard library saja. Kode tetap teks Python biasa, bukan blok Scratch. Tidak ada editor/runtime produk, integrasi, database, module/topic IDs, aktivasi/publikasi, enrollment/assignment, akses siswa, deployment, atau merge.
- Python Advance (SMA) tetap menunggu Python Intermediate selesai.


### Python Intermediate — Batch 03 (Topik 05–06)

- [Batch 03 — Topik 05–06](docs/PYTHON_INTERMEDIATE_BATCH_03_TOPICS_05-06.md) ditambahkan: Dictionary (key/value, operasi data, pencarian key) dan Struktur Data Bersarang (list of dictionaries, pencarian serta pembaruan record).
- Progress authoring Intermediate: **6/16 topik**. Struktur Batch 03 terverifikasi: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek A/B, dua Refleksi, dan 10 Formal Quiz.
- Posisi kunci Batch 03 mengikuti rotasi: Topik 05 A-B-C-D-A; Topik 06 B-C-D-A-B.
- Dua proyek utama dijalankan pada Python 3.13.5 dan output sesuai contoh. Snippet lain serta seluruh variasi jalur belum diklaim runtime-tested. Batch tetap draft; audit penuh masih berjalan.
- Tetap dokumentasi kurikulum saja di branch preview; tidak ada integrasi editor/runtime, perubahan database, aktivasi/publikasi, deployment, atau merge.


### Python Intermediate — Batch 04 (Topik 07–08)

- [Batch 04 — Topik 07–08](docs/PYTHON_INTERMEDIATE_BATCH_04_TOPICS_07-08.md) ditambahkan: Fungsi Lebih Fleksibel dan Terstruktur serta Memecah Program Menjadi Modul.
- Progress authoring Intermediate: **8/16 topik**. Struktur awal batch: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Rotasi kunci Formal Quiz: Topik 07 A-B-C-D-A; Topik 08 B-C-D-A-B.
- Kalkulator biaya diuji pada Python 3.13.5 untuk kasus default, biaya tambahan, peserta nol, dan format ringkasan. Proyek agenda modular diuji: main.py, helper dijalankan langsung, dan import guard. Ini bukan klaim bahwa seluruh listing dan jalur sudah diuji.
- Batch 04 masih draft; audit editorial dan teknis penuh masih diperlukan. Dokumentasi kurikulum saja di preview; tidak ada integrasi runtime, DB, aktivasi, deployment, atau merge.

### Python Intermediate — Batch 05 (Topik 09–10)

- [Batch 05 — Topik 09–10](docs/PYTHON_INTERMEDIATE_BATCH_05_TOPICS_09-10.md) ditambahkan: Menangani Kesalahan dengan Exception dan Membaca dan Menulis File Teks.
- Progress authoring Intermediate: **10/16 topik (62,5%)**. Batch berisi 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Rotasi kunci: Topik 09 A-B-C-D-A; Topik 10 B-C-D-A-B.
- Dua proyek utama diuji dengan Python 3.13.5 pada enam skenario Topik 09 dan empat skenario Topik 10. Seluruh skenario terpilih selesai tanpa crash dan hasil validasi/penyimpanan sesuai harapan.
- Catatan saat Batch 05 pertama ditulis; superseded oleh audit terbaru di bawah yang mencatat 128/128 blok runtime telah dieksekusi. Tidak berarti semua kombinasi input telah diuji.
- Dokumentasi kurikulum saja di branch preview; tidak ada integrasi editor/runtime, DB, IDs, aktivasi/publikasi, deployment, atau merge.


### Python Intermediate — Batch 06 (Topik 11–12)

- [Batch 06 — Topik 11–12](docs/PYTHON_INTERMEDIATE_BATCH_06_TOPICS_11-12.md) ditambahkan: Menyimpan Data Terstruktur dengan JSON dan Mengolah Data CSV.
- Progress authoring Intermediate: **12/16 topik (75%)**. Struktur batch: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Rotasi kunci: Topik 11 A-B-C-D-A; Topik 12 B-C-D-A-B.
- Runtime Python 3.13.5: proyek JSON diuji pada empat skenario (simpan/baca valid, JSON rusak, tipe data salah, key hilang); proyek CSV diuji pada tujuh skenario (file hilang, data valid, header salah, nama kosong, skor teks, skor di luar rentang, tanpa record). Pengujian menggunakan folder sementara.
- Catatan saat Batch 06 pertama ditulis; superseded oleh audit terbaru di bawah yang mencatat 128/128 blok runtime telah dieksekusi. Tidak berarti semua kombinasi input telah diuji.
- Tetap kurikulum/dokumentasi saja di branch preview; tidak ada editor/runtime aplikasi, integrasi, DB, IDs, aktivasi/publikasi, deployment, atau merge.


### Python Intermediate — Batch 07 (Topik 13–14)

- [Batch 07 — Topik 13–14](docs/PYTHON_INTERMEDIATE_BATCH_07_TOPICS_13-14.md) ditambahkan: OOP Dasar (Class dan Object), serta Method dan Hubungan Antarobjek.
- Progress authoring Intermediate: **14/16 topik (87,5%)**. Struktur batch: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Rotasi kunci: Topik 13 A-B-C-D-A; Topik 14 B-C-D-A-B.
- Runtime Python 3.13.5: kedua proyek utama dijalankan. Topik 13 memeriksa pembuatan object valid dan penolakan nama kosong/energi di luar rentang. Topik 14 memeriksa tim kosong, penambahan object, penolakan tipe salah, energi cukup/tidak cukup, dan daftar akhir.
- Pengujian terbatas pada proyek utama dan skenario tersebut; snippet praktik/bonus belum seluruhnya diuji. Batch 07 masih draft dan audit menyeluruh Intermediate tetap terbuka.
- Tetap kurikulum/dokumentasi saja di branch preview; tidak ada editor/runtime aplikasi, integrasi, DB, IDs, aktivasi/publikasi, deployment, atau merge.


### Python Intermediate — Batch 08 (Topik 15–16)

- [Batch 08 — Topik 15–16](docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md) ditambahkan: Pengujian, Debugging, dan Refactoring; Capstone Pengelola Perpustakaan Mini.
- Authoring materi Intermediate mencapai **16/16 topik (100%)**. Ini bukan penutupan FINAL: audit akhir materi dan asesmen masih terbuka; Final Boss 20 soal sudah dibuat sebagai draft.
- Struktur Batch 08: 24 learning nodes, dua Project Brief empat field, dua proyek utama, dua Bonus Mission, dua Cek Pemahaman A/B, dua Refleksi, dan 10 Formal Quiz.
- Rotasi kunci: Topik 15 C-D-A-B-C; Topik 16 D-A-B-C-D.
- Runtime Python 3.13.5: delapan unit test proyek Topik 15 lulus. Capstone diuji pada skenario terpilih mencakup katalog kosong, tambah buku, ID duplikat, pinjam/tolak pinjam ulang, kembali, simpan/muat ulang, dan JSON rusak.
- Pengujian capstone belum mencakup seluruh jalur menu atau seluruh variasi data rusak. Audit editorial/struktural/teknis/runtime seluruh modul masih diperlukan.
- Tetap kurikulum/dokumentasi saja di branch preview; tidak ada editor/runtime aplikasi, integrasi, DB, IDs, aktivasi/publikasi, deployment, atau merge.


### Status audit struktural Python Intermediate (2026-12-26)

- Audit struktur 16 topik lulus: 192 learning nodes; 16 Project Brief (masing-masing empat field); 16 proyek utama; 16 Bonus Mission; 16 Cek Pemahaman dua opsi A/B; 16 Refleksi tiga prompt; dan 80 Formal Quiz.
- Rotasi kunci global telah dikoreksi dan diverifikasi: A=20, B=20, C=20, D=20. Perubahan label opsi dilakukan pada Batch 04, 06, dan 07 agar sesuai rotasi blueprint.
- [Final Boss 20 soal](docs/PYTHON_INTERMEDIATE_FINAL_BOSS_20_QUESTIONS.md) sudah dibuat; distribusi kunci A/B/C/D = 5 masing-masing.
- [Audit struktural dan asesmen](docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md) mencatat hasil serta pekerjaan yang masih terbuka.
- Status tetap **DRAFT, belum FINAL**. Audit editorial/semantik lulus; 128/128 blok Python telah dieksekusi pada Python 3.13.5; contoh kode/output telah ditinjau manual, tetapi rekonsiliasi menyeluruh setiap blok Output belum dilakukan. Verifikasi baseline minimum Python 3.12 masih BLOCKED karena interpreter tidak tersedia. Python Advance menunggu Intermediate FINAL.


- Tambahan runtime audit pada Python 3.13.5: delapan proyek utama Batch 01–04 dijalankan ulang dan semuanya exit code 0 dengan output utama sesuai contoh. Proyek modular Topik 08 juga diuji dengan menjalankan `main.py`, menjalankan helper langsung, dan mengimpor helper tanpa menjalankan demo saat import.
- Struktur dan distribusi asesmen diverifikasi ulang setelah koreksi: 16 topik/192 nodes/16 brief/16 proyek/16 bonus/16 cek A-B/16 refleksi/80 quiz; distribusi Formal Quiz A/B/C/D = 20/20/20/20. Final Boss memiliki 20 soal dan distribusi 5/5/5/5.


### Python Intermediate — status audit terbaru (2026-12-26)

- Authoring 16/16 topik selesai; struktur 192 learning nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission, 16 Cek Pemahaman A/B, 16 Refleksi, 80 Formal Quiz, dan Final Boss 20 soal telah diverifikasi.
- Review editorial/semantik 16 topik, 80 kunci Formal Quiz, dan 20 soal Final Boss lulus. Distribusi kunci Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5.
- Pemeriksaan sintaks AST seluruh 128 blok kode Python: 128/128 lulus pada Python 3.13.5.
- Skenario runtime terpilih pada 16 proyek utama lulus; seluruh 128 blok Python pada Batch 01–08 juga telah dieksekusi tanpa exception. Contoh kode/output telah ditinjau manual di seluruh batch, tetapi belum dilakukan rekonsiliasi menyeluruh yang menghitung setiap blok Output. Tidak diklaim semua kombinasi input yang mungkin telah diuji.
- Baseline dokumen Python 3.12+; interpreter 3.12 belum tersedia untuk verifikasi langsung. Kompatibilitas lintas versi tetap terbuka.
- Status: **DRAFT, belum FINAL**. Python Advance (SMA) tetap menunggu Intermediate FINAL. Lihat [audit teknis](docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md).
- Hanya kurikulum/materi/dokumentasi di branch preview; tidak ada editor/runtime aplikasi, backend, database, IDs, aktivasi/publikasi, deployment, atau merge.


### Runtime audit Python Intermediate — tambahan 2026-12-26

- Batch 01–03 (Topik 01–06): seluruh 51 blok Python dijalankan pada Python 3.13.5 dan selesai tanpa exception. Snippet kontekstual dijalankan dengan urutan/variabel pendahulunya.
- Batch 04–08: 77 blok Python telah dieksekusi pada Python 3.13.5; total Batch 01–08 menjadi 128/128.
- Python 3.12/3.14/PyPy tidak tersedia pada environment ini; tidak mengklaim uji lintas versi.
- Intermediate tetap DRAFT sampai semua runtime gate selesai; lihat docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md.


### Pembaruan runtime seluruh Python Intermediate — 2026-12-26

- Seluruh 128 blok kode Python dari Batch 01–08 telah dieksekusi pada Python 3.13.5 tanpa exception. Snippet yang bergantung pada konteks node sebelumnya dijalankan sebagai rangkaian.
- Pengujian file I/O memakai direktori sementara terisolasi. Skenario runtime terpilih pada seluruh 16 proyek utama juga telah diuji.
- Contoh kode/output ditinjau manual pada seluruh batch; rekonsiliasi menyeluruh setiap blok Output belum dilakukan. Skenario input-edge yang tercantum pada tabel uji proyek utama telah dijalankan.
- Interpreter Python 3.12 tidak tersedia, sehingga verifikasi baseline minimum Python 3.12 masih BLOCKED. Modul tetap DRAFT; Python Advance belum dimulai.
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

### Checkpoint Python Intermediate — Python 3.12.7

Pengguna melaporkan pemeriksaan sintaks kode Batch 01–08 berhasil dijalankan pada Python 3.12.7. Pemeriksaan `compile()` bukan uji runtime. Python Intermediate masih DRAFT sampai skenario runtime pada Python 3.12.7 diverifikasi; Python Advance belum dimulai.


### Penutupan checkpoint Python Intermediate — 2026-12-26

Pengguna melaporkan pemeriksaan sintaks berhasil pada Python 3.12.7. Uji runtime Python 3.12.7 tidak dilanjutkan. Status Intermediate tetap **DRAFT** (materi dan audit statis selesai; verifikasi runtime Python 3.12.7 belum dikonfirmasi). Runtime 128 blok pada Python 3.13.5 tidak boleh dianggap sebagai bukti runtime Python 3.12.7.


### Python Advance — authoring complete

- Sasaran: SMA. Blueprint 16 topik: [Python Advance 16-Topic Blueprint](docs/PYTHON_ADVANCE_16_TOPIC_BLUEPRINT.md).
- Delapan batch materi memuat 192 learning nodes, 16 proyek utama, Bonus Mission, Cek Pemahaman, refleksi, dan 80 Formal Quiz. [Final Boss 20 soal](docs/PYTHON_ADVANCE_FINAL_BOSS_20_QUESTIONS.md) juga telah ditulis.
- Authoring complete: 16/16 topik, 192/192 learning nodes, 16 Project Brief empat field, 16 proyek utama, 16 Bonus Mission, 16 Cek A/B, 16 Refleksi, 80 Formal Quiz, dan Final Boss 20 soal. Distribusi kunci Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Pemeriksaan struktur selesai; review editorial/semantik dan syntax/runtime QA masih terbuka. Lihat [Python Advance Static Audit](docs/PYTHON_ADVANCE_STATIC_AUDIT.md).
- Tetap kurikulum/dokumentasi saja pada `preview`; tidak ada module/topic ID, runtime records, aplikasi, database, integrasi, CI/CD, deployment, atau merge.

## Live curriculum runtime status — 2026-12-27

- Python Beginner (module 33): 16 published topics.
- MIT App Inventor Beginner (module 36): 16 draft topics; module inactive.
- MIT App Inventor Intermediate (module 37): 16 published topics; module active.
- MIT App Inventor Advance (module 38), Python Intermediate (module 39), and Python Advance (module 40): Supabase module rows created; topic/content import remains outstanding; modules inactive.
- Admin → Materi & Proyek now includes Python-prefixed modules in addition to the existing MIT App Inventor and Scratch curricula. These Admin visibility changes do not publish content or grant student access.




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


## Keputusan Pemilik — Pengelolaan MPIN yang Dapat Dipulihkan (2026-12-27)

Keputusan ini adalah kebijakan MPIN aktif dan menggantikan aturan freeze serta keputusan v5 terdahulu yang bertentangan.

### Kebutuhan produk Admin
- Pada detail siswa, Admin yang telah terautentikasi dan terotorisasi dapat melihat nomor WhatsApp dan MPIN siswa yang sedang berlaku.
- Admin dapat mengubah nomor WhatsApp tanpa harus mengganti MPIN.
- Admin dapat langsung menetapkan/mengganti MPIN enam digit siswa.
- Tampilan dan alur Admin harus sederhana; jangan mewajibkan prosedur operasional MPIN v5 yang berbelit-belit untuk pekerjaan rutin tersebut.

### Model penyimpanan dan batas keamanan
- MPIN harus disimpan dalam bentuk enkripsi yang dapat didekripsi kembali oleh backend yang berwenang. Hash satu arah tidak memenuhi kebutuhan reveal berulang.
- Dilarang menyimpan MPIN sebagai plaintext di database, log, source code, backup tidak terenkripsi, atau respons umum.
- Gunakan authenticated encryption (AES-256-GCM envelope encryption dengan DEK per record dan KEK server-side) atau desain setara yang ditinjau secara keamanan. Kunci hanya boleh berada di secret store server-side; sediakan rotasi dan pemulihan kunci yang dapat diuji.
- Reveal dan update hanya boleh dilakukan melalui operasi server-side dengan pemeriksaan role Admin dan otorisasi target siswa. Respons sensitif harus private/no-store; jangan pernah mengirim MPIN atau envelope melalui daftar siswa umum.
- Catat peristiwa reveal/update tanpa mencatat MPIN, ciphertext, DEK, KEK, token, atau request body sensitif.
- Login siswa tetap menggunakan MPIN enam digit dan harus diverifikasi server-side dengan proteksi percobaan berulang. MPIN bukan password Supabase Auth.
- Hash bcrypt lama tidak dapat dibalik menjadi MPIN asli. Jangan mengklaim dapat memulihkannya, jangan menghapus atau mengganti diam-diam. Akun lama yang hanya memiliki hash memerlukan rencana migrasi/penggantian MPIN yang disetujui pemilik.
- Perubahan nomor WhatsApp dan perubahan MPIN harus menjadi operasi terpisah agar edit kontak tidak memicu reset MPIN.

### Batas otorisasi pekerjaan
Persetujuan pemilik pada 2026-12-27 saat ini mencakup penetapan keputusan dan pembaruan dokumentasi ini. Implementasi kode, perubahan Supabase/schema/data/RPC/RLS, secrets/key, Auth/login, migrasi, pengujian dengan credential nyata, dan deployment tetap memerlukan instruksi implementasi terpisah serta rencana migrasi yang aman. Jangan mengubah atau menghapus data/credential yang ada sebelum rencana disetujui.



## MPIN Admin workflow — 2026-12-27

- Detail Siswa menyatukan edit nomor WhatsApp dan lihat/ganti MPIN; tidak ada lagi halaman Kelola MPIN terpisah pada alur rutin Admin.
- MPIN disimpan sebagai AES-256-GCM envelope encryption dengan DEK per siswa dan KEK server-side. Tidak ada plaintext MPIN di database atau log.
- Login Preview sekarang **fail-closed**: akun tanpa encrypted envelope tidak lagi menggunakan verifier bcrypt. Admin harus menetapkan MPIN baru pada Detail Siswa terlebih dahulu. Production masih memakai jalur login lama sampai seluruh akun dan keyring Production siap untuk migrasi terpisah.
- Snapshot baca-saja 2026-12-27: 13 siswa, 9 envelope terenkripsi, 4 akun tanpa envelope, 12 nilai bcrypt lama. Hash-only tidak dapat dipulihkan; empat akun tersebut memerlukan MPIN baru dari Admin. Tidak ada reset massal.
- Legacy hash tidak lagi dipakai oleh login Preview. Nilai lama hanya dipertahankan sementara untuk kompatibilitas Production dan akun yang belum dienkripsi; nilai per siswa dihapus atomik saat Admin menyimpan envelope baru.
- Implementasi dan rollout login saat ini hanya Preview. Production secrets/keys, login, data siswa, deployment, dan merge ke main tidak diubah tanpa persetujuan rilis terpisah.

Lihat [AUTH_AND_MPIN](docs/AUTH_AND_MPIN.md), [Admin MPIN API](docs/ADMIN_MPIN_API.md), [MPIN Login Flow](docs/MPIN_LOGIN_FLOW.md), dan [MPIN Key Management](docs/MPIN_KEY_MANAGEMENT.md).

- Supabase migration `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` is applied. It clears a student's legacy bcrypt value only in the same transaction that stores that student's encrypted MPIN. Existing hash-only accounts remain untouched until Admin assigns a new MPIN. Production login/Admin gates remain unchanged.


## Admin Production QA — Batch 1 (2027-01-01)

- Fixed schedule edit-form navigation, literal escaped newline artifacts, student grade-label normalization, and the duplicate header logout on Billing → Tariffs.
- Operations KPIs now count distinct tutors with active student assignments and exclude soft-deleted meetings consistently with the Meetings list. The audited discrepancy was 6 assignment rows vs 2 distinct tutor accounts, and 549 all-status meeting rows vs 542 non-archived meetings (7 soft-deleted rows).
- Improved Meetings filter/action layout, finalization-reason textarea width, return navigation, certificate signature-panel spacing, and the four-column desktop / two-column tablet report KPI grid.
- Frontend, tests, and documentation only. No database, migrations, RLS, RPC, Auth, MPIN, secrets, or environment variables changed. No merge or Production deployment is part of this QA batch.


## Admin schedule session recovery — 2027-01-01

- Admin schedule create/update (POST/PATCH) and schedule archive (DELETE) use the shared cookie-authenticated fetchWithAdminSessionRecovery helper.
- Concurrent 401 responses share one Supabase refreshSession() attempt and each original request is retried at most once. 403, validation failures, and other errors are not retried. The API continues to validate the Admin role server-side and distinguishes unauthenticated (401) from forbidden (403).
- The Admin workspace keeps the Supabase browser client subscribed for the workspace lifetime; Supabase Auth owns its cross-tab session broadcast and cookie persistence. Schedule requests use same-origin cookies, not a manually cached Bearer token.
- The schedule form draft is stored in tab-scoped sessionStorage, keyed by month and schedule target. A failed refresh/401 leaves it intact; successful save or explicit cancel clears it. No credentials or tokens are stored in the draft.
- No schema, migration, RLS, RPC, Auth configuration, secrets, environment, or Production changes.

# Curriculum Authority — Bits2Bytes v6

> **Mandatory master rulebook:** All future curriculum work must begin with [CURRICULUM_MASTER_RULES.md](CURRICULUM_MASTER_RULES.md). It defines the durable curriculum structure, assessment standards, quality audits, App Inventor Beginner/Intermediate/Advance roadmap, and the role of Scratch Beginner module 29 as the reference model.

## Current runtime activation snapshot — 2026-12-27

Scratch Beginner (module 29) remains the canonical reference for Bits2Bytes learning structure, 12-node topic composition, Project Brief, Cek Pemahaman, Reflection, Formal Quiz, Final Boss, and quality standards. Do not copy Scratch subject matter or projects into other curricula.

The latest owner-documented runtime snapshot records these active modules:

| Module ID | Curriculum | Active | Topics | Published | Final Boss |
|---:|---|---:|---:|---:|---|
| 29 | Scratch Beginner | yes | 16 | 16 | Existing 20 questions |
| 33 | Python Beginner | yes | 16 | 16 | Existing |
| 34 | Scratch Advance | yes | 16 | 16 | Existing |
| 36 | MIT App Inventor Beginner | yes | 16 | 16 | ID 7 — 20 questions |
| 37 | MIT App Inventor Intermediate | yes | 16 | 16 | ID 8 — 20 questions |
| 38 | MIT App Inventor Advance | yes | 16 | 16 | ID 9 — 20 questions |
| 39 | Python Intermediate | yes | 16 | 16 | ID 10 — 20 questions |
| 40 | Python Advance | yes | 16 | 16 | ID 11 — 20 questions |

This table is the latest repository-documented snapshot, not a live database query. Verify runtime state read-only before any future data operation. Admin editorial visibility for Scratch Intermediate (module 32) does not by itself establish student assignment or release.

- MIT App Inventor Beginner targets kelas 4–6 SD; Intermediate targets SMP kelas 7–9; Advance targets SMA or learners with Intermediate-equivalent readiness.
- Python Beginner targets kelas 4–6 SD; Intermediate targets SMP kelas 7–9; Advance targets SMA.
- Read [Curriculum Master Rules](CURRICULUM_MASTER_RULES.md) before authoring or auditing any module.
- These curriculum notes do not authorize database records, IDs, enrollments, assignments, progress, runtime assessments, publication, or release. Such operations require separate explicit approval.


**Status: MULTIPLE ACTIVE RUNTIME CURRICULA.** The table above supersedes older single-module snapshots. This document remains the curriculum authority for Student, Tutor, Admin, AI agents, and curriculum content work.

## Reference curriculum — Scratch Beginner

- **Name:** Scratch Beginner — 16 Topik
- **Supabase module ID:** `29`
- **Status:** active
- **Audience:** kelas kecil, termasuk kelas 1 SD. Keep language, concepts, quizzes, and projects age-appropriate and simple.
- **Structure:** exactly **16 topics = 16 learning meetings**. Do not describe this module as 12 meetings.
- **Formative Check:** exactly one topic-specific multiple-choice question per topic, with exactly two options (A/B), immediate explanatory feedback, and no score/attempt consumption. It is distinct from the formal Quiz.
- **Verified database state:** 16/16 topics published; each topic has 12 learning nodes and 5 formal quiz questions (80 topic-quiz questions total).
- **Final Boss:** 20 questions covering the 16 topics; keep the difficulty appropriate for Scratch Beginner.
- The existing database content for module 29 is authoritative. Read the 16 topic records and their stored lesson content/quizzes from Supabase when working on this curriculum.

> **Historical checkpoint — 2026-12-26 (superseded):** the statements in this section about missing runtime module/topic records are retained for traceability. See the 2026-12-27 activation table above for the later state.

## MIT App Inventor Intermediate — activation preparation (2026-12-26)

- Editorial authoring/static audit remains complete: 16 topics, 192 nodes, 80 formal Quiz questions, and 20 Final Boss questions.
- App-level readiness is documented in [MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md](MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md). Existing Admin, Staff Preview, Student enrollment/Quest Map, topic workspace, Quiz, and module Final Boss paths are module-driven and can consume the same content contract once valid runtime records exist.
- UI copy that incorrectly named Scratch Beginner in generic Student Quest Map, Tutor reports, dashboard completion, and Final Boss feedback has been generalized for cross-curriculum use.
- No Intermediate module/topic IDs are verified. No runtime records, publication, module activation, enrollment, assignment, schedule, release, student progress, Supabase/database, Auth/MPIN, manual deployment, merge, or Production changes are included. The Git integration automatically queued a Preview deployment for the Preview commit.

## Rules for all agents

1. Scratch Beginner module 29 remains the canonical reference curriculum, not the only active runtime curriculum. Use the 2026-12-27 activation table above for the latest documented module snapshot. The owner's curriculum authoring/integration approvals do not authorize database/Supabase mutations, new runtime records, publication, activation, enrollment, assignment, topic release, deployment, or student access.
2. Do not create, import, seed, publish, assign, or describe another module as active without the relevant explicit approval and verified runtime state. Admin editorial visibility, where separately approved, does not imply student access.
3. Do not use the obsolete `scratch-beginner-12-pertemuan.json` as a source. It is an outdated 12-topic/12-meeting artifact and must not be restored or imported.
4. Do not reconstruct, renumber, or overwrite the verified 16 topics from old drafts. Preserve existing topic IDs, order, `engine_topic_id` mappings, lesson content, quiz keys, Final Boss, and student progress unless the owner explicitly approves a specific change.
5. Treat the database as runtime source of truth. Old source names/constants retained for application compatibility are not separate curricula and must not be used to create a second module.
6. Scratch Intermediate (module 32) has owner-approved 16-topic content and is available in Admin → Materi & Proyek for editorial management. Its appearance in the Admin editor does not assign it to students or alter student progress; module 32 is not listed in the 2026-12-27 active runtime snapshot. Scratch Advance (module 34) is listed as active in that snapshot.
7. Any future curriculum change must update this document and README in the same Preview change. Never update Production or merge to `main` without separate owner approval.

## Cleanup record — 2026-12-16 (historical archive; superseded by the 2026-12-27 runtime snapshot)

- Supabase now contains only active module 29.
- All other curriculum modules, their topic records, assignments/enrollments, progress, quizzes/challenges, assessment data, and related certificate records were removed after owner approval.
- Historical meeting records were preserved but detached from deleted module/topic references.
- A pre-deletion snapshot is retained in Supabase schema `backup_curriculum_cleanup_20261216`. It is a recovery archive, not an active curriculum source. Do not restore it unless the owner explicitly requests recovery.
- The active module was rechecked after cleanup: 16 published topics, 12 learning nodes per topic, and 5 formal quiz questions per topic.

## Required reading

For curriculum work, read this file first. README and AI_HANDOFF link here. Historical audit notes, old drafts, prior module names/IDs, and old deployment checkpoints are not current instructions.


## Scratch Intermediate — Admin editorial access

- Owner approved preparation of **Scratch Intermediate — 16 Topik** for larger students, with the planning assumption of kelas 4–6 SD.
- The source-controlled blueprint is [SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md).
- Module 32 contains 16 published topic records and is exposed to Admin for editorial management. Scratch Beginner module 29 remains the default student curriculum; this Admin listing does not add enrollments or assignments.
- Proposed structure: 16 topics/meetings; 12 learning nodes per topic; one main project and one optional bonus challenge per topic; one formative A/B check; five formal Quiz questions with four options per question; 20-question module Final Boss.
- Reuse the shared Lesson Engine framework and approved Student Lesson visual standard. Keep Intermediate topic content distinct from Beginner.
- No Supabase/database row, module/topic ID, enrollment, assignment, student progress, runtime quiz, Final Boss, schedule, or certificate was created or changed during blueprint preparation.
- Content authoring and technical/editor/learner validation are the next draft stages. Runtime integration and activation require separate owner approval and the designated development-agent handoff.


## 2026-12-22 — Runtime topic mapping and Brief audit
- Read-only verification confirms module 29 (`Scratch Beginner — 16 Topik`) is active; all 16 topic records are published and have 12 `learningPath` nodes.
- Student-facing numbering follows `order_index + 1`. The `engine_topic_id` values are stable identifiers, not display sequence numbers: Topics 1–11 map to `scratch-foundation-01`…`-11`; Topics 12–15 map to `-13`…`-16`; Topic 16 retains `scratch-foundation-12`. Preserve this intentional legacy mapping unless a separate data migration is explicitly approved.
- The first overview node titled `Ini yang Akan Kamu Buat!` is part of Brief content, not a second Materi slide. Its body must remain visible in Brief.
- Hands-on `Coba Dulu!` nodes belong to Praktik even if their stored type is `lesson`. Explanation and code-demonstration nodes belong to Materi. Topic-authored Refleksi prompts must appear in the one optional Reflection activity after Cek Pemahaman.
- This audit did not mutate Supabase. Module active status was already correct.
- Read-only content audit: 13 hands-on `Coba Dulu!` nodes are stored as `type: lesson` and must render in Praktik by instructional intent. There are 123 non-empty node code examples across 192 nodes; all 16 topics have project briefs and challenge instructions; 14 challenges include Scratch starter code. Topic 12 (paper game design) and Topic 15 (playtesting) are intentional non-code exceptions.


## 2026-12-24 — Admin curriculum visibility

- Admin → Materi & Proyek explicitly loads module IDs 29 (Scratch Beginner) and 32 (Scratch Intermediate), rather than filtering the query to module 29 only.
- This is an Admin content-management visibility change. It does not mutate module rows, enrollments, assignments, topic progress, student access, or Production.


## Scratch Advance — preparation approved (2026-12-24)

- Target: siswa SMP; 16 topics/meetings.
- Blueprint: [SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md](SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md).
- Follow Module 29 without deviation: 12 nodes/topic; same Project Brief four-field shape; main project + optional bonus; one Cek A/B; one Refleksi after Cek with the same three prompts; five formal Quiz questions/topic (four options; balanced A/B/C/D keys across 80 questions); Final Boss 20 questions (five keys per option).
- Reuse the shared Lesson Engine stages and Student Workspace. No new workflow, assessment, attempt, gate, or progress rules.
- Admin → Materi & Proyek is prepared to include a future module row titled with the `Scratch Advance` prefix, alongside modules 29 and 32. It will appear only after its curriculum row exists; this code change does not create that row.
- Admin → Edit Data Siswa already loads active modules dynamically and exposes the existing explicit `Daftarkan & Aktifkan` action. Student Workspace continues to load only rows in `student_modules`; no automatic enrollment or assignment is introduced.
- The shared Supabase database is used by Preview and Production. Therefore no module/topic/assessment rows or migrations were applied, and no Supabase, Auth, student progress, schedule, certificate, or Production changes were made. Runtime activation still requires an approved data operation.

- Shared Final Boss routing now resolves an assessment by the active enrolled module rather than hard-coding the Beginner assessment ID. The Final Boss gate remains closed unless the selected module has a configured assessment and all its topics are complete. This does not create an assessment record or enroll any student.

## MIT App Inventor Beginner — preparation approved (2026-12-25)

- Owner approved preparation of **MIT App Inventor Beginner — 16 Topik** for kelas 4, 5, and 6 SD.
- This is an owner-approved curriculum and internal Bits2Bytes integration target. The owner separately authorized and completed the import of module 36 and its 16 draft topics. ChatGPT is authorized to implement application-side read/query paths, content mapping, Admin visibility/editor presentation, and reuse of the existing Lesson Engine. Module 36 remains inactive and unavailable to students until publication/release and explicit enrollment are separately authorized and completed. Scratch Beginner (module 29) remains the only active default student curriculum. Never guess an App Inventor module ID or create additional database rows.
- Blueprint: [MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md](MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md).
- Author in four batches: topics 1–4, 5–8, 9–12, and 13–16. Each topic must have 12 learning nodes, one four-field Project Brief, one main product, one optional Bonus Mission, one A/B Cek Pemahaman, one Refleksi after Cek using the three standard prompts, and five four-option formal Quiz questions with explanations.
- Preserve the shared Lesson Engine stages and Student Lesson Workspace; do not create new progress, scoring, gate, or attempt behavior.
- Every topic must yield at least one runnable Android app/game. Use MIT AI2 Companion for iterative phone testing. Topic 16 must guide students through a complete example project (Kuis Pintar) and then a student-selected independent app/game; the final target is building an APK and installing/running it on an Android phone.
- Batch 1 (topics 1–4) is authored in [MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md](MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md): 48/192 nodes, 4/16 briefs/products/bonus/Cek/Refleksi, and 20/80 formal Quiz questions. Batch Quiz keys are A/B/C/D = 5/5/5/5.
- No Supabase/database rows, module/topic IDs, enrollment, assignment, student progress, Quiz runtime, Final Boss runtime, schedules, certificates, Auth/MPIN, or Production settings were created or changed. On 2026-12-25 the owner separately authorized ChatGPT to implement the INTERNAL application-side integration (read/query paths, Admin visibility/editor presentation, and existing Lesson Engine wiring) without modifying Supabase objects/data or security layers.
- Batch 1 still needs technical validation in MIT App Inventor/AI2 Companion, especially numeric input handling and division-by-zero behavior in the calculator. Do not claim the batch is runtime-validated or final.

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 2)

- Batch 2 topics 5–8 authored in [MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md](MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md).
- Cumulative progress: 8/16 topics; 96/192 learning nodes (50%); 8/16 Project Briefs, main products, Bonus Missions, A/B checks, and Reflections; 40/80 formal Quiz questions.
- Cumulative formal Quiz answer keys across Batches 1–2 are balanced A/B/C/D = 10/10/10/10.
- Batch 1–2 are editorial drafts only. AI2 Companion/device validation remains pending, including numeric input, ListView behavior, and audio playback.
- No runtime/database/Supabase rows, enrollments, assignments, student progress, Auth/MPIN, or Production changes.

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 3)

- Batch 3 topics 9–12 authored in [MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md](MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md).
- Cumulative progress: 12/16 topics; 144/192 learning nodes (75%); 12/16 Project Briefs, main products, Bonus Missions, A/B checks, and Reflections; 60/80 formal Quiz questions.
- Cumulative formal Quiz answer keys across Batches 1–3 are balanced A/B/C/D = 15/15/15/15.
- AI2 Companion/device validation remains pending, including Canvas touch/drawing, Camera.AfterPicture path handling, TinyDB persistence, and ImageSprite collision/timer behavior.
- No runtime/database/Supabase rows, enrollments, assignments, student progress, Auth/MPIN, or Production changes.

## 2026-12-25 — MIT App Inventor Beginner authoring completed (editorial draft)

- Four batches are authored: 16/16 topics and 192/192 learning nodes; every topic has a four-field Project Brief, one main product, one optional Bonus Mission, one A/B Cek Pemahaman, and one Refleksi.
- Formal Quiz: 80/80 questions, five per topic, four options and explanations; answer keys balanced A/B/C/D = 20/20/20/20.
- Final Boss: 20/20 integrative questions with explanations; answer keys balanced A/B/C/D = 5/5/5/5. See [MIT_APP_INVENTOR_BEGINNER_FINAL_BOSS_20.md](MIT_APP_INVENTOR_BEGINNER_FINAL_BOSS_20.md).
- Batch 4 is documented in [MIT_APP_INVENTOR_BEGINNER_BATCH_04_TOPICS_13-16.md](MIT_APP_INVENTOR_BEGINNER_BATCH_04_TOPICS_13-16.md).
- Editorial authoring and static technical audit are complete. Internal Bits2Bytes application integration is owner-authorized and is the next implementation task. Technical validation in MIT App Inventor/AI2 Companion, Android device testing, APK build/install verification, and tutor/learner review remain pending.
- Scratch Beginner module 29 remains the only active default student curriculum. No module/topic IDs, database rows, enrollment, assignment, student progress, assessment runtime, Auth/MPIN, or Production changes were made.

## 2026-12-25 — MIT App Inventor Beginner technical audit (Batch 1)

- Static technical review of Topics 1–4 completed. Structure: 48/48 nodes, four briefs/products/bonus/Cek/Refleksi, 20/20 Quiz questions; correct-answer markers match declared keys and distribution remains A/B/C/D = 5/5/5/5.
- Topic 4 calculator guidance corrected: NumbersOnly keyboard behavior clarified; empty inputs guarded before arithmetic; explicit numeric coercion and division-by-zero check added; tests expanded for blank/decimal/negative input.
- Audit log: [MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).
- This is static documentation review only. AI2 Companion, physical Android, and APK build/install validation remain pending. Continue with Batch 2 only after reporting this gate; do not activate runtime or write database rows.

## 2026-12-25 — MIT App Inventor Beginner technical audit (Batch 2)

- Static technical review of Topics 5–8 completed. Clarified Kuis state (nomorSoal, jawabanBenar, TampilkanSoal), guessing-game empty/range/integer validation, ListView update flow and in-memory lifetime, and Sound/Player usage.
- Structure: 48/48 nodes; four briefs/products/bonus/Cek/Refleksi; 20/20 Quiz questions with correct-key markers matching declared keys; A/B/C/D = 5/5/5/5.
- Audit log: [MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).
- AI2 Companion, physical Android, and APK build/install validation remain pending. Continue with Batch 3 next; no runtime/database activation.

## 2026-12-25 — MIT App Inventor Beginner technical audit (Batch 3)

- Static technical review of Topics 9–12 completed. Confirmed Canvas.Dragged/DrawLine coordinate mapping, Camera.AfterPicture path usage, TinyDB StoreValue/GetValue, and ImageSprite.CollidedWith. Clarified AI2 Companion TinyDB sharing and made game sprite origins/bounds and Clock fall step explicit.
- Structure: 48/48 nodes; four briefs/products/bonus/Cek/Refleksi; 20/20 Quiz questions with matching keys; A/B/C/D = 5/5/5/5.
- Audit log: [MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).
- AI2 Companion, physical Android, and APK build/install validation remain pending. Continue with Batch 4 next; no runtime/database activation.

## 2026-12-25 — MIT App Inventor Beginner technical audit (Batch 4)

- Static technical review of Topics 13–16 completed. Clarified sprite origins/bounds, game movement steps, separate game/countdown Clock intervals, lives/score/time state, wall ImageSprite assets, collision rollback, final quiz answer state/visibility/scoring, and APK build instructions.
- Structure: 48/48 nodes; four briefs/products/bonus/Cek/Refleksi; 20/20 Quiz questions with matching keys; A/B/C/D = 5/5/5/5.
- Audit log: [MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md).
- All four batches have now passed static documentation review. AI2 Companion, physical Android, and APK build/install validation remain pending; no runtime/database activation.


## Multi-program curriculum roadmap — owner direction 2026-12-25

Bits2Bytes is intended to support multiple curriculum programs, each with its own level/course path and modular content. The owner's planned roadmap includes:

- **MIT App Inventor:** Beginner, Intermediate, Advance.
- **Python:** Beginner, Intermediate, Advance.
- **Roblox Studio:** Beginner, Intermediate, Advance.
- **HTML/CSS / Web Development:** future program; level structure to be defined.
- **Godot / Game Development:** future program; level structure to be defined.
- Additional subjects/platforms may be added later; this list is not a limit.

Use the conceptual hierarchy **Program → Level/Course → Module → Topic/Lesson → Learning Nodes and Assessments**. Keep each program/level's blueprint and topic batches modular. Not every program must have three levels; follow the owner's approved roadmap for that program.

Scratch Beginner module 29 remains the reference implementation for Bits2Bytes lesson structure and quality. Its Scratch-specific content must not be copied into Python, Roblox, App Inventor, Web Development, or Godot curricula. See [CURRICULUM_MASTER_RULES.md](CURRICULUM_MASTER_RULES.md) for the full multi-program rules and level-progression requirements.

This roadmap records future intent only. It does not create module records, IDs, topic data, enrollments, assignments, or runtime availability.


## 2026-12-25 — MIT App Inventor Beginner database state (owner-authorized)

- Supabase module **36** now exists as **MIT App Inventor Beginner — 16 Topik**, level=beginner, is_active=false.
- Topic rows **248–263** were created in order 0–15. All 16 remain status=draft with published_at=null; no student-facing release occurred.
- Runtime content imported: 192 learning nodes, 16 Project Briefs, 16 A/B formative checks, 16 bonus missions, and 80 formal Quiz items. Quiz key distribution verified 20/20/20/20.
- Final Boss assessment **7** contains 20 questions; key distribution verified 5/5/5/5. Because the existing module_assessment_questions table has no explanation column, the 20 explanations are preserved as topics.lesson_content.finalBossExplanations on Topic 16. Runtime display of these explanations is not yet implemented.
- No enrollment, assignment, release event, student progress, Scratch, MPIN, Auth, or schema changes were made. Scratch Beginner module 29 remains the only active default student curriculum.
- Admin query source supports the MIT App Inventor% title prefix, but the served Preview deployment has not updated and still shows the previous three Scratch modules. No deployment or merge was performed. Actual App Inventor/AI2 Companion, Android-device, and APK tests remain **Belum diuji**.


## 2026-12-25 — Owner clarification: assessment explanations

- **Formal Quiz:** explanation for every question is mandatory.
- **Final Boss:** explanation after each answer is optional; a clear result without per-question discussion is acceptable. The 20-question count, four options, one correct answer, and balanced key distribution remain required by the master rules.
- This clarification applies across Bits2Bytes programs and levels. See [Curriculum Master Rules](CURRICULUM_MASTER_RULES.md).


## 2026-12-25 — MIT App Inventor Admin read-only preview integration

- Admin → Materi & Proyek source query includes modules whose titles begin with `MIT App Inventor`; module 36 and its 16 draft topics are eligible for display.
- The App Inventor Admin topic panel is intentionally read-only: it shows topic/Project Brief details and links to the complete Staff Topic Preview. Module delete and topic save/delete controls are hidden for this program because those actions mutate database rows outside the current integration authorization.
- Staff Topic Preview now understands the App Inventor content contract: Project Brief, ordered learningPath nodes, formativeCheck with A/B options and feedback, the three standard Reflection prompts after Cek, optional challenge, five formal Quiz questions with explanations (answer keys shown only to Admin), and review summary.
- Existing Scratch/legacy preview behavior remains unchanged when a topic has no authored `formativeCheck`.
- Source changes are committed on `preview`; exact-commit CI/E2E and a new Preview deployment are still pending. The currently served Preview page remains an older deployment.
- No Supabase/database rows, schema, enrollment, assignment, release, student progress, Auth/MPIN, or Production data was changed in this integration pass. AI2 Companion, Android, APK, and tutor/learner validation remain **Belum diuji**.


## MIT App Inventor Intermediate — preparation approved (2026-12-25)

- Owner requested preparation of **MIT App Inventor Intermediate** for siswa SMP (kelas 7–9), building on Beginner or equivalent skills.
- Blueprint: [MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md).
- The initial blueprint defines 16 topics in four batches: multi-screen navigation and data passing; reusable procedures; Dictionary and TinyDB records; dynamic lists/search/filter/validation/state; public read-only Web API and JSON; loading/error/retry/offline cache; accelerometer; CSV import/export; modularity/accessibility/testing; and an integrated capstone.
- This is curriculum planning only. No Intermediate module ID, topic IDs, database rows, assessment runtime, enrollment, assignment, publication, or student access has been created. Do not infer or reuse Beginner module 36 or topic IDs 248–263.
- Batch authoring, formal Quiz, Final Boss, editorial audit, static technical audit, and runtime testing are not yet complete. Verify official component/block behavior as each batch is authored.
- Keep Intermediate distinct from Beginner; use only fictitious sample data, public read-only APIs without secrets, and offline fallback. No database/runtime mutation, deployment, or release is authorized by this preparation request.


## 2026-12-25 — MIT App Inventor Intermediate Batch 1 authoring

- Batch 1 topics 1–4 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md): 48/48 learning nodes, four briefs/products/bonus/checks/reflections, and 20/20 formal Quiz questions.
- Quiz key distribution verified A/B/C/D = 5/5/5/5. Topics cover multi-screen navigation and data passing, reusable procedures and result values, Dictionary records, and TinyDB local persistence/CRUD.
- This is an editorial draft with structural checks; full static technical audit and actual MIT App Inventor/AI2 Companion/Android/APK tests remain pending.
- No Intermediate module ID, topic IDs, runtime rows, enrollment, assignment, publication, or student access were created or changed. Beginner module 36 and topic IDs 248–263 are not to be reused for Intermediate.


## 2026-12-25 — MIT App Inventor Intermediate Batch 2 authoring

- Batch 2 topics 5–8 drafted in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md): 48 learning nodes, four briefs/products/bonus/checks/reflections, and 20 formal Quiz questions.
- Batch 2 Quiz keys verified A/B/C/D = 5/5/5/5. Topics cover dynamic ListView/detail, search/filter/sort, validated forms and duplicate prevention, and state synchronization across Screens.
- Combined Batch 1–2 progress: 8/16 topics, 96/192 learning nodes, 40/80 formal Quiz questions. Full technical audit and actual editor/AI2 Companion/Android/APK testing remain pending.
- Intermediate remains documentation-only. No module/topic runtime records, enrollment, assignment, publication, or student access were created or changed.


## 2026-12-25 — MIT App Inventor Intermediate Quiz correction and Batch 3

- A full key audit compared each marked correct option against the per-topic key summary. Batch 1's 20 marked answers were balanced A/B/C/D = 5/5/5/5; key summaries for Topics 2–4 were corrected to match the marked options.
- Batch 2's marked answers initially were not balanced. Eight Quiz question option orders were adjusted while preserving the correct answer meaning; Batch 2 now has A/B/C/D = 5/5/5/5. All per-topic key summaries now match actual correct markers.
- Batch 3 topics 9–12 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md): 48 nodes, four Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 20 formal Quiz questions with explanations. Keys verified against marked answers and summaries at A/B/C/D = 5/5/5/5.
- Cumulative Intermediate authoring: 12/16 topics, 144/192 learning nodes, 60/80 formal Quiz questions. Cumulative key distribution A/B/C/D = 15/15/15/15.
- Batch 3 topics cover public read-only Web API GET, JSON-to-Dictionary decoding, loading/error/timeout/retry, and TinyDB cache/offline behavior. Static technical audit and runtime validation remain pending.
- Batch 4, Final Boss, complete editorial/static technical audits, App Inventor Editor, AI2 Companion, Android, and APK tests remain outstanding. Intermediate remains documentation-only; no module/topic runtime records, enrollment, assignment, publication, student access, database mutation, deployment, or Production change occurred.


## 2026-12-25 — MIT App Inventor Intermediate Batch 4 authoring

- Batch 4 topics 13–16 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md): 48 learning nodes, four Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 20 formal Quiz questions with explanations.
- Structural audit verified 4/4 topics, 48/48 nodes, and 4/4 of each required topic artifact. Actual marked Quiz answers match each topic key summary; Batch 4 distribution A/B/C/D = 5/5/5/5.
- Cumulative authoring is now 16/16 topics, 192/192 learning nodes, 16/16 Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 80/80 formal Quiz questions. Cumulative Quiz keys A/B/C/D = 20/20/20/20.
- Batch 4 covers accelerometer interaction, CSV import/export, modularity/accessibility/testing, and the Aplikasi Katalog Aktivitas SMP capstone.
- Final Boss (20 questions), complete editorial audit, static technical audit, and App Inventor Editor/AI2 Companion/Android/APK tests remain pending. No runtime behavior is claimed as tested.
- Intermediate remains documentation-only. No module/topic IDs, runtime rows, Supabase/database changes, enrollment, assignment, publication, student access, deployment, or Production changes occurred.


## 2026-12-25 — MIT App Inventor Intermediate Final Boss authored

- Authored [MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md): 20 integrative questions spanning Topics 1–16, each with four options and exactly one correct answer.
- Static audit verified 20 numbered questions, 80 options, 20 correct-answer markers, 20 answer-key rows, and actual key distribution A/B/C/D = 5/5/5/5. Each key table entry corresponds to the marked correct option.
- Optional post-answer discussions are included as editorial support, not as a required runtime/schema feature.
- Cumulative Intermediate authoring is complete: 16/16 topics, 192/192 learning nodes, 80/80 formal Quiz questions, and 20/20 Final Boss questions. Formal Quiz key distribution = 20/20/20/20; Final Boss = 5/5/5/5.
- Remaining: full editorial audit of all topic and assessment content, static technical/component audit, and actual App Inventor Editor/AI2 Companion/Android/APK validation. No runtime behavior is claimed as tested.
- Documentation only. No Intermediate module/topic IDs, runtime rows, Supabase/database changes, enrollment, assignment, student access, publication, deployment, or Production changes.


## 2026-12-25 — MIT App Inventor Intermediate static audit checkpoint

- Added [MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md](MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md) with cumulative structural audit, selected official MIT component-reference checks, corrections, and runtime matrix RT-01–RT-15.
- Corrected Batch 4 CSV block names to the official `list to csv table` and `list from csv table`; clarified DataFile asynchronous parsing and lack of a completion event.
- Selected technical reference checks cover ListView indexing, TinyDB and Companion sharing, Web GotText/responseCode/Timeout/JSON, AccelerometerSensor, File scopes/events, DataFile, and CSV conversion blocks.
- Full editorial proofread, exhaustive block-by-block audit, App Inventor Editor/AI2 Companion/Android/APK testing remain pending. No runtime pass is claimed.
- Authoring remains documentation-only. No Intermediate runtime IDs/rows, Supabase/database changes, enrollment, assignment, publication, student access, deployment, or Production changes.


## 2026-12-25 — MIT App Inventor Intermediate editorial and static technical audit complete

- Completed static editorial and technical review of all 16 Intermediate topics and their assessment material. Structural verification: 16/16 topics, 192/192 learning nodes, 16/16 Project Briefs/products/Bonus Missions/A-B checks/Reflections, 80/80 formal Quiz questions with explanations, and 20/20 Final Boss questions.
- Every batch's 20 formal Quiz answers are balanced A/B/C/D = 5/5/5/5; cumulative Quiz distribution is 20/20/20/20. Final Boss distribution is 5/5/5/5. Marked correct options were checked against each per-topic key summary and the Final Boss key table.
- Static corrections include Batch 4 key balance and Refleksi headings; CSV import now explicitly uses File.ReadFrom → File.GotText → list from csv table; empty Dictionary instructions use the official create empty dictionary block; Topic 15 has a buildable starter catalogue; Topic 16 screen names and CRUD flows are standardized.
- Relevant component/block contracts were cross-checked against official MIT App Inventor documentation for Screen navigation, Dictionary/List blocks, ListView, TinyDB, Web, AccelerometerSensor, File, DataFile, and CSV. Details: [MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md](MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).
- Runtime remains **Belum diuji**: assembling all projects in App Inventor Editor, AI2 Companion tests, Android device behavior, APK build/install, and tutor/learner review remain outstanding. The static audit is not a runtime pass.
- Intermediate remains documentation-only. No module/topic IDs or runtime rows, Supabase/database mutations, enrollment, assignment, publication, student access, deployment, or Production changes occurred.


### Final static-audit clarifications

- Procedure result pada Topik 2 Batch 1 memakai soket hasil (`result`) di blok prosedur; tidak ada blok `return` terpisah.
- Topik 13 Batch 4 kini menyebut komponen, aset, dan event tabrakan ImageSprite secara eksplisit. Dinding menggunakan sprite persegi panjang tanpa rotasi; tabrakan mengembalikan bola ke koordinat sebelumnya.
- Static review tetap tidak menggantikan perakitan dan pengujian proyek di editor/perangkat. Semua RT-01–RT-15 tetap **Belum diuji** sampai bukti aktual dicatat.

## MIT App Inventor Advance — editorial authoring complete (2026-12-26)

- Target: SMA or students who complete Intermediate / equivalent readiness.
- Authored 16 progressive topics in [Blueprint](MIT_APP_INVENTOR_ADVANCE_16_TOPIC_BLUEPRINT.md), [Batch 1](MIT_APP_INVENTOR_ADVANCE_BATCH_01_TOPICS_01-04.md), [Batch 2](MIT_APP_INVENTOR_ADVANCE_BATCH_02_TOPICS_05-08.md), [Batch 3](MIT_APP_INVENTOR_ADVANCE_BATCH_03_TOPICS_09-12.md), [Batch 4](MIT_APP_INVENTOR_ADVANCE_BATCH_04_TOPICS_13-16.md), and [Final Boss](MIT_APP_INVENTOR_ADVANCE_FINAL_BOSS_20.md).
- Static structural result: 192 learning nodes, 16 briefs/projects/bonus missions/A-B checks/reflection placements, 80 formal Quiz questions with explanations, 20 Final Boss questions. Formal Quiz keys A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5.
- Audit artifacts: [Blueprint Audit](MIT_APP_INVENTOR_ADVANCE_BLUEPRINT_AUDIT.md), [Static Audit](MIT_APP_INVENTOR_ADVANCE_STATIC_AUDIT.md), [Integration Readiness](MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md).
- Source-level inspection confirms existing Admin/Staff/Student Lesson Engine, Formal Quiz, reflection, and Final Boss contracts can consume the documented shape without a new lesson engine. Actual authenticated runtime preview and Android/App Inventor tests remain **Belum diuji**.
- No Advance module/topic/assessment IDs or database records were created; no activation, publication, enrollment, assignment, student release, merge, or Production deployment occurred. These actions require separate explicit approval.
- Older Beginner/Intermediate documents have inconsistent statements about Intermediate runtime status. Do not infer status from the conflicting prose; verify read-only before a future runtime operation.

- Additional preparation: [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md) and [Runtime Test Matrix](MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md). All Editor/Companion/Android/APK and authenticated runtime cases remain **Belum diuji**.


## Python Beginner / Intermediate / Advance — editorial preparation approved (2026-12-26)

- Pemilik meminta persiapan tiga kurikulum editorial yang terpisah: Python Beginner, Python Intermediate, dan Python Advance.
- Ruang lingkup persetujuan: struktur, materi, contoh kode, praktik, proyek, evaluasi, audit editorial/teknis, dan dokumentasi.
- Pekerjaan dimulai dari audit standar repository. Lihat [Python Curriculum Standard Audit](PYTHON_CURRICULUM_STANDARD_AUDIT.md).
- Struktur yang direncanakan: 16 topik per modul, 12 learning nodes/topik, Project Brief empat field, proyek utama, Bonus Mission opsional, satu Cek Pemahaman A/B, satu Refleksi setelah Cek, lima formal Quiz/topik, dan Final Boss 20 soal.
- Adaptasikan 12 nodes untuk pemrograman berbasis teks; jangan menyalin urutan Designer/Blocks MIT App Inventor atau materi Scratch.
- Status ketiga Python curriculum adalah **editorial preparation only**. Tidak ada module ID, topic ID, runtime records, database mutation, integration, activation, publication, enrollment, assignment, student release, editor/runtime development, merge, atau Production deployment yang diotorisasi oleh keputusan ini.
- ChatGPT melaksanakan authoring dan audit kurikulum. Pekerjaan berurutan: audit standar → Beginner → Intermediate → Advance → audit lintas modul. Modul lain dan data runtime yang ada harus tetap tidak berubah.


### Python Beginner blueprint — 2026-12-26

- Sasaran peserta dikonfirmasi pemilik: kelas 4–6 SD. Jenjang lintas modul: Intermediate SMP kelas 7–9; Advance SMA.
- Blueprint Beginner 16 topik: [PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md](PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md).
- Baseline teknis blueprint: Python 3.12+ dengan built-in/standard library saja pada tingkat Beginner. Ini adalah standar materi, bukan spesifikasi runtime/editor Bits2Bytes.
- **Snapshot historis saat blueprint diselesaikan (sudah disupersede):** authoring penuh dan pengujian kode belum dilakukan pada tahap itu. Beginner kini 16/16 topik selesai dan seluruh 119 listing batch telah dieksekusi pada Python 3.13.5.


### Python Beginner — authoring progress

- Materi Topik 01–02 telah ditulis dalam [Batch 01](PYTHON_BEGINNER_BATCH_01_TOPICS_01-02.md).
- Cakupan per topik mengikuti 12 learning nodes Python, empat-field Project Brief, proyek, bonus opsional, Cek A/B, Refleksi setelah Cek, dan lima soal Formal Quiz.
- **Snapshot historis saat Batch 01 dibuat (sudah disupersede):** authoring 2/16 dan runtime belum diuji. Status terkini ada di `PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Lanjutkan Topik 03–16 sebelum memulai Python Intermediate.


- Batch 02 Python Beginner Topik 03–04 tersedia di [PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md](PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md).
- **Snapshot historis saat Batch 02 dibuat (sudah disupersede):** progress 4/16 dan runtime belum diuji pada tahap itu. Status terkini tercatat di `PYTHON_BEGINNER_STATIC_AUDIT.md`.


- Batch 03 Python Beginner Topik 05–08 tersedia di [PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md](PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md).
- **Snapshot historis saat Batch 03 dibuat (sudah disupersede):** authoring 8/16; audit akhir belum selesai pada tahap itu. Status terkini ada di `PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — Batch 04 (Topik 09–12)

- Materi tersedia di [PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md](PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md): perulangan while, for/range, pengendalian loop dengan break/continue, dan string.
- **Snapshot authoring saat Batch 04 dibuat (historis, sudah disupersede):** pada tahap itu 12/16 topik telah ditulis dengan struktur 12-node, Project Brief empat field, proyek utama, bonus, Cek A/B, Refleksi, dan lima Formal Quiz per topik.
- **Status historis saat Batch 04 ditulis (sudah disupersede):** pada tahap itu kode belum dieksekusi dan distribusi Formal Quiz belum diaudit. Status terbaru: lihat `PYTHON_BEGINNER_STATIC_AUDIT.md` — 16 topik selesai, 119 listing dieksekusi/diperiksa, distribusi quiz lulus.


### Python Beginner — authoring lengkap 16 topik

- Batch 04 Topik 09–12: [PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md](PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md).
- Batch 05 Topik 13–16: [PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md](PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md).
- Authoring materi inti Beginner telah mencapai **16/16 topik**. Cakupan akhir mencakup list, fungsi, pengujian/debugging, dan capstone teks yang mengintegrasikan konsep yang telah diajarkan.
- Setiap topik memiliki 12 node, brief empat field, proyek utama, bonus, Cek A/B, Refleksi, dan lima Formal Quiz. Total target: 192 nodes dan 80 Formal Quiz.
- **Status historis sebelum Final Boss dan runtime QA (sudah disupersede):** Final Boss dan eksekusi kode saat itu belum selesai. Status terbaru: Final Boss 20 soal selesai dan runtime execution PASS pada Python 3.13.5; rekonsiliasi output dan editorial akhir masih terbuka.



## Python curriculum — editorial status (2026-12-26)

- Owner-approved learner bands: Beginner kelas 4–6 SD; Intermediate kelas 7–9 SMP; Advance SMA.
- Python Beginner has completed editorial authoring: 16 topics, 192 learning nodes, 16 four-field Project Briefs, 16 main projects, 16 optional Bonus Missions, 16 A/B formative checks, and 16 reflections after the check.
- Formal Quiz: 80 questions with four options and explanations; answer keys A/B/C/D = 20/20/20/20.
- Final Boss: 20 questions with four options and explanations; answer keys A/B/C/D = 5/5/5/5.
- The structural and static audit is recorded in [PYTHON_BEGINNER_STATIC_AUDIT.md](PYTHON_BEGINNER_STATIC_AUDIT.md). Required counts and answer-key distributions pass. Runtime execution on Python 3.13.5 passed all 119 listings across the five batch documents, including expected debugging errors; 16/16 main projects, 12 additional interactive scenario groups, and 15 Final Boss code-listing checks also passed. Manual reconciliation matched 69/69 explicit batch output blocks; the other 50 batch listings have no paired fixed-output block and their described behavior was checked. All 15 Final Boss code listings and all 80 Formal Quiz code-dependent answers/explanations passed the consistency review. A first-pass distractor refinement revised 60 wrong options while preserving all answer keys and the balanced distribution. Deep editorial review of child-facing wording, grade 4–6 suitability, scaffolding, and practice instructions remains outstanding. One prerequisite issue was corrected: Topic 14 no longer uses `str()` before it is taught; Topic 12 now explicitly introduces that conversion. Topic 08 now uses `isdecimal()` instead of `isdigit()` before `int()` to avoid accepting digit characters that the integer conversion cannot parse.
- Do not start Python Intermediate until the Beginner editorial/technical/runtime audit is completed and relevant findings are resolved.
- This is documentation-only authoring. It does not create module/topic IDs or runtime records and does not activate, publish, enroll, assign, or release content to students. It does not authorize editor/runtime development, app integration, database/Supabase operations, deployment, or merge.

## Live runtime reconciliation — 2026-12-27 (supersedes conflicting historical status notes)

A read-only Supabase verification after the owner's explicit request to create runtime module records returned:

| Module ID | Curriculum | Module active | Topics | Published | Draft | Runtime interpretation |
|---:|---|---|---:|---:|---:|---|
| 33 | Python Beginner | yes | 16 | 16 | 0 | Existing runtime content |
| 36 | MIT App Inventor Beginner | no | 16 | 0 | 16 | Content imported as draft |
| 37 | MIT App Inventor Intermediate | yes | 16 | 16 | 0 | Existing runtime content; older prose claiming no runtime record is stale |
| 38 | MIT App Inventor Advance | no | 0 | 0 | 0 | Module row created; topic/content import remains outstanding |
| 39 | Python Intermediate | no | 0 | 0 | 0 | Module row created; topic/content import remains outstanding |
| 40 | Python Advance | no | 0 | 0 | 0 | Module row created; topic/content import remains outstanding |

- IDs 38–40 were generated by Supabase sequences, not guessed. All three remain inactive and have no topics yet.
- Admin → Materi & Proyek query now includes `Python%` module titles; it already includes MIT App Inventor titles. The resulting Preview commit is recorded in the current handoff.
- This is not a student release. No module was newly activated, no topic was published, and no enrollment, assignment, schedule, progress, or release event was changed.
- Remaining work before calling these modules complete: import/verify topic rows and full `lesson_content`/assessment payloads from canonical curriculum sources; reconcile module-level Final Boss records; verify Admin preview and required E2E; then make a separate explicit decision about student activation/publication.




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

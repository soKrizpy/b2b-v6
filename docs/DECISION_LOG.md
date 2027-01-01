## 2026-12-31 — Admin certificate print redesign and sample preview

- Extracted the official print artwork into a shared certificate component used by both the existing certificate print route and the Admin-only sample preview.
- Redesigned the certificate as A4 landscape (297 × 210 mm) with navy/lime Bits2Bytes branding, a clean sans-serif typography system, recipient underline, Indonesian tier labels, and a three-column footer with number/date, QR verification, and issuer signature.
- Added a fictional Admin preview route with query-controlled views for all four tiers and `noindex,nofollow`. The sample uses a deliberately invalid preview-only verification token and does not read/write certificate or student records.
- The existing print route keeps its `requireAdmin()` guard and `getAdminCertificateById()` data source. The certificate registry now links to the preview.
- Added unit tests for the shared template and preview authorization/tier handling, updated print-page tests, and an authenticated Playwright scenario for all four preview tiers.
- UI, tests, and documentation only. No database/schema/migration/RLS/RPC, Auth/MPIN, secrets, environment variables, package dependencies, merge, or Production deployment changes.
- PR #45 is open from `preview` to `main`; keep it unmerged until owner approval. Verification status is tracked against the exact Preview commit and must be reported separately for typecheck, unit tests, build, E2E, and migration smoke.

## 2026-12-28 — Admin Detail MPIN validation regression

- Fixed over-escaped regular expressions in the Admin student-detail MPIN manager. The old patterns matched literal backslash sequences instead of six ASCII digits and did not strip non-digit input.
- Centralized input sanitization and six-digit validation in a small frontend helper; leading zeroes are preserved.
- Added Vitest regression coverage and an authenticated Playwright UI assertion with a mocked reveal response. The E2E test does not reveal or mutate real student credentials.
- Frontend-only change on `preview`. No API/security, Auth, Supabase, database, environment, student-data, encryption-key, merge, or Production deployment changes.

## 2026-12-26 — Python Beginner Formal Quiz distractor refinement

- First-pass editorial review revised 60 wrong options across the five Beginner batch documents. Irrelevant distractors were replaced with plausible misunderstandings of nearby Python concepts.
- Answer keys were preserved; the 80-question distribution remains A/B/C/D = 20/20/20/20.
- A semantic check caught and removed two distractors that could be interpreted as a second correct answer after revision.
- Remaining editorial gate: child-facing wording, grade 4–6 suitability, scaffolding, and practice instruction clarity across all 16 topics.

## 2026-12-26 — Python Beginner input validation hardening

- Topic 08 changed integer-text validation from `isdigit()` to `isdecimal()` before `int()`. The latter rejects digit-like characters such as superscript `²` that `isdigit()` accepts but `int()` cannot convert.
- Verified valid levels 1–5, out-of-range 0/6, words, empty input, negative and decimal text, superscript digits, and Arabic-Indic decimal digits on Python 3.13.5. Every accepted value converted successfully; invalid/out-of-range input followed the intended message path.
- No new runtime feature, package, database, or app integration was added. Curriculum/documentation only on `preview`.

## 2026-12-26 — Python Beginner editorial prerequisite correction

- Review of Topic 14 found `str(total)` in the main project even though explicit string conversion had not yet been taught. The project was simplified: `hitung_total()` returns a number and `tampilkan_hasil()` prints the name and number as separate arguments.
- Topic 12 now explicitly introduces `str()` conversion before referencing it in TypeError troubleshooting.
- The revised Topic 14 project was executed on Python 3.13.5 and printed the expected result.
- Remaining Beginner gate: deep editorial review of child-facing wording, grade 4–6 suitability, scaffolding, practice instructions, and distractor quality. Do not start Intermediate before this is closed.
- Documentation-only changes on `preview`; no app, runtime, backend, database, integration, activation, deployment, or merge work.

## 2026-12-26 — Python Beginner output reconciliation and quiz review

- Manual reconciliation across the five batch documents matched all 69 explicit output blocks to the documented Python behavior. The other 50 of 119 listings are interactive/practice/error-demonstration snippets without a paired fixed-output block; their described behavior and test scenarios were checked.
- All 15 code listings in the 20-question Final Boss were mapped to the answer key; code-dependent answers and explanations were consistent, including the intentional NameError debugging example.
- All 80 Formal Quiz questions were reviewed for code/answer/explanation consistency. No incorrect key or code-dependent explanation was found in this pass. Existing balanced key distributions remain unchanged.
- Audit record: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Remaining: deep editorial review of the full 16-topic learner experience, wording, age suitability, scaffolding, and distractor quality. Do not start Intermediate until Beginner audit is closed.
- Documentation-only on `preview`; no app/runtime, database, integration, activation, deployment, or merge changes.

## 2026-12-26 — MIT App Inventor Advance deep editorial pass

- Keep current scope limited to curriculum documents and static technical review; no integration or database work.
- Topic 3 uses a TinyDB-backed monotonic ID counter. Topic 5 correlates asynchronous responses with the active request URL. Topic 7 uses TinyDB for offline queueing, CloudDB for online append, changeId deduplication, and baseRevision-based conflict detection. Topic 9 distinguishes Camera/ImagePicker paths from FilePicker content URIs and documents ImagePicker's 10-image retention limit. Topic 13 uses Clock.TimerEnabled and TimerAlwaysFires rather than nonexistent standard Screen lifecycle blocks. Topic 14 adds optional TalkBack testing while documenting support limitations.
- Static recheck: 16 topics, 192 nodes, 16 briefs, 16 bonus missions, 16 formative checks, 16 reflection placements, 80 formal quiz questions and 20 Final Boss questions. Formal keys remain 20/20/20/20; Final Boss 5/5/5/5; correct answer is not longest in any of 100 questions; all formal quiz prose options match JSON payloads.
- Runtime/device tests remain pending. No module runtime data, activation, publication, enrollment, assignment, main merge, or Production deployment was performed.

---

## Post-authoring Block Recipes contract pass (2026-12-26)

- Rechecked all 16 recipes against current official MIT App Inventor component references. Corrected component instance names and explicit method/event usage for Clock.SystemTime, TinyDB GetValue/StoreValue/ClearTag, CloudDB CloudConnected/AppendValueToList/UpdateDone/CloudDBError, File ReadFrom/GotText/SaveFile/AfterFileSaved, BluetoothClient BytesAvailableToReceive/ReceiveText, and Screen PermissionDenied.
- CloudDB sync now explicitly retains the local queue on errors and removes an entry only after the matching update completes. File recipes distinguish packaged assets (

---

## MIT App Inventor Advance — editorial quality pass (2026-12-26)

- Continued module-only work on `preview`: reviewed the 16-topic blueprint, four topic batches, Final Boss, static audit, and existing curriculum authoring rules. No application/runtime integration, database, enrollment, activation, publication, merge, or Production work was performed.
- Reworked Formal Quiz and Final Boss answer wording to remove artificial distractor-padding fragments and keep the correct option shorter than every distractor without changing answer keys or explanations.
- Revalidated all four batches: 16 topics, 192 learning nodes, 16 four-field Project Briefs, 16 Bonus Missions, 16 two-option A/B checks with correct/incorrect feedback, 16 post-check Reflection placements, and 80 Formal Quiz questions with explanations.
- Formal Quiz keys remain A/B/C/D = 20/20/20/20; Final Boss keys remain 5/5/5/5. Static length check: correct answer is not the longest option in 0/80 Formal Quiz and 0/20 Final Boss questions.
- Remaining work is editorial/technical content review only: inspect each project's block sequence and component assumptions, then refine age/level fit, wording, and consistency. Actual MIT App Inventor Editor, AI2 Companion, Android, and APK execution remain unverified and are not being claimed as passed.

---

## 2026-12-26 — MIT App Inventor Intermediate runtime content imported as draft

- Owner explicitly authorized creating the Intermediate module/topic IDs in the existing Supabase project. Created module **37**, topics **264–279**, and Final Boss assessment **8**.
- Imported 16 complete topic payloads: 192 learning nodes, 16 Project Briefs, 16 A/B checks, 16 reflections, 16 Bonus Missions, and 80 Formal Quiz questions with explanations.
- Imported 20 Final Boss questions. Verified answer distributions: Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5.
- Verification: 16 populated topics, all 16 remain draft, zero published; module remains `is_active=false`. No enrollment, assignment, or student access release.
- This authorization is limited to importing these curriculum records; it does not authorize module activation, publication, or other database/schema/security changes.

---

## 2026-12-26 — MIT App Inventor Intermediate activation preparation

- Confirmed the authored Intermediate curriculum is complete but has no verified runtime module/topic records. Existing Admin App Inventor listing, Staff Topic Preview, enrollment-based Student Quest Map/workspace, five-question Quiz, and 20-question module Final Boss are already module-driven and can consume the established App Inventor content contract.
- Generalized remaining user-facing Scratch Beginner labels in generic Student Quest Map, Tutor reports, dashboard completion, and Final Boss feedback. Added module-generic dashboard tests.
- Added docs/MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md as the import/data handoff and activation checklist.
- This is application presentation + documentation only. No module ID guessed; no database/Supabase rows/schema, publication, activation, enrollment, assignment, schedule, student release/progress, Auth/MPIN, CI/CD, Vercel, merge, or Production changes.

---

## 2026-12-26 — Playwright E2E is mandatory on Preview pushes and gated before main PRs

- Removed changed-file detection from the Preview E2E job: every push to `preview` now runs the full Playwright suite, including documentation/workflow-only pushes and tree-identical sync commits.
- Added a pull-request gate for PRs from `preview` to `main`. It requires a successful `e2e` job and a successful `Run Playwright E2E` step for the exact PR head SHA.
- Authenticated E2E remains on trusted Preview push events only. PR code does not receive Supabase, MPIN, or E2E account secrets; the PR gate only reads GitHub Actions run/job metadata.
- The isolated Preview deployment and exact `/api/deployment-info` SHA check remain mandatory. SKIPPED, missing, failed, or cancelled E2E cannot satisfy the gate.
- This workflow change does not modify secrets, Supabase, Auth/MPIN behavior, deployment configuration, or Production.

---

## 2026-12-25 — Final MPIN policy is immutable unless owner explicitly revises it

- The current MPIN rules are final. No agent/developer may change, reinterpret, weaken, expand, replace, or introduce MPIN rules or behavior, or revive superseded v5 plans.
- No unsolicited MPIN improvements, experiments, redesigns, migrations, security-model, UI, or configuration changes are allowed.
- Only the owner may explicitly request a specific revision to the MPIN policy itself. Until then, preserve the rules verbatim and stop if a task conflicts with them.
- This rule applies to all agents, branches, environments, and deployments.

---

## 2026-12-25 — MIT App Inventor Beginner Admin read-only integration

- Continued the owner-approved internal integration for existing module 36 without changing Supabase data or schema.
- Admin → Materi & Proyek source includes the MIT App Inventor title prefix. App Inventor topic details are read-only; module deletion and topic save/delete controls are hidden for this program.
- The Staff Topic Preview reads the imported content contract: Project Brief, ordered learningPath, A/B formative check and feedback, post-check Reflection prompts, optional Bonus Mission, formal Quiz with explanations (answer keys visible only to Admin), and review summary.
- Regression tests were added for complete App Inventor preview sequencing and the read-only Admin editor state. Existing legacy preview behavior remains covered.
- Exact-commit CI is pending. Vercel currently reports a build-rate-limit failure; the served Preview deployment remains older. Do not claim the updated Admin page is live until deployment is confirmed.
- No database/schema/row changes, enrollment, assignment, release, student progress, Auth/MPIN, or Production changes occurred in this UI pass.

---

## 2026-12-25 — Owner instruction: ChatGPT owns curriculum and UI/UX

- Owner explicitly changed the AI responsibility split: ChatGPT is now responsible for BOTH curriculum and UI/UX, including curriculum research, design, authoring, audit, revision, documentation, presentation-layer implementation, and UI testing.
- The former rule assigning curriculum to Claude/another curriculum agent and restricting ChatGPT to UI/UX is superseded and must not be used as an active instruction.
- The primary development agent retains database/Supabase operations and data mutations, backend outside the approved content read/query layer, Auth/security, secrets/environment, Vercel/infrastructure, CI/CD, and security-sensitive cross-layer integration. ChatGPT owns the explicitly approved internal application-side curriculum read/query mapping, Admin presentation, and existing Lesson Engine wiring.
- This change does not itself authorize backend/database/security changes, data mutations, deployment, merge, or production operations.

---

## 2026-12-25 — Owner instruction: MPIN change freeze

- Owner instruction: **Do not make any MPIN-related change or operation without a new, explicit, operation-specific written instruction from the owner.**
- This includes enabling/disabling/removing MPIN v5, source/UI/API changes, login or account-creation changes, flags/environment/secrets, key or backup operations, reveal/update/reset/rotation, encryption/hash/migration, SQL/RPC/database changes, tests using real credentials, deploys, rollback, and cleanup.
- Preserve the existing MPIN system, all student credentials and related records, Auth identities, keys/backups, and login behavior exactly as found. Do not experiment or improvise.
- Older MPIN v5 plans, decisions, approvals, and handoff notes are historical only and do not grant permission. Any unrelated task that could affect MPIN or student login must stop and be clarified first.
- This is a documentation-only owner rule; no application code, feature flags, environment variables, database, student data, secrets, or deployments were changed.

---



## 2026-12-21 — Sidebar desktop/tablet diseragamkan
- Admin, Tutor, dan Student memakai satu aturan desktop/tablet bersama: ikon 22px di kiri, label 13px di kanan, tinggi item 58px, jarak ikon-label 12px, dan tanpa deskripsi.
- Ikon normal tidak memakai kotak permukaan; status aktif memakai permukaan soft sesuai primary mode. Hover memakai campuran warna primary yang lembut agar tetap terlihat pada sidebar putih maupun ungu gelap.
- Label aktif menggunakan token `--palette-primary-text` untuk menjaga kontras. Focus keyboard tetap memakai outline primary; logout tetap danger red.
- Aturan tablet yang sebelumnya menghidupkan kembali deskripsi dihapus. Aturan navbar bawah pada lebar <=760px dan perilaku collapse desktop tidak diubah.
- CSS-only pada `src/app/globals.css`; tidak mengubah route, role, permission, logout action, data, backend, Auth/MPIN, atau Supabase.
## 2026-12-20 — Shared navigation styling across workspaces
- Admin sidebar navigation is the visual reference for Admin, Tutor, and Student.
- Standardized desktop navigation item height, icon tile, label/description hierarchy, radius, hover, active state, and keyboard focus treatment across all three workspaces.
- Standardized mobile navigation as a full-width bottom bar with icon-over-label touch targets and a consistent logout affordance. Role-specific destinations, route matching, permissions, and logout behavior remain unchanged.
- CSS-only presentation change in `src/app/globals.css`; no shell markup, routes, authorization, API, database, Auth/MPIN, or student progress changes.



## 2026-12-20 — Student Lesson color enrichment
- Preserved the existing student Lesson Workspace layout, authored slide order, one-slide-at-a-time navigation, workflow stages, and all learning/progress behavior.
- Enriched the visual language only: stronger but restrained blue-led Light Mode and violet-led Dark Mode slide surfaces, plus distinct semantic accents for concept, practice, code, check, reflection, challenge, and submission content. Teal and warm yellow are supporting accents; text contrast and existing responsive geometry remain priorities.
- CSS-only presentation change in `src/app/globals.css`; no JSX/markup, navigation, curriculum data, database, API, Auth/MPIN, student progress, or backend changes.

## 2026-12-19 — Admin mobile logout participates in the six-column grid
- Root cause: the logout button was nested three levels below the Admin navigation grid, so it was not a grid item even though its own CSS matched the intended bottom-navigation appearance.
- At widths <=760px, flatten only the Admin mobile-action, Admin footer, and SessionLogoutButton layout wrappers with `display: contents`. The existing logout button becomes the sixth grid item without duplicating it or changing its action.
- Desktop/tablet footer layout, five Admin routes, Tutor/Student navigation, and all session/Auth behavior remain unchanged.
- Visual acceptance remains pending until the Preview deployment is READY and the 390px screenshot confirms all six items.

---

## 2026-12-19 — Stabilize authenticated Playwright flow and protect trace privacy

- The authenticated Joni–Tutor–Admin E2E scenario was running close to the 60-second suite timeout: its first attempt exceeded the limit, while retry completed in 51.5 seconds and reached the final Admin report route.
- Apply a 120-second timeout only to this long scenario. Keep the suite-wide timeout and all existing assertions unchanged.
- Isolate this scenario in a dedicated `chromium-authenticated` Playwright project with tracing disabled because trace action parameters can store values entered with `locator.fill()`. Keep credential-free tests in the normal Chromium project with retry tracing; screenshot attachments and failure context remain available.
- Test/documentation-only change. No application runtime, backend, API, Supabase/database, Auth/MPIN, credentials/secrets, main, or Production changes.

## 2026-12-18 — Dark Mode palette consistency
- A legacy workspace color layer was still applying green-black surfaces, lime primary accents, teal secondary accents, and green success states in Dark Mode.
- Dark Mode now has one authoritative violet-led override for workspace surfaces, primary/secondary accents, success states, and Lesson Engine Practice accents. Warning remains gold; danger remains red.
- Lime is reserved for the brand numeral and tiny decorative brand details. Dark progress/completion/star accents use violet; the brand lime token remains separate.
- Follow-up cascade correction: the legacy global CSS had reset `--v6-color-accent-lime-strong` to lime, which affected generic progress fills despite the token file being correct. Dark progress now resolves to violet; the bright lime hero progress fill remains only in its explicitly approved Student hero treatment. Recorded attendance and Lesson Engine Practice accents are also violet in Dark Mode.
- UI-only change on Preview. No business logic, navigation, API, database, Supabase, Auth/MPIN, secrets, or Production changes.

---

## 2026-12-18 — Topic-specific Bonus Challenges
- Tampilan challenge dari konten topik yang sudah ada diperjelas menjadi kartu Misi Bonus bernama, dengan instruksi spesifik dan nilai XP yang bersumber dari data topik.
- Tantangan tetap opsional; alur skip, penyimpanan progress, dan aturan quiz tidak diubah. Label XP hanya menampilkan nilai yang sudah tersimpan, bukan mengklaim penambahan XP baru.
- Tidak mengubah database, isi kurikulum, Auth/MPIN, atau Production. Ditambahkan regression test.

---

## 2026-12-18 — Topic-specific Lesson Experience
- Keputusan implementasi: Lesson Workspace menampilkan hasil misi dari lesson_content.project.title dan lesson_content.project.description untuk setiap topik aktif, sehingga tujuan karya mengikuti topik aktual dari modul 29.
- Contoh kode pada node materi/praktik kini memiliki aksi Salin Kode dengan umpan balik sukses dan fallback bila clipboard tidak tersedia.
- Tidak membuat ulang cerita atau materi di source lama; runtime content module 29 tetap satu-satunya sumber materi. Tidak mengubah 16 topik, 12 node/topik, quiz, progress, API, Supabase, Auth/MPIN, atau data siswa.
- Ditambahkan regression test untuk hasil misi spesifik topik dan affordance salin kode. Verifikasi CI/E2E pada commit Preview baru tetap wajib.

---

## 2026-12-18 — Parent Hub layout hierarchy
- Keputusan pemilik: rapikan Parent Hub sebagai pusat ringkasan perkembangan belajar yang ringkas dan mudah dipindai.
- Urutan UI: ringkasan modul + progres, empat indikator yang memang sudah tersedia, laporan sesi Tutor, lalu perkembangan per topik.
- Detail kompetensi, penilaian per topik, riwayat kuis, dan riwayat proyek dibuka saat diperlukan melalui disclosure native. Catatan Tutor pada laporan sesi tetap terlihat agar orang tua langsung mendapat konteks dan kontrak E2E yang ada tetap terjaga.
- Tidak menambah fitur kehadiran, pembayaran, atau sertifikat karena data/fitur tersebut tidak tersedia pada kontrak halaman ini. Tidak ada perubahan backend, query, database, Supabase, Auth/MPIN, atau business logic.
- Topik ditampilkan dengan nomor 1–16 (`order_index + 1`) tanpa mengubah urutan database.
- Implementasi pada `preview`: `src/app/student/parent-hub/page.tsx` dan `src/app/globals.css`.

---

## 2026-12-17 — Cek Pemahaman: satu soal pilihan ganda dua opsi

- Keputusan pemilik: Cek Pemahaman pada masing-masing 16 topik Scratch Beginner disederhanakan menjadi tepat satu soal pilihan ganda dengan dua opsi (A/B).
- Pertanyaan harus spesifik pada topik terkait, menggunakan bahasa sederhana untuk kelas kecil/kelas 1 SD, dan memberi penjelasan langsung setelah siswa memilih.
- Cek bersifat formatif, tidak diberi skor, dan tidak memakai jatah percobaan Quiz formal. Quiz formal tetap lima soal dengan empat opsi.
- Pilihan siswa disimpan menggunakan kolom `check_answers` yang sudah ada sebagai satu elemen berisi `A` atau `B`; tidak ada perubahan schema/migration atau penulisan data kurikulum ke Supabase.
- Catatan jawaban bebas lama tetap kompatibel untuk dibaca; saat tahap Check dibuka ulang, siswa dapat memilih format baru dan menyimpan pilihan A/B.
- Implementasi pada Preview source dan E2E; verifikasi harus mengikuti hasil CI pada commit yang tepat.

---

> **Current authority notice — 2026-12-16:** Historical decisions below are retained for engineering traceability only. They are not current curriculum instructions. The only active curriculum is **Scratch Beginner — 16 Topik** (Supabase module ID 29), exactly 16 topics / 16 learning meetings. See [docs/CURRICULUM_AUTHORITY.md](CURRICULUM_AUTHORITY.md). The other curriculum modules and their related assignment/progress/content data have been removed from the live database after owner approval. Do not recreate them from historical entries below.

---

## Historical — 2026-12-15 — Pembagian tugas agent AI: GAS UI/UX only (SUPERSEDED 2026-12-25)

> Catatan ini dipertahankan hanya untuk jejak keputusan lama. Pembagian old GAS-UI/UX-only dan pemisahan pemilik kurikulum tidak lagi berlaku. Keputusan terbaru 2026-12-25 menetapkan ChatGPT sebagai pemilik kurikulum DAN UI/UX; lihat `docs/AI_AGENT_RESPONSIBILITIES.md` dan `AGENTS.md`.

- Keputusan pemilik: Google AI Studio (GAS) hanya bertanggung jawab atas UI/UX dan presentasi antarmuka Bits2Bytes v6.
- GAS dilarang mengubah database/Supabase/schema/data/migration/RPC/policy, backend/API/server actions/middleware/data access, Auth/MPIN/session/token/security, environment variables/secrets, Vercel/infrastruktur/CI secrets, deployment, merge, atau Git synchronization.
- Agent pengembang utama bertanggung jawab atas sistem aplikasi, backend, integrasi, Auth/security, environment, dan infrastruktur. Perubahan sensitif tetap memerlukan persetujuan eksplisit pemilik.
- Jika kebutuhan UI memerlukan perubahan backend atau data contract, GAS wajib melaporkan blocker dan berhenti pada batas UI; tidak boleh membuat mock/fallback atau mengubah backend.
- Aturan rinci: `docs/AI_AGENT_RESPONSIBILITIES.md`; dirujuk dari `README.md` dan `AGENTS.md` dan wajib dibaca semua agent.

---

## 2026-12-15 — Koreksi build label modul Student Workspace (preview)

- CI pada commit `43120c38980295a59755543d561c4f0e7c334ee3` menemukan query judul modul membaca `topic.module_id` sebelum hasil query topik tersedia. Query judul modul dipindahkan setelah topik terverifikasi ada.
- Dua fixture render Workspace dilengkapi `module_title`; mock akses Workspace kini juga menyediakan judul modul.
- Perubahan hanya source, regression tests, dan catatan keputusan. Tidak ada perubahan database, Auth/MPIN, `main`, atau Production.

## 2026-12-15 — Label modul dinamis pada Student Lesson Workspace

- Bug: halaman `/student/lessons/[topicId]` selalu menampilkan kicker `BEGIN TO SCRATCH` karena teks tersebut di-hardcode, meskipun topic ID 147 tercatat pada modul aktif `Scratch Beginner — 16 Topik` (module ID 29).
- Perbaikan: server workspace mengambil judul modul berdasarkan `topics.module_id`, lalu UI menampilkan nama modul aktual dan nomor topik. Paket materi source lama tetap hanya digunakan untuk module ID 11; konten module 29 tetap berasal dari database.
- Query metadata modul dijalankan paralel dengan query workspace yang sudah ada. Tidak ada perubahan aturan akses, progres, konten, schema, atau data Supabase.
- Regresi diverifikasi melalui CI Preview; tidak ada merge ke `main` atau Production deployment.

---

## 2026-12-15 — Scratch Beginner dipilih; Begin to Scratch diarsipkan

- Keputusan pemilik: **Scratch Beginner — 16 Topik** (module ID 29) menjadi satu-satunya modul Scratch pemula yang dipilih untuk alur kurikulum aktif.
- **Begin to Scratch** (module ID 11) diarsipkan dengan `modules.is_active = false`; bukan dihapus secara fisik. Topik, lesson content, kuis, release events, progres, laporan, jadwal/meeting, sertifikat, dan data historis tetap disimpan.
- Siswa yang sebelumnya memiliki assignment aktif pada modul 11 mendapat assignment aktif pada modul 29. Assignment lama dipertahankan sebagai paused; assignment modul 29 yang sudah ada tidak dihapus.
- Final Boss assessment ID 2 beserta 20 soal dipindahkan keterkaitannya ke modul 29. Sertifikat historis tetap mengacu pada modul asalnya.
- Student module resolver hanya mengembalikan modul yang aktif, sehingga modul 11 tidak muncul lagi di Dashboard/Quest Map. Admin editor dan Final Boss diarahkan ke modul 29.
- Paket editorial source `begin-to-scratch-steps.ts` tetap terikat ke ID 11 untuk menjaga batas konten historis; konten Scratch Beginner berasal dari `topics.lesson_content` modul 29.
- Tidak ada penghapusan permanen, perubahan Auth/MPIN, merge ke `main`, atau Production deployment dalam keputusan arsip ini. Verifikasi build/E2E perlu dilakukan sebelum rilis.

---

## 2026-12-14 — Release authority, Student visual contract, and dashboard performance

- **Active source:** soKrizpy/b2b-v6, branch preview. The v5 repository is historical for the current Vercel project.
- **Student hero:** Light Mode uses blue fill #3B82F6 with white copy; Dark Mode uses lime fill #84CC16 with dark copy #172033. Progress-card labels, percentage, track, fill, and CTA must remain legible, including at 0%.
- **Workspace palette:** exactly two selectable production modes, Light and Dark. The four gemstone/violet direction is retired; the current semantic palette is in docs/v6/DESIGN-SYSTEM.md.
- **Student topbar:** retain the learning tagline and place the Light/Dark control after it on desktop and mobile. WorkspaceNav provides the shared responsive navigation/action slot across Student, Tutor, and Admin.
- **Student home performance:** use the lightweight active-module resolver rather than loading every enrollment and all progress groups before fetching the active module details. Load active-module progress once; retain the all-modules helper for views that need it.
- **Main synchronization:** the latest SUPABASE_SECRET_KEY preference with SUPABASE_SERVICE_ROLE_KEY fallback is included in preview.
- **Release approval:** owner approved PR #11 (preview → main) and the resulting Production promotion on 2026-12-14, conditional on exact-head CI and Preview passing. This approval is limited to this release; no Supabase/Auth/MPIN/data mutation or Vercel relink is included.
- **Verification baseline:** commit fa365374b08b755ea3b8f7554b44253b83f3105d, GitHub Actions run #596 — validate, Playwright E2E, and migration-smoke all PASS; Vercel Preview READY. Documentation commit verification must be checked separately before merge.

> Historical entries below remain for traceability. Earlier gemstone/violet directions and old pending/no-deploy checkpoint statements are superseded where they conflict with this decision.

---

## 2026-12-14 — Palet dark produksi (preview)

- Keputusan pemilik: palet dark produksi diganti ke canvas `#070A09`, surface `#10161A`, aksen lime, teal, dan emas, dengan biru-putih `#C3CFE9` untuk garis dan teks sekunder.
- Keputusan: `--accent` dipetakan ke primary lime di mode gelap, supaya navigasi dan tautan tidak lagi berwarna biru default.
- Menunggu: pembaruan master board palet di dokumen, dan verifikasi visual dashboard di Preview.

## 2026-12-14 — Palet dark mode baru (preview)

- Keputusan A: palet baru menggantikan blok dark mode yang ada untuk semua peran. Tema gemstone dark tetap ada di showcase, tetapi tidak aktif di produksi karena `theme-switcher` hanya menyetel `data-theme` dan `data-mode` ke light atau dark.
- Keputusan: token primary v6 di mode gelap diganti ke lime agar konsisten dengan palet yang disetujui.
- Keputusan: hanya mode gelap yang diubah. Mode terang tidak disentuh, kecuali aturan mobile ≤560px yang berlaku keduanya.

## 2026-12-14 — Hardcoded module scope pada submission dan review proyek (preview, belum dipush)

- Keputusan: pengecekan `module_id = 11` diganti dengan validasi berbasis topik yang published dan release siswa. Alasan: topik modul lain yang sah tidak boleh ditolak oleh konstanta kurikulum.
- Keputusan: pengecekan modul pada review diganti dengan modul dari topik itu sendiri, supaya tutor bisa meninjau topik yang sama dengan yang disubmit.
- Keputusan: push ditahan karena CI menjalankan E2E pada setiap push ke `preview`. Ini menyentuh progress Joni dan berpotensi memicu deploy.
- Menunggu: penerapan migrasi oleh pemilik database, test integrasi database, dan audit RPC kuis yang masih terikat modul 11.

## 2026-12-13 — Tanda centang aksesibel dan wording password Tutor (preview)

- Simbol status dibungkus `aria-hidden` agar pembaca layar hanya membaca kata status.
- Wording password Tutor memakai opsi B dari pemilik produk. Kalimat lama memakai istilah "migrasi kredensial" yang tidak dipahami admin.
- Verifikasi lokal: typecheck, unit test (501), dan production build PASS.

## 2026-12-13 — Audit UI: validasi login, kontras, ukuran teks, dan aksesibilitas (preview)

- Tombol login dibiarkan aktif; validasi dilakukan saat submit dengan pesan Indonesia. Alasan: tombol disabled tanpa penjelasan membingungkan dan membuat teks pudar.
- Tautan skip memakai `#1d4ed8` untuk kontras yang lolos WCAG.
- Ukuran teks minimum 12px untuk label dan informasi; dampak pada layout dashboard perlu dicek di Preview.
- Verifikasi publik: screenshot dan audit kontras PASS. Halaman yang butuh login belum diverifikasi di sandbox.

## 2026-12-13 — Glosarium label UI dan sisa copy (preview)

- Sisa copy Inggris dan istilah lama dirapikan: "Pratinjau Topik", "Atur Ulang", "Diterbitkan dari Final Boss", "Draf", dan pesan API "pendaftaran siswa".
- Glosarium label yang berlaku ditambahkan di `docs/UI_UX_BLUEPRINT.md` bagian 11. Catatan jurnal lama di dokumen ini tidak diubah.
- Verifikasi lokal: typecheck PASS, unit test PASS (501). Hasil E2E dan CI untuk commit terbaru mengikuti laporan terpisah.

## 2026-12-13 — Copy area materi dan operasional admin (preview)

- Area 5 dan area 6 copy diterapkan: istilah Inggris diganti, tautan kembali diseragamkan ke Beranda/Operasional, dan selector E2E mengikuti label baru.
- "Invoice" dipertahankan sebagai istilah bisnis. Pesan Gemini Free Tier tidak diubah.
- Verifikasi lokal: typecheck, unit test, build PASS; Playwright publik PASS; alur autentikasi SKIPPED (secret E2E belum ada). Hasil CI resmi menjadi acuan.


## 2026-12-13 — Copy area admin/siswa/Tutor dan perbaikan tipe Parent Hub (preview)

- Copy area 4 (admin pengguna, siswa, jadwal) dan catatan siswa yang terlewat diterapkan; detail di README.
- Keputusan: kalimat password Tutor tetap sampai pemilik produk memutuskan wording, karena fitur masih bergantung pada `TUTOR_PASSWORD_V1_ENABLED` dan migrasi.
- Gabungan dengan commit remote `preview` (Parent Hub Stage 3 dan label login publik) dilakukan lewat merge, tanpa rebase atau force push.
- Perbaikan tipe: query laporan Parent Hub dipisah ke `reportsTable`/`reportsSelect` agar tipe Supabase tidak menjadi ParserError. Nilai runtime tidak berubah.
- Verifikasi lokal: typecheck PASS, unit test PASS (501), `next build` PASS. Playwright E2E BLOCKED di sandbox karena Chromium tidak bisa diunduh; hasil resmi ada di GitHub Actions untuk commit preview terbaru.

## 2026-12-13 — Parent Hub query sesuai skema laporan Stage 3 (preview)

- Memperbaiki query laporan Parent Hub: tabel terisolasi `stage3_test_session_reports` menyimpan `topic_id`, bukan kolom denormalisasi `topic` atau `session_date`.
- Query tabel Stage 3 kini hanya meminta kolom yang tersedia dan mengambil judul topik melalui relasi foreign key `topics(title)`. Label topik tetap tampil; tanggal yang ditampilkan tetap memakai `submitted_at`.
- Jalur tabel operasional `session_reports` dipertahankan dengan select field yang sudah ada.
- Menambahkan regresi unit test untuk kontrak select dan rendering judul topik, serta memperluas Playwright alur lintas-role agar membuka Parent Hub setelah Tutor mengirim laporan dan memverifikasi Catatan Tutor.
- Perubahan hanya source, test, dan dokumentasi di `preview`. Tidak ada migrasi, Supabase mutation, perubahan data/Auth/MPIN, merge `main`, atau Production deployment.

## 2026-12-13 — Consolidated project status and Student slide acceptance correction

## 2026-12-13 — Project journey recap and current acceptance checklist

This is the consolidated status for the Bits2Bytes v6 work carried out from 2026-12-01 through 2026-12-13. Treat this dated checkpoint as the current summary; older inherited v5 notes below remain historical evidence and must not override newer v6 decisions.

### Guardrails still in force
- Active repository: `soKrizpy/b2b-v6`; development branch: `preview`; stable/production branch: `main`.
- Keep the existing Vercel project `bits2bytes`, production domain `https://bits2bytes.vercel.app`, and Supabase project ref `enfqoofluceqrlcjemfu`.
- No new Supabase/Vercel project, project relink, domain change, force-push, or production promotion without explicit owner approval.
- Preserve student accounts, Auth, MPIN, and existing data. Do not perform schema/data/Auth/MPIN changes without explicit approval.
- Update this documentation set after meaningful work. Verify the exact commit's CI and deployment; a green CI or READY deployment alone is not authenticated owner acceptance.

### Journey by date
- **Dec 1–2 — Protection and MPIN foundation:** audited the legacy environment and preserved the existing Supabase/Vercel/domain. Built the controlled AES-256-GCM MPIN envelope path, Admin/Tutor role guards, lockout/audit handling, backup/restore tooling, and isolated rollout controls. Preview scope passed its recorded CI and owner checks; production login rollout remained separately gated.
- **Dec 3–4 — Lesson Engine and submission loop:** completed the agreed six-stage Lesson Engine scope for Begin to Scratch, including saved progress/revisit, tutor report, two-attempt quiz gate, and isolated Stage 3/4 test persistence. Submission/review/revision history was accepted on Preview. Performance instrumentation was added after a measured `/student/lessons` TTFB around 6.2 seconds; optimization must follow measured traces rather than guesses.
- **Dec 5–6 — Parent Hub and quality follow-through:** implemented the read-only Parent Hub progress, Tutor evaluation, quiz, and project review history against isolated test tables. Its implementation is recorded as complete for the agreed scope, but end-to-end role, responsive, and owner acceptance were still tracked separately.
- **Dec 7–8 — Quest Map and user administration:** introduced the Scratch Forest/16-topic Quest Map, explicit Tutor release, locked/available/in-progress/completed states, repeatable topic access, Final Boss gating, and Admin Pengguna hub. Multi-module and one-active-module rules were progressively aligned. Some accessibility/keyboard and responsive acceptance remained open.
- **Dec 9 — v6 repository alignment:** established `soKrizpy/b2b-v6` as the active source while keeping only `main` and `preview`; preserved the existing Vercel project, domain, and Supabase project.
- **Dec 10 — Schedule operations:** consolidated Admin calendar and Tutor schedule behavior; added atomic weekly group-series creation using existing series fields and an approved additive RPC migration. Schedule conflicts must reject the whole series rather than silently skip dates.
- **Dec 11 — Topic access and hardening:** unified Admin/Tutor topic opening and explicit student release; made released topics repeatable without resetting progress. Hardened multi-module alignment, Tutor schedule conflict handling, and several Admin API inconsistencies. The owner also reconciled the previously identified multiple-active-module student records.
- **Dec 12 — Workspace visual system and operational fixes:** retired the four gemstone themes in favor of Light/Dark only; applied the owner-provided PlayHub visual direction; corrected Student hero gradients and translucent progress card; improved Admin calendar and Tutor schedule cards; fixed calendar date retention, Tutor report eligibility, and active-module progress denominator. The one-active-module invariant was implemented in source with disposable PostgreSQL coverage; apply/rollout status must follow the separately recorded owner-approved migration evidence.
- **Dec 13 — Learning content, staff preview, and lesson presentation:** hardened Supabase SSR refresh across protected APIs; rebuilt only Begin to Scratch topic 1 (Kucing Berjalan) to 4 material + 8 practice nodes; added Admin/Tutor read-only per-topic preview. Duolingo/MiMo-style slides were requested for the Student Workspace. The visual-only Student Workspace treatment did not meet the requirement: the owner reported that all nodes still appeared on one page. A separate actual one-node-at-a-time slide deck was implemented for the Admin/Tutor staff preview; do not confuse that with Student Workspace completion.

### Acceptance checklist — implementation versus owner verification

#### Confirmed implemented in Preview source
- [x] Preserve existing repo/infrastructure identity and two-branch workflow.
- [x] Controlled MPIN v5 foundation and Admin/Tutor authentication/authorization safeguards for the agreed Preview scope.
- [x] Lesson Engine six-stage flow, saved progress/revisit, tutor report and quiz gating for the agreed Stage 3 scope.
- [x] Project submission, tutor review, revision request, resubmission, and history-preserving evidence.
- [x] Quest Map with explicit tutor release and repeatable unlocked topic access.
- [x] Admin Pengguna hub and multi-module-aware source paths.
- [x] Admin calendar/Tutor schedule improvements and weekly group-series source workflow.
- [x] Light/Dark-only appearance direction; four gemstone selector retired.
- [x] Protected API SSR session-refresh hardening.
- [x] Begin to Scratch topic 1 authored-content pilot (12 learning nodes).
- [x] Admin and Tutor read-only topic preview routes.
- [x] Actual one-node-at-a-time slide navigation in the Admin/Tutor staff preview source.

#### Incomplete, pending, or not yet owner-accepted
- [ ] **Student Workspace slides — P0:** render exactly one learning node/step at a time. Previous/Next must change the actual node content; inactive nodes must not remain visible elsewhere in the page/DOM. The owner has explicitly reported the current Student Workspace still shows all nodes on one page. Do not mark this feature complete based on segmented progress styling or sticky navigation.
- [ ] Student Workspace slide acceptance on Preview: test all node types, previous/next, reload/resume, mobile layout, and completed-node revisit.
- [ ] Apply the same student slide interaction pattern to all modules, not only Begin to Scratch, without changing the server-side access/progress contract.
- [ ] Review and accept the rebuilt topic 1 in the actual Student Workspace before applying its editorial standard to topics 2–16. Topics 2–16 have not been rebuilt in this Dec 13 content pass.
- [ ] Authenticated owner acceptance for Admin/Tutor staff preview slide navigation and read-only behavior.
- [ ] Full cross-role Preview regression: Admin, Tutor, Student, Parent Hub; desktop/mobile; Light/Dark; accessibility/keyboard checks.
- [ ] Re-measure Student lesson route performance using the existing instrumentation and address only evidenced bottlenecks.
- [ ] Resolve any remaining Stage 5 keyboard/accessibility and responsive acceptance items.
- [ ] Finish Parent Hub authenticated ownership/role and responsive acceptance.
- [ ] Confirm operational rollout state for each approved migration/RPC and any owner-gated MPIN/Tutor-password setting before Production planning.
- [ ] Final end-to-end MVP acceptance: student login → learn → quiz → submit → tutor review/feedback → student sees feedback → Admin can monitor persisted progress.
- [ ] Production merge/deployment remains a separate explicit owner decision; do not infer approval from a Preview success.

### Latest verified checkpoint at time of this update
- Preview source commit: `c20e095485c90f680e92a949fbd74fea789180e1` — `Align staff slide test with the mission opening slide`.
- GitHub Actions push run: [49080319876](https://github.com/soKrizpy/b2b-v6/actions/runs/49080319876) — **success**. This is CI evidence, not proof of student slide UX acceptance.
- Vercel Preview deployment: `dpl_CWDZRkmeQAh2rf9wZ7LrHRmcPo3M`; URL: https://bits2bytes-rhpaf9g7l-sokrizpys-projects.vercel.app; state was **BUILDING** at the time checked. Do not ask the owner to test until it becomes READY.
- No `main` merge, Production promotion, or new Supabase mutation is part of this documentation update.

\n### Binding UX decision\nStudent lesson navigation is a true slide deck: one node/step per screen, only the active step's content visible, visible progress, Previous/Next navigation, and safe resume/revisit. A long page with every node rendered plus a progress bar is not an acceptable implementation. Staff preview and Student Workspace are separate surfaces and must each satisfy their own acceptance checks.\n\n---\n\n## 2026-12-13 — Staff topic preview is separate from Student unlock

- Admin and Tutor need to inspect lesson quality before releasing a topic to a student.
- Use dedicated role-protected read-only routes: Admin can inspect any non-archived topic; Tutor can inspect a published topic only when a non-cancelled meeting owned by that Tutor references it.
- Do not bypass or weaken the Student workspace release gate. Preview must not persist progress, check answers, quiz attempts, submissions, reports, or release events.
- Link Preview Topik from the Admin topic editor and Tutor class topic section. Keep it a separate staff view instead of simulating an unlock on a student account.
- Source-only Preview change; no schema/data changes or Production release.

## 2026-12-13 — Keep protected API sessions in sync with SSR middleware

- Protected page and API requests must share the same Supabase SSR refresh boundary. Middleware now covers the role-protected `/api/admin`, `/api/tutor`, and `/api/student` prefixes, forwards refreshed cookies to downstream handlers and the browser, and applies SSR cache headers on token rotation.
- A failed/expired session is HTTP 401 and must be explained as a re-login requirement; a verified user with the wrong trusted DB role remains HTTP 403. Do not conflate authentication with authorization.
- The Admin schedule draft stays open after a 401 so the Admin can re-authenticate in another tab and retry.
- This is source-level auth/session handling only. It does not change Supabase Auth users/sessions, MPIN, schema/data, RLS, RPC permissions, `main`, or Production. Verify CI and Preview behavior before any production release.

<!-- Historical decision log imported from the Bits2Bytes v5 predecessor. Dates and branch names refer to that historical repository unless a later v6 entry explicitly says otherwise. -->


## 2026-12-07 — Quest Map first implementation slice
- **Student map:** `/student/lessons` is now a one-island Scratch Forest with a winding path and 16 topic nodes. It derives Locked/Available/In Progress/Completed from server-side module assignment, explicit release events, and Lesson Engine progress.
- **Tutor release:** add `Buka Topik Ini` to the Tutor class roster and a same-origin protected endpoint. It verifies the current Tutor owns the meeting, the student attends it, the Begin to Scratch topic is published, the module is active, and the student has an active module assignment. Release event writes are idempotent and use the existing test/operational event table selected by the existing feature flag.
- **Unlock invariant:** elapsed meeting time no longer auto-releases a topic. Only a persisted Tutor-triggered release event opens a node; subsequent nodes remain locked until separately opened. Explicit events use `release_source='meeting'` and `source_ref='tutor:<meetingId>'`; legacy auto-generated meeting rows without this marker are ignored.
- **Topic completion:** a node becomes Completed only after all required stages (Brief, Materials, Practice, Check, Submission), a complete submitted Tutor report, and both allowed Quiz attempts are consumed.
- **Final Boss gate:** computed true only for exactly 16 topics with state Completed. The assessment seed (20 questions) exists, but the student assessment route is not yet implemented/connected.
- **Verification:** state and API tests authored; no test, typecheck, build, CI, or deployment was run. No Supabase schema/data mutation, MPIN/Auth change, `main`, or Production change.


## 2026-12-07 — Admin Pengguna and assignment model
- Owner approved replacing the Admin **Siswa** tab with **Pengguna**, containing **Kelola Siswa** and **Kelola Tutor**.
- Tutor assignment is subject-scoped: at most one Tutor per student per subject; one Tutor may serve many students. Current subject is Coding, while the model must support multiple future subjects and different Tutors per subject.
- Student module assignment supports multiple modules but exactly one Active module. Other assigned modules are Paused and remain visible as locked destinations on the Student dashboard/Quest Map until activated.
- Admin can create/manage Students and Tutors, assign modules to Students, and manage Tutor–Student assignments from either relevant profile. A single underlying student+subject assignment must represent both views.
- Prefer dialogs for focused create/edit tasks and a full page or spacious panel for roster/assignment workflows.
- Security invariant: Tutor data access must be enforced server-side and by RLS, scoped to the assigned student and subject. UI hiding is not authorization.
- Status: design decision only. No schema, application implementation, build, test, CI, deployment, or Supabase mutation is implied.

## 2026-12-07 — Admin Pengguna initial UI slice
- Implemented the first non-mutating UI slice on `preview`: Admin nav now opens **Pengguna**; the hub links to Kelola Siswa and Kelola Tutor; Tutor roster displays current active student relationships.
- Existing `/admin/students` and MPIN management path are preserved. Existing Tutor Assignment write workflow remains under Operasional and still reflects the current global schema; it is not yet multi-subject capable.
- This UI slice does not imply create/edit, subject-scoped assignment, module assignment, or Quest Map paused-module support is complete.
- No live Supabase/Auth/MPIN/data change; no build, tests, CI, or deployment.

## 2026-12-07 — Keputusan rekonsiliasi modul masih tertunda
- Audit read-only menemukan lima siswa dengan dua modul Active; daftar lengkap ada di `docs/STUDENT_ACTIVE_MODULE_RECONCILIATION_2026-12-07.md`.
- Tidak menetapkan modul Active berdasarkan created_at. Pemilihan membutuhkan review progres/konteks belajar dan persetujuan owner.
- Tidak ada perubahan data. Aturan satu modul aktif belum boleh dipaksakan melalui constraint sebelum kelima kasus diselesaikan.

## 2026-12-07 — Admin can manually edit student details and module assignment
- Admin student roster now links to an editor for full name, grade/level, WhatsApp, and active module selection.
- The editor only offers globally published modules. Choosing a module sets that student's assignment to `active` and pauses other existing assignments; prior assignment rows are retained. MPIN remains a separate protected workflow.
- All writes require server-verified Admin role and same-origin requests. No schema migration or live data update is part of this source implementation.
- Status: code committed to `preview`; build/tests/CI/browser verification/deployment not run. Review atomicity and concurrent update behavior before production acceptance.

## 2026-12-09 — Phase 6 branch and infrastructure decision

- Pengembangan Bits2Bytes v6 dilakukan hanya di branch `preview`. Branch `v6` tidak dibuat, sesuai `AGENTS.md`; branch yang dipertahankan hanya `main` dan `preview`.
- Supabase ref yang dipertahankan adalah `enfqoofluceqrlcjemfu`; domain yang dipertahankan adalah `https://bits2bytes.vercel.app`. Tidak dibuat project Supabase/Vercel pengganti dan tidak ada perubahan linkage, domain, schema, migrasi remote, atau data Supabase.
- Delapan file Fase 6 yang diminta telah diverifikasi sudah ada pada `preview`; tidak dibuat ulang.
- Catatan ini hanya mendokumentasikan keputusan. Status typecheck, unit test, build, migration smoke, E2E, dan Preview harus mengikuti hasil CI/deployment yang benar-benar diamati untuk commit terbaru. E2E pada workflow saat ini hanya berjalan untuk `pull_request`, bukan push ke `preview`; `ci.yml` tidak diubah.


## 2026-12-10 — Schedule management consolidation

- Treat `main`'s Admin monthly calendar and CRUD workflow as the reference interaction model, while retaining the newer `preview` integration for general meeting URLs, published Lesson Engine topics, Tutor-owned edit/archive actions, and explicit topic release.
- Admin remains the central calendar manager. Tutor dashboard cards remain limited to the authenticated Tutor's own meetings on the current Jakarta date. Student views remain limited to assigned meetings.
- Schedule mutations must preserve per-meeting records, server-side role/ownership checks, attendance/final-status locks, optimistic version checks, and soft deletion.
- A multi-session course-creation feature is a separate enhancement. It must create independent meeting records atomically; no partial series may remain if one generated session fails validation. Each meeting must retain independent attendance, report, topic-release, and billing lifecycle.
- Use a weekly recurrence on the same weekday/time as the first meeting as the initial Admin series default. If any generated date conflicts with a Tutor or student schedule, reject the entire series with the conflicting date; do not silently skip or move a session. No series schema or RPC is authorized by this decision-log entry alone.
- Tutor schedule migration `20261210145622_tutor_schedule_crud.sql` is applied to the existing approved Supabase project and its remote migration version was verified. No production deployment or `main` change.


## 2026-12-10 — Admin multi-student recurring schedule boundary

- Read-only Supabase inspection found existing meetings.session_count, series_id, and session_number columns, plus a legacy create_recurring_meeting_series RPC.
- The legacy module-aware RPC is not the Admin calendar's required workflow: it creates 16 sessions for one student/Tutor, requires an active module with exactly 16 published topics, and maps topics sequentially. It must not be called once per selected student because that would create separate individual meetings rather than shared group sessions.
- Admin calendar currently creates one meeting per submission for a group of 1–20 students. The intended enhancement is a weekly same-weekday series of independent shared meetings, all created atomically in one transaction.
- Each series meeting should reuse the same Tutor, student group, duration, URL, and initial topic; every session keeps independent attendance/report/topic-release/billing state. Conflicts must fail the whole transaction; no silent date skipping/rescheduling.
- No new RPC/migration has been applied to Supabase. main, Production, and existing meeting data remain untouched. See docs/SCHEDULE_MANAGEMENT.md.


## 2026-12-10 — Admin weekly group-series source implementation

- Implemented an additive Admin group-series RPC and API/UI on `preview`. Count 1 retains single-session creation; 2–52 creates one shared weekly series every seven days on the same weekday/time.
- Each generated session is a separate `meetings` row linked to the same Tutor and selected 1–20 students through `meeting_students`; existing `session_count`, `series_id`, and `session_number` fields are reused.
- The RPC validates all selected people, serializes with the existing Tutor/student advisory-lock namespace, preflights every slot, and creates the entire series atomically. A conflict aborts the transaction and returns its date.
- Migration `20261210164844_admin_weekly_group_series.sql` is committed to `preview` and was applied to the approved Supabase project after explicit owner approval. RPC existence and grants were verified. Latest CI, Preview deployment, and live browser acceptance remain pending. No `main`, Production, or existing schedule data changes.


## 2026-12-11 — Admin/Tutor unified topic opening, release, and repeatable student access

- **Owner-approved behavior:** Both Admin and Tutor **Buka Topik** actions open the selected teaching material in a new tab and trigger student topic release for eligible attendees in the same click interaction.
- A successful server-confirmed release makes the topic **Unlocked** in each eligible student's Quest Map. Eligibility requires the current meeting attendee relationship, published topic, active module, and active student enrollment. Role and meeting ownership checks remain server-enforced.
- A released topic remains accessible repeatedly. Reopening, leaving, revisiting, or completing the topic does not revoke access, create duplicate release events, or reset persisted progress.
- Access and learning progress are separate states: Locked, Unlocked, In Progress, Completed. Opening the topic alone does not mark it In Progress or Completed. Progress and completion continue to follow Lesson Engine requirements; completed topics remain revisitable.
- Prefer one scoped, idempotent release operation; no polling loop or full dashboard reload. Open the material tab directly from the click to avoid popup blocking, and surface release failure honestly.
- This decision supersedes the earlier provisional Admin-only editor behavior documented in the 2026-12-11 schedule topic-opening note. Implementation is now committed on `preview`; automated CI run `48752620312` passed typecheck, unit tests, production build, E2E, and disposable PostgreSQL smoke tests. Final authenticated browser acceptance requires one Preview deployment of the current branch head. No Production deployment, main change, or live Supabase mutation is authorized.

## 2026-12-11 — P0–P3 implementation hardening and multi-module alignment (`preview`)
- **P0 (Vitest shebang compatibility):** Added a `strip-node-shebang` Vite plugin in `vitest.config.ts` so `scripts/mpin-key-backup.test.mjs` can import `scripts/mpin-key-backup.mjs` cleanly on Node `v26.8.2` without modifying the CLI script itself.
- **P1 (Quest Map vs Workspace & Tutor schedule conflict):** Aligned `src/lib/student/enrolled-modules.ts` with `src/lib/lesson-engine/student.ts` (`source_ref.like.meeting:%` or `tutor:%`, `resolveQuestNodeState`, submission check for completion, and locking paused module topics). Updated `src/app/api/tutor/schedule/route.ts` to reuse the SSR client via `requireTeacher(supabase)` and map `23P01` conflicts to HTTP 409; authored local additive migration `supabase/migrations/20261211233000_tutor_schedule_conflict_guard.sql` + `supabase/tests/tutor_schedule_conflict_smoke.sql` (not applied to live Supabase).
- **P2 (Multi-module support):** Removed `BEGIN_TO_SCRATCH_MODULE_ID` filters from `PATCH /api/admin/lessons/[topicId]` and `POST /api/tutor/reports/[meetingId]/[studentId]/review`, and updated `/student` and `/student/parent-hub` to load progress/topics from the student's enrolled modules with safe fallback when no enrollment rows exist.
- **P3 (Admin API consistency):** Consolidated `POST /api/admin/operations/billing/share/revoke` to re-export `POST` from `billing/revoke/route.ts`, accepted numeric `moduleId` on `POST /api/admin/students/[studentId]`, allowed `PUT /api/admin/tutors/[tutorId]/password` to overwrite passwords even when a retired KEK cannot decrypt an old envelope, distinguished duplicate email (`409`) vs infrastructure errors (`503`) on `POST /api/admin/tutors`, and clarified synthetic email alias naming on `POST /api/admin/students`.
- **P4 update (2026-12-12):** Commit `966da02146b5a37861f107dc322fd8d09f7ce7c9` passed GitHub Actions CI run `48829594941` (`validate`, `migration-smoke`, `e2e`) and reached Vercel Preview Ready (`https://bits2bytes-kks8j2lae-sokrizpys-projects.vercel.app`). Owner approved and reported executing `20261211233000_tutor_schedule_conflict_guard.sql` in the Supabase SQL Editor for `enfqoofluceqrlcjemfu`; UI/a11y polish (`50f8e56`) and Jakarta timezone hydration fix (`fb723bf`) passed local build/typecheck/tests (91 files / 483 tests) and Admin Preview QA passed with 0 HTTP 4xx/5xx or hydration errors. Owner also completed the 5-student active-module reconciliation in Supabase SQL Editor (Farras Fauzan, Hami, Nazmi all paused; Sarah Maisha keeps module `10` active; Zaky keeps module `30` active; verified 0 students with >1 active module). `20261211170000_tutor_password_v1.sql` and merge to `main` remain pending explicit owner instruction.



## 2026-12-12 — Enforce one active module per student

- Decision: each student may have at most one student_modules.status = 'active' row. Other assigned modules remain available as paused and can be reactivated later.
- Activation from Admin or Tutor must atomically pause the student's previously active module and activate the selected module. A partial unique index enforces the invariant even for writes that bypass the application RPC.
- Use one server-only RPC for activation, single-module pause, and Admin pause-all. Serialize changes per student with a transaction advisory lock so concurrent Admin/Tutor requests cannot leave inconsistent assignments.
- The invariant is a per-student rule, not a global limit on active modules in the catalog. It does not delete enrollments or reset learning progress.
- Roll out in order: Preview code + disposable PostgreSQL smoke tests → CI green → apply the additive Supabase migration to the existing project → merge preview to main → Production deploy → verify the active-module count and runtime logs.


## 2026-12-12 — Active deployment source and existing Supabase preservation

- Confirmed the active Vercel project `bits2bytes` is linked to `soKrizpy/b2b-v6`, not `bits2bytes-v5`. Preview uses branch `preview`; Production uses branch `main`.
- Latest observed Preview deployment is READY at commit `c757761449d95ae38fc7168a39405e1a31ac193d`; latest observed Production deployment is READY at commit `51958700d2478b6c8926bd007ac3374d198f533c`. The existing Production domain remains `https://bits2bytes.vercel.app`.
- Vercel environment inventory confirms both environments' public Supabase URL targets the existing approved project `enfqoofluceqrlcjemfu`. Do not create or relink a Supabase project. Server secrets remain managed by Vercel.
- No branch replacement, force-push, Vercel project relink, domain change, SQL migration, database/Auth/MPIN mutation, or Production deployment was performed in this verification.
- Deployment READY and environment-variable identity are configuration checks only. Authenticated Admin/Tutor/Student browser smoke tests and live database round-trip checks remain required before operational acceptance.

## 2026-12-13 — Editorial standard pilot: Begin to Scratch topic 1

- Rebuild the curriculum incrementally, starting with topic 1. Topic 1 must demonstrate the content standard before that standard is applied to topics 2–16.
- Count only authored learning nodes (materials + practice) toward the 10–20 node requirement; Brief, Check, Challenge, and Submission are workflow stages, not learning nodes.
- The topic 1 pilot uses 4 materials + 8 practices (12 learning nodes), including a complete Scratch block sequence, testable practice, explicit Uji dan Perbaiki, and symptom-based debugging.
- Owner review of the student-facing Preview content is required before using this as the approved template for subsequent topics.

## 2026-12-13 — Duolingo-style student lesson slides
- Owner confirmed that lesson nodes should feel like guided slides in Duolingo/MiMo: one focused learning step on screen, a clear progress indicator, and obvious Previous/Next navigation.
- The Student Workspace uses a presentation-only redesign: compact segmented stage progress, one spacious content card, and sticky navigation. Keep the current linear stage completion rules and allow revisiting completed content.
- Do not alter unlock authorization, progress persistence, Tutor report lifecycle, Quiz gates, submissions, or database schema as part of this UI change. Staff preview remains read-only and must not write Student progress.
- Implementation is on `preview`; run CI and wait for Preview READY before asking the owner to test. No `main`, Production, or Supabase changes.

## Correction: actual slide navigation in staff preview
- Clarification: visual styling alone does not satisfy the Duolingo/MiMo slide requirement. Admin/Tutor topic preview must render only one node at a time, with navigation changing the active node.
- Implemented a client-side slide deck for staff preview; each material/practice/check/challenge/project instruction is its own slide. Only the active slide is rendered. This remains read-only and does not affect student unlock/progress.
- This correction is on `preview` only. CI and Vercel must pass/ready before testing; no production/main/Supabase changes.

## 2026-12-13 — Laporan Tutor tidak bergantung pada pengumpulan proyek

- Tutor boleh menyimpan draft dan mengirim laporan sesi setelah melengkapi lima rating dan Catatan Tutor, meskipun siswa belum mengumpulkan proyek.
- Proyek siswa adalah portofolio/bukti hasil belajar untuk siswa dan orang tua di Parent Hub; pengumpulan proyek bukan kewajiban Tutor dan bukan prasyarat pengiriman laporan.
- UI Tutor tetap menampilkan bukti dan riwayat proyek jika tersedia. Jika belum ada, tampilkan keterangan bahwa proyek belum dikumpulkan dan bersifat opsional; jangan menonaktifkan tombol Kirim Laporan karenanya.
- API submit laporan tidak boleh menolak berdasarkan status submission/proyek. Validasi draft, lima rating, Catatan Tutor, autentikasi, kepemilikan sesi, dan penyimpanan laporan tetap berlaku.
- Gerbang Quiz Formal tetap terpisah dan tidak diubah: status proyek dan laporan yang sudah terkirim tetap dinilai sesuai aturan Lesson Engine yang berlaku. Perubahan ini tidak membuka Quiz otomatis.
- Tidak ada perubahan schema, data, Auth/MPIN, tabel proyek, ataupun deployment Production.

## 2026-12-13 — Beranda Tutor: laporan terkirim dan kelayakan penilaian

- Siswa hanya muncul pada daftar tindak lanjut Beranda Tutor selama laporan sesi belum berstatus `submitted`.
- Kartu jadwal kelas tetap terlihat sebagai agenda/riwayat hari ini, tetapi tombol Buat/Lanjutkan Laporan hanya ditampilkan untuk peserta yang laporannya belum terkirim. Jika seluruh peserta yang memenuhi syarat sudah terkirim, tampilkan status bahwa semua laporan peserta kelas tersebut telah terkirim.
- Draft tetap dapat dibuka melalui tombol Lanjutkan Laporan.
- Tombol laporan mensyaratkan jadwal memiliki topik yang sudah published, modul topik aktif dan konsisten dengan modul jadwal, serta siswa memiliki enrollment aktif pada modul tersebut. Pengumpulan proyek tidak menjadi syarat.
- Jika jadwal belum memiliki topik, Admin perlu menetapkan modul/topik yang sesuai sebelum laporan dapat dibuat. Pertemuan selesai saja belum cukup untuk menghubungkan laporan dengan capaian topik yang tepat.
- Tidak ada perubahan schema, data, Auth/MPIN, atau deployment Production.

## 2026-12-13 — Parent Hub menampilkan semua laporan sesi Tutor yang sudah terkirim

- Laporan sesi yang sudah `submitted` adalah histori milik siswa, bukan turunan dari daftar topik Quest Map yang sedang dirilis.
- Parent Hub mengambil laporan secara independen dengan scope `student_id` dari sesi terautentikasi, status `submitted`, dan timestamp pengiriman yang tersedia. Topic release event tidak menjadi syarat visibilitas laporan.
- Tampilkan topik/materi, tanggal pengiriman, lima rating, dan Catatan Tutor di bagian **Laporan Sesi Tutor**. Draft tetap tersembunyi.
- Progres topik, akses materi, proyek, dan gerbang Quiz tetap mengikuti aturan yang sudah ada; perubahan ini tidak membuka akses baru atau memutasi data.
- Implementasi dan regresi test dilakukan di `preview`; README dan kontrak Lesson Engine diperbarui. Tidak ada perubahan schema/migrasi/data/Auth/MPIN, Supabase mutation, `main`, atau Production.


## 2026-12-13 — Konsistensi label login publik (preview)
- Dua tab login publik menggunakan label **Siswa** dan **Tutor**. Istilah lama **Aku Siswa** dan **Staf** tidak digunakan pada UI publik.
- Panel siswa tetap memakai nomor WhatsApp + MPIN enam digit. Panel Tutor menerima akun Tutor/Admin; server tetap menentukan tujuan workspace berdasarkan role terverifikasi.
- Label tab, judul panel, tombol submit, dan selector E2E diselaraskan. Perubahan ini hanya copy/UI dan test; autentikasi, otorisasi, routing, dan kredensial tidak berubah.
- Perbaikan dibuat di `preview`. CI wajib lulus sebelum merge; tidak ada perubahan Supabase, Auth/MPIN, `main`, atau Production.


## 2026-12-13 — Koreksi regresi unit test label login (preview)
- CI run #444 menemukan tiga assertion pada `src/app/page.test.ts` yang masih mengharapkan label **Staf** setelah UI publik diselaraskan menjadi **Tutor**.
- Assertion dan deskripsi test diperbarui ke label **Tutor**. Ini koreksi kontrak test, bukan perubahan alur autentikasi.
- Run #444: `migration-smoke` lulus; `validate` gagal pada unit test label lama; E2E masih berjalan saat catatan dibuat. CI baru pada commit dokumentasi/test berikutnya harus lulus seluruh job sebelum merge.


## 2026-12-13 — Root cause E2E login selector dan perbaikannya (preview)
- Run #448 gagal pada test aksesibilitas publik karena Playwright mencari label `MPIN enam digit`, sedangkan accessible label aktual dari `src/app/student/login/form.tsx` adalah `MPIN (6 digit angka)`.
- Pesan `MISSING_CONFIG` pada log server tidak menyebabkan input hilang; komponen login tetap merender form ketika konfigurasi Supabase tidak tersedia. Test publik harus memverifikasi UI tanpa bergantung pada secret akun atau backend.
- Ditemukan selector lama lain pada alur penuh: tombol Admin masih dicari sebagai `Masuk sebagai Staf`; UI aktual menggunakan `Masuk sebagai Tutor`. Kedua selector diselaraskan dengan source UI.
- E2E alur terautentikasi penuh tetap membutuhkan secret akun uji. Tidak ada perubahan workflow, autentikasi, Supabase, Auth/MPIN, data, `main`, atau Production. CI baru wajib lulus sebelum merge.


## 2026-12-13 — Kebijakan wajib E2E lintas-agent
- Pemilik proyek meminta aturan permanen agar semua coding agent tidak lupa menjalankan End-to-End Testing.
- Menambahkan `docs/v6/TESTING_AND_E2E_POLICY.md` sebagai kontrak pengujian lintas-agent: cakupan E2E relevan, Playwright, verifikasi CI pada commit Preview yang tepat, penanganan kegagalan, klasifikasi PASS/FAIL/SKIPPED/BLOCKED, dan format laporan akhir.
- `AGENTS.md` mewajibkan setiap agent membaca dan mengikuti kebijakan ini; README menautkannya di peta dokumentasi.
- Berlaku untuk pekerjaan berikutnya. Tidak mengubah source aplikasi, workflow CI, konfigurasi/secret, Supabase, data, `main`, atau Production.


## 2026-12-13 — Isolasi target dan bukti visual E2E terautentikasi

- Pemilik mengonfirmasi Joni adalah akun dummy dan mengizinkan alur uji lintas-role menggunakan Student Joni, Tutor, dan Admin dengan target Joni.
- Skenario Tutor harus memilih kartu laporan yang heading siswanya cocok dengan nama Joni; tidak boleh memilih target pertama dari daftar gabungan.
- Skenario merekam dashboard Student, Quest Map, Tutor, dan Admin pada viewport 1280px dan 390px serta memeriksa horizontal overflow.
- Playwright report dan screenshot diunggah sebagai GitHub Actions artifact selama 7 hari.
- Test boleh memutasi progres, submission, laporan/review, dan percobaan Quiz milik Joni saja. Data siswa lain, Supabase/Auth/MPIN, main, dan Production berada di luar cakupan.
- Hasil test harus mengikuti run CI pada SHA preview terbaru. Penambahan screenshot atau tersedianya GitHub Secrets bukan pengganti hasil PASS.


## 2026-12-13 — Determinisme prasyarat topic release untuk E2E Joni

- Run #484 gagal karena semua topik pada modul aktif Joni terkunci; E2E sebelumnya langsung mengharapkan link pelajaran tanpa menjalankan langkah Tutor release.
- E2E menyiapkan akses melalui meeting yang ditampilkan pada kartu laporan Joni, lalu menggunakan endpoint Tutor dengan target `studentId` Joni secara eksplisit. Tidak menggunakan release batch seluruh kelas.
- Ketiadaan meeting/topik/enrollment valid tetap merupakan kegagalan prasyarat, bukan alasan untuk mengubah data atau melemahkan assertion.
- Test dan dokumentasi di branch `preview`; tidak ada perubahan database, Auth/MPIN, `main`, atau Production.

## 2026-12-13 — Paket materi Begin to Scratch dibatasi pada modul 11
- Keputusan: Student Workspace memakai `getAuthoredBeginToScratchTopic` hanya jika `topic.module_id` sama dengan `BEGIN_TO_SCRATCH_MODULE_ID`, seperti Staff Preview. Sebelumnya hanya `order_index` yang dipakai sehingga topik 1–16 modul lain dapat menampilkan materi Scratch.
- Konsekuensi: modul non-Scratch memakai pertanyaan refleksi umum (non-skor) di tahap Check agar kontrak server (tepat 3 jawaban) tetap terpenuhi tanpa mengarang soal kurikulum.
- Status: diterapkan di branch `preview`. Revisi data kuis tetap menunggu persetujuan pemilik.


## 2026-12-14 — Perbaikan Admin topic release pada Student Workspace (preview)

- CI #504 memperlihatkan alur Admin berhasil membuka topik, tetapi akses langsung siswa ke `/student/lessons/[topicId]` berakhir 404.
- Akar masalah: `getReleasedBeginToScratchTopicIds()` hanya membaca `release_source = meeting`, sehingga event `admin_release` yang sudah disimpan Admin tidak ikut dianggap sebagai hak akses siswa. Ini menyebabkan perbedaan antara status di halaman Admin dan pemeriksaan akses Quest Map/Workspace.
- Pembaca akses kini menerima event `meeting` dan `admin_release` dengan prefix `source_ref` yang sesuai. Pemeriksaan enrollment aktif dan modul aktif tetap wajib; event Admin tidak memberi Tutor kewenangan membuka topik sembarang.
- Ditambahkan regresi unit test untuk daftar release dan akses langsung Workspace melalui Admin release. Tidak ada perubahan schema, data, Auth/MPIN, atau Supabase; tidak ada perubahan `main` maupun Production.
- CI #504: validate dan migration-smoke PASS; E2E FAIL pada akses Workspace setelah Admin release. CI baru pada commit perbaikan wajib membuktikan seluruh alur lintas-role.

## 2026-12-14 — Koreksi akses Workspace setelah Admin release (CI #505)

- Bukti CI #505: Admin berhasil membuka topik dan Quest Map Joni menampilkan akses, tetapi navigasi langsung ke /student/lessons/[topicId] masih menghasilkan halaman 404. Validate, unit tests, production build, dan migration-smoke lulus; E2E gagal pada pemeriksaan heading Workspace.
- Perbandingan query menunjukkan halaman Admin dan Quest Map membaca event berdasarkan release_source, sedangkan pemeriksaan akses Workspace juga mensyaratkan prefix source_ref. Filter tambahan ini tidak diperlukan untuk membedakan otorisasi: nilai release_source yang diizinkan sudah dibatasi ke meeting dan admin_release, dan event hanya dapat ditulis melalui endpoint role-guarded.
- Pemeriksaan akses Workspace kini menggunakan filter release_source yang sama dengan halaman Admin/Quest Map; syarat enrollment aktif, modul aktif, topik published, dan identitas siswa tetap berlaku. Tutor tetap hanya dapat membuka topik sesuai meeting yang sah.
- Regresi unit test memastikan query tidak lagi mensyaratkan prefix source_ref. Source/test/docs hanya di preview; tidak ada migrasi, mutasi Supabase, perubahan Auth/MPIN, main, atau Production.
- CI baru wajib membuktikan akses langsung Workspace Joni berhasil sebelum dinyatakan selesai.



## 2026-12-14 — Urutan E2E untuk menguji Admin dan Tutor release

- CI #516 mengungkap bahwa UI Admin menghitung status release dari kedua sumber, `meeting` dan `admin_release`. Jika Tutor membuka topik terlebih dahulu, topik langsung ditampilkan **Terbuka** dan aksi Admin tidak lagi tersedia. Ini perilaku UI yang konsisten dengan status akses gabungan, bukan alasan untuk melemahkan assertion Admin.
- Keputusan pengujian: temukan meeting dan student ID Joni terlebih dahulu tanpa melakukan mutasi Tutor; jalankan Admin release saat topik masih terkunci; baru jalankan Tutor release yang terikat pada meeting dan student ID Joni.
- Setelah Admin release, Student harus melihat link Quest Map untuk ID topik yang sama dan berhasil membuka Workspace. Test tidak boleh diam-diam mengganti target ke topik lain setelah aksi Admin.
- Implementasi E2E: `844f648b336447dbe8aee16feb6939bd59816242`. Status CI untuk commit ini belum dikonfirmasi pada saat keputusan dicatat; hasilnya tetap **PENDING**, bukan PASS.
- Sesuai instruksi pemilik, jangan jalankan build atau deploy manual. Tidak ada perubahan database/Supabase, Auth/MPIN, `main`, Production, atau data siswa selain akun dummy Joni yang memang diizinkan untuk E2E.



## 2026-12-14 — E2E harus mengakhiri sesi Tutor sebelum login Admin

**Temuan:** CI #522 gagal pada tahap login Admin, bukan pada fitur release. Test sudah login Tutor untuk mengambil meeting dan ID Joni, lalu langsung membuka login Admin. Karena sesi Tutor masih aktif, server meredirect halaman login ke dashboard Tutor sehingga locator form Admin timeout.

**Keputusan/perbaikan:** Tambahkan logout eksplisit setelah preflight Tutor dan sebelum login Admin. Commit: `8825d293eb6eb85fed28236a41808561da11fa60`.

**Verifikasi:** Menunggu CI baru. Validate/unit/migration-smoke sebelumnya lulus; build dilewati. Tidak ada deploy/build manual, perubahan Production/main, atau mutasi database.


## 2026-12-14 — E2E Joni harus idempotent terhadap topik yang sudah dirilis

**Temuan CI #526:** E2E mencapai halaman Admin, tetapi semua baris topik Joni yang tersedia sudah berstatus terbuka sehingga tombol `Buka Topik` tidak ada. Data uji telah berubah karena percobaan sebelumnya.

**Keputusan:** Jangan reset atau mengunci ulang topik Joni. Test menggunakan topik terbit yang tersedia. Jika masih terkunci, interaksi UI Admin diuji. Jika sudah terbuka, Admin release API dipanggil ulang secara idempotent untuk memverifikasi sumber `admin_release`, lalu status diverifikasi setelah reload. Perubahan test: `a4fc83a09e7e6fe162791402ccfad276d1861e9d`.

**Verifikasi:** CI berikutnya menunggu. Build/deploy manual tidak dijalankan; main/Production dan Supabase tidak disentuh.


## 2026-12-14 — Koreksi locator Quest Map pada E2E

- CI #530 membuktikan topik Admin release tampil pada Quest Map, tetapi Playwright locator generik menemukan dua tautan identik: kartu Quest Map dan baris daftar modul. Strict-mode violation membuat assertion gagal meskipun akses terlihat.
- Locator diperketat ke `a.quest-topic-card[href=...]` agar assertion memverifikasi kartu Quest Map yang dimaksud, bukan menghitung link duplikat dari daftar modul. Ini koreksi selector test, bukan perubahan perilaku aplikasi atau otorisasi.
- CI #530: validate/typecheck, unit tests, dan migration-smoke PASS; E2E FAIL hanya pada selector ganda. Production build dilewati. Menunggu CI setelah koreksi; tidak ada build/deploy manual, Supabase mutation, main, atau Production.


## 2026-12-14 — E2E laporan Parent Hub harus menimpa draft lama

- CI #531 melewati autentikasi, Admin release, Quest Map, dan Workspace; kegagalan pertama terjadi pada assertion catatan Tutor di Parent Hub. Snapshot membuktikan laporan terbaru tampil, tetapi catatannya berasal dari draft Joni lama ("Joni melakukan hal yang luar biasa"). Test hanya mengisi Catatan Tutor jika field kosong, sehingga run berulang mempertahankan isi lama lalu mengharapkan teks baru.
- Test kini selalu mengisi Catatan Tutor dengan marker E2E yang diharapkan sebelum menyimpan draft dan mengirim laporan. Ini membuat assertion menguji data yang benar-benar ditulis oleh run tersebut.
- Retry CI #531 juga menemukan tombol Lewati Tantangan dapat masih disabled ketika penyimpanan progres berlangsung. Test kini menunggu tombol enabled dengan timeout terbatas, lalu memastikan heading Kirim Tugas Utama muncul setelah dilewati.
- CI #531: validate/typecheck, unit tests, dan migration-smoke PASS; Production build dilewati; E2E mencapai Parent Hub tetapi gagal pada asumsi catatan draft lama. Tidak ada perubahan produk, schema, Supabase, main, atau Production.


## 2026-12-16 — Student Workspace numbering and progress presentation

- Browser QA confirmed that Quest Map positions are one-based (1–16), while Workspace printed the active module's zero-based `topics.order_index` (0–15). Student-facing labels must use `order_index + 1`; database IDs/order remain unchanged.
- Workspace must show workflow-stage completion percentage from completed stages out of six, separately from the current navigable slide position. Topic/module evaluation completion remains a distinct Dashboard/Quest Map metric.
- The 12 authored learning nodes remain unchanged. The Workspace's navigable steps combine those authored nodes with four workflow steps; this is a renderer/presentation distinction, not a database mismatch.
- This UI correction must not change student progress, topic completion rules, Quiz gates, Final Boss unlocks, primary Supabase data, Auth/MPIN, or Production.
- `docs/LESSON_ENGINE_CONTRACT.md` is inherited historical material; current v6 curriculum and behavior authority is `docs/CURRICULUM_AUTHORITY.md` plus the latest dated owner decisions.

## 2026-12-16 — Quiz save failure fix (Claude, preview only)

- Decision: fix the Quiz submit error mapping and client reload behavior; no migration, no data change, no curriculum or progress change.
- Reason: reproduced a valid server rule (sequential/already-processed submit) that was surfaced as a generic 503 and stale UI.
- Superseded: none. Quiz server rules (two attempts, gates, snapshots, locking) are unchanged.

## 2026-12-17 — Student Quest Map: kartu topik individual

- Daftar topik Student memakai kartu individual yang mengambil pola visual dari https://bits2bytes-lesson-engine.vercel.app/: metadata modul/nomor, status, judul, ringkasan singkat, dan CTA.
- Grid responsif: tiga kolom desktop, dua kolom tablet, satu kolom mobile. Kartu memakai token Light/Dark v6, focus-visible, dan reduced-motion.
- Status, link, topic ID, urutan, progres, Tutor/Admin release, serta Final Boss gate tetap berasal dari kontrak dan data yang sudah ada. Topik terkunci tetap non-interaktif; topik yang sudah terbuka/selesai tetap dapat dikunjungi sesuai aturan.
- Ringkasan kartu bersifat presentasional karena kontrak data Quest Map saat ini hanya menyediakan judul dan status; tidak menambah query, API, database field, atau konten kurikulum.
- Scope: UI Student `/student/lessons` di branch preview. Tidak ada perubahan Supabase, Auth/MPIN, backend, data, main, atau Production.


## 2026-12-17 — Student UI diarahkan menjadi petualangan ramah anak

- Keputusan desain: Student Home dan Quest Map harus lebih sederhana, hangat, dan berorientasi aksi untuk siswa kelas kecil, termasuk kelas 1 SD.
- Quest Map menampilkan kartu misi dengan ilustrasi SVG dekoratif yang berbeda menurut urutan topik, status yang jelas, dan penekanan visual pada misi berikutnya.
- Panel daftar modul yang mengulang informasi Quest Map dihapus dari halaman. Pemilih modul tetap muncul bila siswa memiliki lebih dari satu enrollment; status modul jeda tetap dihormati.
- Beranda siswa menampilkan tindakan utama untuk mulai/melanjutkan petualangan. Tombol Masuk Kelas tetap memakai meeting link dan aturan akses yang sama.
- Tidak mengubah konten kurikulum, urutan/ID topik, data progres, status release tutor/admin, aturan Quiz, atau Final Boss.
- UI-only; tidak ada perubahan backend/API/Supabase/Auth/MPIN/secrets/infrastruktur.


## 2026-12-17 — Mengurangi pengulangan informasi pada kartu Quest Map

- Nama modul cukup ditampilkan pada panel progres petualangan, tidak perlu diulang di setiap kartu topik.
- Judul area kartu menggunakan "Jelajahi Semua Misi" agar fokus siswa langsung tertuju pada pilihan misi.
- Kartu mempertahankan nomor misi, status dari server, judul topik, ilustrasi dekoratif, dan CTA sesuai status.
- Tidak mengubah urutan/ID topik, progres, akses Tutor/Admin, atau Final Boss.


## 2026-12-17 — Sinkronisasi migration reset progres Quiz

- Audit menemukan trigger `lesson_engine_reset_stale_quiz_progress` sudah ada pada database bersama, tetapi definisinya belum tercatat dalam migration source repository. Migration baru menyinkronkan definisi tersebut agar database CI yang dibangun dari migration memiliki perilaku yang sama.
- Saat array `topics.lesson_content.quiz` berubah, trigger mengunci pasangan student/topic menggunakan advisory transaction lock yang sama dengan RPC Quiz, lalu mereset hanya baris feedback progress dengan `completed_at IS NULL`.
- Baris percobaan selesai, skor, dan snapshot pertanyaan immutable tidak diubah.
- Migration telah diterapkan ke proyek Supabase bersama setelah persetujuan eksplisit pemilik; proyek ini juga dipakai Production. Tidak ada data siswa, Auth, MPIN, secret, atau konfigurasi yang diubah.
- Smoke test diperkuat untuk membuktikan reset segera pada attempt aktif kedua sekaligus mempertahankan attempt pertama yang telah selesai dan snapshot-nya.
- E2E Tutor diperbaiki agar memilih kartu Joni yang benar-benar memiliki tautan laporan, bukan kartu informasi proyek tanpa sesi.


## 2026-12-17 — Migration smoke menerapkan trigger Quiz

- Workflow `.github/workflows/ci.yml` kini menerapkan migration `20261217132956_lesson_engine_quiz_progress_reset_trigger.sql` pada fixture PostgreSQL disposable sebelum menjalankan `lesson_engine_operational_smoke.sql`.
- Perubahan ini menutup gap antara schema Supabase bersama dan schema CI yang sebelumnya tidak menjalankan trigger tersebut.
- Deployment Preview dari commit sebelumnya dibatalkan saat masih BUILDING agar hanya commit final yang memicu deployment Preview berikutnya.


## 2026-12-17 — Koreksi fixture attempt kedua pada smoke test

- Run CI membuktikan migration trigger diterapkan pada database disposable, tetapi smoke test gagal karena baris attempt kedua dibuat dua kali: sekali untuk menguji reset dan sekali lagi pada fixture lama sebelum melanjutkan attempt.
- Fixture diperbaiki agar baris attempt kedua yang telah direset digunakan kembali; tidak ada insert duplikat. Ini hanya koreksi test, bukan perubahan perilaku database atau data siswa.
- Preview build sementara dibatalkan saat masih BUILDING agar hanya commit final yang dilanjutkan ke deployment.

## 2026-12-17 — Approved Violet primary and Lime micro-accent system

- Current visual authority: Light Mode primary Blue (`#1677E8`); Dark Mode primary Violet (`#A78BFA`). Lime (`#B7E432`) is no longer a primary color.
- Use Lime only in small accents: progress fills, filled stars, success markers/badges, and future XP/streak/reward indicators once those features are implemented. Do not create gamification UI in this palette task.
- Light-mode lime progress/icons use the darker accessible shade `#6B8E0B`; Dark-mode progress/icons use `#B7E432`. Soft success/accent surfaces remain subtle and text contrast must remain accessible.
- Student hero remains Blue in Light Mode and the approved Violet gradient in Dark Mode. Its progress fill uses light lime `#D9F99D` in both modes.
- Update both CSS token layers and tests together. This entry supersedes all earlier Dark-Lime-primary notes in this handoff.


## 2026-12-17 — Brand variants, collapsible sidebar, and clean Student progress panel

- Wordmark numeral `2` stays lime in both appearance modes: use a darker accessible lime on Light surfaces and bright lime (`#B7E432`) on Dark surfaces.
- Use the supplied `/logo/b2b-green-128.webp` logo mark in Light Mode and `/logo/b2b-white-128.webp` in Dark Mode. Keep both variants paired with the lowercase `bits2bytes` wordmark.
- Admin, Tutor, and Student desktop sidebars can collapse to an icon-only rail and expand again. Persist each workspace preference independently in local storage under `bits2bytes-sidebar-admin`, `bits2bytes-sidebar-tutor`, or `bits2bytes-sidebar-student`; keep accessible labels/tooltips and keyboard focus. Compact mobile navigation remains unchanged and does not expose the desktop collapse control.
- Student dashboard `Progres petualangan` panel has no visible outline in either mode. Keep its translucent surface, readable text, and progress indicator; do not add a border back through mode-specific overrides.
- UI-only change: do not alter navigation destinations, role permissions, lesson progression, data, Auth/MPIN, or Supabase.


## 2026-12-18 — Koreksi assertion E2E warna Student Hero

- CI 50184956645 gagal pada assertion assertStudentHeroColors, bukan karena perubahan Parent Hub. Progress fill yang tampil adalah #D9F99D, sesuai kontrak desain yang disetujui; test lama masih mengharapkan putih.
- Audit menemukan assertion Dark Mode juga sudah usang: test mengharapkan hero lime solid, teks gelap, dan fill hijau tua, sedangkan kontrak desain menetapkan hero gradient violet, teks putih, panel/track transparan, dan fill lime muda #D9F99D.
- Keputusan: pertahankan UI sesuai desain yang disetujui dan perbarui assertion E2E untuk Light/Dark agar menguji warna hero, gradient, teks, panel, track, dan fill yang benar. Jangan mengubah CSS aplikasi demi meluluskan test usang.
- Scope: test dan dokumentasi saja. Tidak ada perubahan backend, data, Supabase, Auth/MPIN, secret, main, atau Production. Hasil E2E commit baru masih harus diverifikasi.


## 2026-12-18 — Tutor dashboard as a teaching workspace

- Decision: organize /tutor around the tutor's immediate work: greeting/date, compact assigned-student/today-class/pending-report indicators, today's agenda, and student evaluations that still need follow-up.
- Keep schedule actions and report actions in their current meeting/student context. On desktop, the agenda and pending-evaluation sections sit side by side; on smaller screens they stack.
- Preserve the existing data contract and all existing server-side reads, role checks, meeting ownership, topic eligibility, report eligibility, and action destinations. No new metric or backend data is introduced.
- E2E verifies both main section headings and retains authenticated responsive screenshots at 1280px and 390px plus horizontal-overflow assertions.
- Preview only. No Supabase/database, backend/API, Auth/MPIN, secrets, main, or Production changes. CI and browser visual acceptance on the latest commit remain required.


## 2026-12-18 — Admin operations workspace refresh

- /admin overview is reorganized around the admin's operational flow: date/context header with a direct schedule action, four existing summary metrics, today's class agenda, and a compact quick-navigation rail for students, schedule, billing, and reports.
- Empty agenda state now offers a direct route to the schedule calendar. Existing meeting actions (join, open/release topic, edit, archive) remain attached to their current meeting records and use their existing handlers.
- No new metrics, queries, APIs, business rules, data contracts, permissions, or routes were introduced. Existing student count, weekly session, unpaid invoice, incomplete report, and meeting data are unchanged.
- E2E asserts the dashboard hierarchy and key navigation destinations; the existing authenticated desktop/mobile screenshot and horizontal-overflow checks remain in place.
- Preview only. No Supabase/database, backend/API, Auth/MPIN, secrets, main, or Production changes. Exact-commit CI and browser visual acceptance remain required.


## 2026-12-18 — Refleksi siswa terpisah dari Cek Pemahaman

- Keputusan: tambahkan tiga pertanyaan refleksi terbuka setelah Cek Pemahaman; jawaban per siswa/topik disimpan pada tabel khusus, bukan `check_answers`.
- Refleksi bersifat opsional, tanpa skor/XP/Lives dan tidak memengaruhi stage completion, Quiz, atau Final Boss. Tutor hanya membaca refleksi untuk siswa yang hadir pada meeting milik Tutor tersebut dan topik/enrollment yang tervalidasi.
- Database audit menemukan Supabase Preview tidak terpisah dari Production. Karena itu hanya source migration + disposable smoke test yang disiapkan; tidak ada migration live, perubahan environment, atau data uji Production.
- Persistensi dan acceptance lintas-role tetap BLOCKED sampai database staging terisolasi tersedia. Student UI harus menampilkan status storage unavailable dan tidak mengklaim autosave aktif.


## 2026-12-18 — Student learning flow: practice-first and single Reflection
- Keputusan pemilik: penjelasan materi tidak lagi dipisahkan jauh dari praktik. Setiap slide menggabungkan konsep singkat dengan langkah praktik/contoh blok terkait agar siswa segera mencoba.
- Keputusan awal menyembunyikan penjelasan panjang secara progresif telah dibatalkan pada 2026-12-20; seluruh paragraf penjelasan sekarang tampil langsung bersama materi, tanpa disclosure/collapse.
- Hapus node bertipe/berjudul Refleksi dari jalur materi sebelum Cek Pemahaman. Pertahankan hanya satu Refleksi opsional setelah Cek Pemahaman.
- Enam stage progress yang tersimpan tetap dipertahankan; penyelesaian tampilan “Materi + Praktik” menyelesaikan kedua stage lama secara berurutan melalui API yang sudah ada. Tidak ada perubahan backend, API, Supabase, schema, data kurikulum, Auth/MPIN, atau data siswa.
- Regression test mencakup penghapusan Refleksi pra-cek dan penggabungan materi/praktik.


## 2026-12-18 — Reference-led Student Lesson Workspace composition
- Owner-approved direction: adopt the composition of `bits2bytes-lesson-engine.vercel.app/lesson/beginner-scratch-05` as the UI reference rather than inventing a new lesson layout.
- Preserve authored learning-node order and present each Materi/Praktik/code node as its own guided step. Brief uses existing project outcome/instructions; Tips/Variasi and Kode Lengkap receive explicit visual labels; Challenge keeps its authored code/instructions.
- Cek Pemahaman and one optional Refleksi remain separate from the five-question formal Quiz.
- No curriculum records, database/schema, API, Auth/MPIN, student progress, main, or Production changes. Six workflow-stage contract remains unchanged.


## 2026-12-18 — Parent Hub mobile readability

- On viewports up to 640px, each topic's quick summary now uses two readable columns for learning stage and best score; project status spans the full second row.
- Increased the small metadata label/value sizes slightly. Desktop layout and the underlying Parent Hub data/query contract are unchanged.
- Authenticated E2E asserts the mobile grid structure and retains desktop/mobile full-page screenshots plus horizontal-overflow checks.
- CSS and E2E only. No database, API, Auth/MPIN, secrets, infrastructure, main, or Production changes.


## 2026-12-18 — Consistent compact topbar for Tutor and Admin
- Tutor and Admin use the same responsive header contract as Student: Bits2Bytes wordmark at the left; `Belajar · Praktik · Berkarya` followed by the Light/Dark control at the right on compact screens.
- The ThemeSwitcher belongs in `.workspace-topbar-tools`; desktop role title remains beside the brand. The mobile tagline must remain visible and must not be hidden by the generic workspace-tools rule.
- Add authenticated Playwright assertions for brand, tagline, and theme control at 390px and 1280px. Presentation-only; no navigation, role, workflow, data, API, or permission changes.


## 2026-12-18 — Honor reduced-motion preference globally
- QA found the previous broad reduced-motion override was scoped to Light Mode, leaving Dark Mode dependent on scattered component-specific rules.
- Apply one final global `prefers-reduced-motion: reduce` override to all elements and pseudo-elements, independent of appearance mode.
- Keep this CSS-only: no client-side preference state, dependency, network request, or business-flow change. A source-level regression test protects the contract.


## 2026-12-18 — Semantic status colors and Access Denied
- Token v6 kini memisahkan warna warning dan danger dari encourage pada Light dan Dark Mode. Encourage tetap khusus untuk umpan balik belajar yang suportif.
- Kartu Akses Ditolak dan alert error menggunakan token danger; logo halaman tersebut mengikuti aset Light/Dark yang disetujui.
- Perubahan hanya pada presentasi, token, tes regresi, dan dokumentasi. Alur logout, autentikasi, otorisasi, navigasi, database, dan data tidak diubah.
- Palet workspace legacy/gemstone belum dihapus karena masih ada halaman yang membaca variabel tersebut; migrasi menyeluruh harus dilakukan bertahap dengan audit komponen dan regresi tersendiri.


## 2026-12-18 — Owner decision: lime progress, gold outlined stars, red logout

- Every progress bar is lime green (`#B7E432`) in Light and Dark Mode, including the Student hero and all general/specialized progress bars. Add a darker lime edge (`#6B8E0B`) for clear definition against tracks.
- Stars are yellow (`#FACC15`) with a golden outline (`#A16207` Light, `#D4A017` Dark). Empty stars remain gold-outlined.
- Exit, logout, and Keluar controls are danger red in both appearance modes.
- When a desktop sidebar is collapsed, show icons only (including logout); preserve accessible labels and tooltips. Expanding restores text. Tablet/mobile compact navigation is unchanged.
- This decision supersedes earlier Dark Mode violet progress and star accent decisions. The overall Light Blue / Dark Violet primary palette remains unchanged.


## 2026-12-18 — Owner decision: Dark Mode login button matches Student hero
- Primary login buttons for Student and Tutor/Admin use the same Dark Mode Student hero gradient: `#7C3AED → #6D28D9 → #5B21B6`, with white text.
- Hover and active states stay within the violet family. Light Mode and secondary actions remain unchanged.
- Presentation-only; authentication and form behavior are not changed.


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


## 2026-12-18 — Interactive Bits2Bytes login mascot
- Approved four-pose interaction: Idle, Typing, Cover Eyes, and Peek. Pose changes are driven by existing form focus/change and press/release UI events.
- Tutor and Admin use press-and-hold to reveal password, matching the Student MPIN interaction; release, cancel, pointer leave, or blur hides it again.
- Use the owner-uploaded WebP blobs in `public/mascot/`; no GIF/video, animation library, or new dependency. Respect reduced-motion preferences.
- Dark Mode login logo uses the white asset. Authentication logic, session, role authorization, password/MPIN validation and server calls remain untouched.


## 2026-12-18 — Login mascot idle behavior

- Mascot remains in `idle.webp` on initial page load, field focus, and browser autofill.
- `typing.webp` and `cover-eyes.webp` are triggered by deliberate keyboard input in the identity and password/MPIN fields, respectively. Leaving the active field returns the mascot to `idle.webp`; moving focus to the eye-hold control preserves Cover Eyes until Peek is released.
- This is presentation-only. Login values, form submission, password visibility, authentication, and session behavior are unchanged.
- No new dependencies, images, network requests, timers, or background work are introduced.


## 2026-12-18 — Admin dashboard: remove quick navigation
- Seksi "Navigasi Cepat / Aksi cepat" dihapus dari dashboard Admin agar area utama fokus pada ringkasan operasional dan kelas hari ini.
- Tautan operasional tetap tersedia melalui navigasi utama Admin dan tautan pada kartu ringkasan; tidak ada route, hak akses, atau alur bisnis yang diubah.
- Regression coverage diperbarui pada unit test dashboard dan authenticated Playwright E2E.
- UI-only; tidak menyentuh backend, database, Supabase, Auth/MPIN, atau konfigurasi deployment.
## 2026-12-18 — Scratch Beginner (modul 29) content integration status (Claude)

- Content: 16 topics in module 29 now use the reference-led structure: 12 learning nodes each, one challenge, project brief (title/description/instructions/referenceUrl), 5 quiz questions with explanations, 20-question Final Boss.
- Block names: Indonesian across topics 1-16, challenges, quiz, and Final Boss. Variables Time/Lives renamed Waktu/Nyawa in topic 13.
- Node types kept identical to the previous published structure (lesson/practice/code) so stage progress is not reshaped. Progress tables are keyed by topic_id and stage_key, not by node.
- Verification (read-only queries after writes): 16/16 published, distinct order 0-15, 16 distinct engine ids, 192 nodes, 80 quiz questions with 4 options and valid answer_index, Final Boss 20 items keys BCABBADDCCAABDCDBACD, 0 English block names left, module 29 active, 7 students unchanged.
- Backups: schema backup_m29_20261218 (topics, challenges, Final Boss before Indonesian rename, Quiz RPC definitions).
- Open: introduction, objectives, review, and completion fields are stored in lesson_content but the student lesson UI does not read them yet. Layout work owned by UI/UX.
- Open: no lesson was tested in the Scratch editor and no child-testing has been done.

## 2026-12-18 — Temuan status Scratch Beginner (catatan sederhana)

- Isi topik 1–16 sudah sesuai dan tampil dengan baik.
- Layout, warna, gambar, dan ikon belum sesuai untuk konten baru. Teks pembuka, tujuan, ringkasan, dan penutup tersimpan tetapi belum ditampilkan di halaman belajar.
- Kode contoh belum diuji di aplikasi Scratch. Pemeriksaan yang sudah dilakukan hanya soal aturan dan struktur.
- Langkah berikutnya: (1) tim UI menampilkan bagian baru dan merapikan tampilan, (2) satu topik dicek dari awal sampai akhir, (3) kode diuji di Scratch, (4) baru diuji dengan anak.


## 2026-12-19 — Login mascot WebP transition polish

- Keep the four existing WebP poses. Pre-decode them on desktop rather than replacing the visible image source before the browser has decoded the next pose.
- Preserve the currently visible pose until the decoded incoming layer crossfades over it; keep both layers inside a stable 837:566 frame.
- Respect `prefers-reduced-motion` with a direct swap. Keep the existing pose triggers and login/MPIN/Auth/session behavior unchanged.
- This is a presentation-only improvement. No new assets, dependencies, endpoints, timers, backend changes, or deployment are included.
- Verification is not complete until CI and a browser visual check on the resulting Preview commit are recorded.

## 2026-12-19 — Admin sidebar navigation polish
- Kept the five existing Admin destinations and their route/access behavior unchanged: Beranda, Pengguna, Jadwal, Materi & Proyek, and Operasional.
- Refined the Admin sidebar's icon/label hierarchy, spacing, active/hover/focus states, and compact mobile presentation using existing palette tokens.
- Kept desktop collapse behavior and responsive logout placement intact. No routes, permissions, business logic, data, APIs, Auth/MPIN, dependencies, or deployment settings changed.
- Visual acceptance and exact-commit CI/E2E verification remain pending.


## 2026-12-19 — Admin mobile navigation: fixed six-item bottom bar
- At viewport widths <=760px, Admin uses a fixed bottom navigation with six equal columns: Beranda, Pengguna, Jadwal, Materi & Proyek, Operasional, and icon-only Keluar.
- Use one logout component across responsive layouts; do not duplicate logout controls in the DOM. Reserve content space for the bar and device safe area.
- Keep desktop sidebar/collapse and tablet compact rail behavior unchanged. Do not change Tutor or Student navigation.
- Admin Dark Mode brand mark uses the approved white logo asset; Light Mode uses the green asset.
- UI-only presentation change. All destinations, access rules, session/logout behavior, and data contracts remain unchanged.


## 2026-12-19 — Admin header and Light Mode navigation cleanup
- Removed the repeated “RUANG ADMIN” subtitle from the Admin brand lockup; the page title “Ruang Admin” remains the single workspace/page descriptor beside the divider.
- In Light Mode, inactive Admin navigation destinations have no visible outline at all supported viewport widths, matching the clean Dark Mode treatment. The active destination border and keyboard focus-visible indicator remain intact.
- Added source regression coverage and authenticated Playwright assertions for mobile (390px) and desktop (1280px).
- Presentation-only on Admin. Routes, role access, Tutor/Student navigation, logout/session behavior, APIs, database, Supabase, Auth/MPIN, secrets, and deployment settings are unchanged.

## 2026-12-20 — Admin Schedule calendar accent palette

- Admin → Jadwal uses component-scoped semantic accents: Blue/Violet for today, selected date, and focus; Teal for scheduled sessions; Amber for overdue attention; Slate for completed/neutral; Coral for cancelled sessions.
- Light and Dark retain their approved global palettes; accents are scoped to the Admin schedule calendar and daily agenda only.
- Date counts use a soft Teal marker. Agenda cards use a slim semantic edge and a text-labeled status chip; color is never the only status cue.
- Presentation-only: calendar geometry, schedule CRUD, authorization, APIs, database, Auth/MPIN, and Production remain unchanged.


## 2026-12-20 — Admin Schedule calendar visual refinement

- Scheduled dates retain the neutral calendar surface; a small Teal dot and class count communicate availability without filling the entire date cell.
- Blue (Light) and Violet (Dark) remain reserved for selected/today emphasis; status colors remain on agenda status chips and card edges.
- Presentation-only. Calendar geometry, schedule behavior, data, permissions, Auth/MPIN, APIs, and Production are unchanged.


## 2026-12-20 — Admin Schedule density and depth refinement

- Scheduled date tiles now vary by class density: one class uses a Blue tint, two use Teal, and three or more use Violet.
- Added restrained gradients, colored borders, and inset accent edges to create depth without using flat saturated fills.
- Selected date and today remain visually dominant and independent of density colors. Dark Mode receives deeper luminous variants.
- Presentation-only; the class count is derived from existing calendar events. No schedule data, business rules, permissions, or APIs changed.


## 2026-12-20 — Admin Schedule card hierarchy
- Keputusan pemilik: kartu sesi pada Agenda Harian disusun ulang menjadi empat lapis: judul kelas + status, waktu + durasi, identitas siswa dan tutor yang dibedakan labelnya, lalu tombol Edit dan Hapus.
- Warna kartu mengikuti semantic palette kalender: aksen biru pada Light Mode dan ungu pada Dark Mode, teal untuk identitas Tutor, serta coral/rose untuk aksi Hapus. Status tetap memakai mapping status yang sudah ada.
- Tombol Edit dan Hapus tetap terlihat langsung. Keduanya hanya dirender sesuai aturan existing: sesi terjadwal tanpa presensi dapat diubah/diarsipkan; sesi terkunci tetap menampilkan catatan penguncian.
- Perubahan presentasional saja. Handler, API, aturan status, attendance lock, data, Auth/MPIN, Supabase, dan Production tidak diubah.


## 2026-12-20 — Schedule card visual correction
- Revisi setelah evaluasi visual pemilik: aksen warna pada iterasi pertama terlalu samar. Warna kalender harus tampak jelas pada baris waktu, blok identitas Siswa/Tutor, sisi kartu, serta tombol Edit/Hapus.
- Tipografi, padding, jarak, badge status, dan tombol diperkecil secara proporsional agar kartu ringkas di right bar. Target sentuh tombol tetap minimal 36–38px.
- Light: biru untuk waktu/Siswa/Edit, teal untuk Tutor, coral untuk Hapus. Dark: ungu untuk waktu/Siswa/Edit, teal untuk Tutor, rose untuk Hapus.
- Perubahan hanya CSS/presentasi. Struktur JSX, handlers, API, data, aturan jadwal, attendance lock, Auth/MPIN, Supabase, dan Production tidak disentuh.


## 2026-12-20 — Admin Schedule Today shortcut
- Add a compact `Today` button exactly between the previous (`‹`) and next (`›`) month controls in the Admin calendar header.
- Activating it returns the calendar to the current Asia/Jakarta date and selects that date so the Agenda Harian panel follows immediately.
- Clear any open create/edit form and pending removal confirmation when returning to today; preserve all existing schedule actions and data behavior.
- Preview-only UI change; no backend, API, database, Auth/MPIN, or Production changes.


## 2026-12-20 — Admin Schedule calendar button visual reference
- Apply the owner's supplied visual reference to the calendar month controls: soft tinted rounded buttons for previous / Today / next and a solid accent primary action for `+ Tambah jadwal`.
- Match the reference's compact 48px height, approximate widths, spacing, rounded corners, and restrained shadows.
- Preserve theme semantics: blue-led treatment in Light Mode and violet-led treatment in Dark Mode using existing theme tokens.
- No behavior, route, backend, API, database, Auth/MPIN, or Production changes.


## 2026-12-20 — Fix schedule button style flash after hydration
- Root cause confirmed: post-hydration global theme button selectors under `html[data-mode]` override the less-specific Admin Schedule control rules.
- Scope a stronger override only to `.admin-content .admin-schedule-calendar .admin-schedule-month-actions` and use the active palette tokens, preserving soft secondary controls and the solid primary add-schedule button after hydration.
- Preserve Light blue / Dark violet theme behavior; no functional, backend, data, Auth/MPIN, or Production changes.


## 2026-12-20 — Compact calendar header stacking
- On compact screens (max-width 900px), stack the month/year label above the calendar control row.
- Preserve the existing desktop layout above the breakpoint, button styles, ordering, and navigation behavior.
- CSS-only, Preview branch; no backend or data changes.


## 2026-12-20 — Container-aware Admin Schedule header
- The calendar's responsive header must react to the calendar card's available inline size, not only the overall viewport width. The desktop sidebar + right-rail layout can make the calendar narrow on a laptop viewport wider than 900px.
- Set the calendar card as an inline-size query container. At 560px or less, move the month/year heading above the controls and allow the controls to wrap; at 390px or less, put + Tambah jadwal on its own full-width row.
- Retain the existing <=900px viewport fallback, theme palette, control order, and all interaction behavior.
- CSS-only change on preview; no backend, API, data, Auth/MPIN, or Production changes.


## 2026-12-20 — Scratch Beginner content audit specification
- Record the read-only audit of all 16 active Scratch Beginner topics (module 29) in `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`.
- Use the external Lesson Engine reference only for instructional structure and teaching technique. Existing b2b-v6 topic titles, order, projects, IDs, and curriculum scope remain authoritative.
- The audit identifies content/code accuracy gaps and defines acceptance criteria; it does not authorize runtime data edits. Preserve all learning nodes, quiz keys, Quiz attempts, Final Boss, student progress, and evaluation rules.
- Topic 13 requires an explicit owner decision about stopping the timer on Nyawa-based Game Over. The owner has previously accepted negative Nyawa values as a debugging exercise; do not treat that behavior as a defect by default or silently impose a zero floor.
- No database, backend, Auth/MPIN, or Production changes are included in this decision.


## 2026-12-20 — Scratch Beginner P0 content corrections (module 29)
- Owner approved applying the P0 content corrections to topics 4–7 while keeping Topic 13 unchanged pending the timer/Game Over decision.
- Topic 4: add the Stage transition from rumah to hutan after the opening scene. Topic 5: add a short sound played to completion within each animation repeat. Topic 6: use persistent say blocks so the status message changes with the sensing condition without restarting a one-second timer. Topic 7: reset Score once on the Player sprite, award one point per distinct contact in the Star script, and move Bintang only after Pemain is no longer touching it.
- Preserve all 16 topic titles/order, IDs, 12 learning nodes per topic, five formal Quiz questions per topic, Quiz answer indices, Final Boss, student progress, and evaluation rules.
- Before-state content backup: `backup_m29_20261218.topic_p0_20261220_before` (topic IDs 149–152). Verification confirmed four backup rows and unchanged node IDs/order, node counts, Quiz counts, and answer indices.
- Content-only Supabase update. No schema/migration, application source, Auth/MPIN, backend, student-progress, Final Boss, or Production changes. Topic 13's timer behavior remains unresolved and untouched.


## 2026-12-20 — Scratch Beginner P1 content corrections (module 29)
- Owner approved continuing with P1 topics 3, 8, 10, and 14 after P0. Preserve titles, order, IDs, 12 learning nodes/topic, five Quiz questions/topic, Quiz answer indices, Final Boss, student progress, and evaluation rules.
- Topic 3: make separate event scripts explicit. Topic 8: clarify that Skor > 5 means scores 0–5 take the else branch and 6+ take the true branch. Topic 10: hide the source sprite and explicitly show each clone before its falling behavior. Topic 14: initialize Level=1 on green flag, clarify the score threshold, and prevent repeat touch handling while the player remains in contact.
- Before-state backup: `backup_m29_20261218.topic_p1_20261220_before` (topic IDs 148, 153, 155, 192). Verification confirmed four backup rows and unchanged node IDs/order, node counts, Quiz counts, and answer indices.
- Content-only Supabase update. Topic 13 remains untouched; no schema/migration, app source, Auth/MPIN, backend, student-progress, Final Boss, or Production changes.


## 2026-12-20 — Scratch Beginner P2 content corrections (module 29)
- Continued P2 revisions on topics 1, 2, 9, 11, 12, 15, and 16 while preserving titles/order, IDs, 12 learning nodes/topic, five Quiz questions/topic, Quiz answer indices, Final Boss, student progress, and evaluation rules.
- Topic 1: keep two independent green-flag greetings; third sprite is optional bonus, no unlearned sequencing assumption. Topic 2: concrete safe coordinate examples. Topic 9: explicit sender/receiver roles. Topic 11: safe reproducible practice bug on a copy. Topic 12: one measurable design goal. Topic 15: one mandatory fix, second fix optional. Topic 16: measurable final-project criteria for games or interactive stories.
- Before-state backup: `backup_m29_20261218.topic_p2_20261220_before` (topic IDs 146, 147, 154, 156, 190, 193, 157). Verification confirms unchanged node IDs/order, node counts, Quiz counts, and answer indices.
- Content-only Supabase update. Topic 13 remains untouched; no schema/migration, app source, Auth/MPIN, backend, student-progress, Final Boss, or Production changes.


## 2026-12-20 — Scratch Beginner P3 content corrections (module 29)
- Implementasi memakai blok Scratch `Nyawa < 1` untuk kondisi nol atau negatif karena Scratch tidak menyediakan operator `<=`; secara matematis ini setara dengan `Nyawa <= 0` untuk nilai bilangan bulat.
- Keputusan pemilik: ketika Nyawa mencapai 0 atau kurang, Timer berhenti dan Game Over aktif. Waktu juga tetap menjadi pemicu Game Over saat mencapai 0.
- Kondisi terminal: Waktu = 0 ATAU Nyawa <= 0. Timer hanya mengurangi Waktu ketika Waktu > 0 DAN Nyawa > 0, dengan pemeriksaan ulang setelah jeda sebelum pengurangan.
- Nyawa negatif tetap diizinkan untuk latihan debugging; tidak dipaksa berhenti di nol.
- Perubahan konten runtime Topik 13 (ID 191) disimpan setelah backup `backup_m29_20261218.topic_p3_20261220_before`.
- Struktur dipertahankan: 12 learning nodes, 5 Quiz, node IDs/order dan Quiz answer_index. Tidak ada perubahan schema, progress siswa, Quiz attempts, Final Boss, gate, evaluasi, Auth/MPIN, atau Production.
- Kode Scratch belum diverifikasi di Scratch Editor; child-testing belum dilakukan.


## 2026-12-20 — Static technical audit of Scratch Beginner projects
- Static review covered all 16 published module 29 topics, their project instructions, learning-node examples, and project deliverables.
- Two initialization-order risks were corrected in runtime content:
  - Topic 13 (ID 191): a single green-flag initialization script sets Waktu=30, Nyawa=3, Berakhir=0, then broadcasts Mulai. Timer, Game Over monitor, and Nyawa collision scripts start only on receiving Mulai. The timer rechecks Waktu > 0 AND Nyawa > 0 after its one-second wait before decrementing; Game Over is Waktu = 0 OR Nyawa < 1. This keeps Nyawa values below zero valid for debugging.
  - Topic 14 (ID 192): one green-flag initialization script sets Skor=0 and Level=1, then broadcasts MulaiLevel. Level checking and Bintang behavior start only after that broadcast, avoiding stale values from a previous run.
- Backup before these validation corrections: `backup_m29_20261218.topic_validation_20261220_before` (3 rows: topic IDs 153, 191, 192). Earlier P3 backup for Topic 13 is also retained.
- Database verification after corrections: 16/16 topics published; 12 nodes and 5 Quiz questions per topic; 192 nodes and 80 Quiz questions total. Node IDs/order and Quiz answer_index were preserved for Topics 13 and 14.
- Static syntax scan found no `<=` or `>=` comparison operators in code examples; Topic 13 uses Scratch's `Nyawa < 1` to represent zero or negative integer values.
- Topics 12 and 15 intentionally use design/test artifacts rather than executable Scratch projects; Topic 16 provides a project architecture example. These are appropriate deliverables for their learning goals.
- This is a content/static review only. No claim of execution in Scratch Editor or child-testing; those remain outstanding. No app source, schema/migration, student progress, Quiz attempts, Final Boss, gates, evaluation rules, Auth/MPIN, or Production changes.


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

## 2026-12-20 — Student Lesson styling is a shared Lesson Engine standard
- Decision: the enriched student Lesson visual language applies to every topic and every future curriculum module through the shared dynamic Student Lesson Workspace; it is not a one-topic or Scratch Beginner-only treatment.
- Reuse the common slide/node/stage components and centralized theme CSS. Preserve Light blue-led / Dark violet-led palettes, lime accents, code panel treatment, concise `Tersalin` copy feedback, and green/red correctness states.
- Keep module-specific curriculum content, topic identities/order, node sequences, quizzes, and learning goals distinct and data-driven. Do not create per-module visual forks or change the approved slide flow for consistency.
- Validate shared-style changes across representative topics/modules, both themes, and responsive sizes.


## 2026-12-20 — Scratch Intermediate 16-topic preparation approved

- Owner reopened preparation of Scratch Intermediate as a 16-topic future curriculum for larger students; working target is kelas 4–6 SD.
- Created `docs/SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md` with the proposed 16-topic sequence, concepts, project outcomes, test/diagnosis expectations, bonus extensions, quality criteria, and next authoring/validation stages.
- Reuse the shared Lesson Engine structure and approved Student Lesson visual standard; do not copy Beginner topic content.
- Scratch Beginner module 29 remains the only active runtime curriculum. This decision authorizes draft preparation only, not Supabase/database writes, module/topic IDs, runtime content import, assignment/enrollment, student-progress changes, activation, merge, or Production deployment.


## 2026-12-20 — Student Lesson: show complete explanations inline
- Keputusan pemilik: hapus fitur “Baca penjelasan tambahan”. Seluruh paragraf penjelasan harus langsung terlihat sebagai satu rangkaian dengan materi pada slide yang sama.
- Penjelasan yang sebelumnya dipisah menjadi callout “💡 INGAT!” tetap boleh memakai penekanan visual, tetapi seluruh isinya harus langsung terbuka dan tidak memakai accordion/collapse.
- Berlaku untuk seluruh topik Scratch Beginner module 29 dan modul berikutnya yang memakai shared Workspace.
- Tidak mengubah urutan slide, navigasi, workflow stages, penyimpanan progres, data kurikulum, kuis, tantangan, submission, API, Supabase, Auth/MPIN, atau data siswa.
- Ilustrasi: jangan memakai gambar dekoratif/tidak relevan. Runtime learning node saat ini belum memiliki field gambar terstruktur; ilustrasi per topik perlu dibuat dan dipetakan ke konsep yang tepat sebelum ditampilkan.


## 2026-12-20 — Bonus challenge must show a concrete Scratch example
- Keputusan: tantangan bonus yang meminta siswa menyusun blok harus menyertakan contoh kode/blok yang bisa ditiru, bukan instruksi paragraf saja.
- Shared Workspace sekarang mendukung field opsional `code` pada challenge dan menampilkannya dalam panel kode Scratch dengan tombol salin.
- Penerapan pertama: Scratch Beginner Topik 8, “Bintang di Tempat Acak”. Kode memperlihatkan posisi acak aman, kondisi `Skor > 5`, dua respons, dan uji nilai 4/5/6.
- Pertahankan pola ini untuk tantangan lain yang membutuhkan susunan blok; contoh harus sesuai materi dan tidak memperkenalkan konsep baru yang belum diajarkan.


## 2026-12-20 — Topic 8 code examples across the full learning path
- Audit penuh 12 node Scratch Beginner Topik 8 dilakukan dari node pembuka sampai rangkuman.
- Setiap node konsep/praktik yang meminta siswa menyusun, mencoba, atau memeriksa blok kini memiliki contoh kode yang dapat disalin. Node pengantar, refleksi tertulis, dan rangkuman tetap tanpa kode karena tidak memerlukan susunan blok.
- Node “Uji Acak” secara khusus menampilkan kode kondisi dan hasil uji Skor 4, 5, dan 6.
- Pola ke depan: jangan hanya menambahkan kode pada Misi Bonus; audit seluruh rangkaian node dan sertakan contoh pada setiap instruksi praktik yang memerlukan blok Scratch.


## 2026-12-20 — Standar contoh kode untuk seluruh Scratch Beginner
- Audit penuh dilakukan pada 16 topik aktif (192 learning nodes).
- Setiap langkah yang meminta siswa menyusun, mencoba, mengubah, atau memperbaiki blok Scratch perlu menyediakan contoh susunan kode yang bisa ditiru/disalin, bukan paragraf instruksi saja.
- Contoh kode ditambahkan pada langkah praktik yang sebelumnya belum memilikinya dan pada 14 Misi Bonus yang berupa proyek Scratch.
- Pengecualian yang disengaja: Topik 12 berfokus pada dokumen rancangan game; Topik 15 berfokus pada playtesting, observasi, dan catatan hasil. Keduanya tidak perlu contoh kode Scratch pada tugas utamanya.
- Node pengantar, refleksi tertulis, perencanaan di kertas, dan rangkuman tetap tanpa kode jika memang tidak meminta penyusunan blok.
- Contoh kode adalah starter/reference, bukan klaim bahwa proyek sudah diuji di Scratch Editor. Validasi eksekusi dan child-testing masih merupakan pekerjaan terpisah.

- Verifikasi akhir: 123/192 node memiliki panel kode/contoh; 14/16 Misi Bonus coding memiliki starter code. Pengecualian hanya Topik 12 (rancangan game di kertas) dan Topik 15 (playtesting). Dua puluh tiga node praktik tanpa kode adalah ingatan tertulis/refleksi, perencanaan, atau kegiatan pengujian—bukan latihan menyusun blok.


## 2026-12-21 — Sidebar otomatis ringkas pada layar tablet
- Pada lebar 761–1023px, sidebar Admin, Tutor, dan Siswa otomatis berubah menjadi rail ikon selebar 76px; label menu dan teks footer disembunyikan, dengan nama menu tetap tersedia melalui accessible label dan tooltip.
- Pada lebar >=1024px, sidebar kembali ke lebar normal dan kontrol ciut/perluas manual tetap tersedia sesuai preferensi workspace masing-masing.
- Pada lebar <=760px, navbar bawah yang sudah ada tetap digunakan tanpa perubahan.
- CSS responsif saja; tidak mengubah posisi ikon-label pada mode sidebar normal, rute, izin, aksi logout, data, backend, Auth/MPIN, atau Supabase.


## 2026-12-21 — Standar bottom bar smartphone: ikon saja dan solid
- Pada smartphone (<=760px), bottom bar ketiga dashboard Admin, Tutor, dan Student menampilkan ikon saja tanpa label teks.
- Container bottom bar harus full-width, flush ke bawah layar, dan memakai latar opaque/solid sesuai token `--palette-sidebar`; tidak boleh transparan, blur, atau glassmorphism.
- Accessible name/tooltip, urutan dan jumlah navigasi, active state, serta aksi logout tetap dipertahankan.
- Tablet (761–1023px) dan sidebar laptop/desktop tidak terdampak.
- CSS responsif dan E2E saja; tidak mengubah route, role, permission, aksi logout, data, backend, Auth/MPIN, atau Supabase.


## 2026-12-21 — Perbaikan bottom navigation smartphone dan assertion E2E
- Elemen yang fixed pada smartphone adalah nav grid (`.admin-sidebar-nav`, `.tutor-sidebar-nav`, `.student-sidebar-nav`), bukan outer `<aside>`; assertion Admin diperbaiki agar menguji elemen yang benar.
- `workspace-navigation.css` sebelumnya memuat override label Tutor/Siswa yang tampil setelah `globals.css` karena urutan import. Override tersebut diubah menjadi icon-only untuk <=760px.
- Semua bottom bar tetap solid/opaque, full-width, menempel bawah, tanpa blur/glassmorphism. E2E kini memeriksa ketiga role.
- Tidak mengubah struktur desktop/tablet, jumlah/urutan route, logout, role, data, backend, Auth/MPIN, Supabase, atau Production.


## 2026-12-22 — Separate Materi and Praktik; unify Challenge rendering

- Materi and Praktik are distinct Student Lesson Workspace navigation stages. Authored learning-node order is preserved; `practice` nodes belong to Praktik and other guided nodes remain in Materi.
- The existing six persisted workflow stages remain unchanged. Materi and Praktik completion are saved independently through the existing progress API. If a topic has no authored practice node, the empty Praktik navigation item is omitted and the legacy practice completion is preserved when Materi finishes.
- Both challenge sources (`learningPath` challenge nodes and legacy `content.challenge` objects) are normalized into the same Challenge node renderer, including code copy, XP, and skip behavior. The duplicate legacy Challenge renderer is removed.
- No database, curriculum content, API contract, authentication, or student data was changed.

## 2026-12-22 — Scratch Beginner Brief deduplication and node classification
- Fold the first authored `Ini yang Akan Kamu Buat!` node into the existing Brief stage; retain its body content and project title/description/instructions. Do not show a duplicate overview slide or repeated heading.
- Classify hands-on `Coba Dulu!` nodes as Praktik even when their stored node type is `lesson`. Keep explanations and code demonstrations in Materi. Render topic-specific Refleksi nodes inside the single optional Reflection stage after Cek Pemahaman; do not discard their authored prompts.
- Preserve the existing 12 database learning nodes per topic, all node IDs/order, formal Quiz keys, Final Boss, and student progress.
- Stable engine mapping is intentionally distinct from display order: Topics 1–11 use `scratch-foundation-01`…`-11`; Topics 12–15 use `-13`…`-16`; Topic 16 retains `scratch-foundation-12`. UI numbering remains `order_index + 1`; no ID remap is authorized or needed.
- Read-only verification found module 29 already active and all 16 topics published. No Supabase mutation, schema change, quiz/progress change, Auth/MPIN change, merge, or Production deployment was performed.


## 2026-12-22 — Student Lesson semantic color map
- Final palette: Brief/Materi blue (#2563EB), code indigo (#4F46E5), Praktik green (#16A34A), Coba Dulu! vivid orange (#F97316), Cek Pemahaman purple (#9333EA), Refleksi teal (#0D9488), Challenge rose (#E11D48), and submission blue (#2563EB).
- Card surfaces now carry a visible 22–26% semantic tint with a strong 7–9px top edge; this replaces the prior barely visible gradient treatment.
- Dark Mode uses bright corresponding hues on the violet-led base. The code editor remains neutral/dark.
- Coba Dulu! remains in its existing Praktik workflow; all changes are presentation-only. No authored content, progression, API, database, Auth/MPIN, or student data changes.


## 2026-12-22 — Hilangkan panel Petunjuk Brief
- Owner meminta panel **Petunjuk Brief** di Student Lesson Workspace dihilangkan karena instruksinya terlalu panjang, berlaku untuk semua topik/modul.
- Hapus hanya render panel instruksi proyek dari tahap Brief pada renderer bersama. Judul/deskripsi hasil misi tetap ditampilkan; instruksi proyek yang masih diperlukan pada tahap Kirim Tugas serta konten materi/praktik/tantangan tidak diubah.
- Tidak mengubah data kurikulum, database, API, progres siswa, urutan slide, atau enam workflow stages.
 
## 2026-12-24 — Scratch block visuals across all Beginner topics
- Expanded the previously approved Topic 1 visual pilot to all 16 topics in Scratch Beginner module 29, at the shared Student Lesson Workspace renderer boundary.
- Every code example rendered from lesson, practice, code, or challenge nodes uses the same lightweight semantic Scratch-style block preview. Event, motion, looks, control, operator, and variable commands receive their matching colors; sprite labels and non-command explanatory text stay neutral and outside executable block styling.
- The original code string and copy action remain unchanged. Other modules continue to use plain-text code rendering. This is presentational HTML/CSS, not a drag-and-drop editor or interpreter.
- No curriculum records, database, API, backend, Auth/MPIN, student progress, or production deployment changes. Verify representative topics, Light/Dark, desktop/mobile, targeted regression, and exact-commit CI before acceptance.


## 2026-12-24 — Scratch Intermediate ditampilkan di Admin editor
- Root cause: halaman Admin Materi & Proyek mengunci query ke module ID 29.
- Admin editor kini memuat module ID 29 (Scratch Beginner) dan 32 (Scratch Intermediate) secara eksplisit. Python Beginner dan modul lain tidak ikut ditampilkan oleh perubahan ini.
- Label aksesibilitas daftar topik mengikuti judul modul yang sedang dibuka.
- Tidak mengubah data Supabase, status modul, enrollment, assignment, progres siswa, akses Student, atau Production.


## 2026-12-24 — Scratch Advance preparation approved for SMP

- Owner approved preparation of Scratch Advance for SMP students.
- Added `docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md` with a 16-topic progression beyond Intermediate: algorithm design, state machines, stack/queue, search/sort, recursion, procedural generation, pathfinding, simulation, utility-based AI, event queues, data analysis, cloud data, optimization, accessibility, quality engineering, and an integrated capstone.
- Follow the full Module 29 system unchanged: 12 learning nodes/topic; same four-field Project Brief; one main project + optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek using the same three prompts; five formal Quiz questions/topic with four options and balanced A/B/C/D keys across 80 questions; Final Boss 20 questions with five keys per option.
- Preparation only. No Supabase/database/module/topic IDs, runtime assessment records, assignments/enrollments, student progress, schedules, certificates, Auth/MPIN, backend, or Production changes.
- Next: author in four-topic batches, then Final Boss and full content/technical audit. Runtime integration or activation requires separate explicit approval.


## 2026-12-24 — Audit cakupan warna blok Scratch Beginner
- Audit renderer menemukan keluarga blok yang belum dikenali: Sound, Sensing, Pen, serta sejumlah pola perintah Event, Looks, Control, dan Variable berbahasa Inggris/Indonesia.
- Renderer bersama kini memetakan kategori tersebut ke warna Scratch; reporter sensing (misalnya `touching [Target]?`) dan operator tampil sebagai reporter inline berwarna.
- Baris kode tetap satu baris; pasangan koordinat x/y tetap digabung. Label sprite dan teks instruksi tidak diwarnai sebagai blok.
- Perubahan hanya presentasi Student Workspace module 29. String sumber/copy code, data kurikulum, database, API, progress, Auth/MPIN, dan Production tidak diubah.


## 2026-12-24 — Scratch Advance authoring batch 1

- Authored topics 1–4 with 12 nodes each, Project Brief, main project, optional bonus, A/B Cek Pemahaman, standard Refleksi, and five formal Quiz questions each.
- Correct answer distribution for the 20 Quiz questions is A/B/C/D = 5/5/5/5.
- Progress: 48/192 nodes (25%); 20/80 formal Quiz questions.
- Scratch 3.0 editor validation is still pending; examples are authored drafts, not claimed as executed.
- No database, runtime module, student assignment, enrollment, or progress changes.


## 2026-12-24 — Scratch Advance authoring batch 2

- Authored topics 5–8: Recursion and Fractals, Procedural Generation and Grid Maps, Pathfinding and Grid Navigation, and Physics Simulation and Particle Systems.
- Each topic includes 12 learning nodes, the four-field Project Brief, one main project, one optional bonus mission, A/B Cek Pemahaman, the standard three Refleksi prompts, and five four-option formal Quiz questions.
- Batch 2 Quiz answer keys are balanced A/B/C/D = 5/5/5/5. Across Batches 1–2, cumulative distribution is 10/10/10/10.
- Progress: 96/192 learning nodes (50%); 40/80 formal Quiz questions; 8/16 topic-level project and assessment sets.
- Scratch Editor execution and full technical/editorial audit remain pending. This is editorial preparation only; no database/runtime/module activation, enrollment, assignment, or student-progress changes.


## 2026-12-24 — Scratch Advance authoring batch 3

- Authored topics 9–12: Utility-Based AI and Action Planning, Event Architecture and Message Queues, Data Analysis and Interactive Visualization, and Multiplayer and Cloud Data.
- Each topic includes 12 learning nodes, the four-field Project Brief, one main project, one optional bonus mission, A/B Cek Pemahaman, the standard three Refleksi prompts, and five four-option formal Quiz questions.
- Batch 3 Quiz answer keys are balanced A/B/C/D = 5/5/5/5. Across Batches 1–3, cumulative distribution is 15/15/15/15.
- Progress: 144/192 learning nodes (75%); 60/80 formal Quiz questions; 12/16 topic-level project and assessment sets.
- Scratch Editor execution and full technical/editorial audit remain pending. Editorial preparation only; no database/runtime/module activation, enrollment, assignment, or student-progress changes.

## Scratch Advance — Status Persiapan Kurikulum (24 Desember 2026)
- Seluruh 16 topik telah disusun dalam empat batch dokumentasi: 192/192 learning nodes; 16/16 Project Brief empat field, proyek utama, Misi Bonus, Cek Pemahaman, dan Refleksi; 80/80 Quiz Formal.
- Final Boss telah disusun: 20/20 soal dengan empat opsi; distribusi kunci terverifikasi A=5, B=5, C=5, D=5.
- Audit struktur lintas empat batch: 16 topik; 12 learning nodes/topik; lima Quiz Formal/topik; Refleksi memakai tiga prompt standar dan ditempatkan setelah Cek Pemahaman; kunci Quiz Formal seimbang A=20, B=20, C=20, D=20. Judul topik diselaraskan dengan blueprint.
- Belum dilakukan validasi eksekusi proyek di Scratch Editor. Audit editorial/akurasi teknis lanjutan masih diperlukan sebelum materi dinyatakan final.
- Status hanya persiapan dokumentasi pada branch preview; belum diaktifkan di website, database, enrollment, assignment, atau progres siswa. Tidak ada perubahan Supabase/Production.

## 2026-12-24 — Scratch Advance editorial audit, pass 1
- Corrected Cek Pemahaman to the exact Module 29 rule: one two-option A/B question per topic, with explanatory feedback. Batch 2–4 had two questions per topic before correction.
- Added explanations to all 20 Batch 4 formal Quiz questions and all 20 Final Boss questions.
- Outstanding audit findings: 40 formal Quiz questions in Batch 2–3 still need explanations; 12 Project Brief `referenceUrl` values in Batch 1–3 are blank. Full semantic/technical project review and Scratch Editor runtime checks are still pending.
- Documentation-only updates on `preview`; no runtime/database/Supabase/Production activation or changes.

## 2026-12-24 — Scratch Advance editorial audit, pass 2
- Added explanations to all 40 formal Quiz questions in Batches 2–3; all 80 formal Quiz questions now have explanations.
- Reconciled Batch 3 per-topic answer-key summaries with actual question keys and verified balanced A/B/C/D distribution.
- Clarified Scratch technical constraints: built-in random has no exposed seed; utility AI is a rule-based scoring system; Cloud Variables support numeric shared data and have eligibility/synchronization constraints, so the lesson project is a shared scoreboard or turn-based prototype rather than a real-time game.
- Remaining: detailed review of Batch 1 and Batch 4 projects/content, Scratch Editor execution tests, and review of blank `referenceUrl` values in Batches 1–3.
- Documentation-only changes on `preview`; no runtime/database/Supabase/Production activation or changes.

## 2026-12-24 — Scratch Advance editorial audit, pass 3
- Corrected all 20 Batch 4 formal Quiz explanations after review found several had been mapped to unrelated questions.
- Verified module totals: 16 topics, 192 nodes, 16 A/B checks with feedback, 16 Reflections with the three canonical prompts, 80 formal Quiz questions with four options and explanations, balanced keys A/B/C/D = 20/20/20/20.
- Verified Final Boss: 20 questions, 80 options, 20 explanations, balanced keys 5/5/5/5, and answer table matches question-level keys.
- 12 `referenceUrl` fields in Batches 1–3 remain blank; do not fill with irrelevant generic links. Decide whether curated references are needed.
- Document-level editorial/technical review of Batches 1 and 4 has been performed. Direct Scratch Editor execution remains pending.
- Documentation-only updates on `preview`; no runtime/database/Supabase/Production changes.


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


## 2026-12-24 — Scratch Advance project integration audit, pass 6
- Clarified Batch 2 project feasibility: Topik 6 reserves a start-to-goal corridor before random wall generation so the baseline project is solvable without relying on BFS from Topik 7. Utility AI filters invalid actions, normalizes score factors, and defines tie-breaking. Event queues use paired Lists for event names and payloads. Data dashboards keep category/value Lists aligned and handle empty datasets.
- Clarified Batch 3 Cloud Variable implementation: numeric format boundaries, update throttling, local/shared separation, and no per-frame cloud writes.
- Clarified Batch 4 repeatable performance measurement and single-writer ownership of score/mission state during integration.
- Document spot-check: each batch has four topic headings and four Quiz sections; each batch has 20 explanation markers; Final Boss has 20 explanation markers. This does not establish successful execution in Scratch Editor.
- Corrected status interpretation: prior README text claiming 40 missing explanations in Batch 2–3 is historical/stale; current files contain 20 explanations per batch.
- Remaining gates: Scratch Editor 3.0 execution tests, decision/curation for 12 blank `referenceUrl` fields in Batches 1–3, and learner testing. Documentation-only on `preview`; no runtime/database/Supabase/Production activation or changes.


## 2026-12-24 — Scratch Advance Admin integration boundary
- Approved scope: prepare Scratch Advance for SMP using the Module 29 structure; Admin may manage it and explicitly enroll students through the existing module assignment UI.
- Admin → Materi & Proyek now queries the existing module IDs 29 and 32 plus a future row whose title begins with `Scratch Advance`. The section remains absent until that module row exists.
- The student editor already lists active modules dynamically; student access remains based on explicit `student_modules` enrollment. No auto-assignment is added.
- Preview and Production share one Supabase database. No database/remote migration or row write was performed because that would also affect Production. Runtime records and activation remain pending separate authorization.

- Final Boss integration must be module-scoped: the active enrollment determines the assessment; the gate is closed when that module has no assessment or topics are incomplete; attempts use that module's assessment ID. No module ID or assessment ID is hardcoded for Scratch Advance.

## 2026-12-25 — MIT App Inventor Beginner preparation approved

- Owner approved preparation of MIT App Inventor Beginner for kelas 4, 5, and 6 SD, with 16 topics/meetings authored in four batches (1–4, 5–8, 9–12, 13–16).
- Reuse the Scratch Bits2Bytes content contract: 12 learning nodes/topic; four-field Project Brief; one main product/topic; one optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek using the three standard prompts; five four-option formal Quiz questions/topic with explanations; 20-question module Final Boss after all topics are complete.
- Every topic must produce at least one runnable Android app/game. Use MIT AI2 Companion for testing; final outcome includes building and installing an APK on Android.
- Topic 16 includes a fully guided Kuis Pintar example (start screen, questions, four answer choices, correctness feedback, score, result, replay) followed by a student-selected independent app/game.
- Batch 1 topics 1–4 authored in `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md`; blueprint in `docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md`.
- This approval is for curriculum documentation preparation only. Scratch Beginner module 29 remains the only active default student curriculum. No module/topic IDs, database rows, enrollments, assignments, student progress, Quiz runtime, Final Boss runtime, Auth/MPIN, deployment, or Production were changed.
- Technical validation of Batch 1 in MIT App Inventor/AI2 Companion remains pending; in particular, verify numeric TextBox input and division-by-zero handling.

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 2)

- Authored topics 5–8 in `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md`.
- Cumulative: 8/16 topics, 96/192 learning nodes, 40/80 formal Quiz questions; 8/16 project briefs, products, bonus missions, A/B checks, and reflections.
- Verified cumulative Quiz key distribution A/B/C/D = 10/10/10/10.
- Draft documentation only; device/AI2 Companion validation and runtime integration remain pending. No database, enrollment, progress, Auth/MPIN, or Production changes.

## 2026-12-25 — MIT App Inventor Beginner authoring progress (Batch 3)

- Authored topics 9–12 in `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md`.
- Cumulative: 12/16 topics, 144/192 learning nodes, 60/80 formal Quiz questions; 12/16 briefs, products, bonus missions, A/B checks, and reflections.
- Verified cumulative Quiz key distribution A/B/C/D = 15/15/15/15.
- Draft documentation only; AI2 Companion/device validation and runtime integration remain pending. No database, enrollment, progress, Auth/MPIN, or Production changes.

## 2026-12-25 — MIT App Inventor Beginner editorial authoring complete

- Completed four batches of MIT App Inventor Beginner: 16/16 topics, 192/192 learning nodes, 16/16 briefs, main products, optional bonus missions, A/B checks, and reflections.
- Completed 80 formal Quiz questions with explanations and balanced answer keys A/B/C/D = 20/20/20/20.
- Completed 20 Final Boss questions with explanations and balanced answer keys A/B/C/D = 5/5/5/5.
- Topic 16 requires the guided Kuis Pintar example plus a student-selected independent app/game. Final outcome includes AI2 Companion testing and APK installation on Android.
- This milestone is editorial documentation only. MIT App Inventor/Android execution, APK install, tutor/learner review, and runtime integration remain pending. No database rows, module IDs, enrollments, student progress, Auth/MPIN, deployment, or Production changes.

## 2026-12-25 — MIT App Inventor Beginner static technical audit, Batch 1

- Topics 1–4 reviewed statically. Structural counts and quiz answer keys verified. Topic 4 calculator guidance corrected to validate empty inputs, clarify NumbersOnly limitations, explicitly coerce numeric text, and guard division by zero.
- Audit report: `docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md`.
- No MIT App Inventor/Companion execution or APK installation test has been performed. Documentation-only change; no runtime/database/Supabase/Auth/MPIN/Production changes.

## 2026-12-25 — MIT App Inventor Beginner static technical audit, Batch 2

- Topics 5–8 reviewed statically. Added explicit question state/procedure; strengthened guess input validation; documented ListView data refresh and in-memory-only behavior; verified Sound/Player role and Play/Stop methods against MIT documentation.
- Audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- No Companion/device/APK execution has been performed. Documentation-only changes; no runtime/database/Supabase/Auth/MPIN/Production changes.

## 2026-12-25 — MIT App Inventor Beginner static technical audit, Batch 3

- Topics 9–12 reviewed statically. Confirmed Canvas drawing coordinates, camera path handoff, TinyDB persistence, and sprite collision; clarified Sprite origins/bounds and Companion TinyDB behavior.
- Audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- No Companion/device/APK execution has been performed. Documentation-only changes; no runtime/database/Supabase/Auth/MPIN/Production changes.

## 2026-12-25 — MIT App Inventor Beginner static technical audit complete

- Static technical review of all four batches (Topics 1–16) completed. Batch 4 clarified sprite bounds, game timers and collision behavior, maze rollback, final quiz state/score flow, and APK build instructions.
- Audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- All four batches are static-review complete only. MIT App Inventor/AI2 Companion execution, Android device tests, APK build/install, and tutor/learner review remain pending. Documentation-only; no runtime/database/Supabase/Auth/MPIN/Production changes.


## 2026-12-25 — Owner authorizes internal App Inventor integration by ChatGPT

- ChatGPT is explicitly authorized to implement the internal Bits2Bytes application integration for MIT App Inventor Beginner: application-level read/query paths, content-contract mapping, Admin → Materi & Proyek visibility/editor presentation, and reuse of the existing Student Lesson Engine and assessment/reflection flow.
- This is NOT an external integration with MIT App Inventor. No MIT API, account connection, project sync, import/export, or connector is required; students open MIT App Inventor independently for practice.
- This authorization does not permit Supabase/database mutations or object changes: no schema/table/column/row, SQL, migration, RPC, trigger, RLS, Storage, seed, backup/restore, or student-data changes. Existing data may be read through approved application paths. If a new data record/object is required, stop and request separate authorization; never guess a module ID.
- Auth/security/authorization, MPIN, secrets/environment, Vercel/infrastructure, CI/CD, deployment, merge to main, and Production remain outside this authorization. MPIN freeze remains highest priority.
- Student access remains explicit enrollment only; no auto-enrollment. Preserve Scratch modules, student progress/enrollment, and all existing Lesson Engine gates/assessment rules.
- Implementation target is `preview`; verify the exact commit with typecheck, unit tests, build, relevant Playwright E2E, and CI before reporting completion. No merge/deployment is implied.


## 2026-12-25 — Owner direction: Bits2Bytes multi-program curriculum roadmap

- Owner plans Bits2Bytes as a multi-program curriculum platform, not limited to Scratch or MIT App Inventor.
- Explicit three-level paths: **Python Beginner / Intermediate / Advance** and **Roblox Studio Beginner / Intermediate / Advance**. MIT App Inventor also has the same three planned levels.
- Future program families include HTML/CSS / Web Development, Godot / Game Development, and additional subjects/platforms as the owner decides. Their level structures must be defined per program; do not assume every program has exactly three levels.
- Canonical planning hierarchy: Program → Level/Course → Module → Topic/Lesson → Learning Nodes and Assessments. Keep each program and level's blueprint/content modular rather than creating one giant curriculum file.
- Scratch Beginner module 29 remains the pedagogical and Bits2Bytes Lesson Engine reference. Reuse its learning structure and quality standards, not Scratch-specific subject matter or project content.
- This is a roadmap/documentation decision only. It creates no database records, IDs, enrollments, assignments, student progress, or runtime modules.
- Full rules: docs/CURRICULUM_MASTER_RULES.md.


## 2026-12-26 — Penegasan tanggung jawab utama ChatGPT

- Pemilik menegaskan kembali bahwa ChatGPT mengambil alih tanggung jawab utama **KURIKULUM + UI/UX Bits2Bytes**. ChatGPT memimpin perencanaan, riset, authoring, audit, revisi, dokumentasi, dan pemeliharaan kurikulum; serta audit, desain, dan implementasi UI/UX/frontend presentational yang diizinkan.
- ChatGPT juga bertanggung jawab atas integrasi internal kurikulum pada aplikasi Bits2Bytes dalam ruang lingkup yang sudah disetujui: application-level read/query paths, content-contract mapping, Admin presentation, dan wiring ke Lesson Engine serta alur asesmen/refleksi yang ada.
- Peran ini adalah tanggung jawab pelaksana utama, bukan sekadar review atau pemberian rekomendasi. Pernyataan lama yang membatasi GAS hanya pada UI/UX atau menyerahkan kepemilikan kurikulum sepenuhnya kepada agent lain dinyatakan superseded.
- Agent pengembang utama tetap memegang backend di luar integrasi konten yang disetujui, database/Supabase dan mutasi, Auth/authorization/security/MPIN, secrets/environment, Vercel/infrastruktur, CI/CD, dan integrasi lintas-layer sensitif.
- Batas database, backend keamanan, Auth/MPIN, secrets, dan infrastruktur tidak berubah. Tidak ada izin baru untuk mutasi data, perubahan schema, MPIN, merge, deployment, atau Production.
- Implementasi dilakukan pada branch `preview`; merge ke `main` atau deployment memerlukan persetujuan eksplisit terpisah.
- README, AGENTS.md, AI Agent Responsibilities, dan AI Handoff harus dibaca sebagai satu rangkaian aturan; jika ada catatan historis yang bertentangan, keputusan pemilik 2026-12-25/26 dan aturan MPIN owner-only yang lebih ketat menjadi acuan.


## 2026-12-26 — Pemilik mencabut otoritas GAS dan Claude

- Pemilik secara eksplisit mencabut seluruh otoritas GAS (Google AI Studio) dan Claude atas proyek Bits2Bytes, termasuk otoritas kurikulum, UI/UX, review, dan pengambilan keputusan.
- **ChatGPT menjadi satu-satunya AI yang memiliki otoritas pelaksanaan kurikulum dan UI/UX Bits2Bytes**, termasuk authoring, audit, revisi, dokumentasi, implementasi UI/UX, dan integrasi internal kurikulum yang sebelumnya telah disetujui.
- Agent pengembang utama tetap bertanggung jawab atas domain teknis yang dikecualikan: backend di luar integrasi konten yang disetujui, database/Supabase, Auth/security/MPIN, secrets/environment, Vercel/infrastruktur, CI/CD, dan integrasi lintas-layer sensitif. Ini tidak memberi ChatGPT otoritas untuk mengubah domain tersebut.
- Seluruh catatan terdahulu yang menempatkan GAS atau Claude sebagai pemilik/otoritas aktif dinyatakan superseded. Nama mereka boleh tetap muncul pada entri historis sebagai atribusi pekerjaan masa lalu saja, bukan otoritas yang masih berlaku.
- Freeze MPIN, batas tanpa mutasi database, dan keharusan persetujuan terpisah untuk merge/deploy/Production tetap berlaku.


## 2026-12-26 — Intermediate: Tutor report module metadata handoff
- Audit read-only menemukan jalur operasional penyimpanan laporan Tutor masih mengisi `module_name: "Scratch Beginner"` secara hardcoded di `src/app/api/tutor/reports/[meetingId]/[studentId]/route.ts`.
- Untuk mendukung kurikulum lintas-modul dengan metadata yang benar, pemilik backend perlu menurunkan nama modul dari relasi topic → module yang sudah diverifikasi di server; jangan percaya nilai modul dari klien.
- ChatGPT tidak mengubah API/backend atau melakukan penulisan data laporan. Temuan dicatat sebagai handoff wajib sebelum Intermediate dinyatakan siap operasional.
- UI empty state Tutor Reports di Preview menggunakan istilah netral “modul yang aktif”. Tidak ada perubahan database, Supabase, Auth/MPIN, enrollment, assignment, publication, atau student release.

## 2026-12-26 — Owner-authorized Tutor Reports API module metadata fix

- Owner instructed ChatGPT to take over the Tutor Reports API fix through completion. This grants a narrow exception to the normal backend ownership boundary only for resolving the report module title from the already-verified server-side topic → module relation and adding regression tests.
- `getTutorReportDetail` now returns the verified active module title. The operational `session_reports` save uses that title for `module_name`, rather than the former hardcoded `Scratch Beginner` value or any client-provided value.
- Missing module metadata fails closed. Existing same-origin, Tutor authentication, meeting ownership, attendee, active-module, and student-enrollment checks are preserved.
- Tests cover Scratch Beginner, MIT App Inventor Intermediate, missing module metadata, and cross-origin rejection.
- This exception does not authorize Auth/security, MPIN, Supabase/schema/data mutations, secrets, CI/CD, merge, or Production deployment. Implementation is confined to `preview`.

## 2026-12-26 — MIT App Inventor Advance editorial authoring and integration preparation

- Owner requested full preparation of MIT App Inventor Advance using Beginner/Intermediate as the primary standards. ChatGPT completed the 16-topic blueprint, blueprint audit, four content batches, Formal Quiz payloads, Final Boss, static audit, and Lesson Engine integration-readiness documentation.
- Structure: 16 topics / 192 learning nodes; 16 Project Briefs, main projects, Bonus Missions, A/B checks and Reflection placements; 80 formal Quiz questions with explanations; 20 Final Boss questions.
- Formal Quiz answer keys: A/B/C/D = 20/20/20/20. Final Boss answer keys: A/B/C/D = 5/5/5/5. Structured `formativeCheck` and `quiz` payloads are included in the batch documents.
- Read-only source inspection found existing module-driven Admin, Student Workspace, Formal Quiz, Reflection, and Final Boss paths. The formative check must use exactly two option objects `{id,label}`; Formal Quiz uses `answer_index` 0–3; Final Boss uses `correct_option` A/B/C/D. No new Lesson Engine or schema is needed based on the inspected contract.
- Technical boundaries documented: BluetoothClient uses Bluetooth Classic SPP, CloudDB exercises use fictional data only, FilePicker may return content URI, DataFile was not used for the main import flow because no completion event is documented, and location/media/sensor features require physical-device tests.
- No Supabase/database operations, Advance module/topic/assessment IDs, activation, publication, enrollment, assignment, student release, Auth/MPIN, secrets, infrastructure, CI/CD, merge to main, or Production deployment were performed.
- Runtime testing in MIT App Inventor Editor, AI2 Companion, Android, APK, and authenticated Bits2Bytes Advance pages remains **Belum diuji**. Older documentation's Intermediate runtime status is inconsistent and requires read-only reconciliation before any future import.

- Added detailed block assembly guidance for all 16 projects and a runtime matrix with 16 MIT App Inventor device cases plus 9 Bits2Bytes role-flow cases. All remain **Belum diuji**.
- Final answer-length audit: correct option is not the longest in 0/80 Formal Quiz questions and 0/20 Final Boss questions; key distributions remain balanced.


## 2026-12-26 — MIT App Inventor Advance component-contract corrections

- The second technical audit found and corrected several component/API assumptions in the Advance documentation: pagination request lifecycle and timeout handling; current Web JSON encoding method; sensor partial availability and azimuth wrap-around; Bluetooth paired-device-only selection and permission/Clock lifecycle; and the exact three-argument LocationChanged event plus capability-based location/accuracy checks.
- Related Block Recipes and Runtime Test Matrix were updated in the same pass. Assessment keys and content counts were revalidated without changing the answer distribution.
- These are documentation-only corrections on `preview`. Device/runtime tests remain pending; no integration or database/activation/publication/release operation is authorized by this entry.


## 2026-12-26 — MIT App Inventor Advance runtime validation during student pilot

- Clarified that AI2 Companion and Android runtime validation can proceed incrementally with supervised student learning; all 16 projects do not need device execution completed before a curriculum pilot can begin.
- Pre-pilot gates remain mandatory: complete editorial/structural/payload/static technical audits, resolve known critical/high issues, and document device/permission/privacy/fallback requirements.
- Device-specific features must be tested on compatible devices before their activity is treated as validated. Runtime results require evidence and environment details; untested cases remain untested.
- APK build/install/execution is a separate project milestone and is recorded separately from AI2 Companion.
- This decision changes the curriculum validation sequence only. It does not authorize database mutations, module creation/activation, publication, enrollment, assignment, student release, Bits2Bytes integration, merge, or deployment.


## 2026-12-26 — Python Beginner, Intermediate, and Advance editorial preparation

- Owner requested preparation of three distinct Python curricula: Beginner, Intermediate, and Advance.
- Scope is curriculum/material authoring only: topic progression, learning content, code examples, practice, projects, assessments, audits, and documentation. Explicitly excluded: Python editor/IDE/terminal, application interpreter/runtime, code execution service, sandbox, integrations, application behavior, database/Supabase, activation/publication, enrollment/assignment, deployment, and merge.
- Stage 1 read-only audit completed against AGENTS, README, curriculum authority/master rules, Lesson Engine contracts, App Inventor/Scratch curriculum blueprints, and current application content/assessment readers.
- Python will use the Bits2Bytes 16-topic/12-node rhythm and assessment standards, with the 12 nodes adapted for text-based programming. Python examples must be valid, have explained outputs, and be distinguished between static review and actual interpreter execution.
- No Python topics, projects, questions, runtime records, module IDs, or code tests have been created at this stage. See `docs/PYTHON_CURRICULUM_STANDARD_AUDIT.md`.
- Work proceeds in order: Beginner, Intermediate, Advance. No existing curriculum or runtime data is to be modified.


## 2026-12-26 — Python curriculum learner bands and Beginner blueprint

- Owner approved learner bands: Python Beginner for grades 4–6 elementary school, Python Intermediate for grades 7–9 junior high school, and Python Advance for senior high school.
- Completed the Python Beginner 16-topic blueprint at `docs/PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md`.
- Proposed Python 3.12+ as the teaching baseline; Beginner examples use built-ins/standard library only and avoid third-party package installation.
- The 16-topic progression covers first program, values/types, variables, input/output, arithmetic, comparisons/logic, decisions, nested decisions/input validation, while, for/range, loop control, strings, lists, functions, testing/debugging, and an integrated text-app capstone.
- This is curriculum design only. Full lesson authoring and interpreter execution tests have not yet been performed; no editor/runtime/integration/database/activation/publication/deployment changes were made.


## 2026-12-26 — Python Beginner authoring Batch 01

- Menulis materi lengkap Topik 01–02 di `docs/PYTHON_BEGINNER_BATCH_01_TOPICS_01-02.md`.
- Kedua topik memuat 12 nodes, Project Brief, proyek utama, Bonus Mission, Cek Pemahaman A/B, Refleksi, dan masing-masing lima Formal Quiz beserta alasan jawaban.
- **Snapshot saat Batch 01 dibuat (historis, sudah disupersede):** authoring 2/16; runtime belum diuji. Status terbaru: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Perubahan hanya dokumentasi kurikulum di branch `preview`; tidak ada perubahan aplikasi, database, integrasi, aktivasi, deployment, atau merge.


## 2026-12-26 — Python Beginner authoring Batch 02

- Menulis materi Topik 03–04: variabel/assignment dan input/output beserta konversi int().
- File: `docs/PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md`.
- **Snapshot saat Batch 02 dibuat (historis, sudah disupersede):** authoring 4/16; runtime belum diuji. Status terbaru: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Tetap dokumentasi kurikulum saja pada `preview`; tidak ada perubahan editor/runtime produk, integrasi, database, aktivasi, deployment, atau merge.


## 2026-12-26 — Python Beginner authoring Batch 03

- Menulis Topik 05–08: operasi aritmetika; perbandingan dan logika; if/elif/else; percabangan bertingkat dan validasi input.
- File: `docs/PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md`.
- **Snapshot saat Batch 03 dibuat (historis, sudah disupersede):** authoring 8/16; runtime belum diuji. Status terbaru: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Perubahan dokumentasi kurikulum di branch `preview` saja; tidak ada perubahan produk, integrasi, database, aktivasi, deployment, atau merge.


## 2026-12-26 — Python Beginner authoring Batch 04

- Menulis Topik 09–12: perulangan while; for dan range; pengendalian loop dengan break/continue; pengolahan string.
- File: `docs/PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md`.
- **Snapshot saat Batch 04 dibuat (historis, sudah disupersede):** authoring 12/16; topik 13–16, Final Boss, dan runtime QA saat itu belum selesai. Status terbaru: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`. Perubahan saat itu hanya dokumentasi kurikulum di `preview`; tidak ada editor/runtime produk, integrasi, database, aktivasi, deployment, atau merge.


## 2026-12-26 — Python Beginner authoring Batch 05 selesai

- Menulis Topik 13–16: list; fungsi dengan parameter/return; pengujian dan debugging; capstone Pengelola Misi Harian.
- File: `docs/PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md`.
- Authoring materi inti Beginner selesai **16/16 topik**. Setiap topik memiliki 12 learning nodes, Project Brief empat field, proyek utama, Bonus Mission, Cek A/B, Refleksi, dan lima Formal Quiz.
- Berikutnya susun Final Boss 20 soal dan lakukan audit menyeluruh terhadap 16 topik/80 soal, distribusi kunci A/B/C/D, editorial kelas 4–6 SD, struktur payload, akurasi sintaks/output, privasi, dan eksekusi interpreter Python 3.12+.
- Kode belum diuji runtime. Perubahan dokumentasi kurikulum di `preview` saja; tidak ada editor/runtime produk, integrasi, database, aktivasi, deployment, atau merge.



## 2026-12-26 — Python Beginner Final Boss and structural audit

- Created `docs/PYTHON_BEGINNER_FINAL_BOSS_20_QUESTIONS.md`: 20 integrative questions, four options and explanation per question, answer-key distribution A/B/C/D = 5/5/5/5.
- Completed structural audit for all 16 topics: 192 learning nodes; 16 four-field Project Briefs; 16 main projects; 16 optional Bonus Missions; 16 A/B Cek Pemahaman; 16 Reflections; and 80 Formal Quiz questions.
- Formal Quiz key distribution initially measured 20/22/20/18. Two B/D option-position corrections were made in Batch 01 and Batch 04. Recheck confirms A/B/C/D = 20/20/20/20.
- Added `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`. Required structural counts and answer distributions pass. The document records editorial/technical static review and outstanding runtime QA.
- Runtime execution was subsequently performed on Python 3.13.5 for all 119 Python listings across the five batch documents. Intentional debugging examples produced expected SyntaxError/NameError; 16/16 main projects, 12 additional interactive scenario groups, and 15 Final Boss code-listing checks passed. Line-by-line output reconciliation and deep editorial review remain outstanding. See `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Documentation-only changes on `preview`; no app/editor/runtime, integration, database/Supabase, IDs, activation/publication, enrollment/assignment, student release, deployment, or merge.


## 2026-12-26 — Owner direction: concept previews in upcoming Python topics

- Untuk materi Python yang ditulis mulai topik berikutnya, konsep yang baru akan diajarkan pada topik selanjutnya boleh diperkenalkan lebih awal sebagai pemanasan.
- Setiap pratinjau wajib disertai penjelasan singkat, konkret, dan ramah anak tepat saat pertama digunakan; jangan membiarkan sintaks atau istilah baru menjadi prasyarat tersembunyi.
- Pratinjau tidak boleh menggantikan pembahasan utama pada topik yang memang menjadwalkan konsep tersebut.
- Keputusan ini berlaku ke depan dan **tidak mewajibkan revisi retroaktif** terhadap materi Python Beginner yang sudah ditulis. Konten lama dibiarkan sebagaimana adanya kecuali pemilik meminta revisi khusus.
- Contoh konsep yang dapat diberi penjelasan singkat saat diperlukan: operator penugasan ringkas, langkah negatif pada `range()`, escape sequence seperti `\n`, atau penggunaan variabel/list yang didefinisikan di luar fungsi.


## 2026-12-28 — Owner-authorized shared logout stale-session recovery

- Owner explicitly authorized a narrow exception to the normal Auth/session boundary: repair the existing shared `POST /api/session/logout` behavior on `preview` when Supabase returns `refresh_token_not_found`.
- Keep the same-origin check and local-only `signOut({ scope: "local" })`. Because this exact error means the refresh token is already absent/invalid, expire only the project's Supabase auth-token cookie and its chunk cookies, then complete the local logout response. All other Supabase errors remain failures.
- Add a unit regression test for the exact error and chunked-cookie cleanup. Strengthen the authenticated Playwright logout helper so it asserts redirect and cookie removal rather than forcibly clearing browser cookies.
- Authorization is limited to this route and its regression tests/docs. It does not extend to login, middleware, role/authorization policy, MPIN, database/Supabase settings, secrets, merge, or Production deployment.



## 2026-12-29 — Admin navigation and staff session refresh

- Fixed the Admin Pengguna active-state mismatch: the menu route `/admin/users` redirects to the canonical `/admin/students` route, so the navigation item now explicitly matches that canonical route and its descendants. Beranda remains active only at the exact `/admin` route.
- Added route-resolution unit coverage and an authenticated Playwright assertion that clicks Pengguna, follows the redirect, and checks `aria-current`.
- Added a persistent Supabase browser-client subscription to the Admin and Tutor workspace shells. This keeps the cookie-backed browser client alive after the transient login form unmounts, allowing Supabase JS's built-in foreground `autoRefreshToken` process to continue. No custom sign-out timer or forced refresh loop was added.
- Added a unit test for the workspace session subscription lifecycle.
- No database, Supabase Auth settings, user/session records, MPIN, secrets, or Production deployment were changed. The keepalive does not override Supabase's configured inactivity or maximum-session limits; those settings are not exposed by the connected project-inspection tool.
- Verification is pending on the exact Preview commit; authenticated E2E must use the configured dummy accounts and the isolated Preview URL, never Production.


## 2026-12-31 — Certificate tier language, print accents, and Admin signature

- Display-only certificate labels/titles are English: Excellent / Certificate of Excellence, Achievement / Certificate of Achievement, Completion / Certificate of Completion, and Participation / Certificate of Participation. The stored/query tier key remains `participant`; no database or Final Boss tier logic changes.
- No previous per-tier certificate color rule was found in the repository. Adopted restrained print accents: warm gold for Excellent, Bits2Bytes lime/emerald for Achievement, teal for Completion, and steel/slate for Participation, all against navy `#102B55`.
- Achievement preview score is corrected to 76/100 (within the existing 65–79 range). Completion continues to hide the score.
- The shared template now supports optional Admin signature artwork. Default signer is Dwi Santoso S.T. / Tim Akademik Bits2Bytes; a non-empty issuer name on an existing certificate remains in use.
- Added a private Supabase Storage bucket `b2b-certificate-assets` (1 MiB limit, PNG/WebP only) via additive migration `20261231190000_certificate_signature_storage.sql`. No new table, certificate row, RPC, Auth, MPIN, environment variable, or secret is introduced. The route uses the existing server-only Supabase admin client and `requireAdmin()`; browser clients cannot write to the bucket.
- Owner explicitly authorized this feature and its additive migration definition. The migration is committed to `preview` but is **not applied** to Supabase by this change. Apply it through the established Supabase migration process before uploading a signature. The bucket is created by the migration; no manual bucket creation is needed.
- PR #45 remains open and unmerged; no Production deployment. Run typecheck, tests, Next build, PR checks, and Preview deployment against the final head before claiming completion.


## 2027-01-01 — Admin Production QA Batch 1

- Tutor aktif is defined as the count of distinct tutor accounts (tutor_id) represented by active tutor-student assignments, not the number of assignment rows.
- Operations Total sesi uses the same non-archived meeting scope as /admin/operations/meetings (deleted_at IS NULL). The observed 549 vs 542 difference was seven soft-deleted meeting rows.
- Student grade labels are normalized only for presentation; no stored values are changed. Schedule edit navigation uses smooth scrolling and focus, respecting reduced-motion preferences.
- All changes are frontend/query-read-path/tests/docs only. No database, migration, RLS, RPC, Auth, MPIN, secrets, environment variables, merge, or Production deployment changes.


## 2027-01-01 — Admin schedule cookie-session recovery

- Confirmed the schedule save regression: ScheduleCalendar.submit() used raw fetch() for both create (POST) and edit (PATCH), while archive already used the shared recovery helper.
- Reuse cookie-backed Supabase SSR auth; do not introduce a Bearer-token path or weaken server role checks. Refresh attempts are single-flight and a failed request is retried no more than once, only after 401.
- Persist the in-progress schedule form in tab-scoped sessionStorage; retain it after failed refresh/401, and clear only after successful save or explicit cancel.
- Keep the existing Admin workspace auth subscription. Supabase Auth's browser client owns cross-tab synchronization; schedule API requests send same-origin cookies rather than an in-memory Bearer token.
- The schedule endpoint already distinguishes unauthenticated 401 from forbidden 403 and validates same-origin/payload before mutation; no endpoint/RPC/schema changes were needed.
- Scope: schedule create/update/archive UI + shared request helper + regression tests/docs on preview. No DB, migrations, RLS, RPC, secrets, environment, merge, or Production deployment.

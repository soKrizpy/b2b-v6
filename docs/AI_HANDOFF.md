# 2026-12-15 — AI agent responsibility boundary (current and mandatory)

- GAS (Google AI Studio) is authorized for **UI/UX only**: visual audit, layout, responsive behavior, styling, presentation components, accessibility, and UI-focused tests.
- GAS must not modify/configure Supabase/database/schema/data/migrations, backend/API/server actions/middleware/data access, Auth/MPIN/session/tokens/security, environment variables/secrets, Vercel/infrastructure/CI secrets, deployment, merge, or Git synchronization.
- The primary development agent owns system, backend, integration, authentication/security, environment/infrastructure, and database work. Sensitive operations still require explicit owner approval.
- If GAS finds a UI requirement that needs backend/API/data-contract work, it must stop at the boundary and report the blocker. No mock/localStorage fallback or backend changes to make the UI appear functional.
- Production theme selection is Light/Dark only; follow `docs/v6/DESIGN-SYSTEM.md`.
- Mandatory detailed contract: `docs/AI_AGENT_RESPONSIBILITIES.md`. This supersedes earlier prompts/handoffs assigning GAS backend, Supabase, environment, secret, or deployment work.

---

## 2026-12-14 — Current release handoff (authoritative; supersedes older pending checkpoints)

- **Active repository:** soKrizpy/b2b-v6. The older bits2bytes-v5 repository is not the current Vercel deployment source.
- **Branch sync:** PR #10 merged the latest main Supabase server-key precedence fix into preview. Sync commit: fa365374b08b755ea3b8f7554b44253b83f3105d.
- **Preview deployment:** READY on the exact sync commit at https://bits2bytes-git-preview-sokrizpys-projects.vercel.app.
- **CI:** GitHub Actions run #596 (49335777250) on fa365374b08b755ea3b8f7554b44253b83f3105d — validate PASS, Playwright E2E PASS, migration-smoke PASS.
- **Release PR:** #11, preview → main. Documentation updates in this checkpoint will advance the PR head; re-check CI and the READY Preview deployment for the new exact head before merging.
- **Included application work:** Student hero fill/contrast and progress-card readability; Student topbar tagline/theme-control order; shared responsive workspace navigation; lighter active-module lookup and one detailed progress load on Student home; main's SUPABASE_SECRET_KEY precedence fix with legacy service-role fallback.
- **Safety:** no live Supabase migration/schema/data change, Auth/MPIN change, student-data mutation outside the configured dummy E2E flow, Vercel relink, or domain change.
- **Owner authorization:** the owner explicitly approved this release to main and Production on 2026-12-14, conditional on exact-head CI and Preview passing. This supersedes earlier dated notes that prohibited build/deploy/merge for their own checkpoints, for this release only. It is not blanket approval for later releases or database operations.
- **Historical note handling:** older E2E failures and pending deployment notes below remain as an audit trail. Their status is superseded by run #596 for the exact commit above; do not delete them or quote them as current blockers.

---

## 2026-12-14 — Approved two-mode Blue/Lime palette (preview)

- Active repo: `soKrizpy/b2b-v6`, branch `preview`.
- Light Mode: Blue primary `#1677E8`, Teal secondary `#087F78`, Gold achievement `#A77B13`, canvas `#F6F8F5`, white surfaces.
- Dark Mode: Lime primary `#B7E432`, Teal secondary `#31D3C4`, Gold achievement `#DEBA4A`, canvas `#070A09`, surface `#10161A`.
- Keep the existing two-mode selector and `bits2bytes-mode` persistence. No gemstone selector.
- Both the workspace palette in `src/app/globals.css` and the V6 component tokens in `src/styles/v6-tokens.css` must stay aligned.
- Student hero/progress/CTA must use semantic tokens; no legacy hardcoded purple hero overrides.
- Scope is CSS and design documentation only. No role, learning/data, Auth/MPIN, Supabase, `main`, or Production changes.

## 2026-12-14 — Palet dark produksi (preview)

- Keputusan pemilik: palet dark produksi diganti ke canvas `#070A09`, surface `#10161A`, aksen lime, teal, dan emas, dengan biru-putih `#C3CFE9` untuk garis dan teks sekunder.
- Keputusan: `--accent` dipetakan ke primary lime di mode gelap, supaya navigasi dan tautan tidak lagi berwarna biru default.
- Menunggu: pembaruan master board palet di dokumen, dan verifikasi visual dashboard di Preview.

## 2026-12-14 — Palet dark mode baru (preview)

- Keputusan A: palet baru menggantikan blok dark mode yang ada untuk semua peran. Tema gemstone dark tetap ada di showcase, tetapi tidak aktif di produksi karena `theme-switcher` hanya menyetel `data-theme` dan `data-mode` ke light atau dark.
- Keputusan: token primary v6 di mode gelap diganti ke lime agar konsisten dengan palet yang disetujui.
- Keputusan: hanya mode gelap yang diubah. Mode terang tidak disentuh, kecuali aturan mobile ≤560px yang berlaku keduanya.

## 2026-12-14 — Handoff — Hardcoded module scope pada submission dan review proyek (preview, belum dipush)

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

## 2026-12-13 — Handoff: koreksi selector Playwright login (preview)
- CI run #448 (`49106688557`) pada commit `2f68b0300879e161f50bc68a83ebee814102ae27`: `validate` dan `migration-smoke` lulus, tetapi `e2e` gagal pada pemeriksaan halaman publik.
- Root cause terkonfirmasi dari source: test mencari label `MPIN enam digit`, sedangkan `src/app/student/login/form.tsx` menampilkan label `MPIN (6 digit angka)`. Form tetap dirender saat Supabase public config tidak tersedia; log `MISSING_CONFIG` bukan penyebab locator gagal.
- Audit selector lanjutan juga menemukan selector tombol login Admin yang masih mencari `Masuk sebagai Staf`, padahal UI aktual memakai `Masuk sebagai Tutor`.
- Selector E2E diperbaiki agar mengikuti accessible labels UI aktual. Alur penuh siswa/Tutor/Admin tetap membutuhkan enam GitHub Secrets E2E yang didokumentasikan di `docs/v6/PERFORMANCE.md`; jika tidak tersedia, hanya alur terautentikasi penuh yang di-skip.
- Belum merge ke `main`; tidak ada perubahan Supabase, Auth/MPIN, Vercel, atau Production. Jalankan ulang CI pada commit perbaikan dan merge hanya setelah seluruh job lulus.

---



## 2026-12-13 — Konsistensi label login publik (preview)
- Dua tab login publik menggunakan label **Siswa** dan **Tutor**. Istilah lama **Aku Siswa** dan **Staf** tidak digunakan pada UI publik.
- Panel siswa tetap memakai nomor WhatsApp + MPIN enam digit. Panel Tutor menerima akun Tutor/Admin; server tetap menentukan tujuan workspace berdasarkan role terverifikasi.
- Label tab, judul panel, tombol submit, dan selector E2E diselaraskan. Perubahan ini hanya copy/UI dan test; autentikasi, otorisasi, routing, dan kredensial tidak berubah.
- Perbaikan dibuat di `preview`. CI wajib lulus sebelum merge; tidak ada perubahan Supabase, Auth/MPIN, `main`, atau Production.
## 2026-12-13 — Current handoff: student slide experience is still blocked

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

\n### Immediate next action\nImplement real one-node-at-a-time rendering in the Student Workspace itself. Inspect the actual node data model and current workspace renderer before changing it. Keep access authorization, stage completion, saved progress, check answers, submissions, Tutor report, and Quiz gate unchanged. Add a regression test proving inactive nodes are not rendered; run CI; wait for the exact Preview deployment to become READY; then ask the owner to verify the Student experience. Do not promote to Production.\n\n---\n\n## 2026-12-13 — Staff read-only topic preview checkpoint

- Added Admin route `/admin/lessons/[topicId]/preview` and Tutor route `/tutor/lessons/[topicId]/preview`.
- Admin may preview any non-archived topic. Tutor must own a non-cancelled meeting assigned to that published topic; the server checks both role and meeting ownership.
- Shared preview renderer displays the authored Begin to Scratch topic pack (only when the module ID is Begin to Scratch) or stored curriculum nodes for other modules. It exposes materials, practice, check questions, challenge, and project/submission instructions.
- Added Preview Topik link to the selected Admin topic editor and to the Tutor class topic section.
- Read-only preview deliberately does not reuse the Student workspace's write-enabled controls. It does not unlock/release a topic or write student progress, check answers, quiz attempts, submissions, or reports.
- Continue on `preview` only. Run CI, inspect deployment, and have owner test Admin/Tutor routes. Do not touch `main`, Production, or Supabase data/schema.

## 2026-12-13 — Begin to Scratch topic 1 rebuild checkpoint

- Owner approved rebuilding the module gradually, starting with topic 1 only. The first authored revision is **Kucing Berjalan** in src/lib/lesson-engine/begin-to-scratch-steps.ts.
- Topic 1 now contains 4 materials + 8 practices = 12 real learning nodes. It teaches Stage/sprite coordinates, the relevant Motion/Events/Control/Looks blocks, repeated movement, edge bounce, left-right rotation, and costume animation.
- Practice sequence includes preparation, initial position, a single movement experiment, forever loop, bounce/animation, complete script, explicit Uji dan Perbaiki, and symptom-based debugging.
- Automated test expectations were adjusted specifically for topic 1; topics 2–16 are intentionally untouched. Next: run CI and review the actual Student Workspace on Preview with the owner before treating this as the quality template for topic 2 onward.
- Do not alter shared Supabase content/data, main, Production, or unrelated topics as part of this staged content work.

## 2026-12-13 — Protected API session refresh hardening (`preview`)

- Root-cause evidence from the prior Production incident: Supabase Auth logs repeatedly returned `refresh_token_not_found` for browser-originated refresh requests. Re-login restored the Admin schedule update. This supports a stale/rotated browser refresh token as the immediate cause; it does not prove a single underlying race mechanism.
- Source audit found the SSR middleware matcher covered `/admin`, `/tutor`, and `/student` pages but omitted protected `/api/admin`, `/api/tutor`, and `/api/student` Route Handlers. Those API handlers could therefore reach their own server-side `getUser()`/role checks without the middleware first forwarding any refreshed cookie.
- Updated middleware to include the protected API prefixes and to apply the cache headers supplied by `@supabase/ssr` when refreshing cookies. This follows current Supabase SSR guidance for keeping the request cookie jar and browser response synchronized and preventing caching of rotated session cookies.
- Admin schedule API now returns a distinct HTTP 401 message for expired/invalid sessions and keeps HTTP 403 for a verified non-Admin role. The schedule form remains open, allowing the Admin to sign in again in another tab and retry without re-entering the draft.
- Regression tests cover protected API matchers, cookie/cache-header propagation, and the schedule API's 401 message. Test/typecheck/build/CI and Preview browser verification are pending for this commit until observed.
- Changes are confined to `preview`; no Auth user/session, cookie value, MPIN, Supabase schema/data/configuration, Vercel project, `main`, or Production was changed. No Production deployment is authorized by this entry.

---

## 2026-12-12 — Active repository, Vercel, and Supabase verification

- **Authoritative application repository:** `soKrizpy/b2b-v6`. The older `soKrizpy/bits2bytes-v5` repository is not the active deployment source.
- **Vercel project:** `bits2bytes`, linked to `soKrizpy/b2b-v6`. Branch `preview` supplies Preview; branch `main` supplies Production. No project relink was performed during this verification.
- **Preview:** latest observed deployment READY; commit `c757761449d95ae38fc7168a39405e1a31ac193d`; https://bits2bytes-56hv4ooyy-sokrizpys-projects.vercel.app.
- **Production:** latest observed deployment READY; commit `51958700d2478b6c8926bd007ac3374d198f533c`; existing domain https://bits2bytes.vercel.app.
- **Supabase:** Vercel environment inventory confirms Preview and Production `NEXT_PUBLIC_SUPABASE_URL` point to `https://enfqoofluceqrlcjemfu.supabase.co` (project ref `enfqoofluceqrlcjemfu`). Public keys inspected identify the same ref. Server-side secrets remain masked/managed by Vercel and must never be copied into documentation. The source validates the configured Supabase URL against the approved project.
- No new Supabase/Vercel project was created; no Vercel relink/domain change, SQL migration, database/Auth/MPIN mutation, or Production deployment was performed as part of this documentation update.
- **Verification boundary:** READY deployment state and matching environment identifiers do not prove a successful authenticated DB round-trip. Admin, Tutor, and Student login plus key read/write flows still require browser smoke testing on Preview before declaring operational acceptance.
- **Owner test link:** https://bits2bytes-56hv4ooyy-sokrizpys-projects.vercel.app. Start with `/admin/login` and `/student/login`; `/student` requires an authenticated Student session.
- Documentation-only status entry; re-check current branch heads and deployment metadata before subsequent changes. No claims are made about unobserved test results.

---

## 2026-12-12 — Replace four gemstone themes with Light/Dark reference palette (`preview`)

- Owner rejected the four-theme system. Ruby, Sapphire, Amethyst, and Emerald are no longer selectable; do not reintroduce gemstone names, icons, or cycling controls.
- The only appearance modes are Light (blue-ish) and Dark (purple-ish), adapted from the owner-supplied PlayHub HTML reference.
- Light core values: page `#F4F7FC`, surface `#FFFFFF`, alternate `#F1F5F9`, border `#E5EAF2`, text `#0F172A`, blue gradient `#4B91F7` → `#2563EB`, yellow highlight `#FACC15`.
- Dark core values: page `#120E1D`, surface `#1D1830`, alternate `#29233D`, border `#382E50`, text `#F5F1FC`, violet gradient `#8B70D8` → `#684AB8`, yellow highlight `#FACC15`.
- Header control is a single sun/moon toggle. Persist `bits2bytes-mode` only; clear legacy `bits2bytes-theme` from localStorage.
- CSS semantic tokens are shared across Admin, Tutor, Student, and Parent Hub. Status colors remain semantically distinct. Layout, navigation, and application behavior are not redesigned by this palette change.
- Source/docs updated on `preview` only. CI and authenticated visual acceptance must be checked on the exact resulting commit; no `main`, Production, or Supabase mutation.

## 2026-12-12 — Calendar and Tutor dashboard visual fixes (`preview`)

- Admin calendar: added distinct styles for adjacent-month dates, today's date, and dates with scheduled classes (including a colored class-count marker); month navigation arrows now have stronger contrast.
- Tutor dashboard: class cards now use a stable time/information layout with status and action controls on a separate row, preventing narrow vertical text wrapping.
- Presentation-only changes; no schedule/report business rules, database, `main`, or Production changes.
- CI and Preview deployment verification are pending for this commit.

# AI Handoff — Bits2Bytes v6

## 2026-12-12 — Dashboard bug-fix implementation (`preview`)

- Admin calendar now resets the selected day and new-schedule form date when the displayed month changes.
- Tutor schedule report links now use the same published-topic, active-module, and active-student-enrollment requirements as the report detail endpoint.
- Student progress now uses all published topics in the active module as its denominator; paused modules are not used as a fallback when no active enrollment exists.
- Regression tests added/updated for all three fixes.
- README updated. CI/typecheck/build and Preview browser verification are pending for the resulting commit. No `main`, Production, Vercel configuration, or Supabase data/schema was changed.


## Current v6 repository state — 2026-12-09

- Authoritative repository: `soKrizpy/b2b-v6` (private).
- Default/stable branch: `main`, initial HEAD observed: `23c6a0c968920c9fc7149436eadbab1b0d16044b`.
- Development branch: `preview`, created from `main` for the v6 workflow.
- This documentation alignment is the first setup slice. No application source, Supabase schema/data, Vercel project/domain/environment, or deployment was changed.
- Documentation-only pushes have triggered GitHub Actions on `preview`. Always inspect the latest run for the exact current HEAD before treating CI as passed. Do not infer that v5 test results or Preview deployments apply to v6.
- Current branch and commit must be re-read before every task. Keep `main` stable; work on `preview`; no force-push or production deployment without explicit owner approval.
- Several documents below are imported v5 handoff records. Their dated entries, commit SHAs, CI runs, and Preview URLs are historical evidence for the predecessor only; do not treat them as current v6 status.

---

## 2026-12-09 — Phase 6 verification handoff (documentation checkpoint)

- Repository: `soKrizpy/b2b-v6`; implementation branch: `preview`. Only `main` and `preview` are present. No `v6` branch was created.
- Branch heads before this documentation commit: `main` = `23c6a0c968920c9fc7149436eadbab1b0d16044b`; `preview` = `a66f6fab604ec772af124324ab4ca395b02d5b1b`.
- Phase 6 file inventory on `preview`: all requested files are present: `src/styles/v6-tokens.css`, `src/lib/perf-log.ts`, `src/components/performance-probe.tsx`, `playwright.config.ts`, `tests/e2e/core-learning-flow.spec.ts`, `docs/v6/PERFORMANCE.md`, `src/app/dev/v6-ui/page.tsx`, and `src/app/akses-ditolak/page.tsx`. No files were recreated.
- This task changes documentation only. No MPIN files, application source, `ci.yml`, Vercel project/settings/domain, Supabase project/schema/data, or `main` were changed. Existing Supabase ref remains `enfqoofluceqrlcjemfu`; existing domain remains `https://bits2bytes.vercel.app`. No replacement project was created and no remote migration/data write was run.
- Local command execution status: `npm install`, `npm run typecheck`, `npx vitest run`, and `npm run build` were **not run locally** in this session because no checked-out working tree/runtime for this private repository was available. Do not report them as local passes. The push-triggered GitHub Actions `validate` and `migration-smoke` jobs are the authoritative verification to inspect for the new commit.
- CI workflow result for commit `3b4895faf63c2fb9af7e8be4849f8961c67f9c0d`: GitHub Actions run [48296938324](https://github.com/soKrizpy/b2b-v6/actions/runs/48296938324) completed **success**. `validate` passed dependency installation, TypeScript typecheck, unit tests (**80 files / 443 tests passed**), and production build. `migration-smoke` passed all disposable PostgreSQL fixture/migration checks; this did not connect to or mutate the owner's Supabase project. `e2e` was **skipped** because the workflow condition is pull_request-only. `ci.yml` was not changed.
- Owner follow-up: provide GitHub Actions E2E secrets by name only (`E2E_STUDENT_PHONE`, `E2E_STUDENT_MPIN`, `E2E_TUTOR_EMAIL`, `E2E_TUTOR_PASSWORD`, `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD`); decide whether E2E should also run on pushes to `preview`; perform Lighthouse and axe measurements on the Preview URL.
- Vercel Preview deployment for that same commit reached **READY**: https://bits2bytes-bl78u5642-sokrizpys-projects.vercel.app (branch alias: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app). Lighthouse and axe measurements have not been run; they remain owner follow-up.

---

## 2026-12-11 — P0–P3 implementation & re-audit checkpoint (`preview`)

- Base commit checked out on `preview`: `e16c1679d3da5460c6ce4164fde5e821559753d9` (matching `main` and `origin/preview`).
- Completed **P0–P3** source, test, and local migration updates on `preview` (verified locally with `npm run typecheck`, `npm test` — **90 files / 480 tests passed**, and `npm run build`):
  - **P0:** `vitest.config.ts` strips leading Node shebangs from `.mjs` modules during test transforms so `scripts/mpin-key-backup.test.mjs` passes on Node `v26.8.2`.
  - **P1:** `src/lib/student/enrolled-modules.ts` (+ `.test.ts`) now aligns release filters (`meeting:%` / `tutor:%`), submission requirement for completion, and locked topic state for paused modules via `resolveQuestNodeState`. `src/lib/auth/require-admin.ts` (`requireTeacher`/`requireStudent` optional `sessionClient`), `src/app/api/tutor/schedule/route.ts` (+ `.test.ts`), `.github/workflows/ci.yml`, `supabase/migrations/20261211233000_tutor_schedule_conflict_guard.sql`, and `supabase/tests/tutor_schedule_conflict_smoke.sql` add Tutor reschedule conflict (`23P01` / HTTP 409) protection.
  - **P2:** Removed `BEGIN_TO_SCRATCH_MODULE_ID = 11` hardcoding in `src/app/student/page.tsx`, `src/app/student/parent-hub/page.tsx`, `src/app/api/admin/lessons/[topicId]/route.ts`, and `src/app/api/tutor/reports/[meetingId]/[studentId]/review/route.ts`, with corresponding unit tests.
  - **P3:** Unified `src/app/api/admin/operations/billing/share/revoke/route.ts` with `billing/revoke/route.ts`, accepted numeric `moduleId` in `src/app/api/admin/students/[studentId]/route.ts`, removed blocking old-envelope decryption on `PUT /api/admin/tutors/[tutorId]/password`, separated `409` vs `503` in `POST /api/admin/tutors`, and renamed `id` -> `emailAlias` in `POST /api/admin/students`.
- **P4 & CI/Preview status (`966da02146b5a37861f107dc322fd8d09f7ce7c9`):**
  - GitHub Actions CI run [48829594941](https://github.com/soKrizpy/b2b-v6/actions/runs/48829594941) completed **success** across `validate`, `migration-smoke` (including `20261211233000_tutor_schedule_conflict_guard.sql` + `tutor_schedule_conflict_smoke.sql`), and `e2e`.
  - Vercel Preview deployment reached **Ready**: `https://bits2bytes-kks8j2lae-sokrizpys-projects.vercel.app` (public routes `/`, `/student/login`, `/admin/login`, `/akses-ditolak` returned HTTP `200`).
  - Owner reported executing `20261211233000_tutor_schedule_conflict_guard.sql` in the Supabase SQL Editor for `enfqoofluceqrlcjemfu`; `20261211170000_tutor_password_v1.sql` remains optional/deferred until `TUTOR_PASSWORD_V1_ENABLED` is enabled.
  - Preview browser QA (public routes + authenticated Student **Joni** on module `29` + authenticated Tutor **Dwi San** across `/tutor`, `/tutor/schedule`, `/tutor/classes/34`, `/tutor/reports`, `/tutor/reports/469/...` + authenticated Admin across `/admin`, `/admin/users`, `/admin/students`, `/admin/users/tutors`, `/admin/schedule`, `/admin/lessons`, and `/admin/operations/*`) passed across desktop/mobile; fixed 7 Student/public UI/a11y polish items (`50f8e56`) and React hydration error `#418` (`fb723bf`) via `src/lib/date-format.ts` (`Asia/Jakarta`), verified locally with `npm run typecheck`, `npm test` (**91 files / 483 tests passed**), and `npm run build` (Admin QA confirmed 0 HTTP 4xx/5xx and 0 hydration errors).
  - Owner completed the 5-student `student_modules` reconciliation in Supabase SQL Editor (Farras Fauzan, Hami, Nazmi all paused; Sarah Maisha keeps module `10` active; Zaky keeps module `30` active; verified `0` rows with `active_count > 1`).
  - Remaining owner-gated items: optional `20261211170000_tutor_password_v1.sql` activation, optional DB single-active-module constraint, and explicit owner approval before merging `preview` to `main` / Production deployment.

---

## Historical handoff archive — Bits2Bytes v5 predecessor

## 2026-12-08 — Bulk Monthly Progress Report draft generation

- Added a period-wide **Generate Semua Draf dengan Gemini AI** control to the Admin Monthly Progress Report workspace on `preview`.
- The control processes every student who has at least one submitted Tutor session report for the selected period, sequentially through the existing Admin-only generation endpoint. Progress is shown and individual failures are listed without stopping the remaining students.
- Generated content is placed into each student's editor only. It is not automatically saved, published, or exposed in Parent Hub; Admin must review and save/publish each report.
- Existing single-student Gemini generation remains available.
- Source commits: `5451bd00` (workspace entry), `c8cad9d5` (editor support), `2ce7a2b8` (bulk workspace), `b63c81eb` (editor synchronization fix).
- CI run for latest commit: [48079618777](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/48079618777) — pending at handoff.
- No deployment, Production/main change, Supabase schema/data mutation, invoice action, or report save/publication was performed. Preview deployment requires separate explicit approval.
- Current browser selection was October 2026 and showed zero submitted Tutor reports, so the button is disabled for that period until source reports exist.

---

## 2026-12-08 — Stage 7 invoice share revocation hardening (source committed; verification pending)

- Public `/share/monthly/[token]` now hashes the presented signed token and requires an exact match in `public.invoice_share_links` for the same invoice, with `expires_at > now()`. A missing, expired, replaced, or revoked token returns not-found before invoice/report data is loaded.
- Added `POST /api/admin/operations/billing/revoke`: same-origin, JSON/body validation, trusted Admin authorization, then `admin_revoke_invoice_share_link` RPC. The response distinguishes a revoked link from an already-inactive link.
- Added the Admin billing **Cabut Link** action for sent/paid invoices, with confirmation and explicit success/error feedback. Reissuing a link still replaces the previous token through the existing atomic issue RPC.
- Added route tests for cross-origin rejection, Admin RPC invocation, and idempotent already-inactive response.
- Source commits on `preview`: `64a11a84` (registry validation), `47e96f8c` (static hash import), `96818037` (revoke route), `d5b82ffa` (Admin control), `11bafdd3` (route tests), `c39797c0` (roadmap).
- **Not run:** unit tests, typecheck, CI, build, Vercel deployment, live Gemini API request, or Preview browser flow. No Supabase migration/RPC execution, Production/main change, or data mutation was performed in this follow-up.
- Next: inspect current Preview HEAD and migration/RPC state read-only; then, when authorized, run tests/typecheck/CI and exercise link issue → open → revoke → old-link denied → reissue → new-link works, plus one Gemini draft generation. Never print secret values.

---

## 2026-12-08 — Quest Map keyboard check failed; focus styling patched

- Owner manually reported that Tab/Enter keyboard navigation did not work as expected on Preview. This is a failed acceptance check, not a pass.
- Source review shows native keyboard-operable controls: module selector `select`, Module Saya cards and close action `button`, released topics as links. Locked topic nodes are intentionally non-interactive.
- Added strong `:focus-visible` outlines and scroll margins for Quest Map selects, buttons, and links.
- Source commit: `33614ca7325601dead829b1b1df081c7ff1200e8`.
- The patch improves focus visibility only; it does not prove keyboard activation. Rebuild/deploy Preview and re-test Tab, Enter/Space, and native select arrow/Enter behavior. If Tab itself still fails, inspect enclosing browser/workspace focus context; do not add custom key handlers prematurely.
- Stage 5 remains at 90% pending updated Preview keyboard verification, screen-reader, desktop/mobile review, and final owner acceptance.

---

## 2026-12-08 — Stage 5 Preview interaction acceptance (90%)

- Preview deployment is READY on branch `preview`: https://bits2bytes-ll9pgeioo-sokrizpys-projects.vercel.app/student/lessons
- Authenticated Student Quest Map loaded with five assigned modules and 16 nodes.
- Owner manually confirmed that changing the Quest Map module selector and opening/closing Module Saya both work in Preview.
- CI passed: typecheck, lint, 329 tests across 67 files, and production build. Preview deployment reached READY.
- Remaining acceptance: keyboard focus order, screen-reader announcements, desktop/mobile responsive review, and final owner approval. Do not mark Stage 5 100% yet.
- Browser connector is read-only; it cannot independently perform keyboard or viewport tests. No `main`, Production, Supabase, Auth, or MPIN changes.

---

## 2026-12-08 — Stage 5 verification and Vercel Preview blocker (85%)

- Fixed the JSX syntax error in `src/app/student/lessons/quest-map-dialog.tsx`: the node `style` JSX expression was missing its closing brace. Commit: `800bdfadb5f185e2265c84959972eaac2eeb9c40`.
- GitHub Actions CI passed on that exact source commit: [run 48054951774](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/48054951774). Typecheck, unit tests, production build, and disposable PostgreSQL migration smoke all succeeded.
- Updated `docs/STAGE_5_INTERACTION_AUDIT_2026-12-08.md` and `docs/ROADMAP.md`; latest documented implementation checkpoint is **85%**.
- Attempted to create a Preview deployment for the exact commit. Vercel rejected the API request with HTTP 402: daily deployment API quota exceeded (`api-deployments-free-per-day`), retry window 24 hours. No deployment was created.
- Browser tabs available at the time of verification: ChatGPT and Production Admin sessions page only; no Preview Student session. Browser connector is read-only. Therefore real mouse/keyboard interaction, screen-reader, desktop/mobile rendering, and owner acceptance are still pending.
- No Production deployment, `main` change, live Supabase mutation, Auth/MPIN change, or data change. Do not claim Stage 5 100%.
- Next: after the Vercel quota resets, create/obtain a Preview deployment for current `preview` HEAD, then test module selection and Modul Saya open/switch/close in an authenticated Student session, verify keyboard/screen-reader and desktop/mobile, and obtain owner acceptance.

---

## 2026-12-08 — Stage 5 Quest Map authorization and Final Boss coverage (70%)

- Stage 5 implementation checkpoint advanced from 50% to **70%** on branch `preview`.
- Added `src/lib/lesson-engine/student-release-access.test.ts`: verifies published-curriculum scope, student-specific active assignment, active module requirement, explicit Tutor meeting-release filters, fail-closed query errors, and rechecking the assignment when curriculum data is reused.
- Added `src/lib/lesson-engine/student-workspace-access.test.ts`: verifies direct topic URL access is blocked unless the Tutor explicitly released the topic and the module/assignment are active; verifies stage progress, submissions, project versions, and reviews are scoped to the authenticated student and topic.
- Added `src/lib/lesson-engine/final-boss.test.ts`: verifies the server-side gate is required before loading assessment content, only the current student's attempts are read, the assessment belongs to Begin to Scratch, and the question count must be exactly 20.
- Reviewed existing route boundaries: `/student/lessons/[topicId]` requires a Student session and calls `getReleasedTopicWorkspace(user.id, topicId)`; Final Boss page and submission API both recompute the server-side unlock state. Client links are not treated as authorization.
- Inspected `package.json` and `vitest.config.ts`: the project has Vitest with Node environment, but no jsdom or React Testing Library. No new dependency was added; interactive DOM tests remain pending.
- Updated README and ROADMAP to reflect the checkpoint and remaining verification.
- **Verification status:** all new/previous tests are authored only and have not been run. No typecheck, build, CI, deployment, browser acceptance, Supabase mutation, MPIN change, `main` change, or Production change was performed.
- Next: continue source-level checks and test authoring without running tests/build/deploy; when owner authorizes verification, run the complete relevant suite, typecheck, build, then review the Preview browser on desktop/mobile and complete a real Student journey.

---

## 2026-12-08 — Stage 5 Quest Map consistency and accessibility (50%)
- Quest Map topic completion now treats the five required stages as complete when each is `completed` or `skipped`, matching the enrollment-panel calculation. This prevents the map and Modul Saya from disagreeing about a topic with an intentionally skipped stage.
- Navigable Quest Map nodes now carry an explicit accessible name on the link; locked, non-interactive nodes expose a labeled image role instead of an `aria-label` on a generic div.
- Component assertions were added for both available-link and locked-node accessible names.
- Remaining: real interactive/browser coverage for module selection and Modul Saya disclosure, keyboard/screen-reader and responsive Preview verification, then owner acceptance.
- Tests are authored only and have not been run. No build, CI, or deployment. No Supabase, Auth, MPIN, `main`, or Production changes.

## 2026-12-08 — Stage 5 accessibility and responsive source review (48%)
- Quest Map module selector now has an explicit label/control association via `id="quest-map-module-select"`.
- Modul Saya detail close action has a descriptive accessible label; enrollment cards expose `aria-expanded` for their disclosure state.
- Component static-render coverage asserts selector identity, collapsed disclosure state, and progressbar value metadata.
- Source-reviewed existing mobile CSS: module grid becomes one column and selector full width at ≤700px; focus-visible outlines exist on enrollment cards and map node links. This is source inspection only, not browser/device acceptance.
- No interactive browser test, unit test, typecheck, build, CI, or deployment was run. Next: verify real interactions, keyboard/screen-reader behavior, and narrow viewport layout; then obtain owner Preview acceptance.

## 2026-12-08 — Stage 5 component coverage checkpoint (45%)
- Added `src/app/student/lessons/quest-map-panels.test.ts` on `preview` for QuestMapPanel and ModuleEnrollmentPanel static rendering.
- Covered active module default and selector options, paused module non-navigation, locked versus released node links, Final Boss gate rendering, empty enrollment, independent module status cards, and progress accessibility metadata.
- Tests remain unexecuted. No build, CI, or deployment was run.
- Next: interactive module selector and Modul Saya expansion tests, responsive/keyboard/accessibility review, then owner Preview acceptance. Keep no-build/no-deploy until explicit authorization.

## Current checkpoint — 2026-12-08 (Stage 5 at 40%; no build/deploy)

- Repository: `soKrizpy/bits2bytes-v5`, branch `preview`.
- Added `src/lib/student/enrolled-modules.test.ts` for student-scoped enrollment, independent Active/Paused modules, per-module progress, completion conditions, empty enrollment, and fail-closed errors. Commit: `860d49f938a6d2e50b2c368b125c0a1eb7540ede`.
- Added `src/lib/lesson-engine/quest-map.test.ts` for published curriculum scope, active student assignment, 16-node state aggregation, exact Final Boss gate, inactive-module lock, and fail-closed reads. Commit: `2f80c66ba47ab1c8cfca44b32bebb94480de2b78`.
- Schedule-query regression coverage from the 30% checkpoint remains in place.
- Stage 5 implementation checkpoint is now 40%. Tests are authored but **not executed**. No build, CI, or deployment was run.
- Next: add Student Quest Map page/component tests (module selector, paused module behavior, locked nodes and navigation) and responsive/accessibility coverage. Preserve current no-build/no-deploy instruction.

---

## Current checkpoint — 2026-12-08 (Stage 5 at 30%; no build/deploy)

- Repository: `soKrizpy/bits2bytes-v5`, branch `preview`.
- Stage 5 progress checkpoint: 30%. Student home retains the concise progress hero and up to three real upcoming classes; Quest Map/Scratch Forest 16-node foundation and server-side Final Boss flow are present.
- Added `src/lib/student/upcoming-meetings.test.ts` to cover student identity guard, student-specific meeting links, duplicate/invalid meeting IDs, scheduled/non-deleted/future filters, ascending order, limit of three, Tutor-name mapping, empty state query avoidance, and fail-closed errors.
- Test file committed as `83ccc7947753bfeb789c14eed56c7601eb74b7ca`. Tests are authored only and have **not** been run.
- Next Stage 5 focus: tests for Quest Map/module assignment + navigation, then responsive/accessibility and owner Preview acceptance.
- Explicitly do not run build, CI, or deploy until the owner asks. No Production/main, Supabase data/schema, Auth, or MPIN changes.

---

## Current checkpoint — 2026-12-08 (no build/deploy requested)

- Repository: `soKrizpy/bits2bytes-v5`; work remains on `preview`. Latest verified branch head before this handoff edit: `4eae7982ade06a47ddf421c8de27da0137e40907`.
- Owner requested continued implementation without build or deployment. Do not run build, CI, or deploy in this work slice.
- Final Boss implementation is present: `/student/lessons/final-boss` and `POST /api/student/lessons/final-boss/attempts`. The route recomputes unlock state server-side, reads the answer key server-side, scores 20 answers server-side, caps attempts at two, and persists score/best score. Duplicate attempt-number races return a conflict.
- Added `src/app/api/student/lessons/final-boss/attempts/route.test.ts` covering cross-origin/non-JSON requests, invalid answers, locked gate, exhausted attempts, server scoring/persistence, duplicate submission, and answer-key read failure. Tests have **not** been run.
- Updated `docs/ROADMAP.md` to reflect the actual Final Boss implementation and pending verification.
- No build, CI, deployment, Production/main change, Supabase schema/data mutation, or MPIN change was performed.

## Historical checkpoint — 2026-12-07 Quest Map

- Owner approved documenting the Quest Map contract and continuing its implementation while Vercel deployment quota is unavailable.
- Work remains on `preview`; no build, CI, deployment, production change, `main` change, Supabase schema/data mutation, or MPIN change is authorized in this slice.
- Quest Map is `/student/lessons`, separate from `/student/lessons/[topicId]` Lesson Workspace. Show only the active module as one island. Begin to Scratch is one Scratch Forest island with 16 connected nodes.
- Node states: Locked, Available, In Progress, Completed. Tutor must explicitly use `Buka Topik Ini`; scheduling/time passing alone must not unlock a node. Opening one node never unlocks the next. Completed topics remain revisitable.
- Final Boss / module exam unlocks automatically only after all 16 topic nodes are genuinely Completed; never require a manual Tutor/Admin unlock.
- Visual direction: lightweight flat-shaded low-poly, colorful bright fantasy adventure, consistent with four gemstone theme tokens. Avoid heavy 3D assets.
- Implemented first slice on `preview`: `/student/lessons` is now a responsive low-poly Scratch Forest map with 16 connected nodes. `getStudentQuestMap()` aggregates all published topics, active module assignment, explicit release state, and Lesson Engine progress server-side. State rules are covered by `quest-map-state.test.ts`.
- Tutor class page now renders `Buka Topik Ini` for each class attendee. `POST /api/tutor/classes/[meetingId]/release-topic` requires same-origin metadata, trusted Tutor session, tutor-owned meeting, meeting attendee, published Begin to Scratch topic, active module, and active student-module assignment; it inserts an idempotent `release_source='meeting'` event into the currently selected Lesson Engine event table.
- `getReleasedBeginToScratchTopicIds()` no longer auto-creates release events from elapsed/past meeting dates. It accepts only explicit Tutor `meeting` events with `source_ref` prefixed `tutor:`; historical rows created by the former time-based behavior are ignored. A meeting time alone is not an unlock.
- API route regression tests were authored in `release-topic/route.test.ts`. **No tests/build/CI were run**, as the owner asked to work without building/deploying while Vercel quota is exhausted.
- Final Boss gate is computed automatically only when exactly 16 nodes are Completed. Each topic must have all required stages (Brief, Materials, Practice, Check, Submission), a complete submitted Tutor report, and both allowed Quiz attempts consumed. Assessment id 2 contains 20 questions. The Student Final Boss page, server-side scoring/attempt API, two-attempt limit, and best-score persistence are now present on `preview`; API regression tests were added on 2026-12-08 but have not been run.
- Latest Quest Map source commit before this handoff update: `67b1604d2f4de892284e8e8cabac369b06effa7d`; docs are updated on the same `preview` branch. No tests/build/CI/deployment were run. The Final Boss assessment route and submission integration remain implementation work.
- Last known branch head before this checkpoint: `08aa5c3769c775477fc0cac526a1a41ce50cec82`. Vercel Preview deployment quota previously returned HTTP 402 with a 24-hour retry window; latest READY deployment is still commit `4986e073feb35a266a3469bcdd1dae2233b9a1cb`, not the latest branch head.

# AI Handoff — Bits2Bytes v5 (historical archive)

## Current checkpoint — 2026-12-04

- Login UX agreement reaffirmed: exactly two entry tabs (**Siswa**, **Tutor**); Tutor tab accepts Tutor and Admin and the trusted server session endpoint chooses `/tutor` or `/admin/students`. Three role-specific workspaces remain separate; Parent Hub is inside Student Workspace. The staff panel heading now reads “Login Tutor & Admin”.

- Active branch: `preview`; Stage 5 implementation started from base commit `75f281a9a47a59ebfbc8deb9c53f7becce63ea8a`.
- Owner confirmed all live Preview checks for Stage 4 succeeded. Stage 4 is closed at 100% for its approved scope.
- Stage 5 initial 50% slice: `/student` now renders released-topic progress, next learning action, latest Tutor note, and completed-topic milestones.
- Data source: existing server-only `getBeginToScratchTopicList(studentId)` plus the student's own display name. Both data reads start in parallel after `requireStudent()` succeeds.
- No new DB table/migration, production data change, account/MPIN change, client polling, dependency, or heavy media.
- `b2b_perf` events measure dashboard data loading and total server-page time. GitHub Actions run [47342986857](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47342986857) passed 173 tests across 33 files, TypeScript, Next.js production build, and disposable PostgreSQL MPIN/Stage 4 migration smoke. Browser LCP/TTFB, full accessibility review, and owner Preview acceptance remain pending.
- Vercel did not create a deployment for commit `354b000ba0fc40997d6fcabcab31408d8409f71b` because of the `build-rate-limit` quota. Stage 5 is CI-verified but not yet deployed to Preview.
- Remaining Stage 5 scope: wait for deployment quota, refine upcoming work, responsive/accessibility review, measure browser performance, and owner acceptance.


## Current GitHub state
- Repository: `soKrizpy/bits2bytes-v5` (Private); active branch: `preview`.
- **Stage 2: 100% complete for controlled Preview scope as of 2026-12-02.** See the final owner-acceptance and closure record at the end of this file; it supersedes older chronological pending notes.
- GitHub is the implementation source of truth.
- Approved infrastructure: Supabase project `enfqoofluceqrlcjemfu`; existing Vercel project/domain `https://bits2bytes.vercel.app`.
- No remote Supabase mutation, Vercel change, or deployment is authorized by this work.

## Final owner-approved MPIN decisions (2026-12-01)
- Six-digit MPIN, repeatedly retrievable by authorized Admin and editable by Admin.
- AES-256-GCM envelope encryption; random 256-bit DEK per record; server-side KEK; versioned envelope; student-bound AAD.
- No one-way MPIN hash in v5 and no plaintext persistence.
- Separate student login, Admin reveal, Admin update, audit, persistent rate limiting, and lockout.
- KEK backup, rotation, recovery, and revocation lifecycle required.
- Legacy bcrypt MPINs, Auth users/passwords, legacy functions, and existing DB objects remain untouched.
- Source code and local migrations may be committed to `preview`; remote SQL requires separate operation-specific approval.

## Phase 2 committed source
- AES-256-GCM envelope primitive with six-digit validation, student-bound AAD, versioned envelope, server-side keyring, decrypt, and DEK rewrap.
- Keyring parser validates key identifiers and 32-byte base64 keys, uses a prototype-free key map, and rejects malformed envelope metadata.
- Server-only Supabase admin client and request-scoped SSR cookie client.
- `requireAdmin()` revalidates Auth identity and checks trusted `profiles.role`; no user_metadata/client role trust.
- `POST /api/student/login` uses v5 begin/finish RPC contracts, validates KEK configuration before reserving an attempt, decrypts server-side, compares six digits with `timingSafeEqual`, enforces a 1 KB streaming JSON byte limit, and exchanges the magic-link hash into SSR cookies.
- `POST /api/admin/students/{studentId}/mpin/reveal` requires Admin, retrieves encrypted envelope through RPC, decrypts server-side, and returns MPIN only in the authorized response.
- `PUT /api/admin/students/{studentId}/mpin` requires Admin, encrypts with a fresh DEK, and delegates atomic upsert/audit to RPC.
- Server-guarded `/admin/students` reads only verified non-secret fields (`id`, `full_name`, `whatsapp`, `email_or_phone`) and links to each student's MPIN page.
- Server-guarded `/admin/students/{studentId}/mpin` provides explicit reveal/hide and six-digit update controls.
- `/admin/login` signs in existing Admin identities through Supabase Auth and verifies the trusted role through `/api/admin/session`; `/student/login` submits phone + six-digit MPIN to the v5 route. `/student` rechecks the student role before rendering a session smoke page.
- Admin reveal/update endpoints enforce same-origin request metadata; student login and MPIN update bodies use a streaming 1 KB byte cap, including chunked requests without Content-Length. The Admin update RPC returns a boolean so valid-Admin failure outcomes can be audited.
- Source-only migration: `supabase/migrations/20261201130000_student_mpin_v5.sql`.
- Migration adds a v5-only private login-attempt table (isolated from legacy lockout state), private credential and secret-free audit tables, and private SECURITY DEFINER implementations plus narrow public PostgREST wrappers callable only by service_role.
- Migration uses verified contact normalization; it never reads or updates legacy `students.mpin`.
- All routes remain non-operational until migration is validated and separately approved/applied. Existing legacy login/Edge Function is not modified.
- Automated tests cover round-trip encryption, student AAD binding, invalid MPINs, tampering, DEK rewrap, keyring loading, malformed key IDs, malformed envelope metadata, migration source structure, and same-origin request validation. CI now runs the migration against an ephemeral PostgreSQL 17 service and exercises RPC, audit, grants, lockout, and legacy isolation. GitHub Actions run `46663467722` passed dependency installation, typecheck, unit tests, and production build on commit `87c4a84ff6d54d938e194286b4e1eed2a37e60c6`.

## Stage 2 gaps and audit notes
- The migration passes on an ephemeral PostgreSQL 17 database in CI. The smoke test executes exposed RPCs as service_role and verifies Admin update/reveal, invalid and missing targets, audit outcomes, five/sixth lockout behavior, grants, and legacy lockout isolation. This validates SQL and the fixture contract, not live Supabase/PostgREST configuration or the exact production schema. Concurrent login attempts have not yet been load-tested.
- Route-level tests cover student login (9 scenarios), Admin MPIN APIs (7 scenarios), and trusted role guards (6 scenarios, including rejection of user_metadata role spoofing). Combined Vitest suite: 46 tests across 8 files, all passing in CI run 46671646564.
- Typecheck and production build also pass in that CI run.
- A real browser-to-Supabase Auth-cookie end-to-end test remains open. The current student session exchange requires an existing Auth user with a confirmed email; compatibility with every legacy student account is not yet verified. Public errors are kept generic for missing/unconfirmed Auth identities and post-MPIN session failures to avoid disclosing MPIN validity.
- Admin list/page behavior has not been runtime-tested against live Supabase. A read error now displays an unavailable count instead of misleadingly reporting zero students.
- docs/MPIN_KEY_MANAGEMENT.md documents KEK setup, backup/recovery, rotation, and revocation. No production KEK has been generated/configured; the batch rewrap/rotation job is not implemented.
- No production migration, Supabase data/object mutation, Vercel setting change, merge to main, or deployment has occurred.
- Do not claim Stage 2 acceptance until all exit criteria pass.
## Latest work
- Branch: `preview`.
- Latest source work adds Admin and student login surfaces, same-origin guards, bounded request bodies, constant-time MPIN comparison, trusted role-guard tests, route-level tests, and KEK lifecycle documentation. Student login uses generic public errors for unconfirmed Auth accounts and post-MPIN session failures to avoid disclosing MPIN validity. It also repairs malformed/duplicate SQL found by source audit, adds migration-source regression checks, and records Admin reveal/update failure outcomes.
- CI run 46671646564 on commit 3f576e297945f2089fbb41271576d33b1019a0f0 passed typecheck, all 46 unit tests, production build, and the PostgreSQL 17 migration/RPC smoke job. No production SQL, Vercel setting change, merge to main, or deployment has been run. A package lockfile is still absent; CI installs from package.json without npm caching.


## Latest compatibility adaptation — 2026-12-01

Owner instruction: use only Supabase project `https://enfqoofluceqrlcjemfu.supabase.co`; do not change anything in Supabase. Website source must adapt to the already-existing project. This current section supersedes earlier statements above that described the student login route as active on v5 RPCs.

- Student login route now invokes the existing `student-mpin-login` Edge Function through the request-scoped SSR client. It receives the session server-side, calls `auth.setSession` to write SSR cookies, verifies the returned Auth identity and trusted `profiles.role = student`, and never returns tokens in its JSON response.
- This preserves the existing bcrypt MPIN verifier and lockout behavior. No v5 migration/RPC or KEK is needed for the compatibility login path.
- Added Tutor email/password login, `/api/tutor/session`, trusted `teacher` role guard, and a server-guarded Tutor landing page. Admin continues using Supabase Auth and trusted `admin` role verification.
- Admin student list remains read-only and selects only non-secret columns. It no longer links to the unavailable v5 MPIN management page; legacy bcrypt hashes cannot be revealed.
- Automated route/role tests were updated/added. Real Joni, Rifki Tabrizi, and Admin login tests have not been run: doing so would create sessions and change the existing login-attempt counter. No account credentials were supplied, and no real login attempt was made.
- No Supabase schema/data/Auth/MPIN/function/policy/Edge Function changes, no Vercel setting changes, no deployment, no merge to main.
- Stage 2 is not 100%: v5 repeated reveal/update, encrypted credential/audit schema, KEK lifecycle operation, DEK rewrap job, and live-account E2E remain blocked until separately approved. Do not misreport the stage as complete.


## Read-only account verification and current integration — 2026-12-01

- The owner-selected Supabase project is `enfqoofluceqrlcjemfu`; no database/schema/auth/function/policy/data changes were made.
- Read-only profile checks found Joni (`student`), Tabrizi Rifky (`teacher`), and Admin (`admin`). Each has an Auth email and confirmed-email timestamp. No email addresses, passwords, or MPINs were queried.
- Existing `profiles_self_select` and student self-row RLS policies are used by the app's SSR role/session pages; role guards no longer require the service-role client.
- The Admin student list now invokes the existing `admin-list-users` Edge Function. That function authenticates the Admin bearer token, checks the trusted Admin role, and returns non-secret fields only. The website does not select `students.mpin`.
- The v5 MPIN page is intentionally informational/disabled against the untouched legacy schema. Legacy bcrypt MPIN cannot be revealed.
- No live login attempts were made. They would increment the legacy login-attempt counter and create Auth sessions. Login testing still requires the account's actual password or MPIN and an explicit test window.
- Latest branch commit: `8bdf59d6bb63eaa7afaa2dc8cb3c80dda6a0d567`. CI is pending at handoff; see GitHub Actions run 46677774190.


## Authoritative production status correction — 2026-12-01

The older statements above that the production MPIN migration was not applied are superseded by this section and `docs/PRODUCTION_MPIN_MIGRATION_2026-12-01.md`.

- Owner approved the additive MPIN v5 migration. It was applied to Supabase project `enfqoofluceqrlcjemfu`; migration history records `20261201154316 / student_mpin_v5_envelope_and_audit`.
- Read-only post-apply checks confirmed the three v5 private tables and four public RPC wrappers. Service-role-only execute grants were verified. Existing `students` still has 12 rows and 12 non-null legacy MPIN values; none were modified. No v5 student credentials have been enrolled.
- Actual source check: `src/app/api/student/login/route.ts` still invokes the legacy `student-mpin-login` Edge Function. The v5 login/session exchange is not yet wired in the active source. Do not rely on older descriptions above that claim otherwise until the source route and tests are updated.
- The Vercel project `bits2bytes` remains linked to `soKrizpy/b2b-v2` on `main`, not `soKrizpy/bits2bytes-v5`. No KEK has been generated or configured. Do not add v5 secrets to this old project. A correct Vercel Git-link plan and independent encrypted-backup/recovery method are still required.
- No Vercel environment changes, deployment, Edge Function redeployment, real account login tests, account status changes, or student MPIN changes were performed.
- Security review found the pre-existing `private.admin_deactivation_lock` table has RLS disabled. It was not changed. Other advisor findings are listed in the production migration record.


## Authoritative implementation update — 2026-12-01 (latest)

This section supersedes older conflicting statements above about the Vercel Git link, active login route, and Admin MPIN page.

### GitHub and Vercel
- Repository: `soKrizpy/bits2bytes-v5`; implementation branch remains `preview`; no new Git branch was created.
- Existing Vercel project `bits2bytes` is now verified linked to `soKrizpy/bits2bytes-v5` on `preview`.
- Latest successful Preview deployment before the backup utility additions was built from commit `c42b1bdf3acb7b8f27d5713563d36835a9cb0aa2`; target is Preview, not Production.
- No merge to `main` and no Production deployment occurred.

### Current source behavior
- `POST /api/student/login` preserves the legacy bcrypt Edge Function by default. The v5 flow is activated only when `MPIN_V5_LOGIN_ENABLED=true`.
- The gated v5 flow validates keyring configuration before reserving attempts, calls the v5 begin/finish RPCs, decrypts the envelope server-side, compares six digits with `timingSafeEqual`, generates a one-time magic-link token server-side, exchanges it with the request-scoped SSR client, and never returns Auth tokens in JSON.
- A failed Auth token exchange no longer signs out a pre-existing session. A session for a different identity or non-student role is rejected and cleared.
- Admin student list now links to the Admin MPIN page. The page provides reveal/hide and update controls; revealed MPIN auto-hides after 15 seconds.
- Admin API operations are gated separately by `MPIN_V5_ADMIN_ENABLED=true`, so Admin enrollment can be tested before switching student login to v5.
- Both rollout flags default to false in `.env.example`; no Vercel flag has been enabled.

### Verification
- CI run `46693848918` passed on commit `c42b1bdf3acb7b8f27d5713563d36835a9cb0aa2`: PostgreSQL 17 migration/RPC smoke, TypeScript, 55 unit tests, and production build.
- After that successful run, an AES-256-GCM encrypted MPIN keyring backup/restore utility and five unit tests were added under `scripts/mpin-key-backup.mjs` and `scripts/mpin-key-backup.test.mjs`. These newer changes still require a fresh successful CI run.
- Preview build was successful for the source/UI changes; the backup utility changes require their own deployment build.

### Operational blockers — do not bypass
- No KEK or recovery key has been generated/configured. No encrypted backup has been created or restore-tested.
- The backup utility encrypts the keyring with a separate 256-bit recovery key. The recovery key must be stored independently outside Vercel; it must never be stored alongside the ciphertext or in the same Vercel project.
- Vercel Preview currently has no `SUPABASE_SECRET_KEY`; the privileged key is Production-only. Do not copy a Production service key to an unprotected public Preview deployment without an explicit security decision.
- No v5 credentials have been enrolled; the 12 existing legacy MPIN values are unchanged. Do not reuse secret MPIN values from old chat context; the owner should enter chosen values directly in the protected Admin UI when it is enabled.
- No real Joni, Rifki Tabrizi, or Admin login/session tests have been run.
- No account status changes, Supabase Auth changes, Edge Function redeployments, Production secret changes, or student MPIN updates have been made.

### Read-only security findings
- `private.admin_deactivation_lock` has RLS disabled but currently grants table privileges only to `postgres`; it was not modified.
- `public.get_my_parent_hub_module(bigint)` is SECURITY DEFINER but checks `auth.uid()`, student role, and active module assignment before returning the caller's own data; it was not modified.
- Supabase leaked-password protection remains disabled; this is a pre-existing Auth project setting, not changed during this work.
- New v5 private MPIN tables remain server-only with application-role grants revoked; service-role-only public RPC wrapper grants were verified after the approved migration.

### Stage 2 acceptance
Stage 2 is not complete. Remaining gates: fresh CI after backup utility additions; create KEK and independent recovery key; create and restore-test encrypted backup; safe Preview server-secret access; Admin enrollment; all required v5 student credential enrollment; real account end-to-end tests; lockout/audit/deactivation tests; batch DEK rewrap/rotation job; final security audit. Do not report 100% until all gates pass.


## Latest verified key setup and CI — 2026-12-01

- Vercel project `bits2bytes` Preview branch now has server-only `MPIN_KEK_ACTIVE_KEY_ID` and `MPIN_KEK_KEYRING` configured. Key ID: `k2026-12-01`. These variables are Preview-branch-only; Production has not been changed.
- An independently encrypted backup was created and committed at `ops/backups/mpin-kek-backup-2026-12-01.json`. It contains ciphertext only. The backup was decrypted in memory using the separate recovery key and the restored keyring was compared with the generated Preview keyring. Temporary plaintext keyring/backup files were removed.
- A separate recovery-key file was generated and provided to the owner for download. Owner must store it offline/in a password manager. The recovery key is not in Vercel, GitHub, source, or chat text.
- Vercel Preview does not have `SUPABASE_SECRET_KEY`; the privileged Supabase key remains Production-only. `MPIN_V5_ADMIN_ENABLED` and `MPIN_V5_LOGIN_ENABLED` remain false/unset. The Admin MPIN UI and v5 login therefore remain gated; legacy student login is still the default.
- CI run `46695316673` passed on commit `459b4b48665c2d7ade0abd6f5a3f5fa77f2bebfb`: 61 unit tests across 9 files, TypeScript, production build, and PostgreSQL 17 migration/RPC smoke. Vercel Preview build also reached READY for that commit.
- No student MPIN was changed, no v5 credential enrolled, no account status changed, no production secret changed, and no production deployment/merge occurred.
- Stage 2 remains incomplete. Remaining: safe Preview server-key strategy; batch DEK rewrap/rotation job plus additive migration and CI smoke; owner confirmation that recovery key is safely stored; Admin enrollment and all required student MPIN enrollment; live Joni/Rifki/Admin end-to-end tests; final security audit.


## Latest DEK rewrap implementation and CI — 2026-12-01

- Added source-only additive migration `supabase/migrations/20261201170000_student_mpin_v5_rewrap.sql` with service-role-only encrypted-envelope keyset listing and audited DEK rewrap RPCs.
- Added `POST /api/admin/mpin/rewrap` and an Admin page control. It unwraps and rewraps only DEKs under the active KEK; MPIN ciphertext and plaintext are not read or changed.
- Rewrap uses optimistic concurrency: the RPC updates only if the stored envelope still equals the envelope originally listed. Concurrent Admin MPIN changes cause an audited `envelope_changed` failure instead of a stale overwrite. The operation is resumable and skips envelopes already using the active key.
- CI workflow now applies both MPIN migrations to disposable PostgreSQL 17 and verifies RPC grants, audit, pagination, non-Admin rejection, and stale-envelope protection.
- CI run `46696644824` passed on commit `e2d551c7efe7ec19683c12be3ef73e75d4c901e5`: 68 unit tests across 10 files, TypeScript, production build, and PostgreSQL 17 migration/RPC smoke.
- Vercel Preview deployment for that commit reached READY. KEK remains Preview-only; Admin/login rollout flags remain false/unset.
- The new DEK rewrap migration has not been applied to production Supabase. It is additive and requires explicit operation-specific owner approval.
- Stage 2 still requires owner confirmation that the recovery-key file is stored offline; approved application of the rewrap migration; safe Preview server-key access; Admin enrollment and student MPIN enrollment; live Joni/Rifki/Admin end-to-end tests; account deactivation verification; and final security audit.


## Live operational snapshot — 2026-12-02 (supersedes earlier status notes)

- Production migration history includes `20261201154316 / student_mpin_v5_envelope_and_audit` and `20261201165835 / student_mpin_v5_rewrap`.
- Read-only Supabase counts: 12 students; 5 rows in `private.student_mpin_credentials`; 7 students missing v5 credentials; 12 legacy MPIN fields remain non-null; 12 audit events total (5 update success, 6 reveal success, 1 reveal failure, no rewrap events).
- Missing credential names: Farras Fauzan, Hami, Haufan, Kenzie, Nazmi, Rayyan, Zaky. Current Auth ban check showed only Kenzie banned. This is not sufficient to determine business/operational enrollment eligibility; reconcile with owner/Admin status before enrolling. Do not mutate statuses.
- Owner reports all current login roles succeeded on the active path and an Admin MPIN save succeeded. The current login path is still the legacy path unless explicitly verified otherwise; this is not a v5 login test.
- `private.admin_deactivation_lock` RLS is disabled, but checked direct SELECT/INSERT privileges for `anon` and `authenticated` are false. Treat as defense-in-depth finding; no automatic DDL.
- README commit `5d76c25bab5a6e0df6c7e437d227d0b8342846aa` passed CI run `46828720882` including disposable PostgreSQL smoke, TypeScript, unit tests, and production build.
- Continue on `preview` only. Do not enable `MPIN_V5_LOGIN_ENABLED`, change account status, merge to `main`, or deploy Production without separate approval.


## Owner-confirmed enrollment and latest live verification — 2026-12-02

This section supersedes the earlier 5-credential snapshot above.

- Owner decision: Farras Fauzan, Hami, Kenzie, and Nazmi remain excluded from v5 enrollment. Haufan, Rayyan, and Zaky are in scope and enrollment is reported complete.
- Read-only Production Supabase verification: 12 students, 8 rows in `private.student_mpin_credentials`, 4 without v5 credentials. Presence checks confirm the three in-scope students have credentials and the four excluded students do not.
- Audit table: 18 total events; 8 successful updates. No successful DEK rewrap event yet. No MPIN values or encrypted envelope contents were queried.
- All 12 legacy `students.mpin` fields remain non-null/preserved.
- CI run [46828999138](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46828999138) passed on `preview`, commit `8d96be7d22a33af478ac01f8996229e9354e4709`: TypeScript, unit tests, production build, and PostgreSQL 17 migration/RPC smoke.
- Keep `MPIN_V5_LOGIN_ENABLED=false`. The existing successful role-login reports were on the legacy route, not proof of v5 login. Continue with live v5 E2E, lockout/deactivation, Admin authorization, rewrap, and final security/regression tests. Do not merge `main` or deploy Production.


## Controlled v5 login test — 2026-12-02 (latest)

- Production currently has 8 encrypted v5 credential rows; all 8 use active KEK key ID `k2026-12-01`. No old-key envelope exists, so no live DEK rewrap is necessary. Rewrap route/unit tests and disposable PostgreSQL pagination, idempotency, stale-envelope concurrency, and audit smoke passed; no live production rewrap executed.
- All 8 enrolled accounts have unique valid normalized contacts, confirmed Auth users, student role, and no active Auth ban. Farras Fauzan, Hami, Kenzie, and Nazmi remain excluded and have no v5 credentials.
- Production private MPIN tables have RLS enabled and no direct CRUD privileges for anon/authenticated/service_role. Public wrappers are service-role-only.
- `MPIN_V5_LOGIN_ENABLED=true` is temporarily configured only for Vercel Preview branch `preview` to enable a controlled live E2E test. Production remains unchanged and uses legacy login.
- Preview deployment READY: `dpl_3uXVwVyi1CaoXQo1qQmDf7cbbcmq`, commit `a09cd9440708ef9fdaad3c68382385a3a8f53cff`. Login URL: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app/student/login. Ask owner to test Joni; never request or repeat MPIN in chat.
- CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed both jobs.
- Still pending: actual Joni v5 login/session success, owner confirmation of offline/password-manager recovery-key custody, and final scoped regression/security review. Supabase Auth leaked-password protection is disabled (separate hardening item); Parent Hub SECURITY DEFINER advisor warning was inspected and has auth.uid/student-role/active-module checks.
- Do not enable v5 login in Production, rotate KEK, merge to `main`, or deploy Production without separate explicit approval.


## Latest live verification and logout follow-up — 2026-12-02

- Owner-confirmed live Preview browser test: student Joni successfully reached `/student`; page rendered the student's name and the message that the login session was verified. Owner confirmed the page remained authenticated after Ctrl+R.
- Audit found the student landing page had no logout control. Added a student logout button and same-origin protected `POST /api/student/logout` route. The route uses the request-scoped Supabase SSR client and `auth.signOut({ scope: "local" })`, revoking only the current browser session; it returns metadata only with no-store headers.
- Added route tests for successful local sign-out, cross-origin rejection, Supabase sign-out failure, and safe exception handling.
- CI and Preview deployment for this logout change are pending. Do not claim logout works live until CI passes, Preview is READY, and browser verification confirms redirect to login plus denial of subsequent `/student` access.
- Still outstanding for Stage 2: runtime-log review, owner confirmation that the separate recovery-key file is stored offline, final scoped security/regression review. Production, Production Supabase, and `main` remain untouched.


## Logout Admin dan Tutor — 2026-12-02

- Menambahkan tombol Keluar pada halaman Admin (`/admin/students`) dan Tutor (`/tutor`).
- Keduanya menggunakan komponen sesi bersama dan endpoint `POST /api/session/logout`; endpoint memvalidasi same-origin dan memanggil Supabase SSR `auth.signOut({ scope: "local" })`, sehingga hanya sesi browser saat ini yang dicabut.
- Setelah logout berhasil, Admin diarahkan ke `/admin/login` dan Tutor ke `/tutor/login`. Kegagalan tidak mengklaim sukses dan ditampilkan dengan pesan aman.
- Pengujian route mencakup sign-out lokal, penolakan cross-origin, error Supabase, dan exception server. CI/deployment Preview dan pengujian browser Admin/Tutor masih menunggu; jangan tandai selesai sebelum semuanya lulus.
- Endpoint ini tidak mengubah data akun, MPIN, tabel, atau konfigurasi Production.


## Dashboard session-refresh and performance remediation — 2026-12-02 (latest)

- Preview runtime logs from deployment `7db875e493161cafff177f63a65aa8a23ff6dec3` showed 14 cookie-write errors on Admin/Tutor/MPIN routes and 5 runtime timeout events (up to 300 seconds) associated with Admin/MPIN requests. These observations explain a concrete server-side failure mode; they are not a complete browser performance benchmark.
- Root cause: Supabase SSR `auth.getUser()` can refresh an expiring session and call the SSR cookie adapter. In a Next.js Server Component, `cookies().set()` is not permitted. The previous adapter allowed this exception to escape, resulting in failed or stalled page requests.
- Commit [`6f74f4b`](https://github.com/soKrizpy/bits2bytes-v5/commit/6f74f4bf5791f5607a6c8e566a4bbef58a3f39de) adds `src/middleware.ts` for protected Admin/Tutor/Student routes. It refreshes Supabase sessions before rendering, propagates refreshed cookies to the downstream request and response, skips public login pages, and avoids an Auth round-trip when no session cookie exists.
- `src/lib/supabase/server.ts` now safely ignores cookie writes attempted from Server Components; Route Handlers and Server Actions retain normal cookie persistence. Page-level role authorization remains server-side and still checks the trusted `profiles.role`; middleware is not a substitute for role authorization.
- Added `src/middleware.test.ts`: refresh-cookie propagation, no-session fast path, and public-login bypass.
- GitHub Actions [run 46866789517](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46866789517) passed: TypeScript, unit tests, production build, and disposable PostgreSQL 17 migration/RPC smoke.
- Vercel Preview deployment [`dpl_4ApwnG6nTR1wXjx64LZaqBYgfwD9`](https://vercel.com/sokrizpys-projects/bits2bytes/4ApwnG6nTR1wXjx64LZaqBYgfwD9) is READY on branch `preview`. Production, Supabase schema/data, `main`, and the production domain were not changed.
- **Live browser performance acceptance remains pending.** The owner must compare first-load and refresh behavior for Admin, Tutor, and Student on the Preview branch URL, confirm sessions remain valid, and report whether Admin is responsive. After real page requests, inspect Preview runtime logs for recurrence of cookie-write errors or 300-second timeouts. Do not claim the overall dashboard performance issue is fully resolved until this live check passes; no numeric LCP/TTFB benchmark has yet been collected.


## Admin student-list performance optimization — 2026-12-02

- Inspection of the active `admin-list-users` Supabase Edge Function found an N+1 Auth lookup: it called `auth.admin.getUserById(profile.id)` once for every profile, although the Admin student-list page only renders student ID, display name, and WhatsApp contact.
- The Preview application no longer invokes that Edge Function for the student list. New server-only helper `src/lib/admin/list-students.ts` runs after the existing `requireAdmin()` trusted-role check, selects only student profiles, then fetches student details in one batched `IN` query. It does not read MPIN data or Auth user records.
- No Supabase Edge Function, database schema, production data, MPIN credential, login, logout, or Production environment was changed. The existing Edge Function remains untouched for other callers.
- Added `src/lib/admin/list-students.test.ts` covering batched query behavior, empty result handling, and both query-failure paths.
- Commit [`e801b0d`](https://github.com/soKrizpy/bits2bytes-v5/commit/e801b0d48d05ff29418be3ccbef8036f9ff72be7) is on `preview`.
- GitHub Actions [run 46868387861](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46868387861) passed: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- Vercel Preview deployment [`dpl_GF1HUNH9joo1iy1iyE8h55ihfwxg`](https://vercel.com/sokrizpys-projects/bits2bytes/GF1HUNH9joo1iy1iyE8h55ihfwxg) is READY.
- **Live performance acceptance remains pending.** The owner must test the Admin student list on Preview, confirm all expected students and MPIN-management links remain present, and compare perceived initial-load and refresh speed. No numeric browser timing benchmark has yet been collected. Tutor and Student performance are still open items if they remain slow after this Admin optimization.


## Final Stage 2 technical review — 2026-12-02 (latest)

This entry supersedes older conflicting pending-status notes above.

- Current source branch: `preview`; latest code commit before this documentation update: `b240374f1dbe3228a1a90c6f08c3c1e051191b2c`.
- Added fail-closed same-origin validation: browser state-changing endpoints reject missing/malformed Origin, foreign Origin, and cross-site Fetch Metadata. Added regression coverage.
- Added explicit v5 login regression proving an Auth-banned account cannot create a session even with a correct MPIN.
- CI run [46871599075](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46871599075) passed: typecheck, unit tests, production build, and disposable PostgreSQL 17 migration/RPC smoke covering lockout, audit, role authorization, grants, legacy isolation, and rewrap concurrency.
- Preview deployment [`dpl_8wqVUqzY1Nuz33iRsNzjHLUEjxRr`](https://vercel.com/sokrizpys-projects/bits2bytes/8wqVUqzY1Nuz33iRsNzjHLUEjxRr) is READY. Recent 50-minute Preview runtime logs returned no error/warning events.
- Read-only Production check: 8 v5 credential envelopes; all use active KEK ID `k2026-12-01`; no old-key envelopes, so live DEK rewrap is unnecessary. Audit totals: 8 successful updates, 13 successful reveals, 3 failed reveals. No plaintext MPIN or envelope payload was queried.
- Private MPIN tables have RLS enabled and no direct grants to application roles; private implementations are postgres-only; public RPC wrappers are service_role-only.
- Reviewed residual Supabase advisor findings without changing Production: Auth leaked-password protection disabled; Parent Hub `get_my_parent_hub_module` SECURITY DEFINER warning remains but function checks caller identity, student role, and active module assignment; legacy `private.admin_deactivation_lock` has RLS disabled but grants only to postgres. Treat these as separately scoped hardening tasks requiring explicit approval.
- Production student login remains on legacy path. Preview-only v5 login remains the controlled test path. No Production configuration, schema/data, Auth settings, Edge Function, `main`, or production deployment changed.

**Stage 2 technical work is complete pending owner acceptance.** Do not report 100% until the owner confirms the separately supplied recovery-key file is stored offline/password manager and runs a short browser regression on the latest Preview for Admin MPIN reveal/update plus Admin/Tutor/Student logout after the strict Origin change. No secrets or MPINs should be requested in chat.


## Final Stage 2 owner acceptance and closure — 2026-12-02

**Stage 2 is 100% complete for the controlled Preview scope.** This final record supersedes earlier chronological statements that Stage 2 was pending or incomplete.

- Owner confirmed the separately supplied recovery-key file is stored safely.
- Owner completed all six final browser regression checks on the latest Preview build: Admin MPIN reveal/hide and auto-hide; Admin MPIN update using the existing value; Admin logout and protected-route denial; Tutor login/logout and protected-route denial; Joni student v5 login/logout and protected-route denial.
- CI run [46871599075](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46871599075) passed TypeScript, unit tests, Next.js production build, and PostgreSQL 17 migration/RPC smoke covering lockout, audit outcomes, Admin authorization, service-role-only grants, legacy isolation, and DEK rewrap pagination/idempotency/concurrency.
- Latest Preview deployment: [READY](https://vercel.com/sokrizpys-projects/bits2bytes/A3ta7VihsKjQPxM5xoDabZxV3ic4), branch `preview`, source commit `3f51305bfe0f89351bdfc053621e1a9a7740e4d0`. The last 50-minute Preview runtime-log query returned no error/warning records.
- Production student login remains on the legacy path. No Production Vercel setting, Production Supabase setting/data/schema, account, MPIN, Edge Function, or `main` branch was changed for this closure. Production rollout and merge to `main` remain separately gated.
- Separate project-wide findings remain documented, not silently changed: Supabase Auth leaked-password protection is disabled; the Parent Hub SECURITY DEFINER advisor finding was reviewed and its function checks caller identity, student role, and active module assignment; `private.admin_deactivation_lock` has RLS disabled but grants only to postgres.
- Owner reports dashboard responsiveness improved, but no numeric LCP/TTFB benchmark was collected. Quantitative performance measurement remains a separate follow-up and does not reopen Stage 2 acceptance.
- README.md and docs/ROADMAP.md were updated alongside this handoff. Documentation-only commits were made on `preview`; no source-code behavior was changed in the closure commits.

**Next stage: Stage 3 — Lesson Engine.** Continue to use only `preview`; do not create branches, merge to `main`, or change Production without explicit owner approval.

## Stage 3 contract baseline — 2026-12-02

- Owner selected **Begin to Scratch**, module ID `11`, as the first Lesson Engine curriculum. All 16 topic rows have stable `engine_topic_id` values; use `topics.id` for database relations and `engine_topic_id` for stable content identity.
- Approved Stage 3 implementation contract: [`docs/LESSON_ENGINE_CONTRACT.md`](LESSON_ENGINE_CONTRACT.md), commit `7aeb09477c2298a84464dafcd4d8db7be57fb64c`.
- Contract defines the shared six-stage Lesson Workspace (brief, materials, practice, check, challenge, submission), required main-project submission, tutor report draft/submit lifecycle, and formal Quiz unlock only after a submitted report for the same student/topic.
- Critical read-only security finding: authenticated users currently have SELECT access to `topics.lesson_content`, which embeds answer keys in `lesson_content.quiz` and some learning-path nodes. Authenticated also has column SELECT privilege on `quiz_questions.correct_option`. Before student-facing Lesson/Quiz release, an additive security migration must remove direct answer-bearing reads and expose only sanitized content; scoring and immutable snapshot creation must be server/database-authoritative.
- Existing `complete_student_topic_stage` currently couples the formative `check` stage to a formal Quiz attempt and permits skipping `submission`; Stage 3 migration must separate Check from formal Quiz and make main-project submission mandatory. Optional Challenge remains skippable.
- Existing formal Quiz content in `lesson_content.quiz` is 5 questions/topic with 4 options. Existing attempt storage caps attempts at two; preserve current behavior until owner separately decides otherwise. No pass threshold or pass/fail completion policy has been approved.
- No source code, Supabase schema/data, Production configuration, deployment setting, or `main` branch was changed while preparing this contract. Next: implement additive migration and server-side contracts on `preview`, test against disposable PostgreSQL, then build the reusable Student/Tutor flows.


## Stage 3 owner decisions — Quiz best score and lesson review access — 2026-12-02

Owner-confirmed rules to carry into implementation:

1. Each student gets exactly two formal Quiz attempts per topic. Preserve both attempts and immutable snapshots.
2. Parent Hub must display the best score across attempts, not the latest score. Calculate it from trusted persisted attempts scoped to student + topic; one attempt means that score is the best so far.
3. Students may reopen materials for any topic previously released to them, even after completion. This is read-only review: never reset progress, submission, tutor report, attempts, snapshots, or Parent Hub result. Never use review access to bypass topic release/assignment checks.
4. Keep answer-key isolation in force for both current and historical lesson content. No client-provided score is trusted.

See docs/LESSON_ENGINE_CONTRACT.md, section 13, for acceptance tests. No database or Production change is authorized by recording these decisions.


## Stage 3 live database reconciliation — 2026-12-02

Read [docs/STAGE3_DB_BASELINE_AUDIT_2026-12-02.md](STAGE3_DB_BASELINE_AUDIT_2026-12-02.md) before writing any Stage 3 SQL.

- Read-only Supabase inspection found the existing live Lesson Engine domain tables and functions. However, `preview/supabase/migrations` contains only the two MPIN v5 migration files while the live Supabase migration history contains many earlier migrations. This schema/migration drift is a blocker: do not add/apply a new migration until the canonical migration baseline is restored and a clean disposable PostgreSQL 17 database can be built from it.
- `private.complete_student_topic_stage` currently requires a formal Quiz attempt for `check` and allows `submission` to be skipped. The target contract is formative Check independent of formal Quiz, optional/skippable Challenge, and mandatory main-project Submission using a separate evidence record.
- `save_topic_quiz_attempt_with_snapshot` enforces the current two-attempt cap but accepts caller-provided score and snapshot and does not enforce a same-student/same-topic submitted tutor report. Replace with trusted score/snapshot calculation and report gating.
- Authenticated direct SELECT currently exposes `topics.lesson_content` (which contains answer-bearing Quiz JSON) and legacy `quiz_questions.correct_option`. UI hiding is insufficient; revoke the exact direct read paths and test PostgREST access.
- Existing topic release is based on active module/assignment/meeting state. Implement durable historical-release semantics so previously released topics remain reviewable after completion without opening never-released topics.
- Existing Parent Hub RPC returns Quiz attempt history but must also derive best score from persisted attempts. Keep both attempts visible and use max(score), never latest score.
- User-confirmed rules remain: exactly two attempts per topic; Parent Hub shows best score; old released materials can be reopened without resetting progress; no pass threshold or certificate policy is implied.
- No Supabase mutation, production setting/deployment change, or main-branch change was made during this audit. Latest docs-only commits are on `preview`.

Stage 3 is recorded at 50% (5/10 preparation/design gates): application/curriculum audit, owner-approved implementation contract, live DB behavior audit, exact 71-entry migration ledger reconciliation, and cross-repository source provenance mapping are complete. Candidate migration sources exist for 68/71 records across bits2bytes-v5/preview, b2b-v3/preview, b2b-v2/main plus release/preview-audit-20261026, and my-lms/main; 3 remain missing. Their current live effects are visible (meeting topic FK, report-only guard now present in the later report RPC, and announcement UI columns), but the original SQL bodies are not recovered. Nine newly recovered historical files were cross-checked against live catalog objects. Caveats: some file headers still say PENDING; engine_progress has materially evolved from its original file; activate_learning_path is currently SECURITY INVOKER although the candidate file defined SECURITY DEFINER; and some sources include UPDATE backfills/policy changes. Do not replay them until reviewed. See docs/STAGE3_MIGRATION_SOURCE_RECONCILIATION_2026-12-02.md. This is not 50% Lesson Engine feature delivery: no Lesson Engine UI or Stage 3 schema changes are implemented. Next work is to recover or authoritatively snapshot the 3 missing sources, verify them, build a schema-only baseline, and test on disposable PostgreSQL 17.


## Stage 3 isolated Supabase test tables — 2026-12-02

Owner explicitly approved creating isolated test tables inside the existing Supabase project (no new Supabase project or paid branching). The following six additive tables now exist in `public`, all prefixed `stage3_test_`:

- `stage3_test_student_topic_stage_progress`
- `stage3_test_student_topic_submissions`
- `stage3_test_topic_release_events`
- `stage3_test_session_reports`
- `stage3_test_topic_quiz_attempts`
- `stage3_test_topic_quiz_attempt_snapshots`

Safety boundaries:
- No existing production table, row, function, policy, Auth account, or Edge Function was changed. New test tables reference existing student/topic/meeting/profile identities through foreign keys but hold their own independent records.
- RLS is enabled on all six tables. Direct table privileges are revoked from `anon` and `authenticated`; only trusted server-side `service_role` has table privileges. No public Data API client access is intended.
- Quiz attempts are limited to attempt numbers 1 and 2 per student/topic; attempt and snapshot rows reject UPDATE/DELETE to preserve test history.
- No test records have been seeded. Do not use real student-facing flows until server routes explicitly target the test tables and all authorization checks are in place.
- Migration source is tracked on `preview`: `supabase/migrations/20261202195100_stage3_lesson_engine_test_tables.sql` and `supabase/migrations/20261202195200_harden_stage3_test_trigger_search_path.sql`.
- Supabase migration application and post-apply checks succeeded. The initial trigger search-path advisor warning was corrected. The remaining RLS-no-policy informational findings for these tables are intentional: application roles have no grants; only service_role can access them. Existing unrelated advisor findings remain unchanged.

This isolated schema work does not close the migration-source reconciliation blocker for changes to existing core tables. Stage 3 feature delivery remains unimplemented; keep its roadmap percentage unchanged until Lesson Engine code and acceptance tests are delivered. Once the test flow is stable, prepare a separate reviewed migration that maps the proven behavior to the existing primary tables; do not rename/drop/swap production tables automatically.


## Stage 3 — first Lesson Engine vertical slice — 2026-12-02

Implementation has started on `preview` using the six isolated `stage3_test_*` tables. This is an initial student-side vertical slice, not completion of Stage 3.

Delivered in source:
- Server-side student role verification continues to use the existing `requireStudent()` guard and trusted `profiles.role`.
- First curriculum is module 11, Begin to Scratch. The student topic list is derived from the existing active assignment plus released past meetings; it also checks the isolated durable release-event table for prior access.
- New Student Lesson routes: `/student/lessons` and `/student/lessons/[topicId]`; Student home now links to the lesson list.
- One reusable six-stage client workspace: Brief, Materials, Practice, Check, Challenge, Submission.
- Formal Quiz is not rendered in the Lesson workspace. Check is a non-scored reflection.
- Student-facing content is loaded through the server-only Supabase admin client after verifying the student's own session and release status. The payload includes only learningPath/challenge content; answer-key fields are recursively stripped, and formal Quiz/legacyQuiz arrays are not returned.
- Stage progress writes use only the isolated test progress table. Server route enforces ordered completion; only Challenge may be skipped; Submission cannot be marked complete until a project record exists.
- Main project URL/note submissions write only to the isolated test submission table, require Brief/Materials/Practice/Check completion, validate URL and length, and update the student's existing topic row on resubmission.
- State-changing routes use same-origin checks, strict JSON parsing, trusted session role, server-derived student identity, and no-store responses.

Current source commits (all on `preview`):
- `5444866166848cc6964202e7bfb0b30bf4954e3c` — isolated server-side student lesson data access.
- `abb83e60becd33cd89c7f4513bca2c313f7d7399` — stage progress route.
- `ec017225f6d093a671ae410c3e03c9ee1087690a` — required project submission route.
- `c0529d06f1e4e18433c959c729e521cebc501cb7` — reusable six-stage workspace UI.
- `a2e76ad9c5f4378deaa91d4fb380226d7295488f` — released topic workspace route.
- `5d4c0c00a382158cf75b7ec340b7609cfd1fd19f` — Begin to Scratch topic list.
- `ebf1174d2e240c2cb8d0c65944070b0a0af761a7` — link Student home to Lesson Engine.

Verification status at this checkpoint:
- Vercel Preview deployment for `ebf1174` is building; no successful build result has yet been recorded.
- GitHub workflow-run lookup for this commit returned no workflow runs; do not claim CI passed.
- No browser acceptance test has been run yet.
- No test data was inserted into the six test tables.
- No production table, Auth account, MPIN flow, Production environment, or `main` branch was changed.

Known next work before calling this slice complete:
1. Wait for Preview build; fix any type/build errors.
2. Add unit and route tests for answer-key stripping, release authorization, stage ordering, Challenge skip, Submission prerequisite, same-origin rejection, and idempotent resubmission.
3. Add durable release-event capture for topics already released before an assignment/meeting is deactivated; currently the reader honors stored events, but event creation/backfill is not yet implemented.
4. Implement tutor report draft/submit against the isolated report table, with same student/topic and submitted project prerequisite.
5. Implement separate Quiz GET/submit against isolated attempts/snapshots, report gate, server-side scoring, two immutable attempts, and Parent Hub best-score aggregation.
6. Add regression checks and owner browser acceptance before raising the Stage 3 percentage.

Keep the roadmap Stage 3 percentage at **50%** until the vertical slice passes automated and browser verification and the remaining tutor/Quiz/Parent Hub scope is delivered. No switch to production tables or automatic table renaming is permitted; a reviewed migration must map the validated test behavior into the existing primary schema.


## Stage 3 — first Lesson Engine slice: verification and release history — 2026-12-02

- Student lesson content sanitizer was extracted into a pure module and has unit coverage for recursive removal of correctOption, answer_index, correct_answer, correct_option, and nested answer keys. The sanitizer returns only learningPath, challenge, and optional duration; it never returns quiz or legacyQuiz.
- Durable first-seen release capture is implemented: when a student opens the lesson list/workspace while the existing module assignment and past meeting are valid, the server records an idempotent meeting release event in stage3_test_topic_release_events. The event is retained for read-only review after later assignment/meeting deactivation. The event source is the exact meeting ID and has a unique key.
- The release-event unique constraint and non-null source reference were applied to the isolated test table and tracked in additive migrations. Supabase verification confirms all six test tables have RLS enabled; anon and authenticated cannot SELECT; only service_role can SELECT. The release-event table is empty until an authorized student opens a released topic.
- GitHub Actions run 46897918579 passed TypeScript, unit tests (including answer-key isolation tests), Next.js production build, and existing disposable PostgreSQL MPIN migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46897918579
- Vercel Preview deployment dpl_3C3CfQpEX57MhYf1cWwTv4kGwUrY is READY for commit ee0b50d on preview: https://vercel.com/sokrizpys-projects/bits2bytes/3C3CfQpEX57MhYf1cWwTv4kGwUrY
- Browser acceptance has not yet been performed by the owner. The first-slice UI is available at /student/lessons after Student login. The full Lesson Engine, Tutor Report, formal Quiz, and Parent Hub integration are not complete.
- No test rows have been seeded; no existing primary tables, MPIN/login/logout, Production settings, or main branch were changed.

Stage 3 remains at 50%. Remaining gates: Tutor Report draft/submit, Quiz report gate and trusted scoring with exactly two immutable attempts, Parent Hub best-score display, durable review regression tests, route-level authorization tests, and owner browser acceptance. Do not switch the application to primary tables until these gates pass and a separate migration is reviewed.


## Stage 3 — Tutor Report first slice — 2026-12-02

- Tutor dashboard now links to a report queue for past Begin to Scratch meetings owned by the signed-in Tutor. The queue lists only students associated with those meetings.
- Tutor report detail and API routes revalidate the signed-in account through the existing trusted profiles.role=teacher guard, verify meetings.teacher_id matches auth.uid(), and verify the student belongs to the meeting.
- Drafts and submissions are written only to stage3_test_session_reports. One row per meeting/student is preserved; saving an edit increments version and returns the report to draft, and submitting updates that same row.
- Tutor submission is blocked until the same student/topic has a submitted main-project record in stage3_test_student_topic_submissions. The server sets tutor_id, topic_id, student_id, meeting_id, version and timestamps; it does not trust client-supplied identities or status.
- Competencies are stored as a JSON object. Only published topics in module 11 are eligible.
- Latest source commit before this documentation note: 8c89b21a04d33af004fba6c2b65ded07812daa3e on preview. GitHub Actions run 46898640498 passed TypeScript, unit tests, Next.js production build and existing disposable PostgreSQL migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46898640498
- Vercel Preview deployment dpl_Eww7wTkrYXZugS1QMCxHCdozywf9 is READY: https://vercel.com/sokrizpys-projects/bits2bytes/Eww7wTkrYXZugS1QMCxHCdozywf9
- Owner browser acceptance remains pending. Tutor reports still do not unlock a working formal Quiz yet; the Quiz gate, server scoring, two immutable attempts and Parent Hub best-score view are the next implementation gates.

Stage 3 remains at 50%; this is an in-progress implementation checkpoint, not feature completion. No primary report, progress or Quiz table has been changed. No Production deployment/configuration, Auth account, MPIN/login/logout flow, or main branch was changed.


## Stage 3 — Student, Tutor, Quiz and Parent Hub vertical slice — 2026-12-02

### Implemented on preview
- Student Lesson Engine for Begin to Scratch module 11: released topic list and reusable six-stage workspace (Brief, Materials, Practice, Check, Challenge, Submission).
- Student lesson payload is server-authorized and strips answer-key fields recursively. Formal Quiz content is excluded from Lesson Workspace payloads.
- Student stage progress and required main-project evidence use only the isolated stage3_test_* tables. Challenge can be skipped; Submission cannot be skipped. Previously submitted project evidence is read-only on material revisit; identical retry is idempotent and changed content is rejected.
- First-seen release events are persisted idempotently from valid past student meetings so later assignment/meeting deactivation does not revoke read-only review access.
- Tutor dashboard has a report queue and per-student/per-meeting report form. Tutor identity and meeting ownership are revalidated server-side. Drafts and submit state use the isolated test report table; submit requires the same student's project evidence. Editing a submitted report returns it to draft and closes the Quiz gate until re-submitted.
- Formal Quiz is a separate route, unlocked only after project submission and a submitted tutor report. It displays exactly five questions/four options, requires answer review before submit, and allows exactly two attempts.
- Quiz score is computed server-side in SECURITY DEFINER RPC stage3_test_submit_quiz_attempt. An advisory transaction lock serializes attempts; attempt/snapshot rows are immutable; client-provided score/attempt number are not accepted. Correct answers/explanations are returned only after that attempt is persisted.
- Parent Hub is inside Student Workspace (no parent login) and shows each released topic's best score (MAX across attempts), both attempt scores, project/report state, and a link to reopen material.

### Verification
- Live Supabase quiz-content audit: all 16 published Begin to Scratch topics have exactly five Quiz questions; all 80 questions have exactly four options and valid answer_index values.
- Transactional RPC smoke test on the existing Supabase project: attempt 1 scored 100; attempt 2 scored 20; bestScore remained 100; attempt 3 was blocked; UPDATE of an attempt was blocked by the immutability trigger. The smoke test ran inside BEGIN/ROLLBACK. Follow-up counts confirmed zero rows remain in release events, submissions, reports, quiz attempts, and quiz snapshots.
- Supabase privilege verification: all six stage3_test_* tables have RLS enabled; anon/authenticated cannot SELECT; service_role can SELECT. Quiz RPC execute privilege is denied to anon/authenticated and granted only to service_role.
- GitHub Actions run 46899952434 passed TypeScript, unit tests, Next.js production build and the existing disposable PostgreSQL MPIN migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46899952434
- Vercel Preview deployment dpl_EYdhfKGKDSugWmapAWguULsBp3uz is READY for commit b3997b0: https://vercel.com/sokrizpys-projects/bits2bytes/EYdhfKGKDSugWmapAWguULsBp3uz
- Preview routes included in build: /student/lessons, /student/lessons/[topicId], /student/lessons/[topicId]/quiz, /student/parent-hub, /tutor/reports and /tutor/reports/[meetingId]/[studentId].
- Owner browser acceptance has not yet been performed. Do not describe the full feature as production-ready until student/tutor browser regression passes.

### Boundaries and remaining work
- Stage 3 roadmap percentage remains 50% pending owner browser acceptance and route-level negative tests. This is deliberately conservative; the implementation slice is present but not yet accepted in the browser.
- All application writes remain on the six isolated stage3_test_* tables. No existing primary progress/report/quiz table has been modified or swapped. No Production configuration/deployment, Auth account, MPIN/login/logout behavior, or main branch was changed.
- Next: owner browser acceptance with the approved student/tutor test accounts; verify topic release list, six-stage progress, project read-only revisit, tutor report draft/submit gate, two Quiz attempts, best-score Parent Hub, and access-denied cases. Then add route-level tests and plan a separately reviewed mapping migration from test tables to existing primary tables. Do not automatically rename or swap tables.


## Stage 3 — route-negative verification checkpoint — 2026-12-02

- Added and executed 15 new API rejection-path tests across Student progress, Student Quiz attempt, and Tutor report submit handlers.
- `package.json` now defines `prebuild: npm test`, ensuring Preview deployments run the Vitest suite before Next.js production compilation.
- Latest successful Preview build passed **102 tests / 18 files**, followed by Next.js compile, lint/type validation, static generation, and route output.
- Latest successful Preview deployment is READY for commit `f622e8e28150593e72940c2d92c1be2ef7360221`: https://bits2bytes-mgupx0eux-sokrizpys-projects.vercel.app
- Keep Stage 3 at **50%** until owner browser acceptance on Preview. Do not claim 70% or mark browser acceptance complete without the owner's actual Student and Tutor walkthrough.
- Browser acceptance must cover: released topic list; six stages and stage order; project submission and read-only revisit; Tutor report draft and submit; Quiz locked before report and unlocked after report; exactly two attempts; best-score Parent Hub; cross-account denial.
- Continue to use only branch `preview` and isolated `stage3_test_*` tables. Do not change primary tables, Production, Auth accounts, MPIN/login/logout, or merge to `main`.


## Stage 3 audit continuation — 2026-12-02

- Active branch remains `preview`; no new branch, merge, Production change, or primary lesson-content mutation was made.
- Read-only audit report: `docs/STAGE3_BEGIN_TO_SCRATCH_CONTENT_QUALITY_AUDIT_2026-12-02.md`.
- All 16 Begin to Scratch topics have material nodes and one challenge payload; all 80 formal Quiz questions have 4 options and a valid answer index.
- Topics 1–10 have 7 duplicate content/explanation pairs each, duplicate code samples, an embedded formative node titled `Cek Pemahaman` under type `practice`, and legacy Quiz/tryout text. Topics 11–16 use a newer structure without those flagged patterns.
- Renderer now routes those formative nodes into Check, not Practice; the answer key remains stripped.
- Student submission API now requires an explicit Challenge `completed` or `skipped` decision before submission. The challenge remains optional.
- Student project submission copy now accurately states that evidence is read-only after first submission.
- Tutor report success copy now accurately describes the Quiz prerequisite as satisfied after submission.
- Student/tutor and Quiz/Parent Hub source audits are recorded in the content-quality audit document. The audit flagged two items for owner decision/review: minimum non-empty Tutor report content, and zero-row updates when a meeting's assigned Tutor changes.
- Current test-table counts at the audit checkpoint: 16 release events, 6 progress rows, 1 project submission, 0 reports, 0 attempts, 0 snapshots. These are retained test records, not production rows.
- Vercel check on recent commits currently reports the build-rate-limit/quota page. No successful build/typecheck result is claimed for these latest changes. GitHub Actions push-run lookup returned no runs for the audit commit.
- Stage 3 remains at 50% pending verified automated/build checks, full owner browser acceptance, and the remaining security/regression and migration-readiness audits.


## Security/regression audit continuation — 2026-12-02

- Live Supabase metadata confirms all six Stage 3 test tables have RLS enabled, no RLS policies, and no anon/authenticated table grants; service_role and postgres are the only granted roles.
- Quiz SECURITY DEFINER RPC is owned by postgres, fixed search_path, and executable only by service_role (anon/authenticated EXECUTE false).
- Student content sanitizer removes all answer-bearing keys found in the 16 audited learning paths (only `correctOption` was present).
- Fixed false-success handling for Tutor report draft save and submit when UPDATE/INSERT affects no row. Commits: `2a1765090857dcd2ac5efeb7ef5c8d29a1272df0`, `f817af44114b4e3bf9bce094413727ad341a7e17`.
- Audit report expanded with security findings and open decisions. Latest audit doc commit: `df23ebe9748e8263c61b5afd1b0f855f80d7a61a`.
- Owner decisions still needed: minimum report content; policy for report visibility/ownership when meeting tutor changes; admin-release authorization/audit workflow.
- No new data rows or production records changed during this security audit.
- Vercel build remains blocked by deployment build-rate limit; no successful latest build/typecheck is claimed. Stage 3 remains 50%.


## Migration-readiness audit — 2026-12-02

- Compared live columns and constraints for all six Stage 3 test tables against current primary candidates.
- Confirmed two new primary structures are needed: dedicated student/topic project submissions and durable topic release events. Do not repurpose `challenge_submissions`.
- Primary stage-progress table allows only completed/skipped and requires completed_at; test table allows in_progress. A cutover mapping/schema decision is required.
- Primary session_reports has different field names and no topic_id; topic must be derived from meeting and report semantics need owner-approved mapping.
- Primary Quiz attempt IDs are integer while test IDs are UUID; snapshot FK requires an explicit source-to-target ID map. Primary quiz attempts also lack quiz_version.
- Added mapping and safe cutover/rollback sequence to `docs/STAGE3_BEGIN_TO_SCRATCH_CONTENT_QUALITY_AUDIT_2026-12-02.md`.
- Latest migration-readiness documentation commit: `7e0981cda4c990ee786af6a7480d227fbd344d40`.
- No primary tables, application routing, test rows, or production settings were changed.
- Migration design is documented but not approved/executable; owner decisions and browser acceptance remain outstanding.


## Role-based regression matrix prepared — 2026-12-02

- Added an execution-ready Admin, Tutor (Rifki Tabrizi), Student (Joni), security/API-negative, and cross-role regression matrix to `docs/STAGE3_BEGIN_TO_SCRATCH_CONTENT_QUALITY_AUDIT_2026-12-02.md`.
- Matrix includes expected outcomes and evidence requirements for release scoping, six-stage lesson flow, formative Check, optional Challenge decision, immutable project submission, Tutor draft/submit/reset/resubmit, Quiz gate, exactly two immutable attempts, server-calculated best score, Parent Hub, historical read-only revisit, answer-key sanitization, direct database/RPC denial, malformed requests, cross-account access, and MPIN/login/logout regression.
- The matrix is a plan, not a passed test report. It must be executed against a successful Preview deployment containing current source.
- New documentation commit: `678b3342a3afa62e99d52212c7b9876262f1e9ad` on `preview`.
- No application source, Supabase schema/data, primary tables, Production, Auth accounts, or MPIN behavior changed in this documentation-only step.
- Stage 3 remains 50%. Vercel deployment remains quota-blocked; do not retry before quota reset. Owner browser acceptance and the three open policy decisions remain outstanding.


## Admin release authorization audit — 2026-12-02

- Inspected the recursive `preview` source tree. Admin UI currently includes login, student list, and MPIN management; Admin APIs include session verification and MPIN management/rewrap. No Admin Lesson Engine release page/API/action exists in the inspected app tree.
- `requireAdmin()` verifies Auth identity and the caller's own Admin profile, but there is no release capability built on top of it.
- Joni's 16 manual `admin_release` rows are isolated test fixtures created directly in `stage3_test_topic_release_events`; they are not evidence of a working Admin release interface.
- Added the detailed finding and safe implementation requirements to `docs/STAGE3_BEGIN_TO_SCRATCH_CONTENT_QUALITY_AUDIT_2026-12-02.md`.
- Latest Admin release audit documentation commit: `11fc8bd75be56d10c36e8b7d854fec8082345e3f` on `preview`.
- No app source, Supabase schema/data, primary tables, Production, or account settings changed in this audit.
- Do not expose the service-role release helper through a client-facing route. Admin-only authorization, target validation, append-only audit fields, idempotency, same-origin protections, and cross-role denial tests must be implemented before general release management.
- Stage 3 remains 50%; deployment/build quota and owner browser acceptance remain outstanding.


## Auth/API regression audit and README update — 2026-12-02

- Read the latest `README.md` and audited the current `preview` auth boundary: Student MPIN login, trusted role guard, Admin/Tutor session endpoints, middleware, logout routes, Lesson Engine student write routes, and Tutor report write routes.
- Confirmed source-level behavior: legacy Student MPIN verifier remains the default; v5 login remains behind `MPIN_V5_LOGIN_ENABLED`; trusted authorization uses the caller's `profiles.role`, not `user_metadata`; logout revokes only the local SSR session; Lesson Engine APIs perform independent server-side role/ownership/release checks.
- Added route-level tests:
  - `src/app/api/admin/session/route.test.ts`
  - `src/app/api/tutor/session/route.test.ts`
- Commits: Admin session route tests `5ca0c5a24ec5c49f7806173712a2c0bfccc806a0`; Tutor session route tests `b90034a19d9e63bd9d8d8b9c88d9a9663f8ac291`; README status update `d6191ceb14722a6bd219b890c5502290e8b92981`.
- Detailed source audit: `docs/STAGE3_AUTH_API_REGRESSION_AUDIT_2026-12-02.md`.
- The new tests and README are committed on `preview`. CI has not yet reported a run for the latest HEAD; do not claim test/typecheck/build success. Middleware and protected dashboard route-level tests remain open.
- No real login attempt, Auth session mutation, MPIN attempt, MPIN credential, Supabase schema/data change, Production change, Vercel deployment, or `main` merge was performed.
- Stage 3 remains **50%** pending successful CI, remaining middleware/dashboard/cross-role tests, and owner browser acceptance.


## Middleware regression coverage follow-up — 2026-12-02
- Corrected the earlier audit inventory: `src/middleware.test.ts` already existed and covered public login bypass, no-cookie fast path, and refreshed-cookie propagation to request/response.
- Added tests for chunked Supabase auth cookie recognition and rejection of an unapproved Supabase project URL before Auth client creation.
- Commit: `cc772a94b02fc5b2327ae48093d9ffc3dcb193f9` on `preview`.
- No test execution, typecheck, build, CI run, browser acceptance, deployment, or Supabase mutation is claimed. Stage 3 remains 50%.
- Remaining auth regression work: inspect and add server-page guard coverage for Admin/Tutor/Student dashboard roots where practical; then obtain a full GitHub Actions run and owner browser acceptance.


## Dashboard role-guard test coverage — 2026-12-02
- Inspected the actual app tree: Admin's protected landing surface is `/admin/students` (not `/admin`); Tutor and Student landing pages are `/tutor` and `/student`.
- Added page-level Vitest tests for trusted-role guard redirects, propagation of infrastructure errors, and prevention of downstream data access before authorization.
- Files: `src/app/admin/students/page.test.ts`, `src/app/tutor/page.test.ts`, `src/app/student/page.test.ts`.
- Test additions and fixture correction commits: `bad2cf0`, `9c36241`, `4f62318`, `95434f8`, `eb5bb8d`, `1aefa57` on `preview`.
- No tests, typecheck, build, CI run, browser acceptance, deployment, or Supabase operation has been performed/verified by this change. Stage 3 remains 50%.

## CI verification follow-up — 2026-12-03

- Current verified branch HEAD at the time of this record: `baa95a079e47add0466c93950605848f852a3c6f` on `preview`.
- GitHub Actions run #256, ID [47073735746](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47073735746), completed successfully for this exact commit.
- `validate` passed: dependency installation, TypeScript typecheck, all Vitest unit tests, and Next.js production build.
- `migration-smoke` passed: disposable PostgreSQL 17 fixture, MPIN schema migration, DEK rewrap migration, and MPIN RPC/audit/grants/legacy-isolation checks.
- The failure in run #255 was caused by Vitest JSX transform requiring a global React binding in three dashboard page tests. Commit `baa95a0` configures `esbuild.jsx: "automatic"`, matching Next.js runtime behavior; run #256 verifies the correction.
- Vercel Preview deployment for `baa95a0` is READY: [deployment](https://vercel.com/sokrizpys-projects/bits2bytes/3rrBBPocZfeLgriLSMFeDaaVyvXz). No additional deployment was needed.
- CI and Preview build gates are now green, but owner browser acceptance for Admin, Tutor, and Student is still pending. Keep Stage 3 at **50%** until that acceptance and remaining UX/content acceptance are recorded.
- No Production deployment, `main` merge, primary Supabase mutation, Auth account/session change, MPIN credential change, or rollout-flag change was performed.
- Next: run the approved Preview browser regression matrix (Admin, Tutor Rifki, Student Joni), including Lesson Engine rendering, release visibility, project submission, Tutor report gating, two Quiz attempts/best score, Parent Hub, historical material reopening, role isolation, and logout. Record actual outcomes before changing the Stage 3 percentage.


## Content rendering correction — 2026-12-03

- Read-only live query reconfirmed all 16 published Begin to Scratch topics and 80 formal Quiz questions (5 per topic).
- Audit confirmed the six newer topics (IDs 172–177) store identical Challenge instructions in both the ordered learningPath challenge node and the legacy challenge array. The previous workspace rendered both; the renderer now chooses one source and uses the legacy array only when no ordered challenge node exists.
- Added a presentation helper that strips repeated leading explanation paragraphs but retains additional distinct explanation text; six unit cases cover both helpers.
- Source commit: 22e1001237c65fb9fe9f9c3a79cc2b69ef14e400; audit doc update: 231887ca6c2a81d6c451ff9cc3210477bd79a353.
- Source read-back passed. GitHub Actions has not yet returned a push run for the source fix; Vercel check remains pending. No test/build/deployment success is claimed.
- The ten legacy topics still contain generic repeated instructions and stale Quiz/Challenge wording. No primary topics.lesson_content data was changed; any curriculum rewrite requires a reviewed draft and explicit approval before database writes.
- Stage 3 remains **50%** pending CI, fresh Preview deployment/browser recheck, and the remaining student–tutor acceptance path.


## Begin to Scratch — editorial content review draft (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_CONTENT_REVIEW_DRAFT.md` on `preview`, commit `b3a124dd7e9b72a1c5fe32e669e1e88be8b8cd20`.
- Draft is based on read-only inspection of the existing 16 published topics in module 11. It records topic-by-topic learning outcomes, common authoring requirements, block-sequence correctness rules, and review gates.
- Key finding: topics 1–10 contain repeated generic learning-path text and stale generic Quiz wording; topics 11–16 have more tailored node content but still need educational and Scratch syntax review.
- No Supabase writes were performed. Existing primary curriculum, 80 Quiz questions, answer keys, student records, and six Stage 3 test tables remain untouched.
- Do not treat the draft as final approved curriculum and do not apply it to primary rows without separate owner approval.
- Stage 3 remains **50%**. Next work: expand the editorial draft into reviewed topic lesson content, then request approval before any live content update; independently complete fresh CI/Preview verification and the real Student–Tutor browser acceptance path.


## Stage 3 content authoring — detailed draft for Topics 1–4 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_LESSONS_01_04_DRAFT.md` on `preview`, commit `8512aac598fd5d4655385b62475dc6a672741671`.
- The draft expands the first four existing topics: Kucing Berjalan, Kartu Digital, Membuat Buku Cerita, and Mini Konser. Each has a six-stage lesson structure, concrete Scratch blocks, step-by-step practice with observable results, formative reflection, optional challenge, required submission criteria, tutor checklist, and debugging guidance.
- It is an editorial draft, not student-delivered content. Scratch runtime verification of each script and asset name remains required before approval.
- No Supabase writes or table changes occurred. Primary curriculum and all 80 Quiz questions/answer keys remain untouched; six Stage 3 test tables and their rows remain untouched.
- No Vercel deployment was requested or triggered; this is a documentation-only commit. Keep Stage 3 at **50%**.
- Next: continue the same detailed authoring process for Topics 5–8, then review all 16 drafts and request explicit approval before any primary curriculum content write. Separately complete the real Student–Tutor browser acceptance path.


## Stage 3 content authoring — detailed draft for Topics 5–8 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_LESSONS_05_08_DRAFT.md` on `preview`, commit `fa8e7850183c462f749244f5bf9345d9f031d0e6`.
- The draft covers Butterfly in the Garden, Star Shower, Animated Intro, and Build a Maze. Each topic includes the six Lesson Engine stages, named Scratch block concepts, incremental practice, formative Check, optional Challenge, required Submission, Tutor acceptance criteria, and topic-specific debugging.
- Scratch runtime verification remains required, especially Star reset behavior, broadcast message matching, and Maze wall-collision handling. These are editorial drafts, not approved/published student content.
- Documentation-only change: no app source, primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%**. Continue authoring Topics 9–12, then 13–16; afterward review the complete set and request explicit owner approval before any primary curriculum write. Student–Tutor browser acceptance and fresh CI/Preview verification remain separate gates.


## Stage 3 content authoring — detailed draft for Topics 9–12 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_LESSONS_09_12_DRAFT.md`, commit `8bd813dcaf8c9fe79600d6689ff926b8ee693a5b`, covering Tebak Gambar, Catch the Apple, Broadcast: Mengatur Pergantian Adegan, and Game Hindari Rintangan: Kontrol dan Tabrakan.
- Each topic uses Brief, Materials, Practice, Check, optional Challenge, and required Submission, with defined sprites/variables/messages, observable practice outcomes, tutor criteria, and debugging guidance.
- Updated the Topics 5–6 draft to align more closely with the approved topic outcomes: Butterfly now includes costume/turn/repeat; Star Shower uses clones and random spawn positions with clone cleanup. The update commit is recorded separately in this handoff.
- These are editorial drafts only. Scratch runtime testing and content review remain required before publishing. No primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%**. Next author Topics 13–16, then perform a full consistency/runtime review and seek explicit owner approval before any primary curriculum write. Fresh CI/Preview verification and Student–Tutor browser acceptance remain separate gates.


## Stage 3 content authoring — detailed draft for Topics 13–16 (2026-12-03)

- Added docs/BEGIN_TO_SCRATCH_LESSONS_13_16_DRAFT.md on preview, commit 7e19f344ff4a3ca166bd5b7ef650ce0bae43db80.
- Covers Skor, Nyawa, dan Timer; Level dan Tingkat Kesulitan; Efek Suara dan Umpan Balik Game; and Final Project. Each draft includes all six Lesson Engine stages, required concepts/blocks, incremental practice, formative Check, optional Challenge, required Submission, tutor criteria, and debugging guidance.
- Detailed editorial drafts now exist for all 16 Begin to Scratch topics across docs/BEGIN_TO_SCRATCH_LESSONS_01_04_DRAFT.md, 05_08_DRAFT.md, 09_12_DRAFT.md, and 13_16_DRAFT.md, alongside the content review draft.
- These documents are not yet runtime-verified or approved for publication. A full review must test clone cleanup, collision edge cases, single-trigger score/life changes, level thresholds, audio behavior, and clean restart behavior in Scratch.
- Documentation-only work: no application source, primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%** pending editorial/runtime approval, fresh CI/Preview verification, and owner Student–Tutor browser acceptance. Do not write any revised lesson content to primary Supabase until the owner explicitly approves that operation.


## Stage 3 editorial QA pass 1 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_QA_PASS_1.md` (commit d52bfe3c4889f4202360176d4e26b3da265a90e5) after reviewing all 16 topic drafts.
- Clarified clone lifecycle in Topic 6; selected one Wall-sprite collision method for Topic 8; clarified visible feedback for Topic 9; specified Apple spawn/reset examples in Topic 10; tightened collision reset guidance in Topic 12; added GameAktif and explicit level threshold variables for Topics 13–14; and added sound-trigger deduplication guidance for Topic 15.
- This is a document-based editorial pass, not a Scratch runtime test. Remaining checks include repeated Green Flag/broadcast ordering, clone performance, maze corner collision, case/spacing rules for typed answers, safe respawn, complete GameAktif gating, and final-project rubric.
- No app source, Supabase curriculum rows, Stage 3 test tables/rows, Quiz/answer keys, release state, student records, Auth, or MPIN changed. No Vercel deployment triggered.
- Stage 3 remains **50%** until runtime testing, current CI/Preview verification, and Student–Tutor browser acceptance are completed. Explicit owner approval remains required before writing revised lessons to primary Supabase.


## Stage 3 — Runtime QA protocol for Begin to Scratch Topics 1–4 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_01_04.md` on `preview`.
- The protocol covers Topics 1–4 with 22 runtime cases: initial state, movement/Stage bounds, repeat/restart, card readability, broadcast/backdrop/dialog ordering, repeated Green Flag, sound playback, costume timing, and target-device checks.
- Every case is explicitly marked **NOT RUN**. No Scratch editor execution, project URL, screenshots, or runtime pass is claimed. The available browser connector can inspect tabs but cannot operate Scratch's editor/blocks.
- The document records evidence requirements, a reusable execution record, and publication exit criteria. The exact sound placeholder in Topic 4 must be replaced by a real asset name before student delivery.
- No application source, Supabase schema/data, primary curriculum rows, Quiz/answer keys, six Stage 3 test tables/rows, student records, Auth, MPIN, Vercel settings, deployment, or `main` branch changes occurred.
- README updated to link the protocol. Stage 3 remains **50%** pending actual Scratch runtime QA, current CI/Preview verification, tutor/owner content acceptance, and Student–Tutor end-to-end browser acceptance.


## Stage 3 — Runtime QA protocol for Begin to Scratch Topics 5–8 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_05_08.md` on `preview`, commit `f0a2f75859a2823410ffb1a0177056f929559057`.
- The protocol defines 25 runtime cases covering Butterfly in the Garden, Star Shower, Animated Intro, and Build a Maze. It checks animation/orientation and edge behavior; clone lifecycle, cleanup, and performance; intro initial state and restart/broadcast behavior; and maze wall/corner collision, simultaneous keys, corridor width, and goal reset.
- All 25 cases are **NOT RUN**. Owner confirmed no Scratch project exists yet. Do not interpret this as runtime verification or student acceptance.
- Documentation only. No application source, Supabase schema/data, primary curriculum, Quiz/answer keys, six Stage 3 test tables/rows, student records, Auth, MPIN, Vercel settings, deployment, or `main` branch changes.
- Stage 3 remains **50%**. Next: prepare the QA protocol for Topics 9–12, then 13–16; once a Scratch project exists, execute and capture evidence. Keep publication and primary Supabase writes behind explicit owner approval.


## Stage 3 — Runtime QA protocol for Begin to Scratch Topics 9–12 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_09_12.md` on `preview`, commit `5ffc88b8ab2816eaa21b46589618aee5737aa069`.
- The protocol defines 30 runtime cases covering Tebak Gambar, Catch the Apple, Broadcast: Mengatur Pergantian Adegan, and Game Hindari Rintangan. It checks correct/incorrect answers and score, exactly one point per apple catch, missed-apple behavior, scene broadcast ordering and clean restart, collision detection, and safe respawn.
- All 30 cases are **NOT RUN**. Owner confirmed no Scratch project exists yet; no Scratch runtime verification or student acceptance is claimed.
- Documentation only. No app source, Supabase schema/data, primary curriculum, Quiz/answer keys, six Stage 3 test tables/rows, student records, Auth, MPIN, Vercel settings, deployment, or `main` branch changes.
- Stage 3 remains **50%**. Next: prepare QA protocol for Topics 13–16; then consolidate the 16-topic runtime QA suite. Execute it only once the Scratch projects exist. Keep publication and primary Supabase writes behind explicit owner approval.


## Runtime QA protocol completion — Topics 13–16 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_13_16.md` with 29 executable test cases: Topic 13 (8), Topic 14 (7), Topic 15 (6), Topic 16 (8).
- Coverage includes score/life/timer initialization and one-event collision handling, game-over loop shutdown and restart, level thresholds 5/10/15 and difficulty progression, sound/visual feedback event deduplication, and measurable Final Project acceptance criteria.
- Every case is explicitly **NOT RUN**. Scratch example projects do not yet exist; no runtime pass is claimed.
- Topics 1–12 have 77 cases across their three protocols. The full Topics 1–16 suite now totals **106 cases, all NOT RUN**.
- README updated to index the four protocol documents and clarify that documentation does not raise Stage 3 progress.
- This work is documentation-only on `preview`. No app source, Supabase tables/data/RLS/RPCs, release states, student accounts, Auth, MPIN, Vercel settings, or deployments were changed. Stage 3 remains **50%**.


## Consolidated Begin to Scratch QA index — 2026-12-03

- Added `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_INDEX.md` as the single navigation and status page for all four topic-range protocols.
- Confirmed totals: 22 + 25 + 30 + 29 = **106 cases** across Topics 1–16; all 106 remain **NOT RUN**.
- The index documents execution/evidence rules and explicitly separates editorial/database checks from Scratch runtime acceptance.
- README links to the master index. Stage 3 remains 50%; no runtime pass, content publication, release-state change, primary Supabase mutation, Vercel change, or deployment is implied.
## 2026-12-03 — Lesson Engine node-by-node presentation

- Owner clarified the required scope: revise the student-facing Lesson Engine presentation for all 16 Begin to Scratch topics, following the reference site's sequential node flow (for example, “Step 1 of 10”), not the standalone Scratch SB3 files.
- Updated src/app/student/lessons/[topicId]/workspace.tsx to display one learning node at a time with Step X of N, a progress indicator, previous/next controls, and a project-specific intro using the topic description.
- Learning-path lesson nodes map to Materi; code/practice nodes map to Praktik; formative check remains ungraded; challenge nodes or legacy challenge content remain optional; project submission remains the final step.
- Existing server-side stage progress API and six test tables remain unchanged. A stage is marked complete only after its final node is advanced. Challenge can be skipped. Browser local storage remembers the current step as a convenience; server stage records remain authoritative.
- Formal Quiz remains outside the lesson flow and retains the existing release gate (project submitted + Tutor report submitted).
- Added fallback nodes for empty materials/practice/challenge groups so the six-stage sequence does not become blocked by an empty content category.
- Source commit before documentation: 0bc5e09a374838409650838ce0c375f0bbf1406d. Documentation is being updated on preview. CI/build status must be checked for the resulting commit before claiming verified.
- No Supabase writes, Vercel changes, deployment, merge, or Production changes were performed.


## Lesson Engine — Authored Sequential Content for Topics 1–16 (2026-12-03)

- Added `src/lib/lesson-engine/begin-to-scratch-steps.ts` with topic-specific mission, concept explanations, Scratch block examples, three guided practice nodes, reflection prompts, optional challenge, and submission guidance for all 16 Begin to Scratch topics.
- Student workspace now selects the authored topic pack by `order_index` and presents it as one node per screen using the existing Step/Previous/Next flow. The pack covers all topics 1–16, not only the first four.
- Content remains source-controlled and isolated: no Supabase curriculum rows, topic IDs, quiz rows, release state, student progress, or submissions were changed. Existing Quiz gating and test-table workflows remain unchanged.
- This is an authored first pass, not publication approval. Scratch runtime QA is still required for all 16 topics; the 106-case runtime checklist remains NOT RUN. Validate that the live curriculum's `order_index` matches 1–16 before considering rollout complete.
- CI for commit `d36c6fc1ab6275e5d8e7c8144f4cd8a32ca9aca97` is GitHub Actions run `47148010246`, currently in progress at handoff. Do not claim typecheck, tests, or build passed until the run completes.
- No Vercel deployment, Production change, Supabase write, branch merge, or main-branch change was performed.


## 2026-12-04 — Begin to Scratch content refinement

- All 16 authored topics now have topic-specific preparation instructions and contextual explanations for their Scratch block examples.
- Each topic is designed as 10 sequential steps: 1 mission, 3 material nodes, 3 practice nodes, 1 understanding check, 1 optional challenge, and 1 project submission.
- README records the change. No database curriculum writes, student release changes, MPIN changes, or Production deployment.
- Runtime Scratch QA remains 106 cases NOT RUN until each project is executed and evidence is recorded.


## 2026-12-04 — Node count and complete-code requirement

- User clarified node count: 10 is the minimum, 20 the maximum per topic; not exactly 10.
- All 16 Begin to Scratch topics now include a dedicated complete-code practice node. Current authored count: 11 nodes/topic (mission + 3 materials + 4 practice + check + optional challenge + submission).
- Complete-code node separates scripts by sprite and includes the full connected sequence as authored instructions. Topic-specific code-example explanations were corrected.
- Keep total nodes within 10–20 when adding future lesson content. Do not turn a code example into unlabelled pseudocode; identify sprite ownership and required variables/assets/messages.
- Runtime Scratch QA remains pending until projects are opened and tested in Scratch; do not mark the 106-case runtime checklist as passed based on CI.


## 2026-12-04 — Reference-depth revision

- User feedback: previous authored lessons remained substantially less complete than the reference in instructions, code commands, language, and bullet-point detail.
- Revised each of 16 Begin to Scratch topics to 13 nodes: 1 mission + 3 materials + 6 practices + 1 understanding check + 1 optional challenge + 1 submission.
- Practice sequence: prepare assets/state; build core feature; integrate final feature; complete-code blueprint; test with explicit expected outcomes; debug with symptom-to-fix guidance.
- Each topic now has its own test cases and repair instructions. The user requirement remains 10 minimum / 20 maximum nodes per topic.
- Important limitation: the connected reference browser tab was at its final quiz screen, so its entire sequence has not yet been independently inspected. Do not claim full parity until each reference step has been compared.
- Scratch runtime tests remain NOT RUN; do not equate authored guidance or CI with runtime acceptance.


## 2026-12-04 — Detailed click-by-click Scratch instructions

- Expanded practice steps 1 and 2 for all 16 topics with topic-specific preparation and build directions.
- Each instruction identifies the Scratch category/block, target sprite or Stage, block order, and expected result. Dedicated complete-code, test, and troubleshooting nodes are retained.
- Verified all 16 topics have 3 material nodes + 6 practice nodes; with mission/check/challenge/submission each topic totals 13 nodes (208 overall).
- Next: verify the new Preview build, inspect rendered line breaks/code layout, then run Scratch runtime QA. Do not claim Scratch runtime correctness based on CI alone.

- Presentation refinement: preparation, build, and test directions are represented as structured option lists so the UI renders readable bullets rather than dense text paragraphs.

- The authored lesson-node type now explicitly supports optional `options: string[]` for rendered bullet lists. Preview initially caught this missing type contract; it has been corrected and requires a fresh build check.

- Content audit: all 16 complete-code nodes have their Scratch code property restored and verified; all 16 topics also have structured bullet lists for preparation, build, and test steps.


## 2026-12-04 — Stage 3 closure audit

- Latest app implementation commit remains 47fa39e4302b87a783902be8de7fe90e09f67327 (interactive open-answer Uji Pemahaman). Latest regression-test commit: 978e64292a93a60e3ef10e60d368bbe42745054a. Latest docs commit: 6dba2ec9b11129ff24ed475bb77065a7f177d258.
- CI run #346 / 47169715974 passed TypeScript, unit tests, Next.js production build, and disposable PostgreSQL migration smoke. Added tests covering 16-topic structure (13 nodes/topic, 208 total), complete-code nodes, 48 open-response questions/guidance entries, and recursive student answer-key sanitization.
- Live read-only Supabase audit: 16 published module-11 topics; each has five Quiz questions, four options/question, valid answer_index. Six stage3_test_* tables have RLS enabled; anon/authenticated have no SELECT; service_role has required server access. Test Quiz RPC is SECURITY DEFINER but EXECUTE is restricted to service_role.
- Test-table row counts at audit: 16 release events, 9 stage progress, 1 main project submission, 0 tutor reports, 0 quiz attempts, 0 snapshots. Do not clean these rows.
- Critical release blocker: authenticated still has SELECT on primary topics.lesson_content and quiz_questions.correct_option. Server payload sanitization is implemented and unit-tested, but direct PostgREST reads remain possible. Do not revoke/grant primary table/column privileges until the owner gives operation-specific approval; assess impact on existing app routes first.
- Owner test blocker: Joni has no existing module-11 meeting, so no real Joni/Rifki Tutor report browser path can be completed. Do not fabricate a meeting in primary tables. Obtain an owner-approved valid meeting/test path.
- Scratch runtime QA checklist (106 cases) remains NOT RUN. Do not claim Scratch scripts work at runtime based only on authored instructions or CI.
- Vercel app-code Preview dpl_8P8ePT831g2RQPfejrgXZfJp3cH6 is READY at https://bits2bytes-5o5at868y-sokrizpys-projects.vercel.app for commit 47fa39e. Later commits add tests/docs only. Fresh Vercel API deployment was blocked by the free daily deployment limit (>100; retry after 24 hours); no Production action occurred.
- Stage 3 remains 80%, not 100%, until primary answer-key direct-read protection is approved and verified, Student/Tutor browser acceptance is completed, and Scratch runtime QA is recorded. No primary-table swap, main merge, Production deploy/config change, MPIN/Auth change, or fake meeting.

- Follow-up compatibility audit (read-only): legacy repository `soKrizpy/b2b-v2` directly selects `topics.lesson_content` in `src/features/curriculum/queries.ts`, and its quiz feature reads the same JSON content. A blanket revoke of authenticated SELECT on `topics.lesson_content` would likely break the legacy app. Do not apply a privilege revoke until a compatibility-safe migration/retirement plan for the legacy consumer is approved.


## 2026-12-04 — Koreksi pasangan uji Tutor–Siswa (supersedes earlier Joni/Rifky notes)

- Owner clarified: keep **Joni (Student) paired with Dwi San (Tutor)**. Both accounts are dummy test accounts. Do not substitute Tabrizi Rifky.
- Read-only Supabase audit confirmed an active Joni–Dwi San assignment already exists. No assignment mutation is required or authorized.
- Tutor report targets are queried from valid `meetings` + `meeting_students` rows for module 11, not from `tutor_student_assignments` alone. No qualifying Begin to Scratch meeting exists for Joni–Dwi San yet, so the report/Quiz browser path remains blocked.
- Do not insert a fake meeting into primary tables. Obtain a legitimate meeting through the normal Admin workflow, or request explicit owner approval for a controlled test fixture.
- Earlier handoff/roadmap references to Joni/Rifky as the Stage 3 test pair are superseded by this correction.


## 2026-12-04 — Owner-approved primary access hardening and Joni–Dwi San QA fixture

- Owner replied “iya” to the explicit two-part approval: (1) secure direct authenticated reads of `topics.lesson_content` and `quiz_questions.correct_option`, and (2) create one Joni–Dwi San Begin to Scratch test meeting without changing the existing Tutor–Student relationship.
- Added `supabase/migrations/20261204193000_restrict_lesson_answer_key_reads.sql` on `preview`, commit `8b5e3ecfa995d22287cb792a4215c87071e51bce`, then applied it to existing Supabase project `enfqoofluceqrlcjemfu`.
- Migration revokes table-level SELECT for `authenticated` on `topics` and `quiz_questions`, then grants SELECT only on non-sensitive columns. Live checks: authenticated table-level SELECT=false; safe-column SELECT=true; `lesson_content`/ `correct_option` SELECT=false; service_role table SELECT=true. RLS policies and non-SELECT grants unchanged.
- Compatibility review: legacy v2 curriculum/quiz code accesses `topics.lesson_content` using `createSupabaseAdminClient()`; the browser Supabase client module had no usages in the reviewed repository paths. No direct browser access to either sensitive column was found. This does not substitute for a full live v2 regression run.
- Created meeting ID `589`: clearly labeled `UJI STAGE 3 — Begin to Scratch / Topik 1 (Dummy Joni–Dwi San)`, module 11, topic 28, teacher Dwi San, student Joni. Attendance is recorded and meeting status is `selesai` so the Tutor report target flow can discover it. It is a dummy QA fixture, not a real teaching session.
- Did not change Joni's existing Tutor assignment or `student_modules` status (module 11 remains `paused`); did not change MPIN/Auth, primary lesson content, quiz questions/answer keys, Production, Vercel settings, or `main`.
- CI for prior code commit `5bae1ef9ae3eed77232d7076ffce035eb505dc2c` passed (run 47262785177). Check CI for migration commit `8b5e3ecfa995d22287cb792a4215c87071e51bce` before claiming its migration smoke passed.
- Next: verify meeting 589 appears in Dwi San's Tutor report list; submit the report through the UI; then verify Joni's formal Quiz unlock and exactly two attempts / best-score behavior. The connected browser cannot click through the application, so owner browser acceptance is still required.
- Scratch runtime suite remains 106 cases **NOT RUN**. Stage 3 remains **80%**, not 100%.


## 2026-12-04 — Stage 3 85% verification checkpoint

- Latest Preview deployment `dpl_EsU5E4xxjmdk2GHqVdAz9Fxuy7V9` is READY at `https://bits2bytes-73aj2ezsq-sokrizpys-projects.vercel.app`, branch `preview`, commit `d51601b42bd1c553b325ac38470a1e1445804923`. Production is untouched.
- CI run #364 passed both jobs: validate (typecheck, unit tests, production build) and migration-smoke.
- Live SQL static audit: all 16 published module-11 topics have 10–12 learningPath nodes, exactly five Quiz questions each, four options each, and valid answer indexes for all 80 questions.
- Rolled-back transaction test against the isolated Stage 3 tables: Quiz is blocked when no report exists and when report is draft; becomes eligible after report is submitted; attempt 1 and 2 succeed; attempt 3 is rejected; two immutable snapshots are generated; bestScore equals max(score1, score2). The whole transaction was rolled back; persistent Joni report/attempt/snapshot counts remain 0.
- Joni's test data has completed Brief, Materials, Practice, Check, Submission and skipped optional Challenge; project submission row is present. Meeting 589 is ready for Tutor Dwi San UI report submission.
- Working progress is **85%**. Next owner action: sign in as Dwi San in Preview and open `/tutor/reports`; submit report for meeting 589/Joni. Then sign in as Joni, complete Quiz attempts, and inspect Parent Hub best score. Browser connector is read-only and cannot submit the form.
- Scratch runtime QA is still 106 cases NOT RUN; no actual .sb3 projects currently exist. Generate/provide the actual Scratch projects, execute each case in Scratch, and attach evidence before closing Stage 3. Do not claim 100% from SQL tests or static content checks alone.

## 2026-12-04 — Tutor Session Report: five-star evaluation

- Tutor reports now use five separate 1–5 star ratings: Participation/Keaktifan, Problem Solving, Understanding/Pemahaman Materi, Creativity/Kreativitas, and Independence/Kemandirian. No combined average is calculated or displayed.
- Added `evaluation` (JSONB) and `tutor_note` fields to the isolated `stage3_test_session_reports` table via migration `20261204210000_add_tutor_star_evaluation.sql`; applied to the existing Supabase project. Existing report fields and Quiz gating are preserved.
- Tutor form saves draft ratings and Tutor's Note; submission is blocked until all five ratings are 1–5, the positive evidence-based Tutor's Note is filled, and the main project has been submitted.
- Parent Hub displays the latest submitted Tutor evaluation per topic and the Tutor's Note. Quiz remains two attempts maximum; best score remains unchanged.
- App changes are on `preview`; latest CI run #376 is pending at this checkpoint. Browser acceptance and final Preview verification are still required. No Production deployment, `main` merge, MPIN/Auth change, or unrelated primary data mutation.

## 2026-12-04 — Report completeness and Quiz gate fix

- Added `src/lib/lesson-engine/report-validation.ts` and unit tests. A complete report requires five integer 1–5 ratings, submitted status, and non-empty Tutor's Note.
- Parent Hub filters incomplete historical report rows; Quiz loader and SQL RPC enforce the same requirement.
- Applied `20261204220000_require_complete_tutor_report_for_quiz.sql` to existing Supabase project `enfqoofluceqrlcjemfu`.
- Transactional check for Joni/topic 28 rejected the existing row because its `evaluation={}` and `tutor_note=''`; no Quiz attempt persisted. Do not edit or delete this existing row automatically. Dwi San should open the meeting 589 report in Preview, fill all ratings and Tutor's Note, save draft, and submit again.
- Remaining acceptance: Tutor report UI submission, Joni Quiz attempt 1 + 2, Parent Hub best-score display; then 106 Scratch runtime cases against executable project artifacts.

## 2026-12-04 — Latest Quiz RPC regression check

- Live RPC test exposed an integer type mismatch in JSON answer indexing. Fixed in migration `20261204221000_fix_stage3_quiz_json_answer_index.sql`, applied to existing Supabase project.
- Transactional test temporarily filled the existing meeting 589 report with five ratings and a positive note, accepted two attempts, rejected attempt three, then rolled back. Persistent attempts remain 0; existing report remains incomplete in storage.
- Latest Preview is READY: `https://bits2bytes-n5a9jkkle-sokrizpys-projects.vercel.app` (commit `8d290a8`).
- CI #392 PASS: typecheck, 28 test files / 145 tests, production build, migration-smoke.
- Manual owner acceptance is still required: Dwi San completes and submits the report for meeting 589, then Joni tests Quiz twice and Parent Hub. Do not claim this browser flow passed until observed.
- 106 Scratch runtime cases remain NOT RUN. Existing lesson nodes are textual Scratch block instructions; actual Scratch project files must be created/provided and executed in Scratch for runtime evidence.

## Handoff — Quiz one-question feedback (2026-12-04)

Owner confirmed the Tutor report for meeting 589 is complete and requested the Quiz flow to show one question at a time, immediately explain the answer after **Kirim Jawaban**, then advance. Implemented on `preview`:

- `src/lib/lesson-engine/quiz.ts`: added server-side `getStudentQuizAnswerFeedback`, which validates eligibility and reads only the requested question's answer/explanation.
- `src/app/api/student/lessons/[topicId]/quiz/answer/route.ts`: authenticated same-origin endpoint for one-question feedback; test added.
- `src/app/student/lessons/[topicId]/quiz/quiz-runner.tsx`: one-question UI, immediate feedback, sequential progression, then explicit final submission.
- Existing attempts RPC remains the only path that records a formal attempt; two-attempt cap and best-score behavior remain unchanged.

Latest code commit at handoff: `82600cfe776718143a68f4b6ca9e8b7adf448654`. CI run `47276620562` was pending at the time of this note. Do not claim browser acceptance until Joni completes both attempts and Parent Hub best score is checked. Scratch runtime QA remains deferred per owner.
- Added HMAC-signed progression tokens to bind each feedback request to the authenticated student, topic, attempt number, and current question index; the signing secret remains server-side. Token verification and tampering tests added. The client receives the next question token only with the previous question's feedback.


## Latest handoff — Stage 3 Quiz QA (2026-12-04)

- Latest application-code commit: `23658451a68e00d013926a61b6d22e12a44914dd`. Subsequent commits only update README/ROADMAP/AI handoff; current branch HEAD is the documentation commit.
- CI run [47277383763](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47277383763) is PASS: TypeScript, unit tests, Next.js production build, and migration-smoke.
- Read-only Supabase audit of isolated QA rows: meeting 589 / Joni / Dwi San report is `submitted`, all five ratings valid, Tutor's Note non-empty; project submission is `submitted`; attempts 1 and 2 exist with scores 40 and 100 and immutable snapshots. Best score = 100/100. Both attempts are used. Do not delete or reset these rows.
- Parent Hub code renders the best score, attempt history, five star ratings, and Tutor's Note. Browser-rendered acceptance has not yet been observed.
- Vercel deployment for current HEAD is blocked by Free daily API deployment limit (>100; retry after 24 hours). The currently READY Preview is ancestor commit `2832eb02aae9d9b2b7bc6af6d206aa5c5bc61b7d`, not current HEAD. Retry Preview deployment only after quota reset; do not deploy Production.
- Stage 3 working progress is 90%. Remaining: deploy current HEAD, owner browser acceptance of one-question feedback + Parent Hub, and 106 Scratch runtime cases. Owner has deferred Scratch Runtime QA; actual executable `.sb3` artifacts are still required. Do not claim 100% until acceptance evidence is complete.


## Handoff — persistent Quiz progression (2026-12-04)

- Latest application commit: `73559e2edd69f40251e1df591cae07ba2a0e1f30`.
- Audited 16 published Begin to Scratch topics: all 16 have 10–12 learning nodes and exactly five valid Quiz questions with four options.
- Fixed the refresh/replay loophole by adding migration `20261204230000_stage3_quiz_feedback_progress.sql`: isolated progress row per student/topic/attempt; atomic server-only feedback RPC; saved answer array, expected next index, and last explanation; scoring RPC requires all five answers to have been recorded in order and match the final submission.
- Quiz page passes saved progress into the client and resumes the last explanation after reload. Attempt 2 receives a separate progress record.
- CI run #427 passes typecheck, unit tests, production build, and migration-smoke. The Stage 3 progress migration was syntax-checked transactionally and then applied to the existing Supabase project. Read-only verification confirms the table exists with 0 rows and RPC grants are service_role-only.
- Rollout compatibility: the scoring RPC allows the already-deployed older Preview to continue only when no progress row exists. The new application initializes a progress row on Quiz load and before final submission, so its path must complete all five questions sequentially. No primary lesson, assignment, Auth, MPIN, or existing QA history was modified.
- Stage 3 remains 90%. Next: after Vercel quota recovers, deploy current Preview code, apply migration in a coordinated window, verify sequential feedback/replay rejection/reload recovery, then owner browser acceptance. Scratch runtime QA (106 cases) remains deferred.


## Login tabs handoff (2026-12-04)

- Public entry page now renders exactly two tabs: Siswa and Tutor.
- Siswa uses existing MPIN endpoint and lands at `/student`.
- Tutor tab accepts Supabase Auth credentials for both `teacher` and `admin`; `GET /api/staff/session` verifies the profile role server-side and returns `/tutor` or `/admin/students`. Non-staff accounts are rejected; the client signs them out.
- Old `/student/login`, `/tutor/login`, `/admin/login` routes redirect to `/?tab=student` or `/?tab=staff` to preserve old bookmarks while keeping one login surface.
- Existing `requireTeacher` / `requireAdmin` dashboard protections are untouched. No schema, MPIN, student, tutor assignment, or Production data was changed.
- CI run #449 passes TypeScript, unit tests, Next.js production build, and migration-smoke. Current code is on `preview`; deployment/browser acceptance is still pending Vercel quota recovery.


## Handoff — shared parent WhatsApp login (2026-12-04)

- Owner approved allowing one parent/guardian WhatsApp number to be shared by multiple student accounts.
- Added migration `20261204240000_allow_shared_parent_whatsapp_login.sql` and applied it to existing Supabase project `enfqoofluceqrlcjemfu`. It changes only the v5 login RPC to return up to ten encrypted student credential candidates for a normalized phone number; no student rows, MPINs, Auth identities, or legacy objects were changed.
- Updated `POST /api/student/login`: server decrypts candidates and accepts only exactly one matching six-digit MPIN. Zero or multiple matches fail closed with the same generic error.
- Login rate limiting remains per normalized guardian phone; sibling accounts must have different MPINs. Accounts without v5 credentials are not login candidates.
- Added route tests for selecting the correct sibling and rejecting duplicate MPIN ambiguity. CI has not yet run on this commit.
- Important rollout dependency: when `MPIN_V5_LOGIN_ENABLED` is false, the unchanged legacy Edge Function path still has its old single-account behavior. Confirm the Preview runtime flag is true before testing.
- No Production deployment, `main` merge, student/parent contact update, MPIN change, or account mutation was performed.


## Handoff — login-to-dashboard performance instrumentation (2026-12-04)

- Added non-invasive timing events on `preview` for staff login Auth, `/api/staff/session`, middleware session validation, Admin role verification, Admin student-list query duration, and Admin dashboard hydration.
- Browser events use `[b2b-perf]` in DevTools Console. Server events use the same prefix and structured JSON in Vercel Runtime Logs. API response exposes a `Server-Timing` duration for staff role/profile verification.
- Metrics contain durations, static route group, role, count, and success/error state only. No credentials, MPIN, tokens, contact details, names, or student identifiers are logged.
- Login-to-dashboard duration uses a timestamp in sessionStorage; measurement is optional and does not block login if storage is unavailable.
- No authentication rules, DB queries, Supabase data, MPINs, secrets, Production settings, or deployments were changed.
- Validation and live measurement are pending CI and a new Preview deployment. Vercel deployment quota must be checked before attempting a deploy.


## Handoff — Student Lessons server timing (2026-12-04)

- Added server-side structured duration logs to `/student/lessons` and `getBeginToScratchTopicList()` on `preview`.
- Events separate `requireStudent`, total topic-list loading, page total, published curriculum lookup, release history, assignment/module checks, meeting lookup, attendee lookup, release-event upsert, parallel student progress queries, in-memory topic mapping, and total data-function duration.
- Events contain static phase names, durations, and aggregate row counts/boolean flags only. No student ID, name, phone, MPIN, Auth token, or query payload is logged.
- No query behavior, authorization, caching, database contents, RLS, secrets, Production configuration, or deployment was changed.
- Commits: `26d019f` (page timing) and `8ba5a54` (data-phase timing). CI and a fresh Preview deployment/runtime trace remain pending.


## Handoff — Cek Pemahaman persistence (2026-12-04)

- Preview commits added required, server-validated Cek Pemahaman responses. Student must answer all three open-ended questions and open each answer guide before advancing.
- Saved responses are stored only in `stage3_test_student_topic_stage_progress.check_answers`; the workspace restores them when reopening the lesson. This is separate from the formal Quiz.
- Migration `20261204093148_stage3_test_check_answers.sql` was applied to existing Supabase project `enfqoofluceqrlcjemfu`; read-only checks confirmed the JSONB column/default and shape constraint.
- CI run #472 on Preview HEAD `9d658ec09a1a8fe4b376585bd0296e7ead84f38c` passed TypeScript, unit tests, Next.js production build, and the configured migration-smoke job.
- A live read-only curriculum audit confirms 16 published topics, 16 learning paths, five Quiz questions per topic, four options per question, and valid answer indexes.
- Stage 3 remains 90%. The current Preview still needs deployment/browser acceptance. The 106 Scratch runtime cases need executable `.sb3` artifacts; none has yet been located in the Library or repository. Do not claim runtime QA passed or mark Stage 3 100%.
- No Production deployment, merge to main, primary curriculum/progress table migration, student account creation, MPIN change, or existing quiz/report QA row mutation was performed.


## Handoff — legacy Check response backfill (2026-12-04)

- Live QA found one historical completed Check progress row with no answers, created before response persistence was introduced.
- Updated the workspace and progress API so that this specific legacy Check row can be backfilled only with three nonblank responses; other completed/skipped stages remain unchanged.
- Latest branch commit: `23426930245a251701b4d792e0f3a01adbcbdc2a`. CI run #47308640606 is pending. Prior CI #472 passed the initial persistence implementation but not this follow-up; wait for the latest run before accepting.
- Migration file `20261204093148_stage3_test_check_answers.sql` now matches the applied Supabase migration version `20261204093148`.
- Stage 3 remains 90%; no current Preview deployment/browser acceptance or Scratch runtime QA is claimed.


## Handoff — Admin topic editor and manual project briefs (2026-12-04)

- Latest feature commit: `e9eacd3a59636481e535389977d41d90d8211c98`; test-fix commit: `ac55971eaff8b541d0b1057445dc2b2b12f05ff8`.
- Admin route: `/admin/lessons`. It lists the 16 Begin to Scratch topics and edits title/description plus a manual project brief (title, description, instructions, optional reference URL). Empty project title removes only the `lesson_content.project` key.
- API: `PATCH /api/admin/lessons/[topicId]`; same-origin and `requireAdmin` enforced. It validates body size, field lengths, and HTTP(S) reference URLs, and scopes reads/writes to `module_id=11`.
- Student sanitizer exposes the project brief but recursively removes known answer-key properties. Student workspace displays the brief at the project-submission stage.
- Student release lookup now parallelizes independent Supabase reads; structured performance phase logs are emitted without student identifiers or secrets. This is not yet a measured end-user performance win.
- CI run [47310859436 / #488](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47310859436) is PASS. Both jobs completed: `validate` (dependency install, TypeScript, unit tests, production build) and `migration-smoke` (disposable PostgreSQL fixture and MPIN migration checks).
- Owner explicitly deferred creation of the 16 executable Scratch `.sb3` projects. The manual project form is the current deliverable; do not block it on those assets.
- Still required before calling Stage 3 complete: fresh Preview deployment after Vercel quota recovery; browser acceptance of Admin save and student visibility; real performance measurements from the fresh Preview. Current deployment/browser acceptance has not been observed.
- No Production deployment, `main` merge, Supabase migration, or primary data mutation was performed for these commits.


## Handoff — align Vercel Functions with Supabase region (2026-12-04)

- Supabase project `enfqoofluceqrlcjemfu` read-only metadata reports region `ap-northeast-1` (Tokyo), ACTIVE_HEALTHY.
- Vercel runtime logs from Preview deployment `dpl_6tTpXhNdY1m2UZ7yrU64x48hyF2W` showed Node.js functions executing in `iad1`; middleware logs were in `sin1`. Admin dashboard server time was 2.57–2.90 s; auth/profile was 1.33–1.39 s and student-list query was 1.24–1.51 s.
- Added `vercel.json` with project-level `regions: ["hnd1"]` so Node.js Functions execute in Tokyo near the existing Supabase project. Official Vercel region docs map `hnd1` to `ap-northeast-1`; Hobby supports one selected region.
- This is an optimization candidate, not a proven speedup. Re-measure on a new Preview deployment after it is READY. Do not deploy Production or change project links.
- Current Preview deployment before this config remains `dpl_6tTpXhNdY1m2UZ7yrU64x48hyF2W` at commit `ac55971eaff8b541d0b1057445dc2b2b12f05ff8`; feature/browser admin acceptance has been reported by owner. Student acceptance on the fresh current code remains pending.


## Authoritative handoff — Stage 3 closed, Stage 4 active (2026-12-04)

- Owner confirmed on Preview that Admin topic/project editing and Student project brief display work correctly. Stage 3 is accepted at 100% for the agreed scope.
- CI run `47316371504` passed `validate` and `migration-smoke` on `ac6140985b393edaba9dcbdb7f8286fb96729263`; Vercel Preview deployment `dpl_CW5N5hDdALWD4QbJksL8YF6TvjQo` is READY.
- The owner deferred the 16 `.sb3` project assets. Do not claim they are built; Admin can manually add/edit project briefs. Their creation is future content work and not a blocker for Stage 3.
- Stage 4 scope: explicit Tutor project review decision (`approved` / `revision_requested`), required feedback, assigned-Tutor authorization, Student-visible feedback, resubmission that preserves history, and final approval. Existing Stage 3 submission and Tutor report flows should be extended rather than duplicated. Use isolated `stage4_test_*` tables first; do not touch primary legacy progress/report/submission tables.
- Performance is a cross-stage quality gate. Vercel Functions are configured for Tokyo `hnd1` to align with Supabase `ap-northeast-1`; actual latency improvement still requires measurement on fresh Preview traffic.
- Keep work on `preview`. Do not merge `main`, deploy Production, mutate legacy primary tables, alter accounts/MPIN, or access E: drive.


## Stage 4 handoff — UI + backend code complete; Preview acceptance pending (2026-12-04)

- Current commit: `8794334e7f10caf349114b78b827317770d7b9b5`. Stage 4 migrations are `20261204103945_stage4_project_review_test_tables.sql` and `20261204104933_stage4_project_review_concurrency_hardening.sql`; both are applied to the existing Supabase project. They create isolated immutable submission versions and review history, plus transactional RPCs `stage4_test_submit_project` and `stage4_test_review_project`.
- Student submission API uses the RPC. Initial submit creates version 1; resubmit creates version N+1 only after the latest version has a Tutor `revision_requested` review. Existing Stage 3 row is updated only as a compatibility projection; Stage 3 test data remains isolated from legacy primary tables.
- Tutor review endpoint is `POST /api/tutor/reports/[meetingId]/[studentId]/review`. It checks Tutor assignment through the meeting, attendee, topic, and submitted session report. Decisions: `approved` / `revision_requested`; feedback required (5–3000 chars); one review per submission version.
- Migration is additive and creates only `stage4_test_*` objects. No production/legacy table mutation, user/account/MPIN change, or Production deployment.
- Student UI, Tutor review form/queue, feedback/history, and route tests are now implemented. CI run 494 passed typecheck, unit tests, production build, and migration-smoke. RPC execution is service-role-only; anon/authenticated execution is denied. Advisory transaction locks serialize submits and reviews.
- New history queries are bounded and parallel, scoped to Lesson Workspace and Tutor Reports. They do not run on dashboard shells. Existing measured baseline from prior Preview: Student lesson list server total 662 ms; Admin middleware auth traces 623–1,056 ms on an older deployment. Do not compare as post-change measurements; collect fresh logs after final Preview deployment.
- Remaining before Stage 4 100%: deploy exact commit to Preview and owner browser acceptance of full submit → revision request → resubmit → approval loop. Vercel API deployment creation is currently blocked with HTTP 402 (`api-deployments-free-per-day`, retry after 24h). No Production deploy or primary-table mutation.
- Do not claim database migration, CI, deployment, or browser acceptance succeeded until independently checked. Keep development on `preview`.


## Stage 4 audit hardening handoff — 2026-12-04

- Latest known branch head before this docs update: 6166aa48e8f4c1a77e16a172c52a4285a92901c8.
- Student release lookup in src/lib/lesson-engine/student.ts now starts from meeting_students filtered by the current student, then queries only that student's matching past Begin to Scratch meetings. Queries are bounded at 500 and phase logs include attendee/meeting/release counts. Validate the 500-row cap against real student history; paginate if necessary.
- Tutor review API no longer calls getTutorReportDetail for the write. It reads the Tutor-owned meeting topic and sends the request to stage4_test_review_project; the RPC validates Tutor, attendee, topic, submitted session report, latest submission, and uniqueness inside its transaction.
- Tutor review route tests were updated to assert RPC-backed report rejection and successful decision persistence.
- CI migration-smoke now creates an isolated Stage 4 fixture after the MPIN fixture, applies both Stage 4 migrations, then tests backfill, grants/RLS, revision request, resubmission, approval, duplicate review, and append-only history.
- The active Supabase project was checked read-only: Stage 4 RLS is enabled, API roles cannot SELECT or execute the write RPCs, and service_role is the only intended data path. Active Stage 4 test data count at audit: 1 submission, 0 reviews.
- CI run #501 is pending as of this handoff. Inspect both validate and migration-smoke jobs before considering this hardening validated.
- No Supabase migration was newly applied by this audit, no Production deployment, no main merge, no primary-table changes, and no user/account/MPIN changes.


## Stage 4 audit handoff — 2026-12-04

- Latest audited source before this handoff update: `ceca2f7278431c79f80caf940585a907d10284d1` on `preview`.
- GitHub Actions run [#504](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47327168786) is fully green. Both jobs completed: `validate` (typecheck, unit tests, production build) and `migration-smoke` (MPIN and Stage 4 disposable PostgreSQL migration/RPC tests).
- Stage 4 smoke verifies migration application, Stage 3 submission backfill, RLS and grants, request-revision, resubmit as next version, approve, duplicate-review rejection, and immutable submission history. The fixture explicitly grants BYPASSRLS to its disposable `service_role` to mirror Supabase; no live role was changed for this fix.
- The Stage 4 migrations and test tables remain isolated from primary/legacy data. No primary table swap, account/MPIN change, Production deployment, or `main` merge was performed.
- Student release lookup was checked with a read-only aggregate against the existing Supabase project: 540 `meeting_students` links across 9 students with meetings; maximum 243 links/student (p95 209.4). The current 500-row per-student cap is about 2× the observed maximum and does not truncate current rows. The query lacks explicit ordering; monitor growth and implement deterministic pagination/selective join if volume approaches 500.
- Latest Preview runtime log inspection (30-minute window, deployment `dpl_25dPqtLPHbNVkZV224P7yncrhW3M`) returned no matching `b2b_perf` records and no warnings/errors. No traffic evidence was present in that window, so this is not a performance benchmark or proof of clean runtime.
- Preview deployment is still blocked by Vercel's daily API deployment quota (last response HTTP 402, retry window 24 hours). Wait for quota reset; do not repeatedly retry or change plan/settings. Existing READY Preview deployment predates the latest Stage 4 source and is not proof of Stage 4 runtime.
- Performance: current source includes narrower Student release lookup, bounded Tutor review lookup, and `b2b_perf` instrumentation. These are implementation-level optimizations only; no post-change numeric browser benchmark has been collected. After latest Preview is deployed, measure Admin, Tutor, Student list, and Student workspace, then inspect runtime logs. Keep Tokyo Function region alignment; confirm actual deployment inherits it.
- **Stage 4 remains awaiting Preview and owner acceptance.** Use existing Student and Tutor accounts. Verify the full submit → review → feedback → revision/resubmit → final decision loop. Do not mark 100% before owner confirmation.
- Next action: wait for the Vercel quota reset, deploy the exact latest `preview` commit, run the browser acceptance flow, then compare performance. Do not merge to `main` or deploy Production.

## Stage 4 follow-up — submission-first Tutor queue and Student status refresh (2026-12-04)

- Tutor report queue now includes the latest Stage 4 project submission from every actively assigned student, even if no matching meeting exists yet. The orphan submission row is labeled **Menunggu sesi Tutor** and intentionally has no review/report action.
- Queue visibility is scoped to the Tutor's active `tutor_student_assignments`; existing meeting-attendee rows remain visible through their Tutor-owned meetings. Latest submission/review state is loaded in bounded batches (500 rows) and parallelized with student/topic/report reads.
- A submission-only row becomes actionable only after a matching Tutor-owned meeting and submitted session report exist. The existing detail route and transactional review RPC remain the authorization boundary; no direct review bypass was added.
- Student Lesson Workspace now refreshes server data every 20 seconds while open and on focus/visibility return. Updated server props synchronize the client-side project history and latest decision, so Tutor approval/revision feedback appears without requiring a manual page reload. Polling is limited to the active lesson workspace, not dashboard shells.
- No new migration or production/legacy table mutation. Existing Stage 4 isolated tables and current active Tutor assignments are reused. No account, MPIN, or auth changes.
- Validation and Preview deployment are still required before marking Stage 4 100%.

Next validation: run the `preview` branch CI on the final source/docs commit, inspect typecheck/unit/build/migration-smoke results, deploy only to Preview after the Vercel quota permits, and verify Joni Topik 1 approval plus Topik 2 waiting-for-session using the existing Joni and Rifki Tabrizi accounts. Do not merge `main` or deploy Production.


### Stage 5 read-path optimization — 2026-12-04

- Scoped Student progress, submission, Tutor report, and Quiz attempt reads to the published Begin to Scratch topic IDs; empty curricula use a nonmatching sentinel so no unbounded student-history scan is issued.
- Replaced repeated per-topic scans of stage rows, submissions, reports, and attempts with one-pass Maps/Sets. Latest complete Tutor report is selected during the same pass; attempt ordering and visible output semantics remain unchanged.
- Topic-release history now selects meeting source references and skips already-recorded meeting release events before issuing the idempotent upsert. Valid historical releases are still returned, and missing meeting events are still persisted.
- Student Workspace coalesces focus/visibility/interval refresh triggers with a 15-second cooldown, preventing duplicate refresh requests when browser events fire together. The existing 20-second active-workspace refresh remains.
- No schema, migration, RLS, auth, account, MPIN, Production, or Vercel setting changes. No build or deployment was run. CI and runtime performance verification remain pending.

### Latest Stage 5 performance follow-up — 2026-12-04

- Source change reuses the Dashboard's already-loaded published topic IDs and module-active state inside `getReleasedBeginToScratchTopicIds`, removing duplicate curriculum topic/module reads for `/student`.
- Student-specific active enrollment, release event history, meeting-attendee scoping, and meeting validation remain intact. Standalone callers still perform their own curriculum lookup.
- Commit is source/docs only on `preview`. CI and fresh Preview deployment/runtime timings are pending; do not claim a measured improvement until `b2b_perf` confirms it.
- No schema, migration, RLS, auth, account, MPIN, or Production change. Next: inspect CI, deploy only Preview when allowed, compare dashboard timing and owner-facing load experience.

### Stage 5 follow-up — parallelize student enrollment and release-history reads (2026-12-04)

- When the dashboard supplies curriculum context, the student-specific active enrollment check now runs concurrently with the student's release-history and meeting-attendee reads rather than blocking their start.
- The enrollment result is still required before meeting-attendee records can authorize meeting-based release; meeting lookup remains gated by active enrollment and module state.
- Standalone Lesson Engine callers retain the existing three-way curriculum lookup and the same access rules.
- CI and runtime comparison are pending for this incremental change; no schema, cache, RLS, auth, account, MPIN, or Production change.

### Stage 5 release-check sequencing clarification — 2026-12-04

- The dashboard's active enrollment check and release-history query now start concurrently. The meeting-attendee query remains conditional and runs only after active enrollment is confirmed; meeting-based release authorization is therefore preserved.
- This is a narrow latency optimization, not a measured performance result. Validate via CI and a fresh Preview runtime trace.


### Stage 5 UX correction — Quiz attempt state (2026-12-04)

- `src/lib/lesson-engine/student.ts` now distinguishes the first saved Quiz attempt (`Quiz kesempatan kedua`) from fully used attempts (`Evaluasi selesai`). The existing maximum of two attempts and best-score calculation are unchanged.
- `src/lib/student/dashboard.ts` counts the second-attempt state as in progress; `/student` routes the primary CTA to the Quiz and labels it `Gunakan kesempatan kedua`.
- `/student/lessons` also exposes the second-attempt CTA. Dashboard copy now describes released topics as available rather than claiming the student opened them.
- A regression test covers this state. Run CI before deployment; do not build/deploy manually while Vercel quota is blocked. No database/schema/auth/MPIN/Production changes.

### Stage 5 accessibility and empty-state follow-up — 2026-12-04

- `/student` now uses non-misleading CTA copy for both no released topics (`Cek materi`) and all topics complete (`Lihat semua materi`). The completed state explicitly notes that prior material can be reopened.
- Student Dashboard links receive a visible `:focus-visible` outline for keyboard navigation.
- Existing empty states remain based on real topic data. No app-wide dark theme was introduced without an established theme contract.
- Prior commit CI run `47363213008` passed. Run CI for this follow-up; Preview/browser acceptance and runtime measurement remain pending. No schema/database/auth/MPIN/Production change.

- Keyboard focus coverage includes the logout button as well as dashboard links (`a:focus-visible` and `button:focus-visible`).

- CTA fallback explicitly preserves `Mulai belajar` whenever `nextTopic` exists (including `Belum dimulai`); `Lihat semua materi` is only used when no next topic remains and released topics exist.


## Stage 6 Parent Hub handoff — 2026-12-04

- Current working branch: `preview`. Latest Stage 6 commits: `e3e0f23a49c92f68cc1245395cb54e30962a1843` (project review history mapper), `eb3c835ec63051507c19b4996794f91b7de3660d` (mapper tests), and `bad3384985f2ba9c56bd64dad4becd08954b953a` (Parent Hub page integration), and `ee122eac93843499ca77c37e7905db71cf57d780` (bounded query instrumentation).
- Parent Hub remains within Student Workspace and is guarded by `requireStudent()`. The student ID is taken from the verified server session; no client-selected identity is used.
- `/student/parent-hub` now reads Stage 4 immutable project submissions and reviews in parallel, scoped to the authenticated student and the topic IDs already released to that student. Results are capped at 100 rows per query and grouped by topic/version.
- UI includes version, submitted date, optional note, safe HTTP(S) project link, Tutor decision, review feedback, and review date. Missing evaluation values show `Belum dinilai`; an actual numeric zero remains a valid zero. Tutor note can appear even if ratings are incomplete.
- New pure mapper tests cover version-to-review association, pending/unrecognized review states, and newest-review selection.
- Parent Hub project-history reads emit only phase duration and aggregate row counts; no student identifiers or content are logged. Query returns latest 100 submissions and 100 reviews, then mapper orders the bounded result by topic/version.
- Added compact read-only totals: completed topics, submissions waiting for Tutor reports, approved project versions, and revision-requested versions. Missing/out-of-range rating values render `Belum dinilai`; valid ratings use the documented 1–5 scale. No-report state distinguishes an unsubmitted project from a submitted project awaiting Tutor.
 - Added server-page tests for 401/403 rejection, session-derived student scoping, released-topic filtering, empty-topic query avoidance, and fail-closed behavior on project-history read errors.
 - Read-only privilege check confirmed both Stage 4 project tables have RLS enabled, no policies, no SELECT for `anon`/`authenticated`, and SELECT for `service_role`; Parent Hub uses the server-only admin client only after the Student role guard.
- Read-only Supabase table metadata confirmed the selected Stage 4 fields, allowed decision values, and unique review-per-version constraint. No database rows or schema were changed.
- No DB schema/migration, RLS, account, MPIN, auth, primary/legacy data, or Production change. No build, CI, deploy, or live browser test has been run for these commits. Do not claim Stage 6 complete until validation and owner Preview acceptance.
- Next: inspect exact Stage 4 column constraints/types and the new code; run targeted unit tests/typecheck only if they do not trigger a build; correct any issues; then wait for explicit permission before any build/deploy. Collect Parent Hub runtime timings and perform responsive/accessibility review after an available Preview update.

- Latest Stage 6 page/test follow-ups: `a405efd41f117c9bbf9162219ccd95025b8c8987` adds server-page authorization/scoping tests; `43824e767dede3e3d35dfcfff179b0f4986bd103` prioritizes the newest 100 review rows. All source changes remain on `preview`.
- Stage 6 implementation is considered 100% for the agreed read-only in-workspace scope. This is **not acceptance/QA completion**: no tests, typecheck, CI, build, deployment, browser review, or runtime benchmark has been run for this final change set. User explicitly requested no build yet.


## Latest handoff — Stage 5/6 audit and Stage 7 preparation (2026-12-04)

- Audited source on branch `preview`, checkpoint `a4084c84b83f1803614995eadc3832bc6e7294a9`.
- Stage 4 is owner-accepted at 100% for its agreed Preview scope.
- Stage 5 Dashboard source and read-path optimizations are present; browser/owner acceptance and LCP/TTFB remain open.
- Stage 6 Parent Hub implementation is complete for the agreed read-only scope; acceptance remains open.
- GitHub Actions run [47372867952](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47372867952) completed successfully on the Stage 6 checkpoint. It includes TypeScript, unit tests, disposable PostgreSQL migration smoke, and production build.
- Vercel rejected a new Preview deployment request before build/deployment creation due to HTTP 402 `api-deployments-free-per-day` (retry window approximately 24 hours). No new Preview deployment exists for this commit. Do not confuse CI production-build success with a deployed Preview.
- Parent Hub server boundary: `requireStudent()` first; user scope from verified server session; Stage 4 queries filter by that student ID and released topic IDs; bounded latest 100 submission/review rows; server-only service role; fail-closed on query errors. Existing tests cover 401/403, session scoping, released-topic filter, empty topics, and read failure.
- Performance review: Student Dashboard profile and learning reads are parallel; Lesson Engine uses published topic scoping and one-pass aggregation; Parent Hub query rows are capped. Tutor queue has bounded batches; monitor 50 meeting / 500 submission-review caps. Admin list uses two sequential queries; do not replace with an assumed join without confirming FK semantics.
- UI review: shared login tabs comply with the two-tab agreement. Student Dashboard has responsive grid/focus-visible styles. Parent Hub and Tutor Reports still use extensive inline styles; consolidate only after a shared layout/token contract is agreed. No app-wide dark mode is assumed.
- Stage 7 preparation only: inspect current schema/ownership/RLS for meetings, meeting attendance, Tutor assignments, invoices, invoice items/payments, and certificates; define safe write boundaries, auditability, idempotency, and disposable tests. Historical database inventory is not permission to mutate existing tables.
- No Production/main/Vercel settings, Supabase schema/data, account, or MPIN changes. No browser acceptance or LCP claim has been made.


## Latest handoff — Stage 7 implementation started (2026-12-04)

- Current branch: `preview`; starting head before this implementation batch: `6d7ce38aef7e0c6f8a5edb1a8a6c9c6832c75486`.
- Owner explicitly approved using the existing operational tables for new Stage 7 operations. Do not create duplicate operational tables. Do not backfill or automatically repair the historical anomalies found during read-only audit.
- Added `/admin/operations` as the Admin Operations overview, linked from `/admin/students`. It uses `requireAdmin()` before calling a server-only count helper and does not fetch personal/financial detail rows.
- Added authorization regression tests for the Operations server page. Test/build verification is pending until the resulting Preview build completes.
- Database remains unchanged: no schema, row, policy, grant, function, trigger, account, or MPIN writes.
- Stage 8 Cyber Pet and avatar work are not in scope for the current Stage 7 push. Focus exclusively on Stage 7.
- Next: implement Meeting & Attendance with Admin-only server routes, strict input validation, optimistic concurrency using meeting version, and attendance updates that respect the existing terminal-state/attendance triggers. Then implement Tutor Assignment, Invoice/Payment (manual and idempotent), Certificates (unique number and duplicate protection), and full regression/performance review.


### Latest Stage 7 continuation — Meeting list (2026-12-04)

- Added `/admin/operations/meetings`, linked from the Operations module card. It lists at most 50 non-deleted meetings, up to 500 attendance links, and only the needed profile names. Admin guard runs before data access.
- Added route-page authorization tests. No attendance or meeting writes are exposed yet.
- Critical data-quality clarification: legacy `attendance_status='absen'` is a column default, not proof of recorded absence. Display **Belum dicatat** whenever `attendance_recorded_at` is NULL. Live counts: 454 default-absen rows without timestamp; 77 hadir rows without timestamp. Lifecycle values: 437 scheduled, 85 selesai, 7 terlewat, 1 NULL.
- Existing attendance trigger stamps actor/time and locks terminal sessions only when attendance status or `has_joined` changes. Explicitly recording a default-absen row requires a safe atomic path; do not toggle values through misleading intermediate states. No trigger/schema change has been made.


### Latest Stage 7 continuation — Tutor Assignment (2026-12-04)

- Added `/admin/operations/assignments` with a Tutor/student selector and a 100-row bounded assignment history.
- Added Admin-only POST/PATCH API route. POST inserts an active assignment; PATCH ends only an active assignment and preserves the row. Both use the authenticated SSR client after `requireAdmin()`, keeping RLS and database trigger actor stamping active.
- Database trigger validates role pairing, sets `created_by` from `auth.uid()`, clears `ended_at` on active, and sets `ended_at` on inactive. Unique partial index ensures one active Tutor per student.
- Added route and page authorization tests. No database writes were made by this implementation; UI/API mutations require Admin interaction.
- Next: run CI/build, then continue safe attendance write path and billing/payment/certificate modules.



### Latest Stage 7 continuation — Atomic attendance write (2026-12-05)

- Supabase migrations applied: `20261204221226_admin_atomic_meeting_attendance` and `20261204221324_harden_admin_atomic_attendance_rpc`.
- Public RPC `admin_record_meeting_attendance(integer,text)` is SECURITY INVOKER and delegates to `private.admin_record_meeting_attendance_impl` (SECURITY DEFINER, empty search_path). The private helper checks `auth.uid()` against `profiles.role='admin'`; PUBLIC and anon execute are revoked.
- Lock order is attendance child row then parent meeting, matching the existing BEFORE UPDATE attendance trigger and avoiding lock-order inversion. Parent meeting must still be `scheduled`; NULL/terminal states fail closed.
- RPC sets status, derives `has_joined` (hadir/telat true; absen false), and stamps actor/time. This handles explicit `absen` without toggling to a misleading intermediate status.
- Verified grants: anon cannot execute public RPC; authenticated can. Supabase security advisor no longer reports this new function as SECURITY DEFINER exposed; the remaining matching warning is the pre-existing `get_my_parent_hub_module`.
- SQL probes covered Admin success (rolled back), non-Admin rejection, and finalized-session rejection. Rows 462 and 354 were re-read afterward; no changes persisted.
- Admin API/UI now call the RPC through the authenticated SSR session. CI verification pending.



### Stage 7 Billing read-only implementation — 2026-12-05
- New `src/lib/admin/billing-workspace.ts` queries up to 100 invoices and bounded related invoice items/payments, plus student display names. It uses the server-only Admin client and returns summary aggregates.
- New Admin-only page `/admin/operations/billing` shows invoice totals, line items, payment totals, and reconciliation flags. It does not display bank account details or payment references.
- Reconciliation rules are observational only: `paid` with zero payment rows; recorded payment sum greater than invoice total; or fully recorded total while invoice status is not `paid`. No record is changed.
- Added page authorization tests. CI/build pending.
- Remaining: safe invoice draft/issue lifecycle and manual payment write path; keep six legacy paid-without-payment rows untouched pending evidence.



### CI and Preview checkpoint — 2026-12-05
- Latest code commit: `68afe1b099f518f0874d9bf6b856fa6f5a27eabb`.
- GitHub Actions run `47437581573` completed successfully: TypeScript typecheck, 212 tests / 42 files, production build, and disposable PostgreSQL migration smoke.
- Vercel Preview deployment `dpl_3mknABCChmFoaUA4D6m1cDuAuYJi` is READY at `https://bits2bytes-p8nvsgb9b-sokrizpys-projects.vercel.app`.
- No production deploy, `main` changes, or billing data writes. Manual Admin UI acceptance remains outstanding.


### Stage 7 — Admin student tariff configuration (2026-12-05)
- Owner confirmed per-student session tariffs are configured manually by Admin.
- Added `getBillingTariffs()`, Admin-only page `/admin/operations/billing/tariffs`, and authenticated PUT route `/api/admin/operations/billing/tariffs`.
- Writes use the session SSR client and existing RLS; `updated_by` comes from the verified Admin session. Same-origin, body size, UUID, positive integer, and upper-bound validation are enforced.
- Existing invoice rows are never recalculated when a tariff changes. Live `student_tariffs` was empty during schema inspection; no values were invented or seeded.
- Owner billing rule: only `hadir` and `telat` attendance are billable; `absen` is excluded. Invoice generation must additionally require `meetings.completion_status = 'selesai'`.
- Tests added for Admin gating, same-origin, input validation, and actor derivation. CI/Preview build and deployment must still run.

### Stage 7 — Atomic monthly draft invoice generation (2026-12-05)
- Added Admin-only period selection and `POST /api/admin/operations/billing/drafts`.
- Database function `admin_generate_monthly_draft_invoices` verifies `auth.uid()` against `profiles.role='admin'`, uses Asia/Jakarta month boundaries, and considers only finalized (`completion_status='selesai'`, not deleted) meetings.
- Billable rows are strictly `hadir` and `telat`; `absen` contributes to total finalized session count but never to invoice amount or invoice items.
- Current per-student tariff is snapshotted into draft invoice and each billable meeting line. No default tariff is inferred; students without tariff are skipped.
- Idempotency relies on the already-existing unique partial index `invoices_student_period_unique` on `(student_id, month_year)`. Concurrent or repeated generation skips existing invoices; invoice headers/items are created in one database transaction. Existing invoice rows and payments are never updated.
- Live audit before implementation: 27 invoices, 43 invoice items, zero duplicate student-period invoice groups, zero tariff rows, zero published monthly evaluations. No draft was generated during implementation.
- Additive SQL migration and route/UI tests added. CI, migration smoke, Preview deployment, and live Admin acceptance pending. No Production or `main` changes.

### Stage 7 — Progress Report + invoice sharing and Lunas
- Admin can copy a signed, 90-day WhatsApp link. It opens published monthly Progress Report first, then invoice. Share is blocked until the report for the same student and month is published.
- Sharing a draft invoice issues it atomically (`draft` → `sent`) and stamps Admin actor/time. Already-sent/paid invoices are not modified.
- Admin can mark a sent invoice `Lunas` after confirming payment through WhatsApp. No partial-payment flow or invoice_payments record is created. Legacy paid-without-evidence rows remain flagged and untouched.
- Share token is HMAC-SHA256 signed and Preview-only secret is configured; Production is untouched. No new share-token table.

### Final verification checkpoint (2026-12-05)
- Branch `preview`, commit `b839273d25fe1ff0bec5b2d1f47bb5ba932fc98b`.
- Vercel Preview deployment READY: `https://bits2bytes-roihjeufy-sokrizpys-projects.vercel.app`.
- `INVOICE_SHARE_SECRET` created as a sensitive Vercel environment variable targeting Preview only. Production untouched.
- Additive migration `20261205080000_admin_generate_monthly_draft_invoices.sql` applied successfully to existing Supabase project `enfqoofluceqrlcjemfu`. Public RPCs verified: anon execute=false, authenticated execute=true, wrappers security invoker. No new tables.
- Disposable PostgreSQL migration smoke passed for billing eligibility, invoice uniqueness/idempotency, share/issue lifecycle, and Admin-only paid confirmation. GitHub CI typecheck and unit tests passed; CI production build was still running at this checkpoint (Vercel Preview build is READY).
- Post-migration live data audit: invoices=27, invoice_items=43, invoice_payments=0, student_tariffs=0, published monthly_evaluations=0, duplicate student-period groups=0. No live invoice rows or payment records were created/changed by this work.
- Manual Admin browser acceptance still pending. Draft generation will skip students until Admin sets tariffs. Share button remains disabled until a matching monthly evaluation is published. Mark Lunas is available only after invoice is sent.


### Stage 7 handoff — Certificates and pre-audit checkpoint (2026-12-05)
- Current branch: `preview`; latest source commit before this documentation checkpoint: `28fd9c96ef77591de9a23a274c8d8783b53c8999`.
- New files: `src/lib/admin/certificates.ts`, `src/app/admin/operations/certificates/page.tsx`, its authorization test, and `src/app/verify/certificate/[token]/page.tsx`. Operations Overview now links to the certificate registry.
- Admin registry uses the server-only Admin client only after `requireAdmin()`; it reads the latest 100 certificates and resolves names/module titles in bounded batch queries. Public verification validates a UUID token and returns only certificate display fields; errors fail closed with not-found; page is dynamic/noindex.
- Read-only live certificate audit:
  - Table RLS enabled; student SELECT policy is scoped to `student_id = auth.uid()`; service-role policy exists. Existing unique constraints: certificate number, verification token, and (student_id,module_id). No table triggers.
  - Two historical rows, both `issue_source='manual'`; tiers include achievement (score 80) and completion (score 50). Both have `learning_record IS NULL`; both have issuer and unique token/number. Do not rewrite them.
  - Existing private issuance function requires active enrollment, all 16 topics complete, exactly 20 assessment questions, one Final Boss attempt; it atomically inserts attempt and certificate. Tier thresholds are 80+ excellent, 65–79 achievement, below 65 participant.
  - Live assessment setup: module 11 Begin to Scratch has zero questions, module 10 has 15; no module assessment attempts exist. Do not claim automatic Final Boss issuance works for the current Begin to Scratch configuration until the 20-question assessment is configured.
- Meeting lifecycle source audit: current Admin page can record attendance only. Database triggers enforce explicit attendance before completion, immutable terminal states, cancellation reason, lifecycle timestamp/version, and cancellation actor. There is no Admin UI/API for completing, marking missed, or canceling a meeting; completion/missed actor attribution is not persisted in the current table contract. Do not add lifecycle controls that imply actor auditability without resolving this contract.
- Billing source audit: Admin can generate drafts, share after same-period report publication, and mark sent invoices paid. The requested Edit button is not implemented. Previous conversation retrieval confirms Admin-only editing and one invoice per student/month/no duplicates; exact draft fields and recalculation rules remain unspecified. Ask owner before choosing fields. Sent/paid invoices remain immutable.
- No Supabase schema/data, student accounts, MPIN, Production, or main changes. No manual build was run. GitHub Actions run `47461231923` was pending at checkpoint and its workflow includes a production-build job; current connected GitHub tools do not expose cancellation. Vercel Preview deployment `dpl_87Ebq3ofBaRCC6BUK2PcpUykbspX` was canceled while queued.
- Estimated Stage 7 implementation progress: 80%, not complete. Next: confirm invoice draft-edit fields; decide audit actor persistence for meeting lifecycle; configure/verify 20-question Final Boss assessment for module 11 through the approved content workflow; then source audit, test/CI/build only after owner allows, and manual Preview acceptance.


### Stage 7 — Draft invoice editing (2026-12-05)
- Admin can edit only invoices still in `draft`: select eligible finalized Hadir/Terlambat sessions, adjust the discount and additional charge in whole IDR, add a correction note, and optionally override the calculated total.
- Session line amounts keep the invoice's existing per-session tariff snapshot. Selecting sessions recalculates the billable session count and line items from operational records; changing the current student tariff does not rewrite an existing draft snapshot.
- A manual total that differs from the calculated subtotal requires a non-empty explanation. Amounts are non-negative bounded integers; the server validates the request and calls the existing Admin-only `update_draft_invoice` RPC.
- The RPC locks the invoice row and rejects any status other than `draft`; sent and paid invoices remain immutable. Actor/time are recorded using the authenticated Admin identity. No new migration, table, or invoice/payment row mutation was made during implementation.
- Live read-only audit found no invoice items with a NULL `meeting_id`; the existing edit RPC rebuilds line items only from selected eligible meeting IDs. Historical rows were not changed.
- Manual tests/build/deploy remain intentionally unrun at this checkpoint.


**Stage 7 status after Draft Edit implementation:** estimated 85% implementation complete; not accepted/100%. Source tests, build, deployment, and manual Preview acceptance remain pending by owner instruction. Remaining work includes safe Admin meeting lifecycle controls/actor audit, Begin to Scratch Final Boss configuration, and final security/performance review.


### Stage 7 — Admin meeting lifecycle & Final Boss readiness (2026-12-05)
- Admin meeting workspace now includes terminal actions for Selesai, Terlewat, and Dibatalkan. Completion relies on the existing database attendance gate; missed/cancelled actions require a reason. Every action confirms with the Admin and terminal states remain immutable.
- Added source migration for finalized_at, finalized_by, finalization_note, Admin-only atomic lifecycle RPC, and explicit actor/time stamping. Cancellation continues using the existing cancellation fields; soft-delete actor fields remain untouched.
- Added a separate idempotent seed migration for exactly 20 Begin to Scratch Final Boss questions (assessment 2/module 11). It refuses to overwrite partial content and verifies the final count. Existing assessment attempts and certificates are untouched.
- Read-only live audit found Begin to Scratch module 11 has 16 published topics, assessment 2, zero Final Boss questions, and zero assessment attempts. The migration is committed to source only; it has NOT been applied to the existing Supabase project. Remote schema/content mutation and live acceptance remain pending explicit operation approval.
- Manual tests/build/deploy remain intentionally unrun; Vercel Preview deployment is not started by this source checkpoint.

- Security hardening: the lifecycle trigger also blocks direct terminal-status updates by owner Tutors through existing meeting RLS policies; only a verified Admin actor may complete, mark missed, or cancel. Added an index for the new finalized_by foreign key.

- Audit attribution is now surfaced in the Admin workspace: invoice creator, issuer, and latest updater; certificate issuer; meeting finalizer/canceller; and the existing attendance recorder/time. Historical rows with null actors remain visibly un-attributed and are not backfilled.


### Stage 7 — audit checkpoint (2026-12-05)
- Source implementation now includes invoice Draft editing, Admin meeting lifecycle controls with actor/time attribution, certificate issuer attribution, invoice creator/issuer/updater attribution, and an idempotent 20-question Begin to Scratch Final Boss seed.
- Live Supabase remains unchanged by this checkpoint. Both new migrations are source-only; the remote migration ledger confirms neither migration has been applied. Current live assessment 2 still has zero questions and zero attempts.
- Supabase Advisor review: one existing SECURITY DEFINER warning on get_my_parent_hub_module was inspected; its body checks auth.uid as a student and active enrollment before returning that student's own progress, so it is retained intentionally. Leaked-password protection is disabled in Auth settings (not changed here). RLS-enabled/no-policy findings are private or Stage 3/4 test tables and remain deny-by-default. Existing unindexed-FK and unused-index findings are not broadly changed without workload evidence.
- Current Stage 7 source work is not declared operationally complete: apply/verify the two migrations, run the test suite/typecheck/build, deploy Preview when authorized, and perform Admin browser acceptance. All builds/deployments remain canceled per the no-build checkpoint.


## 2026-12-05 — Stage 7 authoritative checkpoint (Supabase migrations applied)

- Owner explicitly approved applying migrations to the existing Supabase project `enfqoofluceqrlcjemfu`; both migrations were applied successfully and recorded in migration history: `20261205100000_admin_meeting_lifecycle_controls.sql` and `20261205100100_seed_begin_to_scratch_final_boss.sql`.
- Read-only post-apply verification: all 3 meeting audit columns exist; `meetings_finalized_by_idx` and public `admin_transition_meeting` exist; authenticated EXECUTE is granted while anon/PUBLIC EXECUTE is denied; one lifecycle trigger is present. Final Boss assessment 2 contains exactly 20 questions with order indexes 1–20, valid A–D answer keys, and no incomplete rows.
- Historical safety checks: assessment attempts remain 0; certificate count remains 2; no meeting, invoice, MPIN, account, or historical certificate rows were changed by these migrations. No live meeting transition was executed as part of migration verification.
- Existing Supabase Advisor findings were reviewed and intentionally left unchanged outside scope: Parent Hub SECURITY DEFINER guard retained; Auth leaked-password protection remains an owner setting; deny-by-default no-policy tables and workload-dependent index findings were not altered.
- Latest source commit at checkpoint: `40257b523c4d7b351593675394ca20dd7f810fc5` on `preview`. The matching Vercel Preview deployment was canceled before build (deployment ID `dpl_49Z5Xs2AGXCdSLhhav57pUXtVQ3w`); GitHub Vercel status reflects that cancellation, not a completed build failure. Production was not touched.
- **Not 100% yet.** Source implementation and approved remote migrations are complete; automated tests/typecheck/build, a READY Preview deployment, and Admin browser acceptance remain unverified. No build or deploy was run in this checkpoint. Do not claim operational acceptance until those gates pass.


### Immediate next actions (do not bypass owner gates)
- Keep working on `preview`; current source checkpoint is `40257b523c4d7b351593675394ca20dd7f810fc5` unless GitHub reports a newer HEAD.
- Documentation is now aligned with the successful Supabase migration apply and read-only verification. Older statements saying the migrations are unapplied are historical checkpoints superseded by this section.
- Do not trigger build, CI, or Vercel deployment until owner explicitly authorizes it. The most recent Vercel deployment was canceled before build; it is not evidence of a successful Preview.
- When authorized, run checks in sequence, fix failures on `preview`, then deploy Preview and complete the Admin browser acceptance checklist. Do not merge to `main` or deploy Production.


## 2026-12-05 — Stage 7 CI #607 passed; browser acceptance pending

- Source HEAD on `preview`: `6457e514d97cde79ac5a20993c90f0ea577414b9`.
- CI [#607](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47470991485) is green: typecheck, unit tests, production build, and all disposable PostgreSQL migration smoke steps passed, including the two Stage 7 migrations and the idempotent Final Boss seed.
- The Vercel automatic Preview deployment was canceled before publication; this was intentional to respect the no-auto-deploy boundary. Production untouched.
- Next required gates: explicitly authorized Preview deployment, verify Vercel READY, then Admin browser acceptance of operations pages and workflows. Do not claim 100% before these gates. Do not touch Stage 8 Cyber Pet/avatar.


## 2026-12-05 — Monthly Report local AI handoff (supersedes Gemini draft notes above)
- Owner explicitly chose **gratis tanpa biaya API**. Gemini integration has been removed from active code; no Gemini key/tier is required.
- Current architecture: client-side browser calls local Ollama at `http://127.0.0.1:11434`, model `qwen2.5:3b`. No server route forwards student notes to an AI provider.
- AI prompt includes session evidence only (topic, material, strengths, difficulties, feedback, next practice, Teacher Notes, ratings); student/tutor names and IDs are excluded.
- Admin receives an unsaved draft and must review/edit/save/publish. Manual authoring remains available without Ollama.
- Setup: `docs/LOCAL_AI_OLLAMA.md`. Requires Ollama running on the Admin PC, model pulled, and `OLLAMA_ORIGINS` restricted to the stable Preview alias. Do not use wildcard CORS or expose Ollama to the internet.
- No database migration or live row mutation was needed.
- CI #617 passed on prior commit `3449b81048cff75cc93d315169babae2ab9d97df`; local-Ollama replacement must pass fresh CI. Preview deployment must reach READY and browser acceptance is still required. Do not mark Stage 7 100% until all operations browser gates pass.
- Production, `main`, Supabase schema/data, MPIN, and Stage 8 were not changed.


## 2026-12-05 — Stage 7 latest CI/Preview checkpoint
- Latest source before this documentation sync: `7235ff1499516116b58d823f2884da25d7efd6dd` on `preview`.
- GitHub Actions [#623](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47492179431) completed successfully: typecheck, 260 unit tests, production build, and PostgreSQL 17 disposable migration smoke.
- Vercel Preview `dpl_7S8kHMYUmwiphvoQcfXVSpBaCCEE` reached READY; stable alias `https://bits2bytes-git-preview-sokrizpys-projects.vercel.app`.
- The failed intermediate CI #621 was due to an incorrect expected topic string in a new unit test, not a product runtime defect; test was corrected and #623 passed.
- Stage 7 remains pending Admin browser acceptance. User's browser currently shows the Bits2Bytes landing/login page; assistant browser integration is read-only and cannot navigate/click. Ask owner to open the Admin Monthly Report route and verify the local Ollama draft workflow, then continue the remaining Operations checklist.
- Do not mark Stage 7 100% until those manual checks are confirmed. No Production deploy, main merge, Supabase change, MPIN change, or Stage 8 work.


## 2026-12-05 — Monthly Report AI decision supersedes local Ollama
- Owner now prefers Gemini API Free Tier for simplicity. Local Ollama workflow is being replaced.
- Active design: server-side Interactions API, default `gemini-3.8-flash`, server-only `GEMINI_API_KEY`, Preview-only environment variable.
- Prompt excludes student/Tutor names and account IDs; known names in free text are redacted. Google may use Free Tier content to improve products; `store:false` is not a data-training opt-out.
- Admin reviews generated draft and explicitly saves/publishes. Do not configure Paid Tier, billing, or Production key.
- Setup: `docs/GEMINI_FREE_TIER.md`. Await fresh CI, Preview READY, Preview key setup, and Admin browser test.


## 2026-12-05 — Gemini Free Tier implementation CI result
- GitHub Actions [#625](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47493203127) passed both jobs: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- A new Vercel Preview deployment was attempted for the Gemini commit, but Vercel rejected deployment creation with HTTP 402 `api-deployments-free-per-day` and retry-after 24 hours. The previously READY Preview still points to the prior Ollama commit and does not contain the Gemini switch.
- Existing Vercel Preview `GEMINI_API_KEY` variable is present but empty. Owner must add a Google AI Studio key to Preview only; do not configure Production or enable billing.
- Stage 7 is not 100%: wait for the Vercel quota window, deploy the Gemini commit to Preview, then verify Admin browser generation using the configured Free Tier key.


## 2026-12-05 — Stage 7 operations hardening (source checkpoint)

- Owner approved one combined push to `preview`, one CI run, and cancellation of the automatic Vercel deployment. No Production/main change is authorized.
- Invoice share links use a DB-backed active-token registry. Reissuing replaces the previous hash; Admin can explicitly revoke the current link. Public pages require a valid HMAC token and a matching unexpired registry row. Only token hashes are stored.
- Monthly report Draft save and Publish use one database transaction through a service-role-only RPC after the API verifies the Admin session. Draft writes stay separate; Publish atomically replaces the published snapshot and removes the Draft.
- Meeting operations now provide 20-row pagination, status/date filters, and title/ID search with exact result counts. Historical meeting records/dates are not changed.
- Migration `20261205160000_stage7_operations_hardening.sql` is source-only; do not apply until separately approved. It creates the active share-token registry and atomic report RPC.
- Read-only Supabase snapshot before this commit: 530 non-deleted meetings (415 scheduled future); `monthly_evaluations` had 0 rows. No live data was changed.
- Vercel Preview audit: `INVOICE_SHARE_SECRET` exists but is empty; `GEMINI_API_KEY` was absent. Do not claim sharing or Gemini generation operational until secrets are configured in Preview only. Never request secrets in chat. Production untouched.
- Previous CI #630 passed before these source changes. Fresh CI and disposable migration smoke are required. The new migration has not been applied or live-tested.
- Stage 7 remains in progress pending fresh CI, approved application of both pending migrations in order, Preview secret setup, a READY Preview when quota permits, and Admin browser acceptance. Stage 8 Cyber Pet/avatar remains deferred.

## 2026-12-06 — Lesson Engine operational schema tranche 2

- CI #638 passed for the first additive operational schema migration on disposable PostgreSQL.
- Added `lesson_engine_topic_quiz_feedback_progress` for persistent per-question state across the two permitted attempts. It is RLS-enabled and inaccessible to `anon`/`authenticated`; only server-side `service_role` receives table privileges.
- CI workflow and operational smoke assertions now apply/check this additional migration. Live Supabase has not been changed.
- Application code still uses Stage 3/4 test tables and test-only Quiz RPCs. Do not cut over until operational equivalents (including atomic feedback/attempt RPCs) and end-to-end tests are implemented.
- CI runs #639–#641 were automatically cancelled by subsequent pushes; wait for a single run against the final grouped commit.

## 2026-12-06 — Lesson Engine Phase 2 operational Quiz RPCs

- Added operational `lesson_engine_record_quiz_feedback` and `lesson_engine_submit_quiz_attempt` RPCs. They enforce released/published topic, operational project submission, complete submitted Tutor report, sequential five-question feedback, max two attempts, immutable attempt snapshots, and best-score return.
- Both RPCs are executable only by `service_role`; the old `stage3_test_*` RPCs/tables are retained.
- Disposable smoke test now creates operational release/submission/report records, completes two sequential attempts, verifies two snapshots and the best score, and checks the archive sentinel remains intact.
- This is database/API foundation only: current application Quiz routes still call test RPCs and must not be described as cut over until their read/write paths are switched together with Tutor and Student data sources.
- Live Supabase migration remains unapplied pending explicit approval.

## 2026-12-06 — Operational Quiz RPC CI #666 passed

- Final commit at CI checkpoint: `32da69f1529a946a54f36300555edc72e88c339e` on `preview`.
- GitHub Actions [#666](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47524493275) passed both `validate` (typecheck, unit tests, production build) and `migration-smoke`.
- Disposable PostgreSQL smoke exercised operational release + project submission + complete Tutor report gates, all five sequential feedback steps, two Quiz attempts, immutable snapshots, and best-score retention. It also verified RPC grants/RLS and the test archive sentinel.
- Smoke test initially exposed a bad test answer index and was corrected; final CI passed. No live Supabase migration was applied.
- App routes remain on existing test tables until operational migrations are explicitly approved and applied to the existing Supabase project. Do not switch app paths ahead of that gate, because Preview uses the same Supabase project.
- No `main`, Production, MPIN, or historical rows were changed.

## 2026-12-06 — Quiz scoring bypass guard

- Tightened `lesson_engine_submit_quiz_attempt`: a missing sequential feedback progress row is now rejected, rather than conditionally skipping the sequential-progress check.
- Disposable smoke now explicitly verifies a direct scoring request without feedback progress is denied before exercising the two legitimate attempts.
- No live DB changes yet; verify final CI before applying the three owner-approved additive migrations.

## 2026-12-05 — Operational Lesson Engine migrations applied to existing Supabase

- Owner approved applying the three additive Lesson Engine migrations to the existing project `enfqoofluceqrlcjemfu`.
- Applied migration history versions/names: `20261205132755 lesson_engine_operational_schema`, `20261205132814 lesson_engine_quiz_feedback_progress`, `20261205132837 lesson_engine_operational_quiz_rpcs`.
- To prevent `supabase db push` replay mismatch, migration filenames in GitHub `preview` were renamed to exactly match the live versions and `.github/workflows/ci.yml` references were updated.
- Live read-only verification confirms eight operational tables and two RPCs exist. All eight tables have RLS enabled, no `anon`/`authenticated` SELECT grants, and `service_role` SELECT. Both SECURITY DEFINER RPCs are executable only by `service_role`, not `anon`/`authenticated`.
- Supabase security advisor reports expected INFO `rls_enabled_no_policy` entries for the eight new service-only tables. No new authenticated SECURITY DEFINER warning was introduced; pre-existing warnings remain separate.
- No test table, historic record, MPIN, `main`, or Production deployment was modified. App routes still use test tables; Phase 3–5 coordinated application cutover remains pending.

## 2026-12-05 — Operational project RPC migration prepared

- Added `supabase/migrations/20261205155308_lesson_engine_operational_project_rpcs.sql` on `preview`, defining `lesson_engine_submit_project` and `lesson_engine_review_project` against operational tables only.
- Submit RPC enforces valid payload, published Begin to Scratch topic, release event, completed Brief/Materials/Practice/Check and completed-or-skipped Challenge, serialized writes, append-only version history, and resubmission only after Tutor requests revision.
- Review RPC enforces Tutor meeting/student/topic assignment, a submitted complete Tutor report with five ratings and non-empty note, latest-only review, uniqueness, serialized writes, and append-only history.
- Both SECURITY DEFINER RPCs revoke PUBLIC/anon/authenticated execute and grant service_role only.
- CI #694 passed: typecheck, unit tests, production build, and disposable PostgreSQL migration smoke including version 1 → revision requested → version 2 → approved.
- This fourth migration is not yet applied to live Supabase. It is outside the three previously approved live migrations; obtain explicit approval before applying. Application paths must remain on existing test tables until this RPC migration is live and the coordinated cutover is complete.

## 2026-12-05 — Lesson Engine application cutover prepared (60% milestone)

- Added `src/lib/lesson-engine/storage.ts` with `isOperationalLessonEngineEnabled()`. The flag `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED` defaults to `false`; do not enable it until all operational migrations have been applied and verified against the existing Supabase project.
- Added guarded operational reads/writes for Tutor report draft/save/submit, Tutor report targets/details, project review, Student topic release history, topic list/workspace/progress, project submission, Quiz access/progress/feedback/two-attempt scoring/snapshots, and Admin monthly report source.
- Operational paths use `session_reports`, `lesson_engine_topic_release_events`, `lesson_engine_student_topic_stage_progress`, `lesson_engine_topic_submissions`, `lesson_engine_topic_quiz_feedback_progress`, `lesson_engine_topic_quiz_attempts`, `lesson_engine_topic_quiz_attempt_snapshots`, `lesson_engine_project_submissions`, and `lesson_engine_project_reviews`, with service-role RPCs.
- Test-table paths remain the default while the feature flag is false. No test or historical rows were copied, changed, or deleted. No live operational Lesson Engine migration was applied.
- Parent Hub project history and shared monthly Progress Report now use operational project/report sources when the flag is enabled. Admin monthly-report source verification is also gated; migration `20261205155338_lesson_engine_monthly_report_source_cutover.sql` replaces the database function's dependency on `stage3_test_session_reports` with `session_reports`. A dedicated PostgreSQL smoke test checks the function definition.
- CI run #723 passed: TypeScript typecheck, unit tests, production build, and disposable PostgreSQL migration smoke for operational schema, Quiz/project RPCs, and the Admin monthly-report source cutover.
- Remaining work: inspect all Parent Hub/report readers and remaining test-table references; verify DB schema/type assumptions and migration history; obtain explicit approval before applying operational migrations to the existing Supabase; enable only on Preview after live schema verification; run complete browser/E2E tests; keep Production/main untouched pending explicit approval.

## 2026-12-05 — Final pre-activation audit

- Fixed three operational rollout gaps found in a deeper code audit: stage progress upsert now targets the selected storage table; historical meeting-release events now target the selected release-events table; Tutor report queue reads operational `session_reports` when enabled.
- Added a focused route test for operational Student stage-progress writes.
- Added `20261205155347_lesson_engine_operational_fk_indexes.sql` covering ten missing FK indexes reported by Supabase Performance Advisor on the new operational tables, plus `supabase/tests/lesson_engine_operational_indexes_smoke.sql`. CI applies these in the operational fixture after operational project RPCs.
- All six operational Lesson Engine migrations are applied to the existing Supabase project and verified. The three newly approved migration versions recorded by Supabase are `20261205155308`, `20261205155338`, and `20261205155347`; repository filenames were aligned to those exact versions to avoid future CLI migration drift.
- Vercel Preview branch `preview` now has `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=true`; Production environment remains unchanged. Operational tables are intentionally empty at cutover: no test/archive records were backfilled.
- First flagged Vercel build revealed that Vercel Preview env variables are inherited by the build-time Vitest process. Added `src/test/vitest.setup.ts` to force the feature flag off in tests; operational-specific tests explicitly stub it on. CI #758 passed. The flagged Preview deployment is READY at `https://bits2bytes-j0shn3kxq-sokrizpys-projects.vercel.app` (deployment `dpl_QaG95FLw63ajwcRLgtFguBLfH5Ri`, code commit `7adeff5`); its Vercel build log confirms the Tutor review, Parent Hub, and Student progress tests passed and Next.js build completed.
- Live content audit confirms all 16 published Begin to Scratch topics have populated `learningPath` arrays (10–12 nodes each) and quiz arrays. Operational `session_reports`, release events, and student progress start empty; no test/archive data was backfilled. First Tutor topic releases and submitted reports will populate operational data.
- Remaining acceptance: authenticated Preview browser E2E across Tutor → Student → Quiz → Project → Parent Hub/Monthly Report. Browser connector could not access the originating browser context in this session. Keep Production untouched until E2E passes and a separate Production approval is given.
- Keep `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=false` until all six operational migrations are applied and verified. Do not use production tables in manual testing. Test archives remain unchanged.
- CI #738 passed TypeScript typecheck, unit tests, production build, and disposable PostgreSQL migration smoke, including the operational FK index migration. Vercel Preview code deployment is READY at https://bits2bytes-jplq7r8pa-sokrizpys-projects.vercel.app for commit 9a09fab6; the later commits only updated documentation.
- Completion gate: explicit approval for the remaining three live migrations, live schema/privilege verification, Preview feature-flag enablement, full Tutor → Student → Quiz → Project → Parent Hub/Monthly Report browser E2E, then separate approval for Production. Until those gates pass, do not label the operational cutover 100% complete.


## UI/UX handoff — 2026-12-06

- Added `docs/UI_UX_AUDIT_2026-12-06.md` with source-confirmed findings and limitations.
- Added `docs/UI_UX_BLUEPRINT.md` with the shared design system, four role layouts, and 12 gemstone/appearance combinations.
- Confirmed source gaps: monolithic 21.8 KB global stylesheet; no theme/token provider in root layout; mixed global CSS/Tailwind/inline styling; inconsistent content widths; minimal Tutor home; Parent Hub inline styling; no `/admin/page.tsx` found in inspected Admin route directory.
- Rendered browser audit could not run because the connected browser context was unavailable. Do not mark visual QA complete until desktop/mobile Preview is inspected.
- Next implementation priority: shared tokens/primitives and Admin workspace/performance, then Tutor, Student, Parent. Keep all work on `preview`; no Production, Supabase, or MPIN changes.


## Admin workspace layout implementation — 2026-12-06

- Added a shared Admin shell with a persistent desktop sidebar, compact topbar, separate page-content region, and responsive horizontal navigation on small screens.
- Applied the shell to `/admin/students` and `/admin/operations`; navigation now separates those work areas from their page content.
- Simplified the Admin student list: removed raw student UUIDs and suppresses the empty-contact placeholder. Student identity and the existing MPIN action remain unchanged.
- Logout is consolidated in the Admin shell. No authentication rules, MPIN values, database schema/data, or Production settings were changed.
- This is the first Admin layout tranche, not a complete four-role redesign. Admin login and nested Admin routes are not yet wrapped; visual/browser acceptance and CI are still required.


### Admin navigation consolidation — 2026-12-06

- Moved the shared Admin shell to `src/app/admin/layout.tsx`, so all Admin routes (including nested student MPIN and Operations modules) inherit one consistent navigation frame.
- Removed duplicate page-level shells and page-specific logout/navigation controls from Student Management, Operations, and Lesson Management.
- Admin navigation and logout now live in one shared location; page content remains focused on its task.
- No changes to authorization checks, MPIN behavior/data, Supabase, or Production. CI and Preview verification pending.


### Tutor workspace layout — 2026-12-06

- Added a dedicated Tutor route layout with a desktop sidebar, topbar, task-content area, and compact mobile navigation.
- Tutor dashboard, session reports, and nested report detail routes now inherit one consistent frame. Logout is consolidated in the shared shell.
- Existing teacher-role authorization and report workflows are unchanged. Parent Hub remains in its current student-authenticated route; no new Parent authentication was introduced.
- CI and Preview verification pending. No Supabase, MPIN, or Production changes.


### Student learning-space layout — 2026-12-06

- Added a shared Student route layout with quiet navigation for Home, Learning Materials, and Learning Summary, plus a separate content region.
- Applied to dashboard, lesson list, lesson workspace, quizzes, and the existing Parent Hub route under the Student session. Logout is centralized in the shell.
- Removed duplicate logout and footer navigation from the Student dashboard/list. Existing student authorization, lesson progress, quiz attempts, and Parent Hub read-only behavior are unchanged.
- This does not create a separate Parent login or alter parent authorization. CI and Preview verification pending.


## Admin Overview, curriculum module, and attendance navigation — 2026-12-06

- Operations default Overview queries the actual meeting list for the current `Asia/Jakarta` date and renders class cards with title, local start time, duration, Tutor, students, and status. Empty state: “Tidak ada kelas hari ini.” Existing count-only operational metrics remain intact.
- Begin to Scratch (module ID 11) is wrapped in one module card. Its topic selector and existing topic/project editor remain available inside the module; no lesson progress or content records are modified by presentation changes.
- Meeting & Attendance no longer renders its own logout control or redundant “Kembali ke Overview” link; the shared Admin shell owns navigation and logout.
- Added tests for the empty class state and class-card content. CI and Preview deployment verification are pending. No Supabase schema/data, MPIN, `main`, or Production changes.


## Admin sidebar Overview correction — 2026-12-06

Owner clarified that Overview belongs in the persistent Admin sidebar, not as a tab inside Operations. Implemented dedicated `/admin` landing page, added **Overview** as first sidebar item, and routed the brand link to `/admin`. Today's class cards and no-class empty state live only on this page. Removed the class-card section and its meeting-list query from Operations; Operations remains for metrics and operational modules. Added dedicated overview authorization/empty-state/class-card tests and removed those concerns from Operations tests. CI/Preview verification pending.


## Admin Schedule Calendar — 2026-12-06

- Added `/admin/schedule` as a first-class Admin sidebar destination.
- Monthly calendar and daily agenda use Asia/Jakarta dates. Create/edit fields: class title, date, time, duration, Tutor, and selected students.
- Admin-only transactional RPCs validate the Admin role, Tutor/student identities, participant count, and optimistic meeting version.
- Edit/delete are blocked for sessions with recorded attendance or terminal status. Delete is a soft archive through the existing `soft_deleted` lifecycle; no meeting history is hard-deleted.
- Additive migration `20261206020207_admin_schedule_calendar_crud.sql` was applied to the existing Supabase project. No new tables or secrets were introduced.
- CI, Preview deployment, and authenticated browser acceptance remain required before calling this feature fully verified. Production and `main` are untouched.

- Security follow-up migration `20261206020431_harden_admin_schedule_rpc_wrappers.sql` keeps exposed RPC wrappers `SECURITY INVOKER`; privileged implementations are isolated in `private` and validate the authenticated Admin role. Supabase Advisor no longer reports these schedule RPCs as exposed SECURITY DEFINER functions.

- Follow-up `20261206020556_grant_admin_schedule_private_rpc_wrappers.sql` grants authenticated EXECUTE on the private implementation functions because the public wrappers run as SECURITY INVOKER. The private functions still perform an independent `profiles.role = 'admin'` check before any mutation; anon/PUBLIC remain denied.


### Admin Schedule source/security audit — 2026-12-06

- Fixed adjacent-month filler dates in the calendar: they are disabled because the page only fetches the selected month; this prevents a date from appearing selectable while its agenda data is not loaded. Removed incomplete ARIA grid roles so native button semantics remain available; each date button has a descriptive accessible label.
- Reviewed schedule route/API/service and SQL: page guard requires Admin; writes enforce same-origin, JSON content type, 8 KB body limit, payload bounds, server-side `requireAdmin`, RPC-side Admin role validation, optimistic version checks, attendance/final-state locks, and soft-delete. Calendar data reads are server-only and use the admin client only in the guarded page flow.
- Supabase Advisor surfaced existing project-wide follow-ups, not introduced by this feature: `public.get_my_parent_hub_module(bigint)` is SECURITY DEFINER and executable by authenticated users; leaked-password protection is disabled; several RLS-enabled tables have no policies (including private/internal and Stage 3/4 test tables). Review each object's intended access path before changing anything; do not apply blanket policies or grants.
- Performance Advisor lists unindexed foreign keys and unused indexes. Defer index changes until query plans/workload confirm a benefit; do not drop indexes based only on the unused-index lint.
- CI run #803 is queued. Preview deployment and real browser/visual acceptance are still pending. No DB, Auth, MPIN, Production, or `main` changes in this audit.


### Parent Hub RPC release-gate correction — 2026-12-06

- Reviewed `public.get_my_parent_hub_module(bigint)` after Security Advisor flagged authenticated execution of a SECURITY DEFINER function. The definer behavior is required for this cross-table student read because several source tables intentionally do not expose direct authenticated SELECT; the function retains explicit `auth.uid()` + `private.is_student_actor()` checks and verifies the requested active student-module assignment. `search_path` remains empty; anon/PUBLIC EXECUTE is revoked.
- Found a real access-control mismatch: topics were filtered only by `published`, while the canonical topic RLS policy additionally requires an active module and a matching student meeting already due, not deleted, cancelled, or soft-deleted. Reproduced that policy gate inside the definer RPC.
- Found and repaired a missing `LEFT JOIN public.student_lesson_progress lp`; the function referenced `lp.state`/`lp.updated_at` without defining alias `lp`.
- Applied and committed matching migrations `20261206022815_align_parent_hub_topic_release_gate.sql` and `20261206022912_fix_parent_hub_lesson_progress_join.sql`.
- Verification: anon cannot execute; authenticated can; SECURITY DEFINER/search_path protections retained. Authenticated-context transaction smoke test returned 5 released topics for an eligible student/module pair, then rolled back. Aggregate audit identified 267 assigned student-topic combinations without a qualifying release; these are now excluded. No user data changed by the smoke test.
- Security Advisor may continue to flag this function because it remains SECURITY DEFINER; this is intentional and documented, not a blanket suppression. Keep monitoring its body and grants. No MPIN, `main`, or Production deployment changes.


### RLS lint triage and deployment status — 2026-12-06

- Checked all 23 `rls_enabled_no_policy` findings from Supabase Security Advisor. RLS is enabled and direct `SELECT`/`INSERT` privileges are absent for both `anon` and `authenticated` on every listed table checked. Findings cover private MPIN storage/audit tables, invoice share links, operational Lesson Engine tables, and isolated Stage 3/4 test tables. These are deliberately closed direct-access surfaces; don't create broad policies/grants just to clear the linter.
- Leaked Password Protection is still disabled. Do not change Auth configuration without explicit approval because it affects password creation/reset behavior.
- The latest GitHub commit has no CI workflow run returned; its Vercel status check is failing with the existing build-rate limit. Do not describe Preview deployment or browser QA as passed.


### SECURITY DEFINER inventory — 2026-12-06

- Correct inventory is **62** SECURITY DEFINER functions: 46 `private`, 16 `public` (correction to an earlier interim count in chat; that count was incomplete). `anon` EXECUTE is absent for all 62.
- `public`: 15 functions are not executable by `authenticated`; only `get_my_parent_hub_module(bigint)` is authenticated-callable. This is intentional for Student Parent Hub and has explicit auth.uid/student-role/active-assignment/topic-release checks plus empty search_path.
- `private`: 27 functions are authenticated-callable and 19 are not. Reviewed access patterns across the callable set: Admin invoice/attendance/schedule writes verify Admin role; Tutor list functions verify teacher role and active tutor-student assignment; Student lesson/progress/submission functions derive identity from auth.uid and enforce topic release/progress; meeting helpers limit visibility/actions to Admin, assigned Tutor, or rostered Student; role predicate helpers return booleans only.
- Public Lesson Engine/test RPCs and MPIN wrappers are not directly callable by anon/authenticated. They are intended for server-side privileged invocation; preserve server-only credentials.
- `authenticated` has USAGE on `private`; therefore private functions with EXECUTE grants are directly callable at the database boundary if schema exposure allows it. Do not revoke schema USAGE globally without testing RLS policies/internal callers. No broad privilege changes made because the reviewed callable functions enforce actor/ownership checks and blanket revocation could break legitimate paths.
- Advisor warning for authenticated `get_my_parent_hub_module` remains an intentional documented exception. No MPIN, student data, `main`, or Production changes.


## Admin Operations navigation cleanup — 2026-12-06

- `/admin/operations` no longer renders an in-page tab strip of anchor links; the persistent Admin sidebar remains the sole workspace-level navigation.
- Removed the `Audit & Security` card because it had no route/destination and was only an implementation-tracker placeholder.
- Kept five actionable module destinations that exist in source: meetings, assignments, billing, reports, and certificates. Each module now has exactly one destination link on its title; the duplicate “Buka modul” link was removed after a follow-up source audit.
- Reduced the overview to six read-only metrics, removed the redundant “Data aktual · Read-only” badge and long integrity note, and changed module navigation to a responsive two-column card grid (single column on small screens). Removed obsolete duplicate-link CSS. No operational data writes, route handlers, authorization, database, MPIN, or Production behavior changed.
- Regression test rejects in-page tabs, placeholder cards, hash links, duplicate module actions, and the removed badge/note. CI and Preview deployment/browser acceptance remain pending.



## Admin Overview default and summary cards — 2026-12-06

- Corrected the verified staff-session destination for Admin from `/admin/students` to `/admin`; Tutor remains `/tutor`. Updated the client destination union and API regression test. Role guard and session validation are unchanged.
- Added two lightweight Overview cards: exact total student profiles (head-only count query) and total meetings for the current Asia/Jakarta date, with links to Student Management and Schedule.
- Overview schedule remains constrained to today's date only. It renders only the paginated result and reports when additional same-day classes remain outside the visible page; it does not render the full calendar.
- Updated Overview tests for the cards and empty state. No database/schema/data, MPIN, Auth configuration, `main`, or Production changes.
- Current source commits: `1aab89a` (Admin session destination), `447b6d7` (client destination), `0fbfada` (session API test), `9786cf7` (student count helper), `042703b` (Overview cards/daily schedule), `6594a8f` (Overview tests), `84e6773` (Overview card styling). CI run has not yet been returned for these commits; Preview deployment and browser acceptance are pending.
- Next UI/UX priority after Admin Overview acceptance: replace the minimal Tutor landing page with a practical Tutor dashboard using only the authenticated Tutor's assigned students, upcoming sessions, and report/review queue. Reuse existing Tutor report target service and meeting data paths; do not introduce a new database model or change Tutor authorization.


## Latest Tutor Dashboard UI update
- Branch: `preview`.
- Admin Overview changes through `cfc7706` passed CI run #842.
- Tutor dashboard implementation commits: `6fe3a40` (dashboard page), `942f00d` (responsive styles), `1f90320` (accurate today-class count and review metric).
- Dashboard data is scoped by authenticated tutor ID; uses existing `tutor_student_assignments`, `meetings`, `meeting_students`, `profiles`, and `getTutorReportTargets` service. No database migration or auth/MPIN changes.
- Upcoming classes limited to 8; today count is a separate exact head count. Pending report/review metrics are derived from existing report targets.
- CI and Preview deployment for latest Tutor changes are not yet verified. Do not direct user to Production for QA.


## Tutor dashboard performance + today's classes (2026-12-06)

- Current implementation removes `getTutorReportTargets()` from `/tutor` because that service performs multiple Lesson Engine aggregation queries unrelated to rendering the daily agenda. Dashboard retains active assignment count and one exact-count query scoped to today's meetings in Asia/Jakarta.
- Dashboard attendee names are batched through `meeting_students` + `profiles`; today's class cards are capped at 50 with an overflow notice.
- `Masuk Kelas` opens `/tutor/classes/[meetingId]`, a tutor-scoped class workspace with roster and direct report links for Begin to Scratch sessions. Dashboard `Submit Laporan · [student]` actions now open `/tutor/reports/[meetingId]/[studentId]` directly for each eligible participant; they no longer route to the filtered report queue. Non-eligible classes show an explanatory note.
- Sidebar destination prefetch and route loading skeletons improve perceived navigation while server data resolves. The reports service remains intentionally scoped to the Laporan Sesi route, not the Dashboard.
- No DB migration, schema, data, Auth, MPIN, or Production changes. Run CI, inspect Preview build, then ask owner to verify real Tutor login and actual tab-switch latency.


## Tutor spacing audit (2026-12-06)
- Added a scoped spacing and control consistency layer in `src/app/globals.css` for Tutor workspace.
- Audited dashboard cards, schedule rows, report queue, class roster, session report form, text spacing, form fields, rating controls, and button label padding/alignment.
- Standardized touch target minimums and mobile stacking; added consistent focus-visible treatment.
- CSS-only change. No database, Auth, MPIN, Production, or `main` changes.


### Tutor report action test correction
- First correction attempt imported `react-dom/server`, but Typecheck failed because `@types/react-dom` is not installed.
- Replaced that approach with a small recursive React-element-tree inspection helper that collects child text and `href` props; no new dependency is required.
- This is test-only; the dashboard's direct per-student form links remain unchanged. Latest CI and Preview deployment must be verified before browser QA.

- Latest CI failure was isolated to the test expectation: React rendered the separator and student name as adjacent text fragments with extra whitespace. The helper found the correct report href and label content.
- Updated the assertion to normalize whitespace before matching. Await fresh CI and Preview deployment; do not use the failed deployment.


## Global UI/UX agreement — 2026-12-06

Owner approved a simple, low-navigation workspace principle for **all dashboards**: Admin, Tutor, Student, and Parent.

- Keep sidebars concise; organize navigation around work areas rather than individual small features.
- Group related activities on one page with clear in-page navigation.
- Use modals for short details, selection, confirmation, and quick actions to avoid repeated page changes.
- Keep dedicated pages for genuinely complex/wide tasks (full calendar, class workspace, long forms, editors).
- Preserve the user's context after actions where possible; avoid modal stacking and repeated data fetching.
- Keep interactions consistent across roles while preserving role-specific content and permissions.
- Optimize for real utility, accessibility, responsive layout, and performance; avoid decorative/AI-looking clutter.
- Tutor's proposed grouping is Dashboard; Kegiatan Mengajar (schedule, assigned students, materials); Evaluasi & Penilaian (session reports, project review, learning progress). Treat this as a design direction to validate against existing routes/data before implementation.
- This agreement is a UI/UX guideline, not authorization for database/auth/MPIN changes, production deployment, or broad feature scope expansion.

No application code or runtime behavior was changed as part of recording this agreement.



## UI/UX Phase 1 — Shared workspace navigation (2026-12-06)

- Added a shared client-side workspace navigation component using the current route to expose the active destination with `aria-current="page"`.
- Admin, Tutor, and Student shells now use the shared navigation behavior while preserving their role-specific labels, existing destinations, and CSS layout hooks.
- Standardized active, keyboard-focus, and reduced-motion navigation states.
- Tutor's report destination is labeled as the combined "Evaluasi & Penilaian" area; existing report and project-review functionality remains in place.
- No routes were fabricated and no feature was removed. Schedule, student, and material management are not represented as complete Tutor destinations until their existing workflows are verified and grouped.
- Scope: UI/navigation only on `preview`. No database, Auth, MPIN, main, or Production changes.
- Validation status: automated CI and Preview/browser acceptance pending; do not mark this phase complete until they pass.


### UI/UX Phase 1 follow-up — role-specific navigation polish (2026-12-06)

- Replaced the one-size-fits-all active indigo nav state with role-scoped colors: Admin blue, Tutor emerald, and Student's existing theme accent.
- Keyboard focus uses a visible current-color outline; reduced-motion behavior remains supported.
- Repository route audit: no separate Parent app route or Parent shell currently exists under `src/app`. The current `/student/parent-hub` destination is part of the Student workspace; do not create a fake Parent menu or assume Parent dashboard implementation.
- CSS-only change on `preview`; no route, data, database, Auth, MPIN, `main`, or Production changes.


### Tutor workspace — consolidated evaluation (2026-12-06)

- `/tutor/reports` now renders a client-side filter workspace (`report-workspace.tsx`) with `Semua`, `Laporan Sesi`, and `Review Proyek` filters/counts. Both report and review status remain visible together on each target card.
- Project-only submissions remain discoverable but are explicitly marked `Menunggu sesi` and have no review link until the required Tutor session exists.
- The report-detail form and class workspace remain full pages (long forms/multi-step workspaces are not suitable for small modals).
- Tutor dashboard's two real metric cards use a two-column layout.
- Tests added in `report-workspace.test.tsx`. UI-only change on `preview`; no database, Auth, MPIN, `main`, or Production changes.


### Admin workspace — grouped operations (2026-12-06)

- /admin/operations now presents three grouped work areas: Kelas & Tutor, Keuangan & Laporan, and Sertifikat.
- Existing destinations remain unchanged: /admin/operations/meetings, /assignments, /billing, /reports, and /certificates. This is navigation consolidation only; do not remove or rewrite their business workflows as part of this change.
- UI implementation is in src/app/admin/operations/page.tsx with scoped styles in src/app/globals.css.
- CI #899 passed: typecheck, unit tests, production build, and all disposable PostgreSQL migration smoke checks. Preview/browser acceptance still pending. No Production, Supabase, Auth, MPIN, or main changes.


## Admin Operations navigation cleanup — 2026-12-06
- AdminShell already provides the canonical Admin logout action in the persistent sidebar.
- Removed duplicate SessionLogoutButton imports/rendering from operations assignments, billing, monthly reports, and certificates pages. Meetings page had no duplicate logout.
- Preserve the single AdminShell logout; do not add page-level logout buttons to Admin workspace pages.
- This cleanup is UI-only; authorization guards and operational workflows remain unchanged.


## Student dashboard handoff — 2026-12-06
- Current branch: `preview`.
- The `/student` overview now presents the next topic/action once in the hero, retains the progress indicator and four learning metrics, and keeps Tutor feedback and achievements below.
- Existing data selectors, student authorization, quiz availability rules, routes, and logout behavior were not changed.
- Continue by auditing the Student sidebar/navigation and lesson workspace for redundant destinations and inconsistent layouts. Preserve the four separate gemstone appearance modes and avoid unnecessary page transitions.
- Do not claim Stage 5 complete: CI, Preview/browser acceptance, responsive/accessibility checks, and measured runtime performance are still required.


## Student learning workspace — lesson list polish — 2026-12-06
- `/student/lessons` now uses scoped `student-lessons-*` classes for consistent topic cards, metadata, score text, and clear primary/secondary actions.
- Mobile actions stack vertically; focus-visible styling is scoped to the lesson list.
- Student navigation remains three destinations: Beranda, Materi Belajar, Ringkasan Belajar. Lesson workspace remains a dedicated route because it contains a multi-stage learning flow; Parent Hub stays inside StudentShell.
- No lesson engine business rules, Quiz gating/attempts, project submission/review, auth, MPIN, or data selectors were changed.
- CI #920 passed typecheck, unit tests, production build, and all disposable migration smoke checks. Preview deployment for the latest commit is not yet available; browser/owner acceptance and runtime performance checks remain pending.


## Student lesson workspace and Parent Hub — 2026-12-06
- Lesson workspace uses clearer step-progress wording, a consistent back link, accessible focus treatment, and stacked mobile action controls. Its multi-stage flow remains a dedicated page.
- Parent Hub (`/student/parent-hub`) stays within StudentShell and remains read-only. Added scoped responsive styles for metrics and topic cards; compact mobile grids collapse to one column on narrow screens.
- No data selectors, server queries, authorization, progress persistence, Quiz gates/attempts, submission/review workflow, MPIN, or student records were changed.
- Follow up with CI, Preview deployment, desktop/mobile visual acceptance, keyboard checks, and runtime performance measurement before calling Student UI complete.


## Student Quiz interface — 2026-12-06
- QuizRunner now has scoped presentation classes for the page, summary, question panels, option rows, and back navigation. Mobile question controls and action buttons are easier to use; focus-visible treatment is consistent.
- No client state transitions, API calls, answer validation, feedback token flow, attempt limit, score calculation, or persistence logic changed.
- Await CI and Preview; then verify both quiz attempt states and mobile/desktop presentation with an authorized test student after eligibility is met.


## UI/UX final verification handoff — 2026-12-06

- Branch: `preview`; HEAD: `005a08fc9e61c08937fb53b81b11c63b3081a2ce`.
- CI #940 passed all jobs: 56 test files / 273 tests, TypeScript, production build, and disposable PostgreSQL migration smoke.
- Exact-commit Preview deployment is READY: `dpl_8EwD3SdM2mY5E9XgEPiG6YHfFEDi` — https://bits2bytes-pr3pnxv2x-sokrizpys-projects.vercel.app
- Build emitted non-blocking Autoprefixer compatibility warnings for existing `align-items:start/end` declarations in `src/app/globals.css`; production build still completed successfully.
- Protected route fetches without an authenticated account redirect to the established login flow; this is expected and is not authenticated acceptance.
- Do not report 100% yet. Remaining: owner/browser acceptance for Admin, Tutor, Student and Parent Hub (inside Student workspace), desktop and mobile widths, all four gemstone appearance modes, and real-account navigation/action flows. Capture real-session LCP/navigation timings before closing performance acceptance.
- Browser interaction tools available in this session are read-only; the owner must perform or provide results for authenticated interaction checks.
- No `main`, Production, Supabase, Auth, MPIN, or student-data changes.


## UI/UX follow-up — latest code and deployment quota — 2026-12-06

- Latest code HEAD: `ab998daae1717d2c6fc69a0a2c0f7555e949ba68` on `preview`. The shared stylesheet now uses explicit `flex-start/flex-end` values in place of legacy `start/end` alignment values.
- CI #945 passed all jobs: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- Manual Preview deployment for this SHA was rejected by Vercel HTTP 402 `api-deployments-free-per-day`, with `retryAfter=86400`. Do not retry or use a different deployment target to bypass this limit.
- Latest READY deployment remains `dpl_8EwD3SdM2mY5E9XgEPiG6YHfFEDi` at https://bits2bytes-pr3pnxv2x-sokrizpys-projects.vercel.app, built from code SHA `005a08f`; it does not include the latest stylesheet fix.
- Remaining: deploy latest code when quota permits; owner must review authenticated Admin/Tutor/Student flows, desktop/mobile, all gemstone modes, Parent Hub within Student workspace, and measured runtime performance. Do not call UI/UX 100% yet.
- No `main`, Production, Supabase, Auth, MPIN, or student-data changes.

## UI/UX follow-up — Parent Hub and logout (2026-12-06)
- Student navigation label is explicitly **Parent Hub**; route remains `/student/parent-hub` inside Student workspace. No separate Parent login or shell was added.
- Admin, Tutor, and Student logout buttons use the shared `workspace-logout-button` visual class and common dimensions, danger-subtle styling, focus, hover, and disabled states.
- Logout handlers, endpoints, and session behavior were not changed.
- Authenticated browser acceptance is still required before marking UI/UX 100%.

## Gemstone theme implementation (2026-12-06)
- Added `src/components/theme-switcher.tsx` and mounted it in Admin, Tutor, and Student workspace top bars.
- Supported palette IDs: `sapphire`, `ruby`, `amethyst`, `emerald`; fallback/default is Sapphire. Preference key: `bits2bytes-theme`.
- CSS custom properties in `src/app/globals.css` provide the palette. No new provider, dependency, database table, or server request was added.
- Parent Hub inherits the Student workspace theme. Login screens are unchanged.


## CSS tokenization update

`src/app/globals.css` now defines semantic workspace color tokens for surfaces, text hierarchy, borders, accents, accent tint, and focus. The four gemstone palettes feed the shared token aliases. Repeated neutral/accent literals in the existing stylesheet have been migrated to semantic `var()` references with safe fallbacks. Preserve status semantics (success/warning/error) and avoid indiscriminate global color replacement. Continue auditing remaining one-off values by component and validate role dashboards before claiming full theme coverage.


### Token audit follow-up

Expanded `src/app/globals.css` semantic tokens with strong accent, focus, success/warning/danger, danger hover/border, and on-accent text. Migrated shared shell backgrounds, role navigation/active states, Student hero and progress contrast, Tutor accents, attendance states, feedback messages, and logout treatment. All four theme selectors remain defined. Preserve the role-independent success/warning/danger meaning. Remaining literal colors should be reviewed by semantic purpose, not bulk-replaced. Latest CI run for this rollout must be checked before claiming validation complete.


## 2026-12-06 — Student dashboard secondary/tertiary colors
- Added secondary and tertiary palette tokens for Sapphire, Ruby, Amethyst, and Emerald.
- Applied the palette to Student overview metric cards, Tutor feedback panel, and achievements panel. Primary hero remains the theme's primary accent; semantic status colors remain unchanged.
- CSS-only presentation update on `preview`; CI and visual acceptance are pending. No data/auth/MPIN/Supabase/Production changes.


## 2026-12-06 — Gemstone-aware Dark mode
- `ThemeSwitcher` now exposes independent gemstone and appearance selectors. Theme key remains `bits2bytes-theme`; appearance mode uses `bits2bytes-mode`.
- Light is the default when no saved mode exists, preserving existing user experience. Both preferences persist locally and apply across all workspace shells; Parent Hub inherits Student.
- Dark token overrides preserve Sapphire/Ruby/Amethyst/Emerald primary-secondary-tertiary palettes and darken shared surfaces, borders, forms, and dashboard cards. Semantic status colors remain separate.
- CSS/client-only presentation change on `preview`; CI and authenticated visual acceptance are pending. No data/Auth/MPIN/Supabase/Production changes.


## 2026-12-06 — Dark Mode visual direction refinement
- Owner decision: Light Mode = colorful and expressive; Dark Mode = elegant and premium.
- Refined `src/app/globals.css` dark appearance toward restrained graphite/navy surfaces, quiet gemstone accents, consistent neutral cards, and a subtle hero treatment. The four gemstone identities remain distinct; large saturated tinted surfaces are intentionally reduced in Dark Mode.
- Light Mode palette and behavior are not intentionally changed by this refinement. Theme/mode persistence and application behavior remain unchanged.
- Source committed on `preview`; CI, deployment of this exact commit, and authenticated visual acceptance are still pending. No database, Auth, MPIN, Supabase, `main`, or Production changes.

## 2026-12-06 — Dark Mode refinement handoff
- Owner approved continuing from the researched **Premium Layered Dark** direction.
- Implemented the first Admin-scoped prototype in `src/app/globals.css` at commit `003c82684362df75b6efbd3b7081a434fbbb44d3` on `preview`.
- Added semantic dark surface tokens: canvas, sidebar, default, raised, overlay; refined Admin shell, content cards, form controls, separators, and focus rings.
- Gemstone accent remains theme-dependent and restrained. Light Mode is unchanged.
- This is source-only. No build, CI, deployment, authenticated browser visual test, or owner acceptance has been performed for this commit.
- Next: inspect Admin at all four gemstone themes in Dark Mode, correct any remaining low-contrast/mismatched components, then request owner review before extending the pattern to Tutor, Student, and Parent Hub.
- Do not touch `main`, Production, Supabase schema/data/Auth, or MPIN as part of this visual work.
- Follow-up CSS correction: Admin navigation hover/active selector scope fixed in `3be7391e315b87d341323a80342b4980ad0983ba`; this is the latest visual-prototype source commit.
- Contrast refinement: raised `--text-subtle` to `#8c9caf` after checking the token against the dark surface palette. Latest CSS commit: `d36dcb80603b936cce9c9cb7a154d8cbb6d69bef`. This is a token-level contrast check, not a full WCAG audit.


## 2026-12-06 — Owner-approved gemstone palette implementation

The owner approved the color board for all four themes and both appearance modes. The official palette is Ruby, Sapphire, Amethyst, and Emerald; Onyx is not a valid theme.

- Applied the approved hex palette as semantic CSS tokens in `src/app/globals.css`.
- Light mode now uses the approved expressive canvas/sidebar/primary/secondary/tertiary colors with white content surfaces.
- Dark mode now uses theme-specific premium layered surfaces (canvas, sidebar, default, raised, overlay) and the approved gemstone accents.
- Shared Admin, Tutor, Student, and Parent Hub surfaces/navigation are covered. Student dashboard secondary/tertiary accents remain theme-aware.
- Theme selector and independent localStorage preferences are unchanged; Sapphire Light remains default.
- Code commit: `496eba6cd619652f3ef03a531d9990efd21e989f` on `preview`.
- No database, Supabase, Auth, MPIN, Production, or `main` changes.
- CI/build and authenticated visual/browser acceptance have not yet been verified. Do not claim deployment or 100% UI acceptance until checks and owner review pass.

## 2026-12-06 — Exact owner-approved gemstone palette applied

- Applied the master color board as the single source of truth in the final section of `src/app/globals.css`.
- Exact contract: 4 themes (Ruby, Sapphire, Amethyst, Emerald) × 2 modes (Light/Dark) × 8 base tokens (Canvas, Sidebar, Surface, Primary, Secondary, Tertiary, Text, Border) = 64 exact hex values.
- Palette tokens are `--palette-canvas`, `--palette-sidebar`, `--palette-surface`, `--palette-primary`, `--palette-secondary`, `--palette-tertiary`, `--palette-text`, and `--palette-border`. Existing semantic aliases now resolve to those tokens; shared Admin, Tutor, Student, and Parent Hub surfaces inherit the same contract.
- Do not add replacement shades or change hex values. Tints may be derived from approved colors for UI states but are not new base palette colors.
- Updated on `preview`; CI and visual acceptance are pending. No `main`, Production, Supabase, Auth, MPIN, or student-data changes.

## 2026-12-07 — Responsive navigation and icon-only appearance controls

- Mobile (≤760px): Admin/Tutor/Student sidebars are hidden and their navigation is fixed to the bottom with safe-area padding, icon-only destinations, active-state styling, and content bottom clearance. Parent Hub inherits Student navigation.
- Desktop: existing sidebar navigation remains label-based.
- ThemeSwitcher replaced text selects with a gemstone icon button using the selected gemstone's color; click cycles through four themes. Mode button shows sun for Light and moon for Dark; click toggles mode. Both controls are available at all viewport sizes and preserve independent localStorage keys.
- Inline SVGs used; no new dependency added. CI/visual verification pending.


## 2026-12-07 — Student dashboard hero contrast and metric consistency
- Added the semantic `--palette-on-primary` token: white in Light Mode and the active theme Canvas color in Dark Mode. Use it for text/icons placed on Primary surfaces.
- Student dashboard hero title, percentage, supporting copy, progress label, and progress fill now use the appropriate On-Primary contrast; supporting text is softened to 84% opacity.
- Hero progress panel border uses 28% On-Primary and the empty track uses 20%; fill remains fully opaque.
- Hero CTA uses On-Primary as its background and the active Primary as its text color.
- All four Student metric cards share the active Surface background and Border. Metric values distinguish available (Primary), completed (Tertiary), in-progress (Secondary), and waiting (Text at 70%).
- Removed the visual exception that tinted the second/third metric cards and achievements panel. No learning logic, data, Auth, MPIN, Supabase, `main`, or Production changes.
- Source changes are on `preview`; CI, Preview deployment, and authenticated visual acceptance remain pending.


## 2026-12-07 — Student dashboard visual follow-up
The `preview` CSS explicitly targets hero heading and progress percentage contrast, restores stacked sidebar title/description copy, and normalizes Student metric card backgrounds to `--palette-surface`.

## 2026-12-07 — Amethyst Dark Student dashboard contrast
- Added high-specificity selectors scoped only to `html[data-theme="amethyst"][data-mode="dark"]` for the Student hero.
- Hero title and progress percentage use Amethyst Dark off-white (`#F7F0FF`); supporting copy and small labels use the same tone at 82% opacity.
- Four metric values use distinct accents: lavender `#C39BFF`, teal `#62D6C5`, periwinkle `#A9B6FF`, and soft neutral `#B8C0CE`. Cards retain official `--palette-surface` and `--palette-border`.
- No global theme variables or Sapphire rules were changed. Verify CI and authenticated screenshots before acceptance; no database/Auth/MPIN changes.

## 2026-12-07 — Theme contrast and responsive consistency follow-up
- `--palette-on-primary` is now explicit per Dark theme and equals that theme's exact Canvas token: Ruby `#160D12`, Sapphire `#0B1220`, Amethyst `#15101F`, Emerald `#0C1814`. Light mode uses `#FFFFFF`.
- Student metric values use `--palette-stat-available`, `--palette-stat-completed`, `--palette-stat-progress`, and `--palette-stat-waiting`. Light secondary/tertiary accents are darkened via `color-mix()` with the active theme Text token; Dark uses the official theme Primary/Tertiary/Secondary values. Do not add unapproved palette hexes.
- Removed the Amethyst Dark one-off statistic hex overrides; all four themes now use the same semantic mapping. Theme selectors must use the verified root attributes `data-theme` and `data-mode` on `document.documentElement`.
- Logout remains danger-semantic in every gemstone (`--danger-*`), separate from theme Primary. Do not recolor destructive/error states as gemstone accents.
- Responsive layout uses the same tokens at every breakpoint: desktop sidebar with copy, mobile safe-area bottom icon nav, responsive hero padding, 2-column statistic grid, and fluid statistic type sizing.
- Source commit: `e70eef6292f01d23edbe9c5608e86898d46badb9` on `preview`. CI, deployment, and authenticated visual review are pending; no main/Production/Supabase/Auth/MPIN changes.

Contrast refinement: Light Mode statistic Secondary/Tertiary values use a 68% accent + 32% active theme Text mix. The rendered 27px, weight-800 metric numerals were checked against Surface and remain above the 3:1 large-text contrast target across all four Light palettes. This is a derived display token, not a new base palette color.

## 2026-12-07 — Workspace-wide theme contrast correction
- Root cause confirmed from the Student page and stylesheet: legacy Dark Mode rules retained a dark navy/gradient Student hero background while the newer --palette-on-primary token was set to the Dark Canvas ink color. This produced dark text on a dark banner in the supplied screenshot.
- Replaced the final theme override layer so the Student hero always uses the active --palette-primary as its background and the matching --palette-on-primary for title, percentage, and supporting copy. The CTA uses the inverse pairing.
- Applied a shared readable-text and Surface/Border contract to Student, Tutor, and Admin content; primary-filled workspace controls now pair active Primary with exact On-Primary. Brand marks follow the same pairing. Danger/logout remains on independent --danger-* tokens.
- Retained exact official palette hex values. Dark On-Primary remains Ruby #160D12, Sapphire #0B1220, Amethyst #15101F, Emerald #0C1814; Light remains #FFFFFF.
- Student stat text accents remain semantic and use the derived Light Mode contrast mix; Dark Mode uses official palette accents. Responsive layout changes geometry only.
- CSS commit: 6e3051af7166ab1a4dc6a7ec1bc1d3d99d59c4cd on preview. CI and authenticated visual verification across eight theme/mode combinations and desktop/mobile are pending. No main, Production, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Dark Mode specificity root-cause fix
- Follow-up after user confirmed no visible change: inspection of the full stylesheet found older selectors such as `html[data-mode="dark"] .student-content .student-dashboard-hero` had greater CSS specificity than the previous final overrides. The old dark navy gradient therefore continued to win despite the new rules existing in the file.
- Rewrote the final workspace theme contract selectors to include both active root attributes (`html[data-theme][data-mode]`) and the workspace/content scope, giving the intended theme rules higher specificity than the legacy Dark Mode selectors.
- Explicitly bind Light and Dark semantic token blocks to `data-mode="light"` and `data-mode="dark"`. Student hero, its typography, progress panel, CTA, shared dashboard text/surfaces, primary actions, and Danger/logout are covered by the stronger selector scope.
- CSS fix commit: `f048990258c55072ba1ee963f30d292e61f76617` on `preview`. Must rebuild and verify a new Preview deployment; no Production, main, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Student dashboard hero greeting
- Replaced the old hero copy (`LANGKAH BERIKUTNYA · BEGIN TO SCRATCH`, `Materi belajar`, and the empty-material explanation) with the requested personalized greeting: `BITS2BYTES · AREA SISWA`, `Halo, {student name}!`, and `Siap melanjutkan petualangan coding-mu hari ini?`.
- Removed the duplicate greeting header above the hero so the greeting appears once, inside the themed hero card. Kept the topic progress panel and the dashboard sections below it.
- Removed obsolete next-topic CTA variables from the page because the requested hero no longer displays that CTA.
- Implemented on `preview` in `src/app/student/page.tsx`; build/CI and Preview visual verification are pending. No production or database changes.


## 2026-12-07 — Student hero greeting contrast refinement
- Corrected the `Halo, {student name}!` heading to use the active theme's `--palette-on-primary` token instead of the generic workspace `--palette-text` token. This keeps the greeting legible on the Primary hero surface across Ruby, Sapphire, Amethyst, and Emerald in both Light and Dark modes.
- Hero supporting copy, kicker, and progress labels use the same On-Primary hue at 82% opacity for consistent hierarchy. No gemstone palette values were changed.
- CSS updated in `src/app/globals.css` on `preview`; CI and visual Preview verification remain pending. No Production, Supabase, Auth, or MPIN changes.


## 2026-12-07 — Dark Mode visual refinement
- Student hero in Dark Mode now uses an elevated Surface tinted with 12–19% of the active gemstone Primary; supporting copy uses the theme Text token, greeting uses Primary, progress fill and CTA use restrained Primary accents. This replaces the large luminous solid-Primary banner in Dark Mode only.
- Dark dashboard cards use softened Border token opacity and a subtle inset top highlight. Student statistic and dashboard metric hover states use a restrained lift and accent border.
- Workspace sidebar hover, logout ghost state, and active Dark Mode control receive refined states. Light Mode and the 64 official gemstone palette values remain unchanged.
- Implementation is in `src/app/globals.css` on `preview`. CI and visual verification across all three dashboards and four themes remain pending. No Production, Supabase, Auth, or MPIN changes.

<!-- Student Dark Mode progress percentage contrast fix -->
- Record the Student Dashboard Dark Mode progress percentage contrast fix for the next handoff.

<!-- Light Mode playful UI refinement -->
- Latest UI-only change on preview: Light Mode uses active gemstone Secondary/Tertiary tokens for selected student status/stat cards and dashboard accents, softer card radii/shadows, restrained hover lift, and reduced-motion-aware progress animation. Dark Mode and progress/data logic are unchanged.

<!-- Dark Mode logout border visibility fix -->
- Dark Mode logout button now retains a visible danger-tinted border and subtle danger background; the previous transparent border caused the outline to disappear. Applies through shared danger tokens across gemstone themes.


## 2026-12-07 — Light Mode sidebar border visibility
- Increased visual separation of Admin, Tutor, and Student sidebars in Light Mode using a subtle blend of the active gemstone Border and Secondary tokens. Mobile horizontal sidebar layout uses the same treatment on its bottom edge. No palette values, navigation behavior, Dark Mode, or application data logic changed.

## 2026-12-07 — Light Mode sidebar navigation button borders
- Corrected the earlier sidebar-border refinement: the missing outline was on each clickable navigation link, not only the sidebar container. Admin, Tutor, and Student navigation buttons now use a visible theme-token Border/Secondary outline, a subtle Surface fill, a clearer Primary outline and inset accent for the active item, and a gentle Secondary hover state. Applies across all four gemstone themes in Light Mode; Dark Mode and navigation behavior are unchanged.

## 2026-12-07 — Workspace navigation active-tab accuracy
- Fixed nested-route active-state matching. A parent tab such as Beranda (`/student`) no longer remains highlighted when a more specific tab such as Materi Belajar or Parent Hub matches the current route. Active highlighting now identifies the most specific matching workspace tab consistently in Light and Dark Mode; navigation destinations and behavior are unchanged.


## 2026-12-07 — Quest Map naming correction
- Student navigation label for `/student/lessons` is **Quest Map** (not “Materi Belajar”).
- Quest Map is the RPG-inspired but bright/friendly topic map; opening a topic enters the separate Lesson Workspace.
- Remembero remains the main visual reference, especially color. Avoid dark fantasy. README and DECISION_LOG contain the durable terminology rule.

## 2026-12-07 — Student dashboard simplification and upcoming classes
- Simplified the Student home page: removed the four topic-status metric cards, the Tutor Feedback section, and the Learning Achievements section.
- Kept the personalized hero and its topic-completion progress indicator.
- Added **Jadwal Mendatang**, showing up to the next three future meetings assigned to the authenticated student. Each card shows the real meeting title, date/time in WIB, Tutor name, and duration. Results are filtered to scheduled, non-deleted meetings and ordered soonest first; no demo/fallback schedule data is used.
- When no future sessions exist, the dashboard shows a clear empty state instead of placeholder cards.
- Schedule retrieval runs server-side only after the student-role guard and scopes the meeting lookup to that student's meeting assignments. No database schema, Supabase data, Auth, MPIN, main, or Production changes.
- Implementation is on preview. Build, CI, and Preview deployment were intentionally not run at the owner's request.


## 2026-12-07 — Admin User Management next focus
- Owner clarified the next Admin workspace direction: replace the current **Siswa** tab with **Pengguna**, with separate **Kelola Siswa** and **Kelola Tutor** areas.
- Approved assignment rules: one Tutor per Student per subject; one Tutor can serve many Students; future multi-subject support permits different Tutors for the same Student across subjects. Current subject is Coding.
- Approved module rules: a Student may have multiple assigned modules, exactly one Active; all other assigned modules are Paused and visible but locked in the Student dashboard/Quest Map.
- Design should support create/edit Student and Tutor, assign modules, and manage Tutor–Student assignments from either side while persisting one subject-scoped relationship.
- Before implementation, inspect existing Admin routes/components, Supabase schema/RLS, Auth enrollment and current assignment logic. Do not invent tables or alter live Supabase. Keep server-side role/ownership enforcement.
- This is a documented design decision only. User explicitly said **do not build or deploy**. No build, tests, CI, or deployment has been run for this work.


## 2026-12-07 — Admin User Management audit findings
- Completed read-only inspection of GitHub `preview` source and live Supabase catalog. Detailed evidence and implementation sequence: `docs/ADMIN_USER_MANAGEMENT_AUDIT_2026-12-07.md`.
- Admin navigation currently exposes Siswa only; its page lists students and MPIN link. No Admin create/edit Student or Tutor flow was found. Existing Tutor assignment manager is under Operasional.
- Current `tutor_student_assignments` is not subject-scoped and its active unique index is global per student. A DB trigger currently validates teacher/student roles. Future model needs subject catalog + subject-scoped assignment and unique active `(student_id, subject_id)`.
- `student_modules` already has `active | paused`, but lacks a database one-active-per-student invariant. Read-only snapshot found 5 students with two active module rows; reconcile before enforcing. Do not auto-change existing rows.
- Quest Map currently hardcodes Begin to Scratch module ID 11; it does not yet render all assigned paused modules as locked islands/cards.
- Keep `student_modules` as current module-assignment source of truth; `enrollments` has zero rows in the live snapshot. Avoid duplicate enrollment models.
- Next work should be design/schema reconciliation and safe onboarding contracts before UI implementation. Preserve Auth, MPIN, existing data, and current infrastructure.
- Audit-only result: no code/schema/data/Auth/MPIN/Vercel changes; no build/test/CI/deployment.

## 2026-12-07 — Admin Pengguna implementation checkpoint
- `preview` implementation started after the read-only audit.
- Sidebar label **Siswa** is now **Pengguna** and points to `/admin/users`; Admin Overview student metric points to the same hub.
- New `/admin/users` hub separates **Kelola Siswa** (existing `/admin/students` preserved) and **Kelola Tutor**.
- New `/admin/users/tutors` is server-guarded with `requireAdmin()` and displays Tutor roster + active assigned students from the existing read helper. Existing Tutor assignment workspace remains available as a link.
- Scope is intentionally read-only at this checkpoint. No account creation/edit, subject-scoped assignment, module assignment/switch workflow, or Quest Map paused-module display has been added.
- Important blockers remain: live assignment table has no subject column and global one-active-Tutor-per-student index; 5 students were observed with multiple active modules. Do not write a migration or mutate data until schema baseline is reconciled and those records are reviewed with the owner.
- No build/typecheck/test/CI/deploy was run. No Supabase, Auth, MPIN, `main`, or Production changes.
- Latest commit should be read from the `preview` branch before continuing; this handoff deliberately does not guess the final SHA while documentation commits are being written.

## 2026-12-07 — Hasil rekonsiliasi modul aktif (read-only)
- Query SELECT terbaru mengidentifikasi 5 siswa dengan masing-masing dua assignment `active`: Farras Fauzan (dua Basic Visual Web), Hami (3D Design Beginner + Tinkercad 3D Beginner), Nazmi (pasangan yang sama), Sarah Maisha (dua Basic Visual Web), dan Zaky (pasangan 3D/Tinkercad).
- Detail tanggal assignment dan keputusan yang masih menunggu: `docs/STUDENT_ACTIVE_MODULE_RECONCILIATION_2026-12-07.md`.
- Seluruh `modules.is_active` untuk modul terkait adalah true; tidak ditemukan row paused untuk lima siswa pada query ini. Jangan samakan publikasi global dengan assignment siswa.
- Jangan menyimpulkan modul terbaru harus aktif. Perlu pertimbangan progres, laporan Tutor, dan konfirmasi owner per siswa.
- No rows changed. No migration, build, test, CI, or deployment.

## 2026-12-07 — Admin student editor implementation
- Added `/admin/students/{studentId}/edit` with editable student full name, grade, WhatsApp, and active module selection.
- Added protected same-origin API at `/api/admin/students/{studentId}`. PATCH updates profile/student fields; POST switches the selected published module to Active and pauses other existing assignments without deleting their history.
- Added `src/lib/admin/student-editor.ts` for server-side editor data and linked **Edit Data** from the Admin student roster. MPIN remains on its existing separate page.
- Source commits on `preview`: `7d53f5908fcff4e028186ceceae06eafadd9cbcb`, `466d8473a00199cab8cbcf7fe3da368c46384963`, `459cf0541386d47df8689a348763070a045b3bfc`, `6a81552d8e42373c890098d098e34d3db6b13124`, `b9309ee19ba905b43c4cdae92364e3146208a6cf`.
- No live Supabase data/schema/Auth/MPIN changes. No build, tests, CI, or deployment run. Next: review source, run checks, then owner browser acceptance. Multi-subject Tutor assignment and account create/delete are still out of scope.


## 2026-12-07 — Admin student editor: lock all modules
- Clarified owner intent: “Nonaktif” means the student account remains intact, but the student has no Active learning-module assignment and all assigned modules are locked.
- Added an explicit empty Active-module choice in the Admin student editor. Saving it sends `deactivateAll: true`; the server pauses every `student_modules` row for that student without deleting assignment history.
- This does not disable Supabase Auth, change the profile, alter MPIN, or change global module publication. Admin can reactivate a module later using the same editor.
- No student records were changed. No Supabase schema/data mutation, Production change, or deployment.


## 2026-12-08 — Shared workspace button theme refinement
- Primary action buttons in Admin, Tutor, and Student now use each gemstone theme's `--theme-accent-strong` with white text; secondary buttons use the theme tint and strong accent text.
- Selected Admin schedule dates use a tinted selected state, not a filled primary-button treatment.
- Scope: CSS only in `src/app/globals.css`; no palette token values, Dark Mode palette, navigation, business logic, Supabase, Auth, MPIN, `main`, or Production changes.
- Pending: CI/build and visual acceptance across all four themes in Light and Dark modes.


## 2026-12-08 — Scratch Forest Final Boss implementation
- Final Boss node now becomes a link only when the server-derived Quest Map gate confirms all 16 Begin to Scratch topics are genuinely Completed and the student still has the active module assignment.
- Added the Student Final Boss page and a compact one-question-at-a-time exam UI backed by the existing 20-question assessment (assessment id 2, module id 11).
- Added a same-origin, authenticated Student submission endpoint. It validates 20 option indexes, scores against server-only `correct_option` values, stores up to two attempts in existing `module_assessment_attempts`, and tracks the best score. A unique database constraint rejects concurrent duplicate attempt numbers.
- No correct answer key is sent to the browser. No automatic certificate is issued because no passing threshold/certificate rule was approved in this Quest Map scope.
- Reduced Quest Map rendering cost by removing the per-node CSS backdrop blur. Existing vector island, theme tokens, and reduced-motion behavior are retained.
- No Supabase schema/data mutation, migration, Auth/MPIN change, Production deployment, or main-branch change. CI is the next verification gate; owner browser acceptance remains required.
- The 106 Scratch runtime QA cases remain separate and are not marked complete by this UI integration.


## 2026-12-10 — Student meeting access and topic labels
- Admin schedule create/edit now supports an optional published Lesson Engine topic and a general meeting URL. The URL is not restricted to a provider; basic server/API and RPC validation accepts ordinary HTTP(S) links.
- Reuses existing `meetings.link_url` and `meetings.topic_id` columns. A new additive migration adds overloads for the Admin schedule RPCs and retains existing signatures for older callers. The migration is committed but has not been applied to Supabase.
- Student schedule cards display the associated topic title (or “Topik belum ditentukan”), Tutor, date/time and duration. Countdown changes to “Masuk Kelas” 10 minutes before the scheduled start; the link opens in a new tab. 70 minutes after the scheduled start the card displays “Kelas selesai”. If no usable URL exists, the card displays “Link pertemuan belum tersedia”.
- Student schedule retrieval includes sessions that started within the previous 70 minutes so active/finished state remains visible.
- Source changes are on `preview` only. No Supabase schema/data mutation, migration execution, `main` change, or deployment. CI/build and browser acceptance remain pending.


## 2026-12-10 — Schedule management handoff

- Read-only comparison of `main` and `preview` established that the Admin calendar is the reusable baseline: month navigation, per-day agenda, class counts, create/edit/archive, Tutor/student selection, duration, and topic/link fields in the current Preview form.
- Preserve the current Preview implementation; do not replace it wholesale with older `main` code. Preview already includes the meeting URL/topic integration and Tutor-specific Masuk/Buka topik/Edit/Hapus actions.
- Tutor schedule RPC migration is `20261210145622_tutor_schedule_crud.sql`, applied to the existing Supabase project. Its version and transactional behavior were checked. README and `docs/TUTOR_SCHEDULE_ACTIONS.md` now reflect this.
- Live Tutor UI acceptance remains open: the connected browser is on Admin calendar, so sign in as Tutor on Preview and verify all four card actions without mutating a real schedule.
- Remaining enhancement: Admin bulk-create of a course series by session count. Each session must remain an independent `meetings` row, created atomically; don't implement a client-side loop of independent POSTs because it can leave partial series. Use weekly recurrence on the same weekday/time as the first session by default. If a generated date conflicts with a Tutor/student schedule, reject the entire series and report the date; do not skip or move it.
- Continue on `preview` only. No merge to `main`, Production deploy, or production-domain changes.


## Schedule management follow-up — 2026-12-10
- Read docs/SCHEDULE_MANAGEMENT.md before changing the Admin calendar or schedule RPCs.
- Existing Admin calendar source creates one shared meeting per submission (1–20 students), with optional published topic and general HTTP(S) link. Tutor dashboard actions remain separately scoped to Tutor-owned meetings.
- Read-only live schema inspection found session_count, series_id, session_number, and a legacy recurring RPC. The legacy RPC is restricted to 16 sessions for one student/Tutor and maps the active module's 16 topics; it is not reusable as-is for Admin group series.
- Desired Admin enhancement: same weekday/time weekly, selected count, same Tutor/student group/duration/link/topic per generated meeting; each meeting independent; all-or-nothing DB transaction; no auto-skipping conflicts.
- No series RPC or migration has been applied remotely. Keep work on preview; no main, Production, or existing schedule data changes.


## 2026-12-10 — Admin weekly group-series implementation handoff

- Source implementation is committed on `preview`: Admin form count 1 keeps the original single meeting; counts 2–52 call `admin_create_weekly_group_series` once for a shared weekly series (same weekday/time, Tutor, and selected 1–20 students).
- Migration: `supabase/migrations/20261210164844_admin_weekly_group_series.sql`. It reuses `meetings` and `meeting_students`, with `series_id`, `session_number`, and `session_count`; no new table is introduced.
- Atomic RPC validates the Admin actor, Tutor/students, optional topic/link, and every weekly slot. It takes the existing Tutor/student advisory locks and rejects the whole transaction on any conflict, returning the conflicting Jakarta date.
- Added API regression tests for the one-RPC group-series path and conflict-date response.
- **Verified:** the migration is applied to the approved Supabase project; public/private RPC existence and grants are confirmed; security/performance advisors were checked. TypeScript, unit tests, and disposable PostgreSQL migration smoke passed on the preceding CI run. **Pending:** final CI, Preview deployment READY, and authenticated Admin/Tutor/Student browser acceptance.
- Migration was applied only after explicit owner approval. Do not repeat it. `main`, Production, and existing meeting records remain untouched.


- Added isolated PostgreSQL fixture/smoke files: `supabase/tests/admin_weekly_group_series_fixture.sql` and `supabase/tests/admin_weekly_group_series_smoke.sql`. Updated `.github/workflows/ci.yml` to create a separate disposable database, apply the new migration, and verify weekly cadence, group attendee fan-out, and conflict rollback. Await the latest CI result; do not assume it passed.


## 2026-12-11 — Tutor schedule tab
- Added `/tutor/schedule` and a Tutor sidebar navigation item labelled **Jadwal**.
- The page lists future meetings from Jakarta today onward, scoped strictly by the authenticated Tutor's `teacher_id`; cancelled/soft-deleted and archived rows are excluded. Student names are resolved through meeting_students and profiles.
- Cards reuse the existing Tutor schedule actions component and report links. Dashboard remains the concise today-only agenda.
- Verify on Preview with Dwi San: open Jadwal and confirm the Joni weekly test series appears on 14 and 21 Dec 2026. Do not alter existing schedules or clean up the approved test series until acceptance checks are complete.
- Latest CI and browser acceptance are not yet verified. Continue on `preview`; no Supabase schema/data, `main`, or Production changes.


## 2026-12-11 — Tutor Dashboard mobile schedule-card refinement
- On the Tutor Dashboard, the Jadwal kelas hari ini section now has a dedicated mobile layout: time and meeting details share the top row; status and actions occupy a full-width area below.
- Action buttons and report links wrap into a two-column grid, with a one-column fallback on very narrow screens. Long labels are allowed to wrap to prevent horizontal overflow.
- Scope is CSS-only and limited to #jadwal-tutor; Siswa yang perlu dinilai retains its existing card layout. No schedule data, Supabase, Auth, MPIN, main, or Production changes.
- Preview deployment and visual acceptance are pending; do not claim the mobile layout has been browser-verified until a fresh Preview build is available.


## 2026-12-11 — Tutor Dashboard mobile card consistency
- Shared the responsive card layout between `#jadwal-tutor` and `#perlu-dinilai`; the two sections retain distinct content/actions.
- At mobile widths, time/date stays in the left column, class/student details stay beside it, and actions move to a full-width row below. Buttons use two columns, collapsing to one column below 340px.
- CSS-only change on `preview`. No Supabase schema/data, Auth, MPIN, `main`, or Production changes. Browser verification awaits the next permitted Preview deployment.


## 2026-12-11 — Tutor schedule test checklist
- Use `docs/TUTOR_SCHEDULE_TEST_CHECKLIST.md` for the Preview acceptance run after the next permitted build.
- Checklist covers desktop/mobile dashboard parity, Tutor-owned schedule filtering, topic release, edit/archive restrictions, report ownership, and cross-origin/API checks.
- Keep testing read-only except explicitly approved disposable test records. Do not retry Vercel deployment while the daily quota block remains active.

## 2026-12-11 — Mobile logout visibility fix

- Root cause: the Admin, Tutor, and Student sidebar footers containing the existing logout buttons were explicitly hidden in the compact/mobile navigation breakpoint (`max-width:760px`).
- Updated the final mobile CSS override to show each role's existing sidebar footer as a compact fixed control above the bottom navigation. The account label is hidden on mobile; the existing **Keluar** button remains visible and retains its shared danger styling.
- No component, endpoint, redirect, session, Auth, Supabase, MPIN, or schedule logic changed. Desktop sidebar logout remains unchanged.
- Updated README. Git pushes automatically triggered three Preview deployment attempts (the CSS commit began building); all were cancelled before completion as soon as detected, honoring the owner's no-build request. No successful build or deployment was produced; no Production deployment occurred. Verify visually on mobile after the next explicitly approved Preview build.


## 2026-12-11 — Module enrollment access correction
- Fixed Tutor module controls to send `meetingId` with each enrollment/status update. The Tutor API now verifies that the target student belongs to the referenced meeting and that a Tutor owns that meeting; Admin role is recognized as staff as well. This avoids requiring a separate global `tutor_student_assignments` row when the student is already an attendee in the Tutor's class.
- Admin's existing Edit Data Siswa enrollment flow remains Admin-guarded and writes to the same `student_modules` table.
- Module statuses are independent; activating one module does not pause other modules. No schema migration or live Supabase mutation.
- Commits on `preview`: `c672115` (client sends meeting context), `a16f360` (server authorization/validation), `1c0e85b` (page passes meeting ID).
- GitHub CI run 48707982872 was queued at handoff. Vercel Preview check was pending; no manual build/deploy, Production change, or `main` change was made.


## 2026-12-11 — Admin add-student/add-tutor and credential management
- Added `/admin/students/new` and `POST /api/admin/students`. Student creation is gated by `MPIN_V5_ADMIN_ENABLED=true` and `MPIN_V5_LOGIN_ENABLED=true`; it creates Auth/profile/student rows, then stores the six-digit MPIN through the existing encrypted v5 RPC. Failure triggers compensating cleanup of the newly created account rows.
- Added `/admin/users/tutors/new` and `POST /api/admin/tutors`. Tutor creation stores the login password in a separate AES-256-GCM envelope using Tutor-bound AAD and a server-only keyring.
- Added Admin-only Tutor reveal/reset endpoints and list controls. Revealed values are no-store and hidden after 15 seconds; audit records contain no plaintext or ciphertext. A legacy Tutor password is not recoverable from Supabase Auth, but Admin can set a new password and establish an encrypted recoverable copy.
- Added source-only migration `supabase/migrations/20261211170000_tutor_password_v1.sql`; **do not apply it to the shared Supabase project until the owner explicitly approves**. The migration creates private encrypted credential/audit tables and service-role-only wrappers. Runtime gate: `TUTOR_PASSWORD_V1_ENABLED=true` after migration and KEK configuration.
- No migration was applied, no Supabase data/Auth user was changed, and no real account was created. Preview source changes are on `preview` only. Await CI and Preview readiness, then request an Admin browser acceptance test using a disposable account.


## 2026-12-11 — Quest Map enrollment-aware routing (Preview, in progress)
- Student Quest Map now derives its selected map nodes from the student's active module enrollment rather than querying only the fixed Begin to Scratch module ID. The map and Modul Saya panel allow navigation for any active enrolled module with an explicitly Tutor-released topic.
- Student topic release validation now resolves the topic's actual module, then requires that module to be active, the student to have an active enrollment, and an explicit Tutor meeting release event. Legacy helper defaults remain compatible with Begin to Scratch callers.
- Tutor dashboard/class reporting no longer hardcodes module ID 11. Tutor report detail validates that the published topic belongs to the meeting's actual module. Release API continues to verify the meeting-owned published topic and each attendee's active module enrollment.
- Important remaining work: Admin scheduling still needs a supported way to attach an existing meeting to an enrolled module and published topic. Existing meetings with NULL `module_id`/`topic_id` remain unchanged and cannot release a topic until Admin explicitly associates them. Do not bulk-update meetings or create release events automatically.
- Final Boss remains scoped to Begin to Scratch because other modules do not yet have an assessment mapping. Admin curriculum management and additional module-specific quiz/final assessment flows require a separate module-aware pass.
- Changes are on `preview` only. No Supabase data/schema, Auth accounts, `main`, Production, or Vercel deployment was changed. GitHub CI run 48737430040 is pending at this handoff.


### Quest Map validation follow-up (latest)
- TypeScript typecheck passed on CI run 48737954190.
- The same run reported 459/460 unit tests passing; the sole failure was an obsolete workspace-access assertion expecting a fixed module ID. That assertion was updated to validate the requested topic ID after the helper became module-aware.
- The run's E2E build step was blocked by that same failing test suite, so no successful production build/E2E result is claimed. Migration smoke passed.
- A later source-only adjustment also ensures a module marked inactive in `modules.is_active` is presented as paused even if the student's assignment row remains active.
- Revalidation of the latest Preview commit is still required. No deployment or shared Supabase mutation was performed.


## 2026-12-11 — Quest Map module-aware follow-through (Preview)
- Quest Map now uses the selected student's active module enrollment rather than assuming module ID 11. Student topic pages, progress/submission gates, and Quiz access resolve the topic's actual module and require an active student assignment plus an explicit Tutor release event.
- Tutor class and report flows resolve the module through the meeting's published topic_id, verify the module is active, and require each student to have an active student_modules enrollment. Tutor release history is scoped to the current meeting reference so a release from a different class does not appear as released here.
- Admin schedule already offered a published-topic selector, but the database did not populate meetings.module_id from the selected topic. Added migration 20261211190000_sync_meeting_module_from_topic.sql: a private trigger derives module_id on insert/update of topic_id/module_id, rejects unpublished topics or inactive modules, and keeps the topic/module pair consistent for single and weekly schedules.
- Existing meetings are not bulk-modified. Admin can edit a scheduled meeting and choose its published topic; saving the schedule will cause the trigger to populate the module relation. Meetings with no topic remain unlinked until Admin explicitly selects one.
- CI now includes a disposable PostgreSQL smoke test for module derivation on insert/update and rejection of inactive-module topics. The migration is committed to Preview but has NOT been applied to the shared Supabase project.
- Final Boss remains limited to Begin to Scratch because additional modules do not yet have their own assessment mapping. No main, Production, deployment, live DB data, or Auth accounts were changed.


## 2026-12-11 — Admin/Tutor schedule topic opening behavior

- Admin schedule **Buka topik** opens the selected topic editor in a new tab, preserving the current dashboard.
- Tutor schedule **Buka topik** opens the class topic material in a new tab and continues the existing explicit release request for eligible students. The release remains server-authorized and is not inferred from merely viewing the material.
- Source-only change on `preview`; no Supabase schema/data, `main`, Production, or deployment changes. Verification is pending until the branch CI runs.


## 2026-12-11 — Owner decision: Admin/Tutor topic release and repeatable Quest Map access

- The final required behavior supersedes the earlier provisional note that Admin only opens the lesson editor. Both Admin and Tutor **Buka Topik** actions must open the selected teaching material in a new tab AND trigger the server-side student release for eligible attendees in the same user interaction.
- The release must be scoped to the current meeting, published topic, active module, meeting attendees, and each student's active enrollment. Admin/Tutor viewing material is not itself authorization to unlock students.
- After confirmed release, the Quest Map node becomes **Unlocked**. The student may open that same topic repeatedly, including after leaving the workspace and after completion. Revisit must not revoke access, duplicate release events, or reset saved progress.
- Separate access from learning progress: Locked / Unlocked / In Progress / Completed. Opening a topic does not itself mark it In Progress or Completed; persisted learning activity determines those states. Student can resume from the last saved progress. Completed topics remain revisitable.
- Performance direction: one narrowly scoped, idempotent release request; open the material tab directly from the click interaction; no full dashboard reload and no continuous polling. Refresh Quest Map on entry/revalidation or explicit refresh.
- **Implementation update (2026-12-11):** Admin and Tutor buttons now open their class topic in a new tab and invoke their role-authorized, meeting-scoped release endpoint for all eligible active-enrolled attendees. The Admin has a dedicated read-only class-material page. Tutor and Admin share the existing `tutor:<meetingId>` event namespace so repeat clicks remain idempotent and legacy releases continue to unlock topics. Student release-history lookup accepts both legacy Tutor and meeting-prefixed events. Quest Map displays released nodes as Terbuka; unlocked and completed nodes remain navigable; workspace reads saved progress on every revisit. CI run `48752620312` passed TypeScript, unit tests, production build, E2E, and disposable PostgreSQL smoke tests. Remaining: deploy this exact `preview` head once and perform authenticated browser acceptance for Admin, Tutor, and Student. Do not merge to `main`, deploy Production, or mutate Supabase live without explicit approval.


## 2026-12-11 — Admin curriculum deletion safeguards (Preview)
- Added Admin-only same-origin DELETE endpoints for topics and modules.
- Topic deletion checks all known operational, legacy, Stage 3/4 test, quiz, submission, release, progress, report, and meeting references. A topic with any reference is archived (topics.status = archived); only a topic with no references can be permanently deleted.
- Module deletion checks certificates, enrollments, meetings, assessments, assessment unlocks, student module assignments, and topics. A module with any reference is archived (modules.is_active = false); only an empty, unreferenced module can be permanently deleted.
- Added confirmation UI in Admin lesson management. Archived topics are hidden from the active topic editor. No database rows were changed by this implementation; no topic/module was deleted or archived during development.
- **Verification pending:** CI for the final Preview head and authenticated Admin browser acceptance. No deployment, main, Production, or live Supabase mutation was performed.


## 2026-12-11 — Memo checkpoint sebelum pengujian Admin
- CI run `48768484640` pada branch `preview`, commit `7856c08246682fb94b01e4a5b926ebec62181055`, berstatus success untuk TypeScript, unit tests, production build, Playwright E2E, dan PostgreSQL migration smoke.
- Fitur hapus/arsip topik dan modul sudah ada di source Preview. Pengujian browser Admin belum dilakukan; jangan menyatakan fitur siap produksi.
- Belum ada deployment untuk perubahan hapus/arsip pada checkpoint ini. Tidak ada perubahan `main`, Production, atau data Supabase live.
- Permintaan UI berikutnya: ganti island map Quest Map menjadi kartu topik biasa. Pertahankan semua aturan akses, status, progres, navigasi topik, dan syarat Final Boss.


## 2026-12-12 — One-active-module invariant (implementation on preview)

- Read-only live Supabase audit (enfqoofluceqrlcjemfu): student_modules has 27 rows (10 active, 17 paused), and **0 students** currently have more than one active module.
- Existing database protection was only unique (student_id, module_id); there was no one-active-module-per-student index. Both Admin and Tutor enrollment endpoints previously performed direct upserts, so adding an index alone would reject module switches instead of pausing the prior module.
- Preview implementation now routes Admin and Tutor activation/pause through public.set_student_module_status, with a per-student transaction advisory lock, previous-active pause, target activation, and rollback as one transaction. Admin pause-all uses the same serialized RPC. A partial unique index is the final database guard.
- Added disposable PostgreSQL fixture/smoke coverage for switching, pause-all, student isolation, direct-write uniqueness rejection, RPC grants, and inactive-module rejection; CI runs it in an isolated database.
- No live Supabase schema/data was changed as part of this code preparation. Apply the migration only after Preview CI passes and before deploying code that calls the RPC.
- CI lookup for documentation-only HEAD 0fc5ae61f92831d23b2190cd7861515fc8bd9742 returned only a successful Vercel status and no GitHub Actions run. The implementation commit on preview must therefore be checked for its own validate, migration-smoke, and e2e results before merge.


## 2026-12-12 — PlayHub-inspired workspace visual system (preview)
- Reference image reviewed: full-page gaming dashboard with a persistent left rail, broad content canvas, grouped white cards, rounded surfaces, soft elevation, compact outline icons, bright blue hero banners, yellow highlight controls, and restrained translucency.
- Adaptation is intentionally role-aware rather than a literal clone. Admin/Tutor/Student existing shells retain their navigation and real data; Parent Hub remains nested at /student/parent-hub.
- Shared CSS now styles workspace canvas, sidebar, topbar, nav active/inactive states, icon containers, content spacing, common cards, buttons, theme toggle, and Student hero framing. Existing Light/Dark palette tokens remain the source of truth.
- Do not add gaming-only elements, fabricated data, fake right-rail widgets, extra libraries, or new Parent authentication. Add secondary panels only when backed by real role-specific data.
- CSS and related docs are updated on preview; verify responsive layout, contrast, and both appearance modes on the exact resulting deployment before acceptance. No main, Production, Supabase, Auth, or MPIN changes.


## 2026-12-12 — Student hero yellow-endpoint correction
- Diagnosed legacy generic hero gradient using Primary → Secondary; Secondary is yellow, causing the yellow endpoint in both modes.
- Added a final higher-specificity CSS override at the end of globals.css with literal requested endpoint colors and high-contrast text/CTA. Do not reintroduce Secondary token in this hero gradient.
- Commit: c2733ee4eb4528832828ad3033d5038a0d781e0b on preview. Await Preview READY and visually verify both modes.

## 2026-12-13 — Student lesson slide experience
- Owner approved a Duolingo/MiMo-style guided lesson interaction: one learning node/step per screen, visible progress at the top, and clear Previous/Next navigation. Keep attention on the current activity rather than exposing a long stacked lesson page.
- Implemented the first presentation slice on `preview` in `src/app/student/lessons/[topicId]/workspace.tsx` and `src/app/globals.css`. Stage progress is a compact segmented track; the current node occupies a spacious slide card; navigation remains sticky and thumb-friendly on mobile.
- The existing six stages, server-side release checks, stage-progress API, saved check answers, challenge skip, submission, Tutor report, and Quiz unlock logic are intentionally unchanged. No database/schema/Auth/MPIN/Supabase data changes and no `main` or Production changes.
- Added a regression assertion for the slide layout in `fase3-student-experience.test.ts`. CI and Preview deployment must be checked for the latest branch head before browser acceptance.

## Staff preview correction — actual one-node-per-slide navigation
- The initial visual-only treatment was insufficient: `/admin/lessons/[topicId]/preview` and `/tutor/lessons/[topicId]/preview` still displayed all nodes in one long page. Owner explicitly called this out.
- Corrected `StaffTopicPreview` to build an ordered slide deck and added client component `staff-topic-preview-slides.tsx`. Only the active slide content is rendered; Previous/Next and progress/dot navigation switch the actual content. Admin/Tutor preview remains read-only.
- The slide sequence includes mission, each material node, each practice node, each check question, each challenge, project brief, and submission instructions as separate slides where present.
- Added styling and changed tests to assert that later nodes are not present in the initial rendered slide. Verify browser navigation on Preview before acceptance.

## 2026-12-13 — Laporan Tutor tidak bergantung pada pengumpulan proyek

- Tutor boleh menyimpan draft dan mengirim laporan sesi setelah melengkapi lima rating dan Catatan Tutor, meskipun siswa belum mengumpulkan proyek.
- Proyek siswa adalah portofolio/bukti hasil belajar untuk siswa dan orang tua di Parent Hub; pengumpulan proyek bukan kewajiban Tutor dan bukan prasyarat pengiriman laporan.
- UI Tutor tetap menampilkan bukti dan riwayat proyek jika tersedia. Jika belum ada, tampilkan keterangan bahwa proyek belum dikumpulkan dan bersifat opsional; jangan menonaktifkan tombol Kirim Laporan karenanya.
- API submit laporan tidak boleh menolak berdasarkan status submission/proyek. Validasi draft, lima rating, Catatan Tutor, autentikasi, kepemilikan sesi, dan penyimpanan laporan tetap berlaku.
- Gerbang Quiz Formal tetap terpisah dan tidak diubah: status proyek dan laporan yang sudah terkirim tetap dinilai sesuai aturan Lesson Engine yang berlaku. Perubahan ini tidak membuka Quiz otomatis.
- Tidak ada perubahan schema, data, Auth/MPIN, tabel proyek, ataupun deployment Production.


## 2026-12-13 — Koreksi regresi unit test label login (preview)
- CI run #444 menemukan tiga assertion pada `src/app/page.test.ts` yang masih mengharapkan label **Staf** setelah UI publik diselaraskan menjadi **Tutor**.
- Assertion dan deskripsi test diperbarui ke label **Tutor**. Ini koreksi kontrak test, bukan perubahan alur autentikasi.
- Run #444: `migration-smoke` lulus; `validate` gagal pada unit test label lama; E2E masih berjalan saat catatan dibuat. CI baru pada commit dokumentasi/test berikutnya harus lulus seluruh job sebelum merge.


## 2026-12-13 — Kebijakan E2E wajib untuk semua agent
- Pemilik meminta agar seluruh AI coding agent selalu menjalankan E2E yang relevan sebelum menyatakan pekerjaan selesai.
- Baca `docs/v6/TESTING_AND_E2E_POLICY.md`; aturan ini juga ditautkan dan diwajibkan dari `AGENTS.md`, serta dicantumkan di peta dokumentasi README.
- Untuk perubahan perilaku pengguna, perbarui/jalankan Playwright E2E dan verifikasi GitHub Actions pada commit `preview` terbaru. Laporkan PASS/FAIL/SKIPPED/BLOCKED secara eksplisit; test authenticated yang dilewati karena secret tidak tersedia bukan PASS.
- Perubahan dokumentasi saja: tidak ada source aplikasi, workflow CI, konfigurasi, Supabase, data, `main`, atau Production yang diubah.


## 2026-12-13 — Handoff E2E terautentikasi Joni + visual capture (preview)

- Pemilik mengonfirmasi akun Joni adalah akun dummy dan mengizinkan akun Student Joni, Tutor, serta Admin digunakan untuk pengujian dengan target Joni.
- tests/e2e/core-learning-flow.spec.ts memilih target laporan melalui heading nama siswa Joni pada .tutor-report-target; jangan mengembalikan selector global .first() karena dapat mengenai siswa lain.
- Screenshot dashboard Student, Quest Map, Tutor, dan Admin dilampirkan untuk desktop 1280px serta mobile 390px. Helper juga mengassert tidak ada horizontal overflow.
- playwright.config.ts menyimpan hasil pada test-results; .github/workflows/ci.yml mengunggah playwright-report/ dan test-results/ sebagai artifact 7 hari.
- Alur ini bersifat mutatif terhadap progres, submission, laporan/review, dan percobaan Quiz milik akun dummy Joni. Jangan mengganti kredensial ke siswa nyata atau memilih target lain.
- Secret E2E dinyatakan telah ditambahkan oleh pemilik. Keberhasilan pemakaiannya hanya dapat dikonfirmasi dari run CI terbaru; jangan menganggap secret tersedia hanya dari pernyataan atau konfigurasi YAML.
- Status run untuk commit perubahan ini: menunggu hasil CI. Tidak ada perubahan kode aplikasi, Supabase, Auth/MPIN, data siswa lain, main, atau Production.


## 2026-12-13 — E2E Quest Map harus menyiapkan Tutor release untuk Joni

- Run #484 membuktikan login Joni berhasil, tetapi Quest Map menampilkan seluruh 16 topik modul aktif sebagai Locked. Selector E2E bukan akar masalah: skenario sebelumnya tidak pernah menjalankan aksi Tutor release sebelum mengharapkan tautan topik.
- Authenticated E2E kini memulai dengan login Tutor, mengambil meeting/student ID dari kartu laporan yang terikat ke Joni, lalu memanggil release endpoint untuk `studentId` Joni saja. Aksi batch untuk seluruh kelas dilarang agar data siswa lain tidak berubah.
- Jika Joni tidak memiliki meeting/topik terbit dan enrollment aktif yang memenuhi syarat, E2E harus gagal sebagai prasyarat data yang belum terpenuhi; jangan membuat jadwal atau mengubah enrollment secara otomatis.
- Perubahan hanya pada test dan dokumentasi Preview. Tidak ada perubahan data Supabase, Auth/MPIN, `main`, atau Production.

## 2026-12-13 — Audit kurikulum Begin to Scratch dan perbaikan awal (branch preview)
- Audit lengkap: `docs/BEGIN_TO_SCRATCH_CURRICULUM_AUDIT_2026-12-13.md`.
- Kode (branch `preview`): Student Workspace kini memakai paket materi Begin to Scratch hanya untuk modul 11 (`module_id` ditambahkan ke data topik); modul lain memakai 3 pertanyaan refleksi non-skor pada tahap Check. Kode Lengkap topik 3, 5, 6, 7, 8, 10, 13, 14, 15 diselaraskan dengan langkah praktik. Test terarah (3 file, 16 test) dan `tsc --noEmit` lulus; E2E belum dijalankan oleh agent ini; CI/E2E pada commit preview ini wajib diperiksa sebelum dianggap selesai.
- Data: revisi kuis disiapkan sebagai SQL usulan dan belum dijalankan ke Supabase. Tidak ada perubahan schema, data, Final Boss, `main`, atau Production.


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



## 2026-12-14 — E2E wajib membuktikan Admin release membuka Workspace Joni

- Skenario E2E sebelumnya dapat memakai `E2E_TOPIC_ID` walaupun topik itu sudah lebih dahulu dibuka Tutor. Dalam kondisi tersebut, test dapat melewati aksi Admin yang seharusnya diuji dan tidak membuktikan jalur `admin_release`.
- Test kini memilih topik yang masih terkunci; `E2E_TOPIC_ID` hanya menjadi preferensi jika topik tersebut memang masih terkunci. Klik Admin release diwajibkan dan status berubah diverifikasi.
- Setelah login Joni, test memeriksa tautan Quest Map untuk ID topik yang persis sama dengan hasil Admin release, lalu membuka Workspace melalui URL tersebut. Tidak ada fallback diam-diam ke topik lain.
- Perubahan hanya pada Playwright E2E dan dokumentasi di branch `preview`. Tidak menjalankan build, deploy, atau mutasi Supabase; tidak mengubah `main`, Production, Auth/MPIN, atau data siswa selain skenario E2E Joni yang sudah diizinkan.


## 2026-12-14 — Preview E2E tanpa build aplikasi

- Atas instruksi pemilik, workflow Preview tidak menjalankan langkah `Production build` pada event push. E2E hanya berjalan terhadap `E2E_BASE_URL` yang sudah tersedia dan terisolasi; workflow gagal lebih awal bila target tersebut tidak dikonfigurasi.
- Langkah build lokal untuk E2E dihapus. Ini mencegah Playwright diam-diam menjalankan server lokal dari artefak build yang tidak tersedia atau menguji source yang berbeda dari deployment target.
- Build tetap tersedia pada pull request, bukan pada push branch Preview. Tidak ada deploy, perubahan Production, atau mutasi Supabase.


## 2026-12-14 — Isolasi urutan Admin dan Tutor release pada E2E

- CI #516 menunjukkan halaman Admin tidak memiliki topik terkunci setelah Tutor release lebih dahulu; UI Admin menampilkan status akses gabungan sehingga tidak menyediakan tombol Admin untuk topik yang sudah terbuka oleh Tutor.
- E2E kini mengambil meeting dan student ID Joni dari jadwal Tutor terlebih dahulu, tetapi menunda pemanggilan endpoint Tutor. Admin melakukan release saat topik masih terkunci, kemudian Tutor melakukan release meeting-bound untuk Joni.
- Dengan urutan ini, kedua sumber akses diuji tanpa membutuhkan topik kedua atau mengubah perilaku produk. Student tetap memverifikasi tautan Quest Map dan Workspace pada topik yang sama.
- Tidak ada build/deploy manual, perubahan Supabase, atau perubahan Production.


## 2026-12-14 — E2E Admin release dan Tutor release: koreksi urutan (preview)

- CI #516 gagal karena E2E menjalankan Tutor release sebelum membuka halaman Admin. UI Admin menampilkan status release gabungan; topik yang sudah dibuka Tutor tampil **Terbuka**, sehingga tidak ada tombol **Buka Topik** lagi. Jangan menganggap ini sebagai kegagalan endpoint Admin.
- Test diperbaiki dengan memisahkan tahap penemuan fixture dan mutasi: login Tutor hanya untuk mengambil meeting ID serta student ID dari kartu laporan Joni, lalu logout tanpa memanggil release endpoint.
- Admin login berikutnya dan wajib melakukan release terhadap topik yang masih terkunci. Test menyimpan ID topik yang benar-benar dibuka dan mengassert status **Terbuka**.
- Setelah Admin logout, Tutor login kembali dan memanggil endpoint release yang dibatasi pada meeting dan student ID Joni. Tidak menggunakan aksi batch seluruh peserta kelas.
- Student login kemudian memeriksa link Quest Map yang mengarah ke ID topik hasil Admin release dan membuka Workspace untuk topik tersebut.
- Perubahan test berada pada commit `844f648b336447dbe8aee16feb6939bd59816242`; README dan handoff diperbarui setelahnya. Run CI pada SHA ini belum terverifikasi pada saat penulisan. Jangan menyebut E2E PASS sebelum run terbaru selesai dan log membuktikannya.
- Instruksi aktif: **jangan menjalankan build atau deploy manual; fokus perbaikan E2E**. CI boleh menjalankan job yang sudah dikonfigurasi; periksa workflow agar tidak menjalankan app build pada push Preview. Jangan ubah `main`, Production, Supabase, Auth/MPIN, atau data selain akun dummy Joni yang diizinkan.



## 2026-12-14 — E2E #522: sesi Tutor belum ditutup sebelum login Admin

- CI run #522 (`49142165549`): validate/typecheck/unit PASS, migration-smoke PASS, production build SKIPPED, E2E FAIL.
- Log E2E menunjukkan timeout pada `loginAsStaff` baris 35 ketika mencari `Email Tutor / Admin`, dipanggil dari alur Admin baris 172. Ini terjadi karena preflight sebelumnya login Tutor dan mengambil data Joni dari `/tutor/reports`, tetapi tidak logout sebelum login Admin.
- Root cause: `src/app/page.tsx` memeriksa sesi staff aktif dan redirect ke dashboard role yang sedang login sebelum merender LoginTabs. Query `?tab=staff` tidak mengalahkan sesi aktif.
- Fix: commit `8825d293eb6eb85fed28236a41808561da11fa60`, tambahkan `await signOutViaBrowser(page)` setelah mengekstrak `releaseMeetingId` dan `joniStudentId`, sebelum login Admin.
- Next: periksa CI pada commit ini. Bila E2E melewati login Admin, lanjutkan membaca kegagalan berikutnya; jangan menganggap alur Admin/Tutor/Workspace lulus sebelum bukti CI. Tetap tidak menjalankan build/deploy manual, tidak mengubah main/Production/Supabase.


## 2026-12-14 — E2E #526: Joni tidak memiliki topik terkunci

- CI #526 (`49186334378`): validate/typecheck/unit PASS, migration-smoke PASS, production build SKIPPED, E2E FAIL pada pemilihan topik Admin karena `.admin-student-module-row` tanpa tombol `Buka Topik`.
- Interpretasi: akun Joni sudah memiliki topik terbit yang dirilis pada run sebelumnya (atau oleh Tutor). Ini bukan bukti endpoint Admin rusak. Jangan reset/unrelease data Joni hanya untuk membuat test hijau.
- Fix commit `a4fc83a09e7e6fe162791402ccfad276d1861e9d`: pilih configured topic jika ada, selain itu topik pertama; jika locked, test UI Admin; jika sudah released, assert status dan panggil endpoint Admin release secara idempotent agar `admin_release` tetap diuji tanpa mengubah progress atau mengunci ulang. Reload lalu assert status tetap terbuka. Lanjutkan Tutor release dan validasi Workspace.
- Menunggu CI. Tidak menjalankan build/deploy manual; tidak menyentuh main, Production, Supabase, atau siswa lain.


## 2026-12-14 — Koreksi locator Quest Map pada E2E

- CI #530 membuktikan topik Admin release tampil pada Quest Map, tetapi Playwright locator generik menemukan dua tautan identik: kartu Quest Map dan baris daftar modul. Strict-mode violation membuat assertion gagal meskipun akses terlihat.
- Locator diperketat ke `a.quest-topic-card[href=...]` agar assertion memverifikasi kartu Quest Map yang dimaksud, bukan menghitung link duplikat dari daftar modul. Ini koreksi selector test, bukan perubahan perilaku aplikasi atau otorisasi.
- CI #530: validate/typecheck, unit tests, dan migration-smoke PASS; E2E FAIL hanya pada selector ganda. Production build dilewati. Menunggu CI setelah koreksi; tidak ada build/deploy manual, Supabase mutation, main, atau Production.


## 2026-12-14 — E2E laporan Parent Hub harus menimpa draft lama

- CI #531 melewati autentikasi, Admin release, Quest Map, dan Workspace; kegagalan pertama terjadi pada assertion catatan Tutor di Parent Hub. Snapshot membuktikan laporan terbaru tampil, tetapi catatannya berasal dari draft Joni lama ("Joni melakukan hal yang luar biasa"). Test hanya mengisi Catatan Tutor jika field kosong, sehingga run berulang mempertahankan isi lama lalu mengharapkan teks baru.
- Test kini selalu mengisi Catatan Tutor dengan marker E2E yang diharapkan sebelum menyimpan draft dan mengirim laporan. Ini membuat assertion menguji data yang benar-benar ditulis oleh run tersebut.
- Retry CI #531 juga menemukan tombol Lewati Tantangan dapat masih disabled ketika penyimpanan progres berlangsung. Test kini menunggu tombol enabled dengan timeout terbatas, lalu memastikan heading Kirim Tugas Utama muncul setelah dilewati.
- CI #531: validate/typecheck, unit tests, dan migration-smoke PASS; Production build dilewati; E2E mencapai Parent Hub tetapi gagal pada asumsi catatan draft lama. Tidak ada perubahan produk, schema, Supabase, main, atau Production.

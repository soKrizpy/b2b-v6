# Agent Instructions — Bits2Bytes v6

Read this file and `README.md` before every task. README is the project authority; this file defines the operational routine. This repository is `soKrizpy/b2b-v6`; do not apply old-repository assumptions without verification.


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
Pemilik kemudian secara eksplisit memerintahkan implementasi pada 2026-12-27. Cakupan aktif: alur Admin detail siswa (edit WhatsApp, lihat/ganti MPIN), penyimpanan MPIN recoverable-encrypted, login Preview yang hanya menerima encrypted envelope (tanpa fallback bcrypt), penghapusan bcrypt lama setelah akun berhasil dienkripsi, serta tes dan dokumentasi terkait. Pekerjaan aplikasi dan konfigurasi hanya pada Preview. Jangan melakukan reset massal, mengubah MPIN siswa tanpa tindakan Admin yang disengaja, mengubah Production secrets/keys, atau merge/deploy Production tanpa persetujuan terpisah.

## MPIN authorization boundary

The owner's follow-up instruction on 2026-12-27 explicitly authorizes implementation of the scoped recoverable-encryption Admin MPIN workflow. Keep work on `preview`; Preview encrypted login fails closed for students without encrypted credentials; Production legacy login remains unchanged until a separate rollout, and clear a student's legacy bcrypt value only in the same transaction that stores their encrypted replacement. Do not bulk-reset student credentials or change Production secrets, keys, or deployments without separate approval. Follow `docs/AUTH_AND_MPIN.md`.


## Mandatory AI agent responsibility boundaries

Read `docs/AI_AGENT_RESPONSIBILITIES.md` before every task. **ChatGPT owns CURRICULUM + UI/UX and the explicitly approved internal curriculum integration. The owner also explicitly authorizes the scoped recoverable-encryption Admin MPIN workflow on Preview (2026-12-27): edit WhatsApp, reveal/replace MPIN, use encrypted envelopes for enrolled students, require an encrypted envelope for Preview login (no bcrypt fallback), keep the disabled-gate legacy path only for the current Production compatibility period, and clear a student's bcrypt value only after an encrypted replacement is stored atomically. This does not authorize bulk MPIN resets, Production secrets/keys, Production login rollout, merge, or Production deployment.** The primary development agent retains ownership of other backend/database/Auth/security/infrastructure work. No new module ID may be guessed; never use mock/localStorage fallback.


## Before changing anything

The v5-era notes retained in `docs/` are historical source material. Current v6 code, migrations, branch state, and fresh verification take precedence over any old v5 status or deployment claim.
1. Confirm repository and active branch. Only `main` and `preview` may exist.
2. All implementation work belongs on `preview`. Never create another branch.
3. Inspect Git status, recent commits, and affected files. Preserve uncommitted work.
4. Read relevant files in `docs/`; check `docs/AI_HANDOFF.md` and `docs/DECISION_LOG.md`.
5. For database/auth work, read `docs/AUTH_AND_MPIN.md` and `docs/DATABASE_MAP.md`.
6. For a task with risk to user data, credentials, production, or schema, first produce a read-only audit and plan. Wait for explicit approval before destructive or irreversible action.

## Non-negotiable safety
- Never change, reset, regenerate, expose, or migrate student MPINs without explicit approval.
- Never expose Supabase service-role secrets to client code.
- Never use mock/demo/localStorage fallback as production truth.
- Enforce role, ownership, validation, and authorization on the server and with RLS.
- Never modify the legacy Supabase project, Auth users, student data, functions, triggers, policies, or Storage without explicit approval.
- Never relink Vercel or alter the production domain/environment without explicit approval.
- Never delete files or overwrite user work as a shortcut.
- Never claim a test, build, deployment, or migration passed unless its result was observed.

## Git rules
- `main` is the stable baseline.
- `preview` is the only development branch.
- No feature/AI/experiment branches.
- No force push, reset, rebase rewrite, merge to main, or production deploy without explicit approval.
- Report branch and commit SHA before and after work.

## Implementation routine
1. Restate the exact scope and acceptance criteria.
2. Inspect existing implementation before designing a replacement.
3. Make the smallest coherent change.
4. Add/update tests for behavior and failure paths.
5. Run targeted tests, typecheck, lint, and build as applicable.
6. Review the diff for secrets, accidental data changes, and unrelated edits.
7. Update docs and AI handoff.
8. Report changed files, commands/results, known gaps, branch, and commit SHA.

## Cross-agent handoff
Any AI may continue work, but must read repository docs rather than relying on chat memory. Keep `docs/AI_HANDOFF.md` factual and current. Record decisions in `docs/DECISION_LOG.md`. If two instructions conflict, stop and ask the project owner; do not silently choose a risky interpretation.

## Communication
Use clear Indonesian for user-facing explanations. Be concise but specific. Do not ask the user to repeat facts already recorded.


## Historical MPIN v5 implementation notes — superseded

The following historical MPIN v5 implementation decisions are retained only for traceability. They are NOT authorization to change MPIN. The owner-approved 2026-12-27 MPIN specification above takes precedence. These notes are historical context and do not authorize implementation beyond the separately approved scope.


## Mandatory E2E quality gate
- Before every task, read `docs/v6/TESTING_AND_E2E_POLICY.md` in addition to the relevant feature docs.
- For user-visible or cross-role behavior changes, add/update and run the relevant Playwright E2E scenarios; run `npm run test:e2e` where the configured environment permits.
- Check GitHub Actions for the exact latest `preview` commit. Report PASS/FAIL/SKIPPED/BLOCKED honestly; missing secrets do not turn skipped authenticated tests into a pass.
- Do not declare work complete/release-ready while relevant E2E is failing or its skipped/blocked status is undisclosed. Follow the full test and reporting policy in the linked document.


## Current repository authority and supersession — 2026-12-14
- The active application repository is soKrizpy/b2b-v6. The older bits2bytes-v5 repository is historical and must not be used as the deployment source for the current Vercel project.
- Preserve the existing Vercel project bits2bytes, its linkage to soKrizpy/b2b-v6, the production domain https://bits2bytes.vercel.app, and the existing Supabase project ref enfqoofluceqrlcjemfu.
- The current production workspace supports Light and Dark only. Four-gemstone/violet directions in older notes are historical and superseded by docs/v6/DESIGN-SYSTEM.md.
- Owner authorization on 2026-12-14 is scoped only to release PR #11 (preview to main) and its resulting Production promotion after the exact PR-head CI and Preview deployment are verified. This does not authorize future releases, Vercel relinking, Supabase changes, Auth/MPIN changes, or student-data mutations.
- Older no-merge/no-deploy notes in dated handoffs remain historical records. They do not block this one explicitly approved release, but remain the default rule for all future releases unless the owner approves again.


## Sole active curriculum — mandatory
- Before any curriculum task, read `docs/CURRICULUM_AUTHORITY.md`. It is the single source of truth.
- Only `Scratch Beginner — 16 Topik` (Supabase module ID 29) exists as an active curriculum. It has 16 topics = 16 meetings; never use a 12-meeting JSON or old Begin to Scratch drafts.
- Scratch Intermediate and Scratch Advance are deferred. Do not create/import other modules without explicit owner approval.
- Old curriculum audit/draft files removed from active documentation are not to be reconstructed from chat history. Preserve module 29 topic IDs, ordering, content, quiz keys, Final Boss, and student progress.
- The Supabase backup schema `backup_curriculum_cleanup_20261216` is recovery-only. Do not restore or delete it without explicit owner approval.

# MPIN Encryption Key Management

## Current rollout — 2026-12-27

Production deployment: `dpl_Edc7MJmRVbCeJ2416ANLvGK944R2` (`READY`), commit `4930391da84e7655462f2173b7a4187a4e12d342`, alias `https://bits2bytes.vercel.app`.
- 9 encrypted envelopes use active key ID `k2026-12-01`; 4 accounts without envelopes are inactive and untouched.
- Admin and encrypted-only login gates are enabled in Production and Preview.
- Production build passed 104 test files / 582 tests, compilation, lint/type checks, and static generation; Preview CI passed E2E and migration smoke.
- Recovery caveat: the encrypted backup artifact and restore test are not verified. Keep the current KEK unchanged until this is completed.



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
Pemilik mengotorisasi rollout MPIN recoverable-encrypted ke Production pada 2026-12-27. Preview dan Production memakai keyring yang sama karena keduanya mengakses satu Supabase project/database. Active key ID `k2026-12-01` cocok dengan 9 envelope yang tersimpan. Keyring tetap bertipe Sensitive di Vercel.

## Historical v5 runbook context

The operational notes below describe prior v5 work. Apply them only where they support the current owner-approved recoverable-encryption requirement; obsolete rollout gates and complicated Admin workflow assumptions are not product requirements.

> This runbook was authored for the v5 predecessor. Dated Vercel linkage, branch configuration, and rollout statements below are historical snapshots, not confirmation of the current v6 deployment. Never configure or rotate keys based only on those old notes; verify the active project and obtain operation-specific approval.

## Purpose and scope

The MPIN ciphertext uses AES-256-GCM envelope encryption:
- A fresh random 256-bit DEK encrypts each student's six-digit MPIN.
- A server-side KEK wraps the DEK.
- The stored envelope records the KEK key ID and both AES-GCM payloads.
- Student ID and purpose/version are bound through AAD.

This document does not contain or store key material. As of 2026-12-27, the existing server-side KEK keyring is configured for both Preview and Production; no key rotation was performed.

## Deployment variables

Configure these as server-only Vercel environment variables:

- `MPIN_KEK_ACTIVE_KEY_ID`: identifier of the key used for new MPIN envelopes.
- `MPIN_KEK_KEYRING`: JSON object mapping each retained key ID to a base64-encoded 32-byte key.

Illustrative shape only (the placeholder is not a usable key):

```json
{
  "k2026-01": "<base64-encoded-32-byte-key>"
}
```

The active key ID must exist in the keyring. Keep every older key that may still wrap a stored DEK. The parser rejects malformed base64, non-32-byte keys, invalid key IDs, and missing active keys.

Generate key material only in a trusted environment. Example local generation command:

```bash
node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('base64') + '\\n')"
```

Never paste the generated value into chat, source code, documentation, browser variables, issue trackers, or CI logs. Never reuse a key ID for different key material.

## Backup and recovery

1. Keep the active keyring in server-side deployment secrets only.
2. Create a separately encrypted backup using an organization-approved secrets vault or offline encrypted storage.
3. Store backup decryption material separately from the encrypted backup.
4. Restrict backup access to explicitly authorized custodians; record access without recording key contents.
5. Test recovery by restoring the backup into a disposable environment and decrypting a designated non-production test envelope.
6. Do not declare recovery ready until the restored keyring can decrypt all test records and the application can complete a test MPIN login.

A backup that has never been restored is not a verified backup.

## Rotation procedure

The supported cryptographic primitive `rewrapStudentMpinDek` rewraps the DEK with the active KEK while leaving the MPIN ciphertext unchanged. A complete production rotation still requires a controlled server-side batch job and operational verification; that batch job is not implemented yet.

Do not rotate production KEKs until all of these exist and have passed disposable-database tests:

1. Add a new unique key ID and key to the keyring while retaining every old key.
2. Change `MPIN_KEK_ACTIVE_KEY_ID` to the new key ID.
3. Run an authorized server-only rewrap job over all v5 credential rows.
4. Verify every row decrypts with the new keyring and that no stored envelope references the old key ID.
5. Verify student MPIN ciphertext is unchanged and no plaintext/key material appears in logs or responses.
6. Create and verify a new encrypted backup.
7. Only then remove the old KEK from the active keyring.

Never delete an old KEK merely because the active key ID changed. Existing records may still depend on it.

## Compromise and revocation

If a KEK is suspected compromised:
- Preserve the affected key ID and audit evidence for investigation.
- Generate a new key in a trusted environment and add it without overwriting the old key ID.
- Rewrap all affected DEKs using a reviewed, tested server-only process.
- Verify all records and restore capability before revoking the compromised key.
- Revoke/remove the old key only after evidence confirms no remaining envelope depends on it.
- If complete rewrap cannot be verified, preserve recovery access and treat affected MPIN records as unavailable; never silently reset student MPINs.

## Current implementation status

- AES-256-GCM envelope encryption, keyring parsing, and DEK rewrap primitive: implemented and unit-tested.
- Production uses the existing server-side KEK keyring with active key ID `k2026-12-01`; no new key was generated and no rotation was performed.
- A separately encrypted backup artifact and restore test remain unverified; do not rotate/delete the active key until this is completed.
- The four accounts without encrypted envelopes are inactive and intentionally unchanged.
- The MPIN-only Production deployment is live; no bulk student credential changes occurred.


## Production status update — 2026-12-01

The additive MPIN v5 schema migration has now been applied to Supabase project `enfqoofluceqrlcjemfu` with explicit owner approval. The private lockout, credential, and audit tables plus four service-role-only RPC wrappers were verified after application. Existing 12 legacy student MPIN values remain untouched; no v5 credential rows have been enrolled.

Production and Preview now use the same Supabase project and server-side keyring. The active key ID is `k2026-12-01`. This dated 2026-12-01 section is historical and does not describe the current Vercel linkage or rollout. See `docs/PRODUCTION_MPIN_MIGRATION_2026-12-01.md`.


## Encrypted backup utility

The repository includes `scripts/mpin-key-backup.mjs` for an independently encrypted keyring backup. The recovery key must be a separate random 32-byte value, base64-encoded, and stored outside Vercel (for example, in an offline password manager or encrypted offline storage). Never set `MPIN_BACKUP_RECOVERY_KEY` in the same Vercel project that stores the KEK.

Commands:

```bash
# Create a new encrypted backup; output path must not already exist.
MPIN_KEK_ACTIVE_KEY_ID=... MPIN_KEK_KEYRING=... MPIN_BACKUP_RECOVERY_KEY=... \
  node scripts/mpin-key-backup.mjs create ./mpin-kek-backup.json

# Verify authentication and integrity without printing key material.
MPIN_BACKUP_RECOVERY_KEY=... \
  node scripts/mpin-key-backup.mjs verify ./mpin-kek-backup.json

# Restore to a private file; protect and remove it after secure reconfiguration.
MPIN_BACKUP_RECOVERY_KEY=... \
  node scripts/mpin-key-backup.mjs restore ./mpin-kek-backup.json ./mpin-kek-restored.json
```

The encrypted backup contains the active key ID and keyring only as AES-256-GCM ciphertext. The recovery key is never included in the backup. The restore command writes a plaintext keyring file with restrictive file permissions; that file is sensitive and must not be committed, uploaded, or left on a shared machine.

The utility has unit tests for round-trip recovery, wrong recovery keys, ciphertext tampering, malformed keyrings, and unsupported versions. A passing CI run is required before using it for production key material.

## Historical operational status — 2026-12-01

- Vercel project `bits2bytes` is now verified as linked to `soKrizpy/bits2bytes-v5`, branch `preview`; the preview deployment builds successfully.
- `MPIN_V5_ADMIN_ENABLED` and `MPIN_V5_LOGIN_ENABLED` are separate rollout gates and default to false. Admin enrollment can be tested before switching student login from the legacy verifier.
- The preview environment currently has no `SUPABASE_SECRET_KEY`; the existing privileged key remains scoped to Production. Do not expose or copy it to an unprotected Preview deployment without an explicit security decision.
- No KEK or recovery key has been generated. No encrypted backup artifact has been created or restore-tested. No MPIN v5 credentials have been enrolled.
- The new backup/restore utility is source code only until CI passes and a separate recovery key is safely stored outside Vercel.
- The production Supabase schema migration is installed, but all legacy student MPIN values and account records remain untouched.
- Stage 2 acceptance is still blocked by key generation, independent backup and restore test, safe Preview server-secret access, Admin enrollment, live-account login/session tests, and final audit.


## Latest KEK setup — 2026-12-01

This section supersedes the earlier statement that no KEK or backup artifact existed.

- A 256-bit KEK with key ID `k2026-12-01` is configured as server-only Vercel environment variables for project `bits2bytes`, branch `preview` only.
- No KEK or keyring value is stored in GitHub, source code, this document, or chat text.
- An independently encrypted AES-256-GCM backup is committed at `ops/backups/mpin-kek-backup-2026-12-01.json`. It contains ciphertext only.
- The backup was decrypted in a disposable in-memory verification using the separate 256-bit recovery key; the restored active key ID and keyring matched the generated Preview keyring. Temporary plaintext keyring and backup files were removed from the working container.
- The recovery-key file was generated and provided to the owner as a separate download. The owner must store it in an offline password manager or encrypted offline storage before relying on this backup. It is not present in Vercel or GitHub.
- The KEK is not configured in Production. `MPIN_V5_ADMIN_ENABLED` and `MPIN_V5_LOGIN_ENABLED` remain false/unset. No student credentials were enrolled or changed.
- CI run `46695316673` passed on commit `459b4b48665c2d7ade0abd6f5a3f5fa77f2bebfb`: 61 unit tests across 9 files, TypeScript, production build, and PostgreSQL 17 migration/RPC smoke.
- Preview still lacks `SUPABASE_SECRET_KEY`; Admin MPIN APIs cannot run against live Supabase until a safe Preview server-key strategy is explicitly approved.


## DEK rewrap and KEK rotation procedure

The additive source migration `supabase/migrations/20261201170000_student_mpin_v5_rewrap.sql` and Admin endpoint `POST /api/admin/mpin/rewrap` implement resumable DEK rewrap. The Admin MPIN page exposes a confirmation-protected control.

1. Add a new random 256-bit KEK to the server-side keyring while retaining every old KEK.
2. Set `MPIN_KEK_ACTIVE_KEY_ID` to the new key ID.
3. Create a fresh encrypted backup with a separate recovery key and verify it before rewrap.
4. Run the Admin DEK rewrap operation. It pages through encrypted envelopes, skips rows already on the active key, unwraps and rewraps only each DEK, and leaves the MPIN ciphertext unchanged.
5. Verify the audit events and confirm no credential envelope references the old key ID.
6. Keep the old KEK until verification and backup recovery are complete. Only then may it be removed from the live keyring; retain it in the separately encrypted backup/recovery lifecycle as required.

The SQL rewrap RPC uses optimistic concurrency by matching the exact source envelope before updating. If an Admin MPIN update occurs during rotation, the stale rewrap is rejected and audited as `envelope_changed`; it cannot overwrite the newer MPIN.

The rewrap migration is source-only and has passed disposable PostgreSQL 17 CI smoke tests. It has **not** been applied to production Supabase. It requires separate owner approval before remote application.

## Latest rotation implementation status — 2026-12-01

- Source migration: `20261201170000_student_mpin_v5_rewrap.sql`.
- Server route: `src/app/api/admin/mpin/rewrap/route.ts`.
- Admin control: confirmation-protected DEK rewrap button on the MPIN management page.
- CI run `46696644824` passed: 68 unit tests across 10 files, TypeScript, production build, and PostgreSQL 17 smoke applying both MPIN migrations and exercising grants, pagination, audit outcomes, non-Admin rejection, and stale-envelope concurrency protection.
- Preview build for commit `e2d551c7efe7ec19683c12be3ef73e75d4c901e5` reached READY.
- The new rewrap migration remains unapplied in Production until the owner approves that specific database operation.


## Live deployment and enrollment status — 2026-12-02

- Production Supabase migration history records both `student_mpin_v5_envelope_and_audit` (version `20261201154316`) and `student_mpin_v5_rewrap` (version `20261201165835`).
- Preview branch has the MPIN KEK configuration and encrypted backup setup described above. Never expose key values or recovery material.
- Read-only Production counts: 5 encrypted v5 credential envelopes for 12 students; 7 students have no v5 envelope. Legacy MPIN remains populated for all 12 students. Audit snapshot: 5 successful updates, 6 successful reveals, 1 failed reveal, and no rewrap events.
- No production KEK rotation or batch rewrap has been confirmed by this snapshot. The rewrap migration/RPC being installed is not proof that an operational rewrap job has run.
- The owner must reconcile operational active/inactive status for the seven missing-credential accounts before enrollment. Never change account status or send MPINs through chat.
- Student v5 login remains disabled pending complete enrollment, live E2E testing, lockout/deactivation checks, and owner approval.


## Verified current key and rewrap status — 2026-12-02 (latest)

- Production has 8 v5 credential envelopes and a read-only aggregate check confirms all 8 reference the active key ID `k2026-12-01`. No old-key envelopes remain in the current dataset; a production DEK rewrap/KEK rotation is therefore not required at this time.
- The server-only endpoint `POST /api/admin/mpin/rewrap` is implemented and tests cover current-key idempotency, partial failure without secret leakage, same-origin protection, and stale-envelope concurrency. The additive migration and RPCs are installed in Production. A live batch rewrap was not run; no successful rewrap audit event is expected while all records are already current.
- The current Vercel Preview branch has the server-only keyring and Admin gate enabled. `MPIN_V5_LOGIN_ENABLED=true` is temporarily set for Preview only to run a controlled real student login test. Production remains unchanged and must continue to use the legacy login path.
- Preview deployment `dpl_3uXVwVyi1CaoXQo1qQmDf7cbbcmq` is READY at commit `a09cd9440708ef9fdaad3c68382385a3a8f53cff`.
- CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed typecheck, unit tests, production build, and both MPIN migrations/RPC smoke against disposable PostgreSQL 17.
- Recovery-key file was previously generated and supplied separately; owner confirmation that it is stored safely offline or in a password manager is still outstanding. Do not claim recovery custody is complete until confirmed.


## Current environment status — 2026-12-27

- Preview has a server-only KEK keyring and active key ID configured; Admin reveal/update is enabled there.
- Supabase migration `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` updates only the private Admin MPIN update function; it does not mutate existing student rows or MPINs.
- Production KEK configuration and Production login/Admin rollout are not changed by this work. Preview login now fails closed for any account without an encrypted envelope; Production remains on its legacy login route until a separately approved full migration.
- Preserve the Preview keyring and its independently encrypted recovery backup. Never copy Preview keys into Production. Production setup requires its own keyring and restore-tested backup before rollout.
- No plaintext MPIN, DEK, or KEK is stored in application data or documentation.

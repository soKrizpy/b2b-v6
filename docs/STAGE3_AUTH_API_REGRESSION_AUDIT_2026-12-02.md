# Stage 3 — API, authorization, MPIN and legacy dashboard regression audit

Date: 2026-12-02  
Repository: `soKrizpy/bits2bytes-v5`  
Branch audited: `preview`  
Audited branch HEAD: `6692607eda654435c1940e7a1b83770b0a003256`

## Scope and safety

This is a source-level and test-inventory audit of the existing API/authentication boundary after the Lesson Engine additions. No application code, Supabase schema/data, Auth account, MPIN credential, Production setting, or `main` branch was changed.

The audit checked:
- `src/middleware.ts` and the trusted server-side role guard.
- Student MPIN login route and its existing tests.
- MPIN envelope encryption, migration, and comparison tests.
- Admin/Tutor session verification routes.
- Student and shared logout routes and tests.
- Lesson Engine student write routes and Tutor report write routes.
- CI workflow configuration and workflow-run status for the audited branch HEAD.

## Findings confirmed by source review

### 1. Existing login and MPIN path remains the default

`POST /api/student/login` validates JSON content type, enforces a 1 KiB streamed body limit, validates phone and exactly six MPIN digits, and uses a generic credential error to avoid revealing whether a number exists or is locked.

The legacy Edge Function verifier (`student-mpin-login`) remains the default. The v5 envelope flow runs only when `MPIN_V5_LOGIN_ENABLED=true`. The v5 path checks the server keyring before reserving an attempt, decrypts the student's envelope, uses timing-safe MPIN comparison, completes the attempt counter, validates the Auth account, generates a one-time magic link, exchanges it through the request-scoped SSR client, and verifies the trusted `profiles.role=student`. Session tokens are not returned in JSON.

Existing automated coverage in `src/app/api/student/login/route.test.ts` includes:
- Legacy verifier remains default.
- Non-student legacy profile is rejected and signed out.
- Generic invalid-credential response.
- Malformed legacy session and Edge Function failure.
- v5 successful envelope verification and one-time token exchange.
- Wrong MPIN, denied/locked reservation, missing keyring, missing/unconfirmed/banned Auth user, and token-exchange failure cases.
- Response token secrecy and no-store caching.

MPIN primitive coverage exists in:
- `src/lib/security/mpin-envelope.test.ts`: encryption round-trip, student-ID AAD binding, six-digit validation, KEK rewrap, tamper rejection, keyring validation.
- `src/lib/security/mpin-verification.test.ts`: exact match, leading zeroes, wrong value, malformed values.
- `src/lib/security/mpin-migration.test.ts`: migration structure, legacy isolation, private-table/RPC grants, audited rewrap safeguards.

**Conclusion:** no source change in the Lesson Engine path was found that switches the MPIN rollout flag or edits the student login handler. This is a source-level conclusion, not a live credential-login test.

### 2. Admin, Tutor and Student role checks are independent of client metadata

`requireRole()` calls Supabase `auth.getUser()`, then reads only the current caller's `profiles.role, full_name` through the authenticated SSR client. It does not authorize from `user_metadata` or a client-supplied role. Missing Auth identity returns 401; a mismatched/missing trusted profile role returns 403; profile-query errors fail closed.

Existing `src/lib/auth/require-admin.test.ts` covers:
- Admin role from trusted profile despite conflicting user_metadata.
- Tutor role from trusted profile despite conflicting user_metadata.
- Student role from trusted profile despite conflicting user_metadata.
- Cross-role rejection.
- Missing Auth session before profile query.
- Profile query failure.
- Missing trusted role.

`/api/admin/session` and `/api/tutor/session` use the same role guard and return no-store responses. Their route handlers do not currently have dedicated route-level test files. Unit tests exercise the shared guard, but do not yet prove the HTTP response mapping for each session route.

### 3. Middleware is an optimization, not the authorization boundary

`src/middleware.ts` matches `/admin/:path*`, `/tutor/:path*`, and `/student/:path*`. It skips the three login pages, skips the Auth network call when there is no session cookie, and refreshes/validates a present session with `auth.getUser()`.

The middleware does not itself enforce a role. Protected server pages and APIs must continue to call `requireAdmin()`, `requireTeacher()`, or `requireStudent()`. The inspected dashboard pages do so; student and tutor dashboard links to Lesson Engine/report routes do not replace the role checks inside those routes.

No dedicated middleware matcher/cookie-refresh regression test was found in the inspected source tree. This remains a test gap.

### 4. Logout behavior has direct route tests

Student-specific `/api/student/logout` and shared `/api/session/logout` both:
- Require a same-origin request.
- Call Supabase `auth.signOut({ scope: "local" })`.
- Return no token/cookie/MPIN data.
- Return no-store responses.
- Fail with safe errors when session revocation fails.

Both route test files cover successful local logout, cross-origin rejection before Supabase client creation, backend failure, and internal-error redaction. The shared endpoint is the logout path used for the Admin/Tutor shared session flow; the Student also retains its specific logout endpoint.

### 5. Lesson Engine write routes preserve role and request boundaries

The inspected Student progress, project-submission, and Quiz-attempt handlers:
- Call `requireStudent()` before privileged database operations.
- Require explicit same-origin Origin metadata.
- Require JSON content type and bounded streamed JSON bodies.
- Derive student identity from the verified Auth user, not the request body.
- Validate topic IDs and verify durable topic release before student writes.
- Return private no-store responses.

Tutor report draft and submit handlers:
- Call `requireTeacher()`.
- Require same-origin Origin; draft save also bounds and parses JSON.
- Validate meeting/student identifiers.
- Call the tutor data helper with the verified Tutor ID, which verifies meeting ownership and student association.
- Derive tutor/student/meeting/topic/status fields server-side.
- Check for an affected row and return 409 rather than falsely reporting success when an update matches no row.

These route implementations were inspected, but this audit did not execute requests against a running Next.js server or real accounts.

## Automated test inventory and CI status

The repository CI workflow `.github/workflows/ci.yml` runs on pushes and pull requests targeting `preview`. It runs:
1. `npm install`
2. `npm run typecheck`
3. `npm test`
4. `npm run build`
5. Disposable PostgreSQL MPIN migration and RPC smoke tests.

The workflow-run lookup for audited HEAD `6692607eda654435c1940e7a1b83770b0a003256` returned no push workflow runs. Therefore this audit does **not** claim the current HEAD passed tests, typecheck, or build. Older successful CI runs documented earlier in the Stage 3 audit predate the latest source changes and cannot be used as proof for this HEAD. Vercel's deployment build-rate-limit is a separate deployment constraint and is not a GitHub Actions test result.

## Regression test gaps to close

| Priority | Missing automated coverage | Why it matters |
|---|---|---|
| High | Route-level tests for `/api/admin/session` and `/api/tutor/session` | Confirms 401/403/503 mapping and no-store headers at HTTP boundary |
| High | Middleware tests for public login paths, missing cookie fast path, and present-cookie refresh | Prevents login loops and verifies session refresh behavior |
| High | Dashboard server-page role redirect tests for Admin/Tutor/Student | Ensures Lesson Engine navigation did not weaken legacy dashboard guards |
| High | End-to-end role matrix across Student/Tutor/Admin sessions | Proves each role can reach only its own dashboard and protected APIs |
| Medium | Student login Origin/CSRF policy test | Login is public and currently does not call the state-changing API same-origin helper; decide whether to enforce Origin without breaking legitimate browser clients |
| Medium | Full Lesson Engine API route tests for release scoping, cross-student IDs, and no answer-key leakage | Existing source checks are not a substitute for request-level authorization tests |
| Medium | Admin MPIN/session management route tests | Protects sensitive Admin-only credential operations and role regressions |

## Safe next test sequence

1. Add route-level tests for Admin/Tutor session endpoints and middleware behavior without changing production logic.
2. Add server-page guard tests for the three dashboard roots and protected Lesson Engine/report routes.
3. Run the full existing CI suite on `preview`: typecheck, Vitest, Next.js production build, and disposable PostgreSQL MPIN migration smoke.
4. Only after CI is green, run browser acceptance using the already-approved test accounts: Admin account, Tutor Rifki, and Student Joni. Verify login, dashboard landing, navigation, logout, and direct URL access.
5. Verify MPIN login remains on the legacy default path unless a separately approved rollout explicitly enables v5.
6. Keep Stage 3 at 50% until automated checks and owner browser acceptance pass.

## Verdict

**No confirmed Lesson Engine-induced regression to login, MPIN, or the existing dashboard authorization boundary was found in the inspected source.** The legacy MPIN path remains default, role guards are based on trusted database profiles, and logout endpoints have direct tests.

However, **the current branch HEAD has no recorded CI run**, and middleware/dashboard route-level coverage is incomplete. This is an audit finding, not a green release sign-off. Do not mark regression testing complete or increase Stage 3 progress until the missing tests run successfully and browser acceptance is recorded.

## Boundaries retained

- Work only on `preview`; no new branch.
- No merge to `main`.
- No Production deployment/configuration change.
- No primary Supabase table or data change.
- No Auth account, MPIN credential, or rollout flag change.


## Addendum — middleware test inventory correction (2026-12-02)

A follow-up inspection found `src/middleware.test.ts` was already present; the earlier statement that no dedicated middleware test file existed was inaccurate. The existing suite covers the public login bypass, no-session-cookie fast path, and propagation of refreshed cookies to both the request and response. Two additional cases were added on `preview`:
- A chunked Supabase auth cookie (`.0`) is recognized and causes session validation.
- An unapproved Supabase project URL is rejected before an Auth client is created.

The test file was updated in commit `cc772a94b02fc5b2327ae48093d9ffc3dcb193f9`. These are source additions only; test execution, typecheck, and build remain unverified until a GitHub Actions run reports results. Dashboard page-level role redirect tests and the cross-role browser matrix remain open. Stage 3 remains at 50%.


## Addendum — dashboard server-page guard tests (2026-12-02)

Added dedicated Vitest coverage for the three role-protected landing pages:
- `src/app/admin/students/page.test.ts`: Admin role failure redirects to `/admin/login`; non-authorization infrastructure errors propagate; the student list helper is called only after the Admin guard succeeds.
- `src/app/tutor/page.test.ts`: Tutor role failure redirects to `/tutor/login`; infrastructure errors propagate; the Tutor home renders only after the trusted teacher guard succeeds.
- `src/app/student/page.test.ts`: Student role failure redirects to `/student/login`; infrastructure errors propagate; the student profile query is not reached before the trusted student guard succeeds.

The Admin dashboard landing route is `/admin/students` (there is no `src/app/admin/page.tsx` in the current tree). Tests were added on `preview` in commits `bad2cf0`, `9c36241`, and `4f62318`; fixture constructor arguments were corrected in `95434f8`, `eb5bb8d`, and `1aefa57`. These are test source changes only. They have not yet been executed. Stage 3 remains 50% pending CI and owner browser acceptance.

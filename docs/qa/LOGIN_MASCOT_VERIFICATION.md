# Login Mascot — Verification Record

**Status:** User-confirmed working on Preview  
**Date:** 2026-12-19  
**Repository:** `soKrizpy/b2b-v6`  
**Branch:** `preview`  
**Verified source commit:** `30b0896c7271d66e4b59ea0fd7ee8588fc100079`  
**Preview deployment:** https://bits2bytes-8u2210amy-sokrizpys-projects.vercel.app

## Purpose

Keep a separate, easy-to-find record of the interactive login mascot behavior and its verification status. This file is a QA note; it does not define or change authentication behavior.

## Expected interaction

| User action | Expected mascot pose | Status |
|---|---|---|
| Initial / idle state | `idle.webp` | Confirmed working by user |
| Enter text in Student phone / Tutor-Admin email | `typing.webp` | Confirmed working by user |
| Enter Student MPIN / Tutor-Admin password | `cover-eyes.webp` | Confirmed working by user |
| Press and hold the password/MPIN visibility control | `peek.webp` | Confirmed working by user |
| Clear the field or leave the active field | Return to `idle.webp` | Confirmed working by user |
| Release, cancel, leave, or blur the eye-hold control | Stop revealing the secret; return from Peek | Existing behavior retained; do not alter auth/MPIN handling |

## Implementation references

- Mascot assets: `mascot/` and their static-serving references under `public/mascot/`.
- Login presentation and pose selection: `src/app/login-tabs.tsx`.
- Password hold interaction: `src/app/staff-login-form.tsx` and Student login form.
- Regression coverage: `src/app/login-tabs.test.ts` and `tests/e2e/core-learning-flow.spec.ts`.

## Verification evidence

- User confirmed that the mascot now changes as expected on the current Preview deployment.
- GitHub Actions Bits2Bytes CI run **#868**: **SUCCESS** for commit `30b0896c7271d66e4b59ea0fd7ee8588fc100079`.
- Vercel Preview deployment for that commit: **READY**.
- The CI/build result and the user's browser confirmation are separate evidence. This record does not claim an independent automated visual assertion for every pose.

## Scope and safety

- Presentation and UI interaction only.
- No changes to login submission, credential values, MPIN/password processing, authentication, sessions, roles, or authorization.
- No Supabase/database, secrets, environment, infrastructure, `main`, or Production changes.

## Follow-up QA

Before considering the login experience fully polished, review the login page in both Light and Dark modes at desktop and mobile widths, and check keyboard/touch accessibility of the eye-hold control. Keep this separate from any future authentication or credential-handling changes.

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


## Stage 2 — WebP preload and pose crossfade (2026-12-19)

**Implementation status:** Superseded by Stage 3 crossfade refinement below.

- Pre-decode all four WebP poses when the desktop mascot artwork is eligible to be shown (viewport at least 900px). The idle pose remains the initial high-priority image.
- A requested pose is decoded before it is placed in the incoming layer. The previous decoded pose remains visible until the incoming layer crossfades over it (180ms).
- The image layers share a fixed 837:566 frame so intrinsic image loading cannot change the mascot's layout dimensions.
- Reduced-motion preference bypasses the crossfade and swaps the already-decoded pose directly.
- Existing input-change and press-and-hold pose selection logic is unchanged. No login, credential, MPIN, Auth, session, or role behavior was changed.
- The four WebP files remain the same; no new assets, dependencies, or network endpoints were added.

**Pending verification:** run the exact-commit CI/unit tests and visually check first-load + rapid pose changes in desktop Light/Dark. Mobile remains unchanged and hides the mascot artwork as before. No browser performance trace or measured FPS/CLS claim is made.


## Stage 3 — Two-way smooth crossfade (2026-12-19)

**Implementation status:** Added to Preview source; exact-commit CI and browser visual confirmation pending.

- Both decoded image layers now animate together: the outgoing pose fades out while the incoming pose fades in.
- Crossfade duration is 340ms with a balanced cubic-bezier curve, replacing the previous 180ms incoming-only fade.
- A stable frame and decoded-image preload remain in place.
- Incoming layers are keyed by pose and carry a pose identity. Transition completion checks the active layer, event target, property, and visibility; stale pose requests are invalidated.
- The final layer handoff is committed without a second opacity animation, preventing a flash or second fade after the crossfade.
- prefers-reduced-motion disables CSS transitions, while the existing reduced-motion state path swaps directly.
- No image assets, dependencies, authentication, login submission, MPIN, Auth, session, role, backend, database, or environment configuration were changed.

**Pending verification:** exact-commit CI/build and manual browser review of normal and rapid pose changes in desktop Light/Dark modes. No measured FPS/CLS claim is made.


## Stage 4 — Sequential single-image fade (2026-12-19)

**Implementation status:** Applied to Preview source; exact-commit CI and browser visual confirmation pending.

- Replaced the two-layer crossfade with one visible image element.
- The current pose fades fully to opacity zero before its image source is changed; only then does the next decoded pose fade in.
- This prevents old and new silhouettes from overlapping, which was the likely source of the visible shadow/ghosting during transitions.
- Pose requests remain token-guarded; rapid changes replace the pending pose rather than allowing an older request to win.
- Reduced-motion preference still switches directly to the decoded pose without animation.
- Pose selection, input handling, password/MPIN hold behavior, and all authentication flows remain unchanged.
- No mascot assets, dependencies, backend, database, secrets, environment, or Production/main configuration were changed.

**Pending verification:** exact-commit CI/build and manual browser review of idle → typing → cover-eyes → peek, including rapid changes, in desktop Light/Dark modes.
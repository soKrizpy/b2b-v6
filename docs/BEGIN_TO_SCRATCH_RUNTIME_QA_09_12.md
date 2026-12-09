# Begin to Scratch — Runtime QA Protocol (Topics 9–12)

**Date prepared:** 2026-12-03  
**Branch:** `preview`  
**Status:** Protocol prepared; all runtime cases are **NOT RUN**. No Scratch project currently exists, so this is a test plan only—not evidence of execution or student acceptance.

## Purpose and test boundary

Define repeatable runtime checks for Topics 9–12 against the actual student-facing Scratch projects. Run each case after the projects and assets exist. Record project URL, browser/device, viewport, test date, tester, result, and evidence. Do not publish lesson content based on this checklist alone.

## Shared setup

1. Open the exact Scratch project intended for students.
2. Confirm sprite, backdrop, variable, message, and sound names match the lesson instructions.
3. Start from a fresh project state and use Green Flag for each clean run.
4. Test normal paths, boundary cases, and repeated restart.
5. Mark PASS only after observing the behavior. If a missing project prevents execution, retain NOT RUN; use BLOCKED only when an existing project cannot be tested due to a specific blocker.

## Topic 9 — Tebak Gambar

| ID | Test | Expected result | Status |
|---|---|---|---|
| T09-01 | Start with Green Flag | Prompt appears; answer input is available; target image starts hidden | NOT RUN |
| T09-02 | Enter the exact correct answer | Correct feedback appears and target image becomes visible | NOT RUN |
| T09-03 | Enter an incorrect answer | Incorrect/try-again feedback appears; target image remains hidden | NOT RUN |
| T09-04 | Inspect score before and after a correct answer | Score starts at 0 and increases by exactly 1 for the correct response | NOT RUN |
| T09-05 | Give an incorrect answer | Score does not increase | NOT RUN |
| T09-06 | Try leading/trailing spaces and different letter case | Behavior matches the stated input rule; no accidental acceptance/rejection outside that rule | NOT RUN |
| T09-07 | Repeat Green Flag and answer again | Score and visibility reset; no old answer or previous state leaks into the new run | NOT RUN |

**Topic 9 evidence:** capture the correct-answer path, incorrect-answer path, score, and the chosen text-normalization behavior. If the lesson promises case/space tolerance, test those variants explicitly.

## Topic 10 — Catch the Apple

| ID | Test | Expected result | Status |
|---|---|---|---|
| T10-01 | Start with Green Flag | Basket and Apple appear in valid positions; Score is 0 | NOT RUN |
| T10-02 | Press left and right controls separately | Basket moves in the matching direction and remains usable | NOT RUN |
| T10-03 | Hold a direction key | Basket movement remains stable and does not accelerate uncontrollably | NOT RUN |
| T10-04 | Observe Apple falling | Apple moves downward continuously at the intended speed | NOT RUN |
| T10-05 | Catch Apple with Basket | Score increases exactly once; Apple respawns near the top at a valid X position | NOT RUN |
| T10-06 | Allow Apple to pass the bottom edge | Apple respawns without increasing Score | NOT RUN |
| T10-07 | Maintain contact during a catch | One catch produces one point only; persistent overlap does not repeatedly increment Score | NOT RUN |
| T10-08 | Observe repeated spawns for 30 seconds | Apple remains within the intended horizontal spawn range and the game remains responsive | NOT RUN |
| T10-09 | Restart during play | Score returns to 0; Basket and Apple reset; no old loop or state duplicates | NOT RUN |

**Topic 10 evidence:** record score before/after one catch, a missed apple, repeated catches, and the observed spawn bounds. If a clone-based extension is used, test cleanup separately.

## Topic 11 — Broadcast: Mengatur Pergantian Adegan

| ID | Test | Expected result | Status |
|---|---|---|---|
| T11-01 | Start with Green Flag | Backdrop and sprites show the defined first-scene state | NOT RUN |
| T11-02 | Play through the first scene | Dialog/actions complete in the intended order before the scene-change message is sent | NOT RUN |
| T11-03 | Trigger the second-scene broadcast | Stage switches to the correct second backdrop; intended receivers respond | NOT RUN |
| T11-04 | Compare broadcast and receiver message names | Names match exactly; no receiver silently misses the event | NOT RUN |
| T11-05 | Press Green Flag after the story completes | Story restarts at Scene 1 with the same initial sprite visibility and positions | NOT RUN |
| T11-06 | Stop mid-scene and restart | No stale dialog, hidden sprite, or previous backdrop remains | NOT RUN |
| T11-07 | Repeat the story three times | Each run follows the same scene order without skipped or duplicated transitions | NOT RUN |

**Topic 11 evidence:** capture the initial scene, broadcast sender, each receiver, scene transition, and a clean repeated run.

## Topic 12 — Game Hindari Rintangan

| ID | Test | Expected result | Status |
|---|---|---|---|
| T12-01 | Start with Green Flag | Player and Obstacle start in separate, safe positions | NOT RUN |
| T12-02 | Press each movement key | Player moves in the intended direction and remains controllable | NOT RUN |
| T12-03 | Observe Obstacle movement | Obstacle moves along its intended path and resets at the boundary | NOT RUN |
| T12-04 | Collide with Obstacle from each practical direction | Collision is detected consistently and triggers the documented response | NOT RUN |
| T12-05 | Observe Player after collision reset | Player is returned to a safe position that is not still touching Obstacle | NOT RUN |
| T12-06 | Keep the game running after a collision | Reset does not repeat continuously; control returns after the intended wait | NOT RUN |
| T12-07 | Restart during play and after collision | Player, Obstacle, and collision state return to their initial values | NOT RUN |
| T12-08 | Play for 30 seconds without collision | Project remains responsive; no duplicate loops or unintended resets appear | NOT RUN |

**Topic 12 evidence:** capture collision from more than one direction, the post-collision safe state, and a restart. Explicitly record whether the reset point overlaps the Obstacle.

## Defect recording template

For each failure, record:

- Case ID:
- Scratch project URL:
- Browser/device and viewport:
- Exact reproduction steps:
- Expected behavior:
- Actual behavior:
- Screenshot/video evidence:
- Severity: blocker / major / minor
- Retest result and date:

## Exit criteria for Topics 9–12

A topic is runtime-QA-ready only when every applicable case is PASS, all blocker/major defects are fixed and retested, and evidence is attached. A missing Scratch project means all cases remain NOT RUN; preparing this protocol does not count as runtime QA.

## Current result

- Test cases defined: **30**
- PASS: **0**
- FAIL: **0**
- BLOCKED: **0**
- NOT RUN: **30**
- Scratch project URL: **Not available — project has not been created**
- Runtime verification: **Not performed**

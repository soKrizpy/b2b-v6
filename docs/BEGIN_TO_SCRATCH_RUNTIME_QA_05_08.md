# Begin to Scratch — Runtime QA Protocol (Topics 5–8)

**Date prepared:** 2026-12-03  
**Branch:** `preview`  
**Status:** Protocol prepared; all runtime cases are **NOT RUN**. No Scratch project currently exists, so this document is a test plan only—not evidence of execution or student acceptance.

## Purpose and test boundary

Define repeatable runtime checks for Topics 5–8 using the final Scratch projects and assets intended for students. Run these checks in the Scratch editor when each project exists. Record project URL, browser/device, test date, tester, result, and evidence. Do not publish lesson content based only on this checklist.

## Shared setup

1. Open the exact student-facing Scratch project; do not substitute a different or tutorial project.
2. Confirm all sprites, costumes, backdrops, sounds, and scripts are present.
3. Use the green flag for a clean start. Repeat tests after stopping and restarting.
4. Record unexpected behavior and the exact reproduction steps.
5. Mark each case PASS only after observing it. Use BLOCKED if a missing asset or project prevents execution; otherwise retain NOT RUN.

## Topic 5 — Butterfly in the Garden

| ID | Test | Expected result | Status |
|---|---|---|---|
| T05-01 | Start project with Green Flag | Butterfly appears in the intended starting position and visible state | NOT RUN |
| T05-02 | Observe the animation for at least 10 seconds | Costume/wing animation appears natural and does not flicker or freeze | NOT RUN |
| T05-03 | Observe direction changes and movement | Butterfly does not rotate into an unintended upside-down orientation; rotation style is appropriate | NOT RUN |
| T05-04 | Observe movement near all Stage edges | Butterfly remains visible or returns safely; it does not become permanently lost off-stage | NOT RUN |
| T05-05 | Stop and restart with Green Flag | Position, direction, costume, and animation state reset consistently | NOT RUN |
| T05-06 | Inspect scripts and repeat several restarts | No duplicate forever loops or accumulated event handlers are created after restart | NOT RUN |

**Topic 5 evidence:** capture the initial state, one full animation cycle, edge behavior, and restart behavior.

## Topic 6 — Star Shower

| ID | Test | Expected result | Status |
|---|---|---|---|
| T06-01 | Start project | Template sprite is hidden and does not appear as an unintended extra star | NOT RUN |
| T06-02 | Observe several spawned stars | Each clone appears at a valid randomized horizontal position near the intended spawn line | NOT RUN |
| T06-03 | Observe one clone from spawn to exit | Clone becomes visible, falls, and deletes itself after leaving the Stage | NOT RUN |
| T06-04 | Observe continuous spawning for 30 seconds | Clone count remains bounded; old clones are cleaned up and performance stays responsive | NOT RUN |
| T06-05 | Stop and restart | Existing clones are cleared or safely reset; a new run does not inherit old clone state | NOT RUN |
| T06-06 | Inspect clone scripts | Clone-only behavior is under the clone-start event; template setup does not accidentally run as a clone | NOT RUN |

**Topic 6 evidence:** record approximate clone count at 10, 20, and 30 seconds, plus a capture showing cleanup after a star exits.

## Topic 7 — Animated Intro

| ID | Test | Expected result | Status |
|---|---|---|---|
| T07-01 | Start from a fresh page load and press Green Flag | Intro begins in a deliberate initial state; no leftover final costume or position is shown | NOT RUN |
| T07-02 | Observe the complete intro sequence | Text, sprite movement, costume changes, and timing occur in the intended order | NOT RUN |
| T07-03 | Check all text at normal Stage size | Text is readable, not clipped, and remains visible long enough to understand | NOT RUN |
| T07-04 | Press Green Flag again after completion | Intro restarts from the same initial state and plays once in the correct order | NOT RUN |
| T07-05 | Stop during the middle of the intro, then restart | Partial animation state does not leak into the next run | NOT RUN |
| T07-06 | Inspect event and broadcast scripts | Each event has a clear receiver; no duplicate or stale broadcast sequence causes skipped/repeated scenes | NOT RUN |

**Topic 7 evidence:** capture the first frame, one middle transition, final frame, and a second run after restart.

## Topic 8 — Build a Maze

| ID | Test | Expected result | Status |
|---|---|---|---|
| T08-01 | Start project | Player and goal reset to valid, non-overlapping positions; maze is fully visible | NOT RUN |
| T08-02 | Move toward each wall slowly | Player is prevented from passing through every wall segment | NOT RUN |
| T08-03 | Approach wall corners diagonally | Player cannot slip through corners or cross a wall at the junction of two segments | NOT RUN |
| T08-04 | Hold two movement keys simultaneously | Movement remains predictable; no unintended diagonal speed increase or wall penetration occurs | NOT RUN |
| T08-05 | Test narrow corridors from both directions | Player fits through intended corridors without getting stuck due to sprite size or collision bounds | NOT RUN |
| T08-06 | Touch the goal | Win feedback occurs once and only after valid goal contact | NOT RUN |
| T08-07 | Restart after winning and after a wall collision | Player, goal, messages, and any win-state variables reset correctly | NOT RUN |

**Topic 8 evidence:** capture each corner/corridor edge case and the successful goal state.

## Defect recording template

For every failure, record:

- Case ID:
- Scratch project URL:
- Browser/device and viewport:
- Exact reproduction steps:
- Expected behavior:
- Actual behavior:
- Screenshot/video evidence:
- Severity: blocker / major / minor
- Retest result and date:

## Exit criteria for Topics 5–8

A topic is runtime-QA-ready only when every applicable case is PASS, all blockers/major defects are fixed and retested, and evidence is attached. A missing Scratch project means all cases remain NOT RUN; documentation completion does not increase runtime-QA completion.

## Current result

- Test cases defined: **25**
- PASS: **0**
- FAIL: **0**
- BLOCKED: **0**
- NOT RUN: **25**
- Scratch project URL: **Not available — project has not been created**
- Runtime verification: **Not performed**

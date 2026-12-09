# Begin to Scratch — Runtime QA Index

**Branch:** `preview`  
**Curriculum:** Begin to Scratch, 16 topics  
**Current runtime status:** 106 cases tracked; 106 `NOT RUN`.  
**Stage 3 progress:** 90% implementation + automated checks; runtime QA remains a release blocker.

## Protocols

| Topics | Document | Cases | Status |
|---|---|---:|---|
| 1–4 | [Runtime QA 01–04](BEGIN_TO_SCRATCH_RUNTIME_QA_01_04.md) | 22 | 22 NOT RUN |
| 5–8 | [Runtime QA 05–08](BEGIN_TO_SCRATCH_RUNTIME_QA_05_08.md) | 25 | 25 NOT RUN |
| 9–12 | [Runtime QA 09–12](BEGIN_TO_SCRATCH_RUNTIME_QA_09_12.md) | 30 | 30 NOT RUN |
| 13–16 | [Runtime QA 13–16](BEGIN_TO_SCRATCH_RUNTIME_QA_13_16.md) | 29 | 29 NOT RUN |
| **Total** | **16 topics** | **106** | **106 NOT RUN** |

## What the suite covers

- Topics 1–4: animation/movement, stage bounds, restart, card/scene sequencing, broadcasts, and sound.
- Topics 5–8: butterfly animation, clone lifecycle/performance, intro reset, maze movement and wall collision.
- Topics 9–12: answer feedback, score/catch behavior, spawn bounds, broadcast order, collision and safe respawn.
- Topics 13–16: score/lives/timer lifecycle, level thresholds and difficulty, sound/visual event feedback, and Final Project acceptance rubric.

## How to use this index

1. Open the protocol for the topic being tested.
2. Execute the case in the actual Scratch project using the documented browser/device.
3. Record the observed result and evidence in the protocol.
4. Change `NOT RUN` only after execution. Use `PASS` only when the expected result is observable; otherwise record `FAIL` and the reproduction details.
5. Do not infer runtime success from editorial review, source code, lesson JSON, or database smoke tests.

## Current blockers and boundaries

- The authored lesson code is currently instructional content; executable `.sb3` project artifacts have not been supplied/created and run through Scratch yet, so all runtime cases remain `NOT RUN`.
- This index is a tracking aid, not proof of runtime acceptance.
- Do not publish draft curriculum to primary Supabase tables or change student topic release states as part of QA preparation.
- Documentation-only QA work does not increase Stage 3 progress. Current Stage 3 status is 80%; do not mark 100% until the 106 runtime cases and the remaining security + Tutor browser acceptance gates are passed.


## Owner test-pair correction — 2026-12-04

The Tutor browser test pair is Joni (Student) with Dwi San (Tutor); both are dummy accounts. Their active assignment already exists. The missing prerequisite is a valid module-11 Begin to Scratch meeting for this pair. Do not substitute Tabrizi Rifky or fabricate a meeting in primary tables.


## Verification update — 2026-12-04

- CI #364: PASS (typecheck, unit tests, production build, migration smoke).
- Vercel Preview: READY — `https://bits2bytes-73aj2ezsq-sokrizpys-projects.vercel.app`.
- Static database QA: 16/16 topics have 10–12 learning nodes and exactly 5 questions × 4 options; all 80 answer indexes valid.
- Quiz gate/RPC transaction test: PASS and rolled back. No report/draft report are denied; submitted report unlocks; two attempts accepted, third rejected; snapshots created; best score is max of attempts. Persistent Joni report/attempt/snapshot rows remain 0.
- UI acceptance still pending: Dwi San must submit the real Tutor form for meeting 589/Joni; then Joni must verify Quiz and Parent Hub.
- Runtime cases: **106 NOT RUN**. No actual Scratch project files exist yet; do not mark PASS without observed Scratch runtime evidence.
- Stage 3 working progress: **85%** (not complete).

## Report gate regression QA — 2026-12-04

- Shared validator requires all five 1–5 ratings and a non-empty Tutor's Note.
- Parent Hub and Quiz loader reject incomplete historical submitted rows.
- SQL scoring RPC also rejects incomplete reports; transactional negative test for Joni/topic 28 passed with zero persisted attempts.
- Existing meeting 589 row is incomplete despite its submitted status; it remains unchanged until Dwi San corrects it through the Tutor report form.
- This is backend regression evidence only. It does not count as browser acceptance or Scratch runtime acceptance.

## Latest platform regression check — 2026-12-04

- Live Quiz RPC answer-index mismatch fixed by migration `20261204221000_fix_stage3_quiz_json_answer_index.sql`.
- SQL transaction accepted two attempts only when report contained all five ratings and a non-empty note; third attempt rejected. All test writes rolled back.
- Incomplete report gate test passed; no attempt persisted.
- CI #392 passed (28 test files / 145 tests, typecheck, production build, migration-smoke); Preview commit `8d290a8` READY.
- Runtime QA remains **106 NOT RUN**. This index still requires Scratch execution evidence; it cannot be closed by static lesson-content checks.


## Owner request to finish Stage 3 — 2026-12-04

- Owner has now asked to continue through Stage 3 completion; Scratch Runtime QA is no longer deferred as a future preference.
- Current repository tree contains no `.sb3` executable project artifacts. The Library search also found lesson JSON/reference files but no `.sb3` project. The 106 runtime cases therefore remain **NOT RUN** until real executable projects are created or supplied and executed in Scratch.
- Check Understanding responses are now required and persisted in the isolated Stage 3 test table. One legacy completed Check row with no answers is allowed a controlled backfill.
- Latest Preview CI after the backfill guard is pending. The current app source still needs a Preview deployment and browser acceptance; do not run a manual Vercel build merely to update docs.
- Do not mark 100% until all 106 runtime cases have observed evidence and Student → Tutor → Parent Hub acceptance is verified against the current Preview.

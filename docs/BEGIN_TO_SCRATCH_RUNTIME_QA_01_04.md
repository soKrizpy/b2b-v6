# Begin to Scratch — Runtime QA Protocol (Topics 1–4)

**Date prepared:** 2026-12-03  
**Branch:** `preview`  
**Status:** Test protocol prepared; all runtime cases are **NOT RUN**. This document does not claim Scratch execution or student acceptance.

## Purpose and test boundary

Turn the editorial draft for Topics 1–4 into repeatable Scratch runtime checks. Run each case in the Scratch editor using the actual project assets intended for students. Record the Scratch project URL, browser/device, tester, date, observed result, and screenshot or short recording.

Do not publish these drafts to students or write them to primary Supabase based on this protocol alone. Do not alter topic IDs, quiz records/answer keys, release state, student records, the six Stage 3 test tables, Auth, MPIN, or Production.

## Shared test setup

- Use a separate Scratch project copy for each topic; preserve a clean baseline copy.
- Confirm the Scratch editor/runtime version and browser/device.
- Confirm all sprite, backdrop, costume, sound, and broadcast names used by the scripts match the real project assets.
- Start each case from a stopped project, then click Green Flag deliberately.
- For restart cases, click the red Stop button, then Green Flag again. Also test a second Green Flag click while a sequence is still running where specified.
- Record **Pass**, **Fail**, or **Blocked**. A case is not Pass without observed runtime behavior and evidence.

## Topic 1 — Kucing Berjalan

| ID | Scenario and procedure | Expected result / pass criteria | Status |
|---|---|---|---|
| T1-01 | Open the project with Cat at an arbitrary position. Click Green Flag. | Cat immediately resets to approximately x=-180, y=0, faces right, then moves in visible steps. | NOT RUN |
| T1-02 | Let the full repeat loop finish. Observe the final Cat position. | With 30 × 10 steps from x=-180, Cat finishes near x=120; it remains inside the Stage with the actual Cat costume/size. | NOT RUN |
| T1-03 | Stop and restart the project three times. | Each run starts from the same position and direction; no cumulative position drift. | NOT RUN |
| T1-04 | Change wait from 0.1 to 0.05 and then 0.2 seconds in a temporary copy. | Motion speed changes predictably without breaking the repeat loop or clipping the Cat. Restore the approved value after comparison. | NOT RUN |
| T1-05 | Inspect the full script in the editor. | Green Flag, go-to, direction, repeat, move, and wait blocks are connected in the intended nesting; no extra motion script conflicts. | NOT RUN |

**Watch-outs:** Cat costume width and scaling can affect apparent Stage-edge clearance. Confirm the real runtime result rather than relying only on the arithmetic endpoint.

## Topic 2 — Kartu Digital

| ID | Scenario and procedure | Expected result / pass criteria | Status |
|---|---|---|---|
| T2-01 | Click Green Flag with the selected backdrop and sprite. | The intended backdrop appears; sprite resets to its configured position and 70% size (or the approved project-specific value). | NOT RUN |
| T2-02 | Let the say block run for its full duration. | The complete message is visible, readable, and not obscured by the sprite or other artwork. | NOT RUN |
| T2-03 | Test the card at the smallest target viewport/device size. | Main message and character remain legible; no critical content is outside the visible Stage. | NOT RUN |
| T2-04 | Stop and restart; then change to a different theme/backdrop in a copy. | The card starts consistently and the chosen backdrop still matches the message and sprite placement. | NOT RUN |
| T2-05 | Review the sprite and Stage scripts. | Backdrop is assigned to Stage; position, size, and say are assigned to the intended sprite; no stale duplicate say script competes. | NOT RUN |

**Watch-outs:** Scratch speech bubbles can cover artwork. A card can technically run but still fail readability; tutor review must include the target device size.

## Topic 3 — Membuat Buku Cerita

| ID | Scenario and procedure | Expected result / pass criteria | Status |
|---|---|---|---|
| T3-01 | Click Green Flag from a project currently showing the second backdrop. | Stage returns to Taman (scene 1); the actor resets to its starting position and displays the opening dialogue. | NOT RUN |
| T3-02 | Let the opening say block finish. | ADEGAN_2 is broadcast only after the opening dialogue completes; Stage switches to Rumah and the actor displays the closing dialogue. | NOT RUN |
| T3-03 | Stop during the opening dialogue, then restart. | The story reliably starts from scene 1; no stale ADEGAN_2 event causes scene 2 to appear first. | NOT RUN |
| T3-04 | Click Green Flag again while the story is active. | The project returns to a coherent scene-1 start and does not leave overlapping or out-of-order dialogue. If Scratch permits overlapping scripts, document the observed behavior and revise restart handling. | NOT RUN |
| T3-05 | Temporarily rename ADEGAN_2 in only one receiving script. | The mismatch is detectable as a failed scene transition; restore the exact matching message name after the test. | NOT RUN |
| T3-06 | Inspect Stage and actor scripts together. | Initial backdrop, actor position, broadcast name, receiving scripts, and dialogue order agree; no unintended hide/show state persists across runs. | NOT RUN |

**Watch-outs:** Green Flag starts scripts on Stage and sprites concurrently. Confirm the initial backdrop and actor reset remain coherent on repeated starts, not just on the first clean run.

## Topic 4 — Mini Konser

| ID | Scenario and procedure | Expected result / pass criteria | Status |
|---|---|---|---|
| T4-01 | Click Green Flag with the sprite on a non-start costume/position. | Sprite resets to the intended initial costume and position before the performance sequence. | NOT RUN |
| T4-02 | Run the complete performance with the selected sound asset. | Sound is audible; the script waits for each `play sound until done` before advancing to the next costume/section. | NOT RUN |
| T4-03 | Listen for sound overlap and observe costume timing. | No unintended overlapping playback; costume changes are visibly synchronized with the sequence. | NOT RUN |
| T4-04 | Stop midway and restart. | The next run starts from the same costume and position and does not inherit a stale sequence. | NOT RUN |
| T4-05 | Test on the target student device at a comfortable volume. | Sound is audible without clipping or excessive volume; the performance remains understandable on the target device. | NOT RUN |
| T4-06 | Inspect the selected sprite's Sounds and Costumes tabs and the script labels. | All referenced assets exist on the correct sprite; names are exact; at least two usable costumes and the intended sound are present. | NOT RUN |

**Watch-outs:** The phrase “nama suara” in the editorial draft is a placeholder. Replace it with the exact sound asset name in the actual Scratch project before student use.

## Execution record

Copy this block once per run:

- Topic / case IDs:
- Scratch project URL:
- Scratch runtime/editor version:
- Browser and device:
- Tester and date:
- Result: Pass / Fail / Blocked
- Observed behavior:
- Evidence URL or filename:
- Defect / follow-up:
- Retest result:

## Exit criteria for Topics 1–4

- [ ] Every case T1-01 through T4-06 has a recorded result and evidence.
- [ ] All failed/blocked cases have a documented cause and corrective action.
- [ ] All asset placeholders are replaced by verified asset names.
- [ ] Each topic passes clean start, normal completion, and restart behavior.
- [ ] Tutor confirms the instructions are understandable for the intended age group and feasible within the lesson duration.
- [ ] Owner approves the revised content before any primary curriculum write.

## Current outcome

No Scratch runtime test has been executed by this protocol. Topics 1–4 remain **editorial drafts pending runtime QA**. Stage 3 remains **50%**. Next execution requires the real Scratch project(s) and a human tester to run the cases above; the connected browser inspection capability cannot click through the Scratch editor or operate its blocks.

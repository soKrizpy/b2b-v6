# Begin to Scratch — Runtime QA Topics 13–16

**Branch:** preview  
**Status:** test protocol only; every case is `NOT RUN`.  
**Prerequisite:** Scratch example projects do not yet exist. Do not mark any case PASS based on document review or assumed behavior.

## Execution rules

1. Run each case in the actual Scratch project for its topic.
2. Record browser/device, project URL, observed result, and evidence when executed.
3. Test normal flow, edge cases, and Green Flag restart.
4. A case passes only when the observable expected result is met. If the project does not yet exist, keep it `NOT RUN`.
5. These checks do not authorize publishing draft content to primary Supabase tables or changing release state.

## Topic 13 — Skor, Nyawa, dan Timer

| ID | Test | Expected result | Status |
|---|---|---|---|
| T13-01 | Start with Green Flag from a fresh project state. | Skor = 0, Nyawa = 3, Timer = 30, and GameAktif = 1 (or the documented equivalent) before active play. | NOT RUN |
| T13-02 | Touch the Target once, then remain in contact briefly. | Skor increases exactly once for that target contact; the Target moves/resets so the same contact is not counted repeatedly. | NOT RUN |
| T13-03 | Trigger one obstacle collision and keep the Player in contact. | Nyawa decreases exactly once for that collision; repeated frames of the same contact do not drain multiple lives. | NOT RUN |
| T13-04 | Trigger another collision after the Player has separated or the protection interval has ended. | A new collision can reduce Nyawa once; the protection/reset mechanism does not permanently disable collision detection. | NOT RUN |
| T13-05 | Let the countdown run without other events. | Timer decreases by one per second, never becomes negative, and stops at zero. | NOT RUN |
| T13-06 | Reach Nyawa = 0 before Timer reaches zero. | GAME_SELESAI is triggered once, GameAktif becomes 0, and a clear end-state message appears. | NOT RUN |
| T13-07 | Reach Timer = 0 while Nyawa remains above zero. | The same consistent end state is triggered; countdown and gameplay loops stop. | NOT RUN |
| T13-08 | After game over, wait and attempt movement/collision; then press Green Flag. | No score, life, timer, or movement changes occur after game over; Green Flag cleanly resets variables, positions, and active state. | NOT RUN |

## Topic 14 — Level dan Tingkat Kesulitan

| ID | Test | Expected result | Status |
|---|---|---|---|
| T14-01 | Start a new game. | Skor = 0, Level = 1, TargetLevel = 5, and Kecepatan is set to the documented playable starting value. | NOT RUN |
| T14-02 | Increase Skor to exactly 5. | Level increases from 1 to 2 exactly once; TargetLevel advances to 10. | NOT RUN |
| T14-03 | Keep Skor at or above 5 for several seconds without reaching the next threshold. | Level does not repeatedly increase while the same threshold remains satisfied. | NOT RUN |
| T14-04 | Increase Skor to exactly 10. | Level increases from 2 to 3 exactly once; TargetLevel advances to 15. | NOT RUN |
| T14-05 | Increase Skor to 15 and continue holding the score above the threshold. | Level increases once to 4 and the next threshold is prepared; no runaway level increments occur. | NOT RUN |
| T14-06 | Observe the Obstacle after each level-up broadcast. | The intended speed/difficulty change occurs once per level event and remains playable; unrelated sprites do not receive unintended repeated changes. | NOT RUN |
| T14-07 | Restart with Green Flag after reaching a higher level. | Level, TargetLevel, Kecepatan, score, and any level-specific backdrop/state return to their initial values. | NOT RUN |

## Topic 15 — Efek Suara dan Umpan Balik Game

| ID | Test | Expected result | Status |
|---|---|---|---|
| T15-01 | Inspect and play every sound event in the project. | Required sound assets exist on the intended sprites and are audible in the target browser/device. | NOT RUN |
| T15-02 | Trigger a successful Target interaction once. | Success sound and visual feedback occur in response to that event, not continuously before or after it. | NOT RUN |
| T15-03 | Trigger one obstacle collision and remain in contact. | Collision sound and feedback occur once per collision event, without rapid repeated playback from sustained contact. | NOT RUN |
| T15-04 | Trigger level-up or scene transition if implemented. | The correct transition sound/backdrop feedback occurs once after the corresponding event/broadcast. | NOT RUN |
| T15-05 | Trigger multiple events in quick succession. | Audio behavior remains understandable; sounds do not overlap uncontrollably or block essential game logic. | NOT RUN |
| T15-06 | Wait for visual effects to finish, then restart with Green Flag. | Graphic effects are cleared and sounds/state do not leak into the next run; any final sound is not unintentionally cut off or replayed. | NOT RUN |

## Topic 16 — Final Project

Because this is an open-ended project, validate the clarity and observability of the rubric rather than requiring every student to implement identical mechanics.

| ID | Test | Expected result | Status |
|---|---|---|---|
| T16-01 | Open the submitted project URL in a signed-out/clean browser context. | The project link opens and the game can be inspected without relying on the creator's editor session. | NOT RUN |
| T16-02 | Press Green Flag on the submitted project. | The game begins in a defined initial state; required sprites, backdrop, controls, and instructions are visible or discoverable. | NOT RUN |
| T16-03 | Exercise the documented player controls. | Controls behave consistently and match the student's submitted explanation. | NOT RUN |
| T16-04 | Trigger the main target/obstacle rule. | The central game mechanic produces the documented, observable result and does not repeatedly trigger from one sustained contact. | NOT RUN |
| T16-05 | Inspect the minimum status variables and any optional progression system. | Skor plus at least one additional status variable (Nyawa, Timer, or Level) has a clear purpose and is initialized correctly. | NOT RUN |
| T16-06 | Reach the designed win/loss/end condition. | The game presents a clear, reachable outcome; relevant gameplay loops stop or transition into a controlled end state. | NOT RUN |
| T16-07 | Restart after reaching the end state. | Green Flag resets positions, variables, effects, and scene state so the project is playable again from the beginning. | NOT RUN |
| T16-08 | Review the submission evidence and ask the student to explain the project and one fixed bug. | Evidence includes a working project link, rules, controls, and core-script screenshots; the rubric can assess understanding/debugging without forcing irrelevant features. | NOT RUN |

## Summary

- Topic 13: 8 cases — all NOT RUN.
- Topic 14: 7 cases — all NOT RUN.
- Topic 15: 6 cases — all NOT RUN.
- Topic 16: 8 cases — all NOT RUN.
- **This protocol: 29 cases, all NOT RUN.**
- Earlier protocols for Topics 1–12: 77 cases, all NOT RUN.
- **Combined Topics 1–16: 106 runtime QA cases, all NOT RUN.**

## Acceptance gate

Do not mark the curriculum runtime-verified until the corresponding Scratch projects exist and the cases have been executed with evidence. Editorial review, source code, generated lesson JSON, and database smoke tests are separate forms of verification and cannot substitute for Scratch runtime acceptance.

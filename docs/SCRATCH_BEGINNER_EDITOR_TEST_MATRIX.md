# Scratch Beginner — Scratch Editor Test Matrix

**Module:** Scratch Beginner (module 29)  
**Scope:** 16 published topics, 16 practical lesson deliverables  
**Status:** Static content review completed on 2026-12-20. Scratch Editor execution and child-testing are pending.  
**Rule:** Test each project in Scratch Editor. Record the project URL or SB3 filename, test date, tester, observed result, and any defect. Use a copy for debugging exercises; never alter a student's original work.

## Test cases

| Topic | Project / test | Expected result | Status |
|---|---|---|---|
| 1 | Two sprites each run their own green-flag script and say a short greeting. | Both greetings appear; each bubble disappears after its own 2-second duration. No sequencing dependency. | [ ] Editor test pending |
| 2 | Move a sprite through four distinct x/y coordinates, then return to (0,0). | All four positions are visible and remain within x -200..200 and y -150..150; restart returns to center. | [ ] Editor test pending |
| 3 | Use separate green-flag and sprite-click scripts; optionally test the Space-key practice script. | Each event starts only its own script; blocks are not joined under the wrong event hat. | [ ] Editor test pending |
| 4 | Stage changes from Rumah to Hutan while Cat changes from Tenang to Terkejut. | Stage backdrop and sprite costume change independently; a restart restores the same initial backdrop and costume. | [ ] Editor test pending |
| 5 | Repeat a four-costume animation with a short sound and 0.5-second wait. | Sound plays on every repetition; the animation completes four iterations and stops without using forever. | [ ] Editor test pending |
| 6 | Move Cat into and out of Ball while an if/else loop checks touching. | “Berhasil!” appears while touching; “Coba lagi!” appears when not touching; feedback remains readable and does not flicker. | [ ] Editor test pending |
| 7 | Collect a Star using the Skor variable. | Skor resets to 0; one contact adds exactly 1; holding contact does not repeatedly add points; Star relocates after separation. | [ ] Editor test pending |
| 8 | Test the comparison threshold at Skor 4, 5, and 6; Star relocates to random x/y. | Scores 4 and 5 show the lower-score message; 6 shows “Hebat!”; all random positions remain within the Stage bounds. | [ ] Editor test pending |
| 9 | Cat broadcasts Mulai and waits; Ball receives Mulai and speaks. | Ball completes its dialogue before Cat continues; sender and receiver use the exact same message name. | [ ] Editor test pending |
| 10 | Create ten falling clones from a hidden source sprite. | Ten clones appear, fall, and delete themselves; the original source stays hidden and does not fall. | [ ] Editor test pending |
| 11 | Reproduce a safe bug on a copy of a prior project, repair one cause, and retest. | The bug can be reproduced before the fix and no longer appears after the fix; notes include steps, expected/actual result, change, and retest. | [ ] Editor test pending |
| 12 | Produce a one-page game design document. | It contains one measurable goal, controls, one challenge, scoring, win/loss conditions, and a simple flowchart; another person can understand it without oral explanation. | [ ] Artifact review pending |
| 13 | Test timer expiry, lives depletion, negative lives, and restart. | Game Over occurs once when Waktu = 0 or Nyawa is 0/negative. If Nyawa reaches 0 or less first, Waktu stops decreasing after the current wait/recheck. Green flag resets Waktu=30, Nyawa=3, Berakhir=0 before the Mulai broadcast starts gameplay scripts. | [ ] Editor test pending |
| 14 | Test Level reset and threshold with Skor 4 then 5. | Green flag resets Skor=0 and Level=1 before MulaiLevel; 4 does not advance; 5 advances to Level 2 once; Star uses its Level 2 behavior. | [ ] Editor test pending |
| 15 | Run start, win, and loss scenarios with a new tester who receives no help. | At least two findings are recorded; one primary fix is made and retested with the same scenario. | [ ] Playtest pending |
| 16 | Build a final interactive game or story using at least four chosen concepts. | Starts on green flag; has at least two sprites, one variable, one condition, one extra trigger/communication, clear initial instructions, and two testable responses/endings. | [ ] Editor test pending |

## Recording template

For each test, record:

- Topic number and title:
- Scratch project URL or SB3 filename:
- Test date and tester:
- Steps performed:
- Expected result:
- Actual result:
- Pass / Fail:
- Defect and reproduction steps (if failed):
- Retest result after correction:

## Exit criteria

- All 16 test cases have an observed result recorded.
- Any failed case has a reproducible defect, a correction, and a successful retest.
- Topic 13 specifically passes both terminal paths (timer expiry and lives depletion), including a negative Nyawa test on a project copy.
- Topic 14 passes the 4-versus-5 threshold and restart checks.
- Child-testing is recorded separately from editor execution; do not mark a topic fully validated based only on static review.

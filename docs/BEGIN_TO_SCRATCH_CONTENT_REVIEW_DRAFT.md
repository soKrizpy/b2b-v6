# Begin to Scratch — Content Quality Review Draft

**Status:** Editorial draft only — not applied to Supabase  
**Date:** 2026-12-03  
**Scope:** Existing published module 11, 16 topics. Preserve topic IDs, order, `engine_topic_id`, Quiz questions, answer keys, and release state.

## 1. Read-only audit findings

The live curriculum was inspected using SELECT-only queries. No rows were inserted, updated, or deleted.

- 16 published topics are present in module 11.
- All 16 have a `learningPath` array and a legacy `challenge` field.
- The first ten topics contain duplicated legacy and newer learning-path structures, including generic instructional paragraphs repeated across topics.
- Topics 11–16 use a more structured 12-node path and have topic-specific examples, but still need a pedagogical consistency and block-syntax review.
- The formal Quiz remains separate from the lesson content and must not be rewritten as part of this editorial pass.

## 2. Topic identity and editorial focus

| # | Existing topic | Required learning outcome / content focus |
|---|---|---|
| 1 | Kucing Berjalan | Sprite, Stage, x/y coordinates, Green Flag, Motion; animate a cat from a defined start position |
| 2 | Kartu Digital | Backdrop, sprite placement, Looks, say/message; compose a readable greeting card |
| 3 | Membuat Buku Cerita | Multiple scenes, dialogue, backdrop changes, character sequencing; build a short interactive story |
| 4 | Mini Konser | Sounds, event timing, costume changes, sequencing; create a short coordinated performance |
| 5 | Butterfly | Costumes, glide/motion, turns, repeat; animate a butterfly with a clear flight path |
| 6 | Star Shower | Clones or repeated star creation, random position, timing; create a controlled star shower |
| 7 | Animasi Intro | Start screen, title, event/broadcast flow, transition; build a reusable game intro |
| 8 | Membuat Labirin | Keyboard input, wall collision, sensing, finish condition; navigate a maze without passing through walls |
| 9 | Tebak Gambar | Ask/answer interaction, variables or conditionals, feedback; build a picture guessing game |
| 10 | Catch the Apple | Keyboard control, falling objects, collision, score; catch apples and count successful catches |
| 11 | Broadcast: Mengatur Pergantian Adegan | Broadcast / when I receive, scene ownership, message naming; coordinate scene transitions |
| 12 | Game Hindari Rintangan: Kontrol dan Tabrakan | Keyboard controls, obstacle motion, touching detection, safe restart; implement a fair dodge game |
| 13 | Skor, Nyawa, dan Timer: Mengelola Status Game | Variables, initial values, score/lives/time, end conditions; prevent repeated collision deductions |
| 14 | Level dan Tingkat Kesulitan: Membuat Progres Game | Level variable, threshold condition, broadcast; increase difficulty exactly once at a defined threshold |
| 15 | Efek Suara dan Umpan Balik Game | Sound and visual feedback tied to events; prevent overlapping/repeated sound triggers |
| 16 | Final Project: Game Scratch dengan Aturan Lengkap | Integrate controls, obstacles, variables, level or difficulty, feedback, win/lose states, and testing |

## 3. Required lesson structure

Every topic must use the same six workspace stages, but its examples and practice must be specific to that topic:

1. **Brief:** a child-friendly mission, concrete outcome, and success criteria.
2. **Materials:** explain only the concepts and Scratch blocks actually needed. Include a short glossary and a concrete block sequence with correct Scratch block names.
3. **Practice:** small guided steps, each with an observable expected result. Avoid vague directions such as “add suitable logic.”
4. **Check:** ungraded reflection or prediction. It is not the formal Quiz and must not expose answer keys.
5. **Challenge:** one distinct optional extension, clearly marked optional and not duplicated from another content source.
6. **Submission:** one required project artifact, acceptance checklist, and evidence instructions (Scratch share URL plus a short explanation).

## 4. Authoring rules

- Write in clear Bahasa Indonesia suitable for learners around ages 6–16; explain unfamiliar English block names in Indonesian.
- Use exact Scratch block labels, e.g. `when green flag clicked`, `move (10) steps`, `repeat (10)`, `if <>`, `broadcast [message]`. If localized labels are shown, include the canonical English label in parentheses.
- Every code example must be executable as a coherent sequence when assembled in Scratch. Define required sprite, backdrop, variable, message, or sound names before using them.
- Explain what the learner should see after running the script; do not merely list blocks.
- Each practice step must state an action and a visible expected result.
- Debugging advice must be relevant to the topic's likely failure modes.
- Use one primary project brief per topic. Do not put the same project in both Challenge and Submission as duplicate tasks.
- Keep Challenge optional; Submission is mandatory and is the evidence assessed by the tutor.
- Do not place formal Quiz instructions inside lesson content. Quiz unlocks only after project submission and a submitted tutor report; two attempts remain immutable and Parent Hub uses the best score.
- Preserve answer keys only in the formal Quiz data and server-side handling. Never put answers in student-facing lesson payloads.
- No curriculum rewrite is committed to live Supabase in this draft.

## 5. Review gates before any content write

For each topic, an editor must verify:
- [ ] Mission matches the topic title and the actual project.
- [ ] Concepts are introduced before they are used.
- [ ] All Scratch block names and code sequences are valid.
- [ ] Practice is incremental and produces observable results.
- [ ] Check is formative, not a disguised scored Quiz.
- [ ] Challenge is optional and unique.
- [ ] Submission is clear, assessable, and not duplicated.
- [ ] Age-appropriate language, spelling, and formatting.
- [ ] No answer key, hidden assessment payload, or unrelated metadata leaks into student content.

Only after the 16-topic draft is reviewed should a separate, explicit approval be requested for writing the revised content to the existing primary curriculum rows. Do not create a new Supabase project, replace tables, or alter the six isolated Stage 3 test tables as part of content authoring.

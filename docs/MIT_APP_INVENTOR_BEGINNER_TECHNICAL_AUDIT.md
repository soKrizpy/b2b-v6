# MIT App Inventor Beginner — Technical Audit Log

**Branch:** `preview`  
**Scope:** Static technical audit of curriculum documentation, one batch at a time.  
**Important:** A document audit is not an execution test. Do not mark any project runtime-verified until it has been built in MIT App Inventor, run in AI2 Companion, and tested on a physical Android device.

## Batch 1 — Topics 1–4

**Audit result:** Static review passed after one corrective documentation change in Topic 4. Runtime verification remains pending.

### Structure and assessment checks
- 4/4 topic sections present.
- 12/12 learning nodes in each topic (48/48 total).
- 4/4 four-field Project Briefs.
- 4/4 main products and 4/4 Bonus Missions.
- 4/4 A/B checks and 4/4 Reflections.
- 20/20 formal Quiz questions, five per topic, four options each, with explanations.
- Marked correct options match each topic's declared answer key.
- Batch answer-key distribution remains A=5, B=5, C=5, D=5.

### Technical review by topic

| Topic | Product | Static review |
|---|---|---|
| 1 | Peta Area Kerja Interaktif | Designer/Blocks terminology, Label/Button properties, Click events, and four independent event handlers are consistent. |
| 2 | Aplikasi Salam Ceria | Button.Click → set Label.Text is a valid beginner interaction pattern. |
| 3 | Kartu Profil Digital | TextBox.Text getters and Text join composition are valid. Empty fields can produce an incomplete sentence; this is documented as a test/discussion case, not a runtime defect. |
| 4 | Kalkulator Empat Operasi | Found and corrected an input-validation gap. The initial draft did not handle blank TextBox values before arithmetic and described NumbersOnly too vaguely. |

### Correction applied — Topic 4
1. Set both TextBox components' `NumbersOnly=true`. MIT documentation says this restricts keyboard input, accepts decimal points and an optional leading minus sign, but applies only to keyboard input; the Text property can still be set programmatically. Therefore it is not a substitute for validation.
2. Added a guard for either input being empty before each operation; display a helpful message and do not calculate.
3. Made numeric coercion explicit in the reference blocks using `0 + TextBox.Text`.
4. Kept the division-by-zero check before the division operation.
5. Added test cases for blank input, decimal values, and negative values; updated the Project Brief accordingly.

### Authoritative references checked
- MIT App Inventor TextBox documentation: https://ai2.appinventor.mit.edu/reference/components/userinterface.html#TextBox
  - TextBox.Text holds the entered text.
  - NumbersOnly limits keyboard input; it does not prevent programmatic assignment to Text.
  - NumbersOnly supports decimal points and an optional leading minus sign.
- MIT App Inventor Button documentation: https://ai2.appinventor.mit.edu/reference/components/userinterface.html#Button
  - Button.Click is raised when the user taps and releases the Button.
- MIT App Inventor Text Blocks: https://appinventor.mit.edu/explore/content/text-blocks.html
  - join appends text fragments in order.

### Runtime tests still required
- Create each of the four projects in the current MIT App Inventor editor.
- Verify exact component/property names and construct the reference Blocks.
- Run all four products through AI2 Companion on Android.
- For Calculator, test 8+2, 8−2, 8×2, 8÷2, 8÷0, either input blank, decimals, and negative numbers.
- Build APKs and install/run them on supported Android devices.
- Record editor version, Android version/device, observed results, and any fixes.

### Scope boundary
This pass changed curriculum documentation only. No database/Supabase rows, module IDs, student enrollment/assignment/progress, assessment runtime, Auth/MPIN, Vercel configuration, deployment, or Production data was changed. Playwright is not applicable to this documentation-only audit pass.

## Batch 2 — Topics 5–8

**Audit result:** Static technical review passed after clarifying the quiz state model, guessing-game validation, and list/audio behavior. Runtime verification remains pending.

### Structure and assessment checks
- 4/4 topic sections; 48/48 learning nodes (12 per topic).
- 4/4 four-field Project Briefs, main products, Bonus Missions, A/B checks, and three-prompt Reflections.
- 20/20 formal Quiz questions with explanations; marked correct options match declared keys.
- Batch answer-key distribution: A=5, B=5, C=5, D=5.

### Technical review and corrections
1. **Topic 5 — Kuis Pilihan Ganda:** The first draft referred to the active question and correct answer without defining state. Added global nomorSoal and jawabanBenar, a TampilkanSoal procedure, three concrete sample questions, explicit answer-key updates per question, and final-state behavior that disables controls.
2. **Topic 6 — Game Tebak Angka:** Clarified numeric input conversion using 0 + TextBox_Tebakan.Text; added empty-input validation, range validation (1–10), whole-number validation using round, and reset of the stored guess on Main Lagi. MIT documentation confirms random integer bounds are inclusive and round returns the nearest integer.
3. **Topic 7 — Daftar Kegiatan:** Static review confirms the list is held in a global List, additions use add items to list, and ListView.Elements is refreshed after mutations. Added an explicit note that the current product is in-memory only and does not persist after the app closes.
4. **Topic 8 — Studio Suara:** Confirmed Sound is intended for short effects, Player for longer audio, Source points to uploaded media assets, and Sound.Play/Stop are documented methods. Removed misleading wording suggesting a special permission is needed just to play audio.

### Authoritative references checked
- MIT App Inventor Math Blocks: https://appinventor.mit.edu/explore/ai2/support/blocks/math.html — random integer is inclusive; round returns the nearest integer.
- MIT App Inventor List Blocks: https://appinventor.mit.edu/explore/ai2/support/blocks/lists.html — create empty list and add items to list behavior.
- MIT App Inventor ListView: https://ai2.appinventor.mit.edu/reference/components/userinterface.html#ListView — Elements is the list of choices displayed by ListView.
- MIT App Inventor Media: https://ai2.appinventor.mit.edu/reference/components/media.html — Sound is best for short effects; Player is more efficient for longer audio; Sound exposes Play and Stop.
- MIT App Inventor assets: https://www.appinventor.mit.edu/explore/content/accessing-images-and-sounds — uploaded Media assets are packaged with the application.

### Runtime tests still required
- Create and run the quiz, guess game, list app, and sound board in the current MIT App Inventor editor and AI2 Companion.
- Quiz: check each answer key for all three questions, next-question state, and final disabled state.
- Guess game: check empty input, 0, 11, negative, decimal, each comparison result, and Main Lagi randomization.
- List: add multiple items, confirm previous items remain, empty-input guard, clear all, then add again.
- Sound: confirm each uploaded file plays from the matching button on target Android devices; test Stop bonus separately.
- Build APK and install/run on supported Android devices; record device, Android version, editor version, and actual outcomes.

### Scope boundary
Documentation-only changes. No database/Supabase rows, module IDs, enrollment/assignment/progress, assessment runtime, Auth/MPIN, deployment, or Production changes. Playwright is not applicable to this documentation-only audit pass.

## Batch 3 — Topics 9–12

**Audit result:** Static technical review passed after tightening sprite coordinate bounds and documenting AI2 Companion TinyDB behavior. Runtime verification remains pending.

### Structure and assessment checks
- 4/4 topic sections; 48/48 learning nodes (12 per topic).
- 4/4 four-field Project Briefs, products, Bonus Missions, A/B checks, and three-prompt Reflections.
- 20/20 formal Quiz questions with explanations; marked correct options match declared keys.
- Batch answer-key distribution: A=5, B=5, C=5, D=5.

### Technical review and corrections
1. **Topic 9 — Buku Gambar Digital:** Confirmed Canvas.Dragged argument order and DrawLine mapping: prevX/prevY to currentX/currentY. PaintColor, LineWidth, and Clear are valid Canvas properties/methods. No structural change needed.
2. **Topic 10 — Kamera dan Album Fotoku:** Confirmed Camera.TakePicture raises AfterPicture(image), where image is the file path usable by Image.Picture. ListView.Elements and AfterPicking/Selection are used consistently. The session-only list limitation is clearly stated; camera permission/device compatibility remains a device test.
3. **Topic 11 — Catatan Pintarku:** Confirmed TinyDB StoreValue(tag,value) and GetValue(tag,valueIfTagNotThere), including persistent local storage. Added a warning that projects tested through AI2 Companion can share the Companion TinyDB store, so stale data may appear across projects during development.
4. **Topic 12 — Game Tangkap Bintang:** Made sprite coordinate behavior deterministic by setting OriginX/OriginY to 0. Added explicit player X bounds, star random-X bounds that account for sprite width, and a defined Clock interval/fall step. This prevents sprites from being partly outside the Canvas and removes the previously undefined fall-step variable.

### Authoritative references checked
- MIT App Inventor PaintPot tutorial: https://appinventor.mit.edu/explore/content/paintpot-part-1 — Dragged uses previous/current coordinates; DrawLine maps prevX/prevY to x1/y1 and currentX/currentY to x2/y2.
- MIT App Inventor Camera: https://appinventor.mit.edu/explore/content/media — AfterPicture supplies the image file path, which can be used as Image.Picture.
- MIT App Inventor Drawing and Animation: https://punya.appinventor.mit.edu/reference/components/animation.html — Canvas coordinates, DrawLine, ImageSprite origin, X/Y, and CollidedWith behavior.
- MIT App Inventor TinyDB: https://code2.appinventor.mit.edu/reference/components/storage.html — StoreValue/GetValue, persistent local data, and AI Companion shared TinyDB caveat.

### Runtime tests still required
- Drawing: test drag lines, all three colors, clear, and line-width bonus on Android.
- Camera album: allow camera permission, take at least three photos, select earlier items, and verify behavior after app restart.
- TinyDB: save, close, reopen, read, missing-tag default, overwrite, and test carefully in Companion where projects can share data.
- Catch Star: test sprite bounds on different screen sizes, movement timing, collision count, missed-star reset, and score-5 bonus.
- Build APK and install/run on supported Android devices; record device, Android version, editor version, and actual outcomes.

### Scope boundary
Documentation-only changes. No database/Supabase rows, module IDs, enrollment/assignment/progress, assessment runtime, Auth/MPIN, deployment, or Production changes. Playwright is not applicable to this documentation-only audit pass.

## Batch 4 — Topics 13–16

**Audit result:** Static technical review passed after clarifying game movement, timer state, collision handling, and final quiz flow. Runtime verification remains pending.

### Structure and assessment checks
- 4/4 topic sections; 48/48 learning nodes (12 per topic).
- 4/4 four-field Project Briefs, main products, Bonus Missions, A/B checks, and three-prompt Reflections.
- 20/20 formal Quiz questions with explanations; marked correct options match declared keys.
- Batch answer-key distribution: A=5, B=5, C=5, D=5.

### Technical review and corrections
1. **Topic 13 — Game Hindari Rintangan:** Set both sprites' OriginX/OriginY to 0 so X/Y coordinates use the top-left origin; defined initial positions, 20-pixel button movement, player bounds, 100 ms Clock interval, 5-pixel fall step, and random obstacle bounds. Game Over now disables the Clock and direction buttons.
2. **Topic 14 — Game Kejar Skor Tertinggi:** Added missing left/right controls to the component list and defined two distinct timers: 100 ms for falling-object movement and 1000 ms for countdown seconds. Added initial sprite positions, bounds-aware random reset, lives/score/time updates, and a guarded AkhiriGame procedure that stops both clocks and controls once.
3. **Topic 15 — Game Petualangan Labirin:** Added the missing selesai state, explicit direction-button names and 5-pixel movement, OriginX/OriginY setup, and a real image asset for wall ImageSprites (ImageSprite does not use Canvas PaintColor as its picture). Collision handling restores the prior position on walls and disables controls on reaching the goal. The optional moving-wall bonus now calls for a Clock component.
4. **Topic 16 — Proyek Akhir:** Added jawabanBenar to the quiz state, exact answer-key assignments for all three example questions, score-label updates, answer-button lockout, Button_Lanjut visibility rules, result-page transition, and Main Lagi return to the opening page. Confirmed the documented Build menu choice is Android App (.apk).

### Authoritative references checked
- MIT App Inventor Drawing and Animation: https://punya.appinventor.mit.edu/reference/components/animation.html — ImageSprite origin, X/Y, dimensions, collision events, and Canvas coordinates.
- MIT App Inventor animation teaching module: https://appinventor.mit.edu/explore/teach/module-2-2/animation.html — Clock.TimerInterval is in milliseconds and Timer events support repeated sprite movement/game countdowns.
- MIT App Inventor Build APK guide: https://appinventor.mit.edu/explore/ai2/build — Build → Android App (.apk), download, transfer to Android, and install.

### Runtime tests still required
- Topic 13: both movement buttons, bounds, obstacle reset, collision, Game Over, and disabled controls.
- Topic 14: score on catch, one life lost per missed star, countdown accuracy, both Game Over conditions, and exactly-once AkhiriGame behavior.
- Topic 15: all four movement directions, wall collision rollback, reachable goal, and controls disabled after winning.
- Topic 16: opening/quiz/result visibility, all answer keys, correct and incorrect answers, duplicate-answer prevention, score, next question, Main Lagi, and student-selected project.
- Build APK, transfer/install/run on supported Android devices, and record device/Android/editor versions and actual results. Do not claim universal compatibility.

### Scope boundary
Documentation-only changes. No database/Supabase rows, module IDs, enrollment/assignment/progress, assessment runtime, Auth/MPIN, deployment, or Production changes. Playwright is not applicable to this documentation-only audit pass.

## Final Boss — 20 soal integratif

**Audit result:** Static content and key audit passed.

- 20/20 questions present; 4/4 options per question; 20/20 explanations.
- Correct-answer markers match the answer table for all 20 questions.
- Answer-key distribution: A=5, B=5, C=5, D=5.
- Coverage includes Designer/Blocks, events, TextBox input, arithmetic, if/else, variables/random, Lists/ListView, Sound, Canvas, Camera, TinyDB, Clock, ImageSprite collision, APK build/install safety, and independent project readiness.
- This remains a static editorial review. The Final Boss has not been imported into runtime or tested with students.

## Overall static-audit status

- Batch 1 Topics 1–4: passed after calculator input-validation correction.
- Batch 2 Topics 5–8: passed after quiz-state, guessing-game validation, ListView, and audio clarifications.
- Batch 3 Topics 9–12: passed after Canvas/camera/TinyDB/sprite-bound clarifications.
- Batch 4 Topics 13–16: passed after game timer/collision/maze/final-quiz clarifications.
- Final Boss: 20 questions, 80 options, 20 explanations, answer table matches all marked keys.
- Aggregate structure: 16 topics; 192 learning nodes; 16 briefs/products/bonus/Cek/Refleksi; 80 Quiz Formal questions with 80 explanations and balanced keys 20/20/20/20; Final Boss 20 questions with balanced keys 5/5/5/5.
- **Still not runtime verified:** all projects must be assembled and run in MIT App Inventor/AI2 Companion, then tested as APKs on target Android devices. Tutor/learner review remains pending. No website/database/runtime activation is authorized by this audit.


## 2026-12-25 — Internal Bits2Bytes runtime-readiness audit (pre-import baseline; superseded)

**Scope:** Read-only inspection of the existing Preview Admin page, application source, and the connected Supabase module/topic catalog. No database writes or student-data changes.

### Findings
- The existing Admin → Materi & Proyek page reads module rows and then reads each module's non-archived topics. The current query was restricted to module IDs 29 and 32 plus titles beginning with Scratch Advance, so a future MIT App Inventor module could not appear even if its row existed.
- Preview application code now includes the title prefix `MIT App Inventor%` in that Admin read query. This is an application-side query change only; it does not create a module or topic.
- This was a pre-import catalog snapshot. At that time, four module rows were returned and no App Inventor module existed. This finding was superseded by the separately owner-authorized import recorded below (module 36, topics 248–263).
- The existing Admin TopicEditor edits topic title, description, and the four Project Brief fields. It does not provide editing controls for the 12-node `lesson_content.learningPath`, formal Quiz questions, Cek Pemahaman, Reflection prompts, or Final Boss content. Its existing save API writes to Supabase; expanding those writes is outside the currently approved read-only database boundary.
- Student Lesson Engine already consumes a topic's `lesson_content` through `getReleasedTopicWorkspace` and the existing workflow stages. Student access is derived from explicit module enrollment and topic release; no auto-enrollment or new lesson engine is needed.

### Current gate
- **Admin query support:** application-side filter updated on Preview; it will include a module only when a matching database row exists.
- **Runtime module/data:** the owner-authorized import is now complete: module 36 exists inactive, with 16 draft topics. No student access is granted. Do not create additional rows or change the imported records without separate operation-specific authorization.
- **Full curriculum editing in Admin:** write editing for learning nodes/assessments is not authorized. The current App Inventor Admin panel is read-only and links to a complete content preview; save/delete controls are hidden for App Inventor. Any future write path requires separate authorization because it mutates Supabase data.
- **Student runtime:** module 36 remains inactive and topics 248–263 remain draft. Student access is blocked until publication/release and explicit enrollment are separately authorized and completed.
- No enrollment, assignment, progress, Quiz/Final Boss runtime, Auth/MPIN, schema, SQL, database rows, deployment, or Production settings were changed.


## 2026-12-25 — Lesson Engine formative-check compatibility

**Scope:** Application-source compatibility only; no Supabase/database mutation.

### Finding
- The existing Student Lesson Workspace previously selected its formative A/B question solely by `topic.order_index` from the static Scratch Beginner question list.
- The student-content sanitizer did not expose a module-authored formative check.
- Without a module-specific content path, a future App Inventor topic could show an unrelated Scratch question even if its own A/B question had been authored.

### Preview source change
- Added support for `lesson_content.formativeCheck` with question, exactly two ordered A/B options, `correctOption`, `correctFeedback`, and `incorrectFeedback`.
- Student sanitizer now exposes only those allowlisted formative-check fields; formal Quiz answer keys remain excluded from student lesson content and continue through the server-authoritative Quiz path.
- Lesson Workspace prefers the topic-authored formative check.
- The legacy index-based Scratch question list is now explicitly used only for Scratch Beginner module 29. Other modules without a valid authored check show the existing not-available state instead of inheriting Scratch questions.
- Added unit coverage for authored-check precedence, invalid/missing non-Scratch checks, and safe sanitizer output.

### Verification status
- Source change and tests are committed on Preview.
- Test execution, typecheck, production build, CI, and authenticated browser E2E have not yet been verified for the final commit.
- At the time of this formative-check compatibility change, runtime rows had not yet been imported. The later owner-authorized import is documented below; module remains inactive/draft.


## 2026-12-25 — Owner-authorized MIT App Inventor Beginner data import

**Scope:** One module row, 16 topic rows with authored lesson_content, 80 formal Quiz items, and one 20-question Final Boss assessment. No schema changes, enrollment, student assignments/releases, progress changes, Scratch edits, MPIN/Auth work, deployment, or merge.

### Import result
- Module: **36 — MIT App Inventor Beginner — 16 Topik**; level=beginner; is_active=false.
- Topics: **248–263**, 16/16 rows; all status=draft, published_at=null.
- Learning nodes: **192/192**.
- Project Briefs: **16/16**, each with title, description, instructions, and referenceUrl.
- A/B formative checks: **16/16**; bonus missions: **16/16**.
- Formal Quiz: **80/80**, with explanations; answer keys A/B/C/D = **20/20/20/20**.
- Final Boss assessment: **ID 7**, 20/20 questions; keys A/B/C/D = **5/5/5/5**.
- Final Boss explanations were not a required curriculum deliverable under the owner clarification dated 2026-12-25. Twenty draft explanations happen to be preserved in Topic 16 lesson_content.finalBossExplanations, but the existing Final Boss runtime does not load or display them; this is not a blocker. Formal Quiz explanations remain required and are stored with all 80 questions.
- Verification query confirmed 16 unique database-generated engine_topic_id values, 0 student_modules rows, and 0 enrollments rows for module 36.

### Remaining gates
- The Admin query and read-only App Inventor editor/preview changes are present in Preview source. The currently served Preview deployment is still older and shows only Scratch modules; a deployment of the newer source has not yet succeeded.
- App Inventor Admin topic details are read-only and include a link to the complete Staff Topic Preview. The preview now displays authored learning nodes, A/B formative check, post-check reflection prompts, optional bonus, formal Quiz questions/explanations (keys restricted to Admin), review summary, and Project Brief. No content-save/delete action is exposed for App Inventor.
- Topics remain draft and module inactive. Runtime validation and owner-directed publication/release are still required. No automatic student access is enabled.
- MIT App Inventor editor assembly, AI2 Companion, physical Android, APK build/install, and tutor/learner review: **Belum diuji**.



## Authoritative runtime activation update — 2026-12-27

This section supersedes earlier status snapshots in this file that described modules 36 and 38–40 as inactive/draft or described Python topic imports as outstanding.

| Module ID | Curriculum | Active | Topics | Published | Final Boss assessment |
|---:|---|---:|---:|---:|---:|
| 33 | Python Beginner | yes | 16 | 16 | Existing |
| 34 | Scratch Advance | yes | 16 | 16 | Existing |
| 36 | MIT App Inventor Beginner | yes | 16 | 16 | ID 7 — 20 questions |
| 37 | MIT App Inventor Intermediate | yes | 16 | 16 | ID 8 — 20 questions |
| 38 | MIT App Inventor Advance | yes | 16 | 16 | ID 9 — 20 questions |
| 39 | Python Intermediate | yes | 16 | 16 | ID 10 — 20 questions |
| 40 | Python Advance | yes | 16 | 16 | ID 11 — 20 questions |

Verified for modules 36, 38, 39, and 40: 16/16 topics each; 12 learning nodes/topic; five formal Quiz questions/topic; valid two-option A/B formative checks with feedback; four-field Project Briefs; Bonus Mission arrays; and review summaries. Formal Quiz keys are A/B/C/D = 20/20/20/20 per module. Final Boss keys are A/B/C/D = 5/5/5/5 per assessment. Python modules 39 and 40 now contain all 16 topics each and their Final Boss assessment records.

**Validation caveats remain explicit:** MIT App Inventor Editor/AI2 Companion/physical Android/APK execution has not been completed; these curricula are activated for a supervised pilot, not represented as device-runtime validated. Python Intermediate has 128/128 code blocks and selected project/runtime cases verified on Python 3.13.5; the owner reports Python 3.12.7 syntax compilation succeeded, but a full Python 3.12 runtime suite is not claimed. Python Advance structural/assessment checks are complete, while full syntax/runtime code QA remains open. Do not hide these caveats or automatically make the outstanding Python 3.12 local runtime check a deployment blocker without a real compatibility failure or a policy requirement.

No student enrollment/assignment/schedule rows were created or changed in this activation pass. Student access remains subject to the existing assignment and release gates. Admin → Materi & Proyek source already includes Python-prefixed modules and MIT App Inventor modules; this is source-level visibility only until the automatically queued Preview deployment is READY and tested with an authenticated Admin session. No merge to main or manual/production deployment was performed. Git integration automatically queued a Preview deployment for the updated preview commit; it is not yet READY.

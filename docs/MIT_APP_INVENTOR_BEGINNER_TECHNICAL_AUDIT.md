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

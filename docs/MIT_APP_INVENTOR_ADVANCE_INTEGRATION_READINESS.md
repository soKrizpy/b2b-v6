# MIT App Inventor Advance — Integration Readiness

**Editorial status:** Complete — 16 topics and all assessments authored.  
**Application source audit:** Existing Lesson Engine paths are compatible at the content-contract level.  
**Runtime module status:** No Advance module/topic/assessment IDs are assigned or verified.  
**Activation/publication:** Not authorized in this task; no student access is released.

## 1. Existing application paths inspected

| Path | Existing behavior | Advance readiness |
|---|---|---|
| `src/app/admin/lessons/page.tsx` | Queries module titles beginning `MIT App Inventor`; renders App Inventor modules read-only | Module appears when a real module row exists |
| `src/app/admin/lessons/[topicId]/preview/page.tsx` | Loads a topic's lesson_content and passes it to StaffTopicPreview | Supports read-only content preview |
| `src/components/lesson-engine/staff-topic-preview.tsx` | Renders project, learningPath, formativeCheck, Reflection prompts, challenge, quiz, review | Compatible with the content contract below |
| `src/app/student/lessons/[topicId]/page.tsx` + `workspace.tsx` | Loads a released topic and renders the shared Lesson Workspace | Module-driven once active, assigned, and topic published |
| `src/lib/lesson-engine/check-questions.ts` | Parses authored A/B check; Scratch legacy fallback is limited to Scratch Beginner | Advance must provide a valid authored object |
| `src/lib/lesson-engine/quiz.ts` | Server-authoritative Formal Quiz scoring and explanation feedback | Five questions/topic, four options, answer_index 0–3, explanation |
| `src/lib/lesson-engine/final-boss.ts` + `src/app/api/student/lessons/final-boss/attempts/route.ts` | Reads 20 assessment questions and scores against `correct_option` | 20 questions, four option columns, A/B/C/D key |
| `src/app/admin/lessons/topic-editor.tsx` | MIT App Inventor module editor is read-only | Admin Preview, not direct content editing |

## 2. Required lesson_content shape

Each topic must be converted from the authored Markdown into the existing JSON contract. Do not add new schema or renderer fields.

### Project Brief
```json
{
  "project": {
    "title": "Judul proyek",
    "description": "Tujuan dan hasil proyek",
    "instructions": "Instruksi praktik dan hasil yang diharapkan",
    "referenceUrl": "https://... atau string kosong"
  }
}
```

### Learning Path
Exactly 12 objects in the authored order. Suggested mapping:
1. Misi Proyek — `type: "lesson"`
2. Kenali Konsep — `type: "lesson"`
3. Kenali Komponen — `type: "lesson"`
4. Rancang Tampilan — `type: "lesson"`
5. Lihat Contoh Blocks — `type: "lesson"` (use `code` only for a real block arrangement)
6. Praktik 1 — `type: "practice"`
7. Praktik 2 — `type: "practice"`
8. Praktik 3 — `type: "practice"`
9. Rangkai Blocks Lengkap — `type: "lesson"` with a complete `code`/content description
10. Uji di Android — `type: "practice"`
11. Cari dan Perbaiki — `type: "practice"`
12. Rangkuman dan Siap Kirim — `type: "lesson"`

Each object uses existing fields such as `id`, `type`, `title`, `content`, `instructions`, `explanation`, and `code`. Do not introduce a new runtime node type. The Brief remains in `project`; the 12 nodes remain separate.

### Cek Pemahaman
The batch files include a structured runtime payload after every check. The accepted contract is:
```json
{
  "formativeCheck": {
    "question": "Pertanyaan",
    "options": [
      { "id": "A", "label": "Pilihan A" },
      { "id": "B", "label": "Pilihan B" }
    ],
    "correctOption": "A",
    "correctFeedback": "Feedback ketika benar",
    "incorrectFeedback": "Feedback ketika belum tepat"
  }
}
```
Options must be exactly two object entries ordered A then B. String-only options or four-option checks are invalid for this runtime path.

### Bonus Mission
```json
{
  "challenge": [
    {
      "title": "Misi Bonus",
      "instructions": "Langkah tambahan yang opsional",
      "xp": 0
    }
  ]
}
```
Use one optional challenge per topic. Bonus is not a completion prerequisite.

### Formal Quiz
Each batch includes a structured five-question `quiz` payload for every topic:
```json
{
  "quiz": [
    {
      "question": "Pertanyaan",
      "options": ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
      "answer_index": 0,
      "explanation": "Pembahasan"
    }
  ]
}
```
Exactly five question objects/topic; four options; `answer_index` 0–3; one correct answer; explanation required. Student sanitization removes answer keys and server scoring remains authoritative.

### Reflection and review
- Do not store separate topic-specific reflection prompts. Existing Student Workspace displays the three shared prompts after Cek Pemahaman and persists them through the existing flow.
- Populate `review.learned` and `review.keyConcepts` with concise summaries derived from node 12 for the Admin/Staff Preview summary slide.
- Optional existing fields such as `estimatedDurationMinutes`, `introduction`, `objectives`, and `completion` may be omitted unless grounded.

## 3. Final Boss contract

The editorial Final Boss contains 20 questions with four options and balanced answer positions. Existing runtime uses:
- `module_assessments` for assessment title and module linkage;
- `module_assessment_questions` fields `question_text`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_option`, and `order_index`;
- `correct_option` is one of A/B/C/D and is used by server-side scoring;
- exactly 20 rows are required;
- no explanation column is read by the existing Student Final Boss runtime. Keep Final Boss explanations in the editorial document only.

Do not create a new explanation field or modify the schema.

## 4. Access and release gates

Student topic access requires the module to be active, the topic to be published with a published timestamp, a valid active student-module assignment/enrollment, and the existing release conditions. Formal Quiz and Final Boss have separate completion/unlock gates.

This task did not create Advance module/topic/assessment rows, publish topics, activate a module, enroll/assign students, or create student release events. Before a future runtime import, use a separate explicit owner-approved database operation and verify actual IDs returned by the database. Do not guess or reserve IDs in code.

## 5. Test plan — release gate and student pilot

### Bits2Bytes web/runtime
1. Admin authenticated: module and all 16 topics appear read-only; each preview renders Brief, 12 nodes, A/B check, Reflection, Bonus Mission, five Quiz questions, and review summary.
2. Tutor authenticated: after authorized publication and valid schedule, preview the correct topic and confirm report metadata resolves the module title.
3. Student authenticated: only an assigned student with released topic access can open the workspace; no draft/unassigned access.
4. Cek Pemahaman: two options only, correct/incorrect feedback, Reflection immediately after check, no formal Quiz attempt consumed.
5. Formal Quiz: five questions, server feedback/explanations, two-attempt policy, immutable completed snapshots.
6. Final Boss: exactly 20 questions, balanced keys, existing module unlock and attempt flow.
7. Run required Playwright role flows on the exact Preview SHA once runtime data and permitted test fixtures exist. Do not mark authenticated tests PASS when blocked/skipped.

### MIT App Inventor platform — student pilot
- Before pilot: complete the editorial, structural/payload, and static component-contract audits for all 16 topics and Block Recipes. Resolve known critical/high technical defects; document device, permission, network, and fallback requirements in the relevant lessons.
- During learning: students assemble projects in the MIT App Inventor Editor and test iteratively with AI2 Companion on available Android devices. Tutors record actual outcomes in the Runtime Test Matrix. This is an intentional supervised validation phase, not a reason to block every topic until all devices and projects have been tested in advance.
- Physical-device checks are required for device-dependent features (Bluetooth Classic SPP, location, sensors, camera/media/file access, CloudDB connectivity, and Android permissions) before the corresponding activity is treated as validated. A device that lacks a feature is recorded as NOT APPLICABLE/BLOCKED with the limitation and alternative, not as PASS.
- Build/install/run the APK at the designated project milestone. Record APK results separately from Companion results because the runtime environments may differ.
- For every executed case, record editor version, Companion version, device model, Android/API version, network, permissions, steps, expected result, actual result, tester, evidence, and defects.

## 6. Current readiness decision

- **Editorial content:** Ready.
- **Structured assessment payloads:** Ready; included in each batch document.
- **Static technical and Block Recipes audit:** Complete for the documented scope; this is not a claim of execution in the editor or on a device.
- **Curriculum pilot readiness:** The absence of advance AI2 Companion/Android execution does not by itself block a supervised student pilot, provided the pre-release static gates in the Runtime Test Matrix pass and device-dependent activities are only used with the required device, permissions, safety guidance, and fallback.
- **MIT App Inventor projects / AI2 Companion / Android / APK:** Not yet runtime-validated. Student/tutor pilot testing is the planned validation stage; APK build/install is a separate milestone.
- **Lesson Engine contract:** Source-level compatible, pending actual runtime integration.
- **Admin/Staff visual preview:** Not runtime-tested with Advance records.
- **Student/Tutor authenticated flows:** Not tested with Advance runtime data.
- **Database module creation, activation, publication, enrollment, and student release:** Not performed; separate explicit approval required. These are distinct from editorial readiness and student pilot runtime validation.

## 7. Supporting implementation/test documents

- [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md): event-by-event assembly sequences for all 16 projects.
- [Runtime Test Matrix](MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md): 16 project/device test cases plus 9 Bits2Bytes role-flow cases. All remain **Belum diuji**.


## 8. Readiness interpretation — 2026-12-26

The Advance curriculum uses a staged quality gate:
1. **Before pilot/release:** finish editorial, structure, assessment-payload, static component-contract, privacy, permission, and fallback reviews. No known critical/high defect may be left unresolved.
2. **During supervised student learning:** use AI2 Companion and available Android devices to validate each project progressively. Record evidence in the Runtime Test Matrix and revise the relevant lesson/recipe when needed.
3. **At the APK milestone:** build, install, and test APK separately; Companion results do not substitute for APK results.

Therefore, “AI2 Companion/Android belum diuji” is an explicit runtime-validation status, not automatically a curriculum authoring blocker. It must never be represented as PASS. Bits2Bytes integration, CI/Playwright, runtime database records, publication, enrollment, assignment, and student release remain independent gates governed by their own approval requirements.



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

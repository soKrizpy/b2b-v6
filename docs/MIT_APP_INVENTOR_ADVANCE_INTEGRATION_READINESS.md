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

## 5. Test plan before activation

### Bits2Bytes web/runtime
1. Admin authenticated: module and all 16 topics appear read-only; each preview renders Brief, 12 nodes, A/B check, Reflection, Bonus Mission, five Quiz questions, and review summary.
2. Tutor authenticated: after authorized publication and valid schedule, preview the correct topic and confirm report metadata resolves the module title.
3. Student authenticated: only an assigned student with released topic access can open the workspace; no draft/unassigned access.
4. Cek Pemahaman: two options only, correct/incorrect feedback, Reflection immediately after check, no formal Quiz attempt consumed.
5. Formal Quiz: five questions, server feedback/explanations, two-attempt policy, immutable completed snapshots.
6. Final Boss: exactly 20 questions, balanced keys, existing module unlock and attempt flow.
7. Run required Playwright role flows on the exact Preview SHA once runtime data and permitted test fixtures exist. Do not mark authenticated tests PASS when blocked/skipped.

### MIT App Inventor platform
Assemble each project in the current editor and test in AI2 Companion. Physical-device checks are mandatory for Bluetooth, location, sensors, media/file behavior, CloudDB, and Android permissions. Build/install APK separately. Record editor version, device model, Android version, steps, expected result, actual result, and defects.

## 6. Current readiness decision

- **Editorial content:** Ready.
- **Structured assessment payloads:** Ready; included in each batch document.
- **Lesson Engine contract:** Source-level compatible, pending actual runtime integration.
- **Admin/Staff visual preview:** Not runtime-tested with Advance records.
- **Student/Tutor authenticated flows:** Not tested with Advance runtime data.
- **MIT App Inventor projects / AI2 Companion / Android / APK:** Belum diuji.
- **Database module creation, activation, publication, enrollment, and student release:** Not performed; separate explicit approval required.

## 7. Supporting implementation/test documents

- [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md): event-by-event assembly sequences for all 16 projects.
- [Runtime Test Matrix](MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md): 16 project/device test cases plus 9 Bits2Bytes role-flow cases. All remain **Belum diuji**.

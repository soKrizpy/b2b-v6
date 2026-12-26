# MIT App Inventor Advance — Static Editorial and Technical Audit

**Status:** Editorial authoring complete; structural and selected technical static audit complete.  
**Branch:** `preview`  
**Scope:** Documentation and source-contract inspection only. No runtime data was created or changed.

## 1. Cumulative structural result

| Artifact | Expected | Authored / checked |
|---|---:|---:|
| Topics | 16 | 16 |
| Learning nodes | 192 (12/topic) | 192 |
| Project Briefs (4 fields) | 16 | 16 |
| Main projects | 16 | 16 |
| Bonus Missions | 16 | 16 |
| Cek Pemahaman A/B | 16 | 16 |
| Reflection placements | 16 | 16 |
| Formal Quiz | 80 (5/topic) | 80 |
| Final Boss | 20 | 20 |

Every topic batch was programmatically checked for 4 topics, 4 briefs, 48 learning nodes, 4 quiz sections, 4 Bonus Missions, 4 formative checks, and 4 reflection placements. Each formative check has exactly two options A/B, a correct option, and both feedback strings.

## 2. Formal Quiz and Final Boss key audit

| Assessment | A | B | C | D | Total |
|---|---:|---:|---:|---:|---:|
| Batch 1 (Topics 1–4) | 5 | 5 | 5 | 5 | 20 |
| Batch 2 (Topics 5–8) | 5 | 5 | 5 | 5 | 20 |
| Batch 3 (Topics 9–12) | 5 | 5 | 5 | 5 | 20 |
| Batch 4 (Topics 13–16) | 5 | 5 | 5 | 5 | 20 |
| **Formal Quiz total** | **20** | **20** | **20** | **20** | **80** |
| Final Boss | 5 | 5 | 5 | 5 | 20 |

All four batch files include structured runtime payloads:
- `formativeCheck`: options use `{id,label}`, ordered A then B; correctOption is A/B; both feedback strings are present.
- `quiz`: five objects/topic; four options; `answer_index` 0–3; explanation string.

The Final Boss key sequence was deliberately varied; the final sequence is not a repeating A/B/C/D cycle. Correct answer options and key markers were moved together during balancing.

## 3. Editorial quality review

- Progression was checked against the documented Beginner and Intermediate topic maps. Advance moves into architecture, state-machine transitions, data invariants, schema migration, asynchronous request coordination, pagination, conflict resolution, JSON/file validation, media references, sensor combination, Bluetooth Classic SPP, location privacy, performance, accessibility/localization, test strategy, and capstone.
- Beginner/Intermediate content is used as prerequisite knowledge, not copied as the core activity.
- Each main project has a visible product, practice sequence, expected result, test cases, and troubleshooting.
- Bonus work is explicitly optional.
- Language is Indonesian, direct, and appropriate to SMA; theory is concise and practice-led.
- Quizzes test application and diagnosis. Distractors are plausible and explanations describe the reason, not merely repeat the key.
- No Formal Quiz batch has an imbalanced answer distribution or a correct option that is systematically the longest.
- Final Boss assesses design choices, debugging, device limitations, data integrity, and safe behavior rather than vocabulary recall.

## 4. Technical audit and corrections

Official MIT App Inventor references were checked:
- Procedure Blocks: https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html
- Dictionary Blocks: https://ai2a.appinventor.mit.edu/reference/blocks/dictionaries.html
- Web APIs with JSON: https://ai2a.appinventor.mit.edu/reference/other/json-web-apis.html
- Connectivity: https://ai2.appinventor.mit.edu/reference/components/connectivity.html
- Storage: https://ai2.appinventor.mit.edu/reference/components/storage.html
- Media: https://ai2.appinventor.mit.edu/reference/components/media.html
- Sensors: https://ai2.appinventor.mit.edu/reference/components/sensors.html

Corrections/constraints applied:
1. Procedures are taught within each Screen's context; the curriculum does not claim a shared code-module system across Screens.
2. BluetoothClient is explicitly Bluetooth Classic SPP. BLE is not presented as built-in functionality. Android 12+ connect/scan permission handling is included.
3. CloudDB synchronization uses fictional training data and append-only change records. Conflicts retain both versions and require a visible choice; no real student data or Bits2Bytes backend is involved.
4. DataFile was considered but not used for the main JSON import path because its documentation describes asynchronous parsing but lists no completion event. Topic 8 instead uses File.ReadFrom → File.GotText → Web.JsonTextDecodeWithDictionaries, whose event flow is explicit. JSON export uses the current Web.JsonObjectEncode method; File.AfterFileSaved confirms completion, while Screen.ErrorOccurred provides an error path.
5. FilePicker.Selection may be a content URI; lessons do not assume it is a filesystem path.
6. Camera.AfterPicture provides a file path; media metadata and media access are treated separately.
7. AccelerometerSensor, OrientationSensor, Bluetooth, and LocationSensor availability/behavior vary by device. Device-specific tests are mandatory.
8. Location is opt-in, temporary, and not automatically stored. Sensor output is not represented as a medical/safety measurement.
9. API responses are checked by response code and decoded type before use.

## 5. Integration source audit

Read-only source inspection confirms the existing application already has module-driven paths for:
- Admin → Materi & Proyek: module rows whose title starts with MIT App Inventor are listed; App Inventor topic editing is read-only.
- Admin topic preview: renders Project Brief, learning nodes, authored formative check, shared reflection prompts, Bonus Mission, Formal Quiz and review summary.
- Student topic workspace: uses the authored `formativeCheck`; legacy index-based question fallback is permitted only for Scratch Beginner module ID. The parser requires exactly two option objects `{id,label}`, A then B, correctOption A/B, and both feedback strings.
- Formal Quiz: existing server path expects five questions/topic, four options, `answer_index` 0–3, and an explanation. Student sanitization removes answer keys; server scoring remains authoritative.
- Final Boss: existing path expects exactly 20 questions and reads `question_text`, `option_a`–`option_d`; answer validation reads `correct_option` values A/B/C/D. Runtime UI has no per-question explanation field.
- Reflection: existing Student UI displays the three shared prompts after Cek Pemahaman and persists through the existing reflection path. No per-topic reflection field is required.

Detailed mapping and gates: [MIT App Inventor Advance Integration Readiness](MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md).

## 6. Runtime status and remaining tests

**Belum diuji:**
- Building the 16 projects in the current MIT App Inventor editor.
- Running each project through AI2 Companion.
- Physical Android tests for File, Camera/ImagePicker, sensors, LocationSensor, Bluetooth SPP, and CloudDB.
- APK build, installation, and execution on target Android versions.
- Tutor/student review of the complete Advance curriculum.

The static review is not a substitute for those tests. Playwright is not applicable to these documentation-only curriculum edits; no application UI or behavior was changed in this pass.

## 7. Documentation/runtime status discrepancy

Existing Beginner/Intermediate authority documents contain conflicting statements about Intermediate runtime state (documentation-only vs imported/activated). This audit does not resolve that discrepancy by assumption and does not query or mutate database state. Verify current runtime records read-only before planning a future import/activation operation.

## 8. Change boundaries

No Supabase/database reads or writes were performed in this audit pass. No module/topic/assessment IDs, schema, migrations, enrollment, assignment, publication, student release, Auth/MPIN, secrets, infrastructure, CI/CD, merge to `main`, or Production deployment were changed.

## 9. Block recipes and runtime matrix

- Added [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md) with event/block assembly sequences for all 16 projects.
- Added [Runtime Test Matrix](MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md) with ADV-RT-01–ADV-RT-16 and Bits2Bytes role-flow cases. Every test remains **Belum diuji**.
- A second answer-length audit was run after balancing: the correct option is not the longest option in **0/80 Formal Quiz questions** and **0/20 Final Boss questions**. Key positions remain balanced.


## Post-authoring Block Recipes contract pass (2026-12-26)

- Rechecked all 16 recipes against current official MIT App Inventor component references. Corrected component instance names and explicit method/event usage for Clock.SystemTime, TinyDB GetValue/StoreValue/ClearTag, CloudDB CloudConnected/AppendValueToList/UpdateDone/CloudDBError, File ReadFrom/GotText/SaveFile/AfterFileSaved, BluetoothClient BytesAvailableToReceive/ReceiveText, and Screen PermissionDenied.
- CloudDB sync now explicitly retains the local queue on errors and removes an entry only after the matching update completes. File recipes distinguish packaged assets (

## 10. Deep implementation review — follow-up corrections (2026-12-26)

- **Topic 5 asynchronous requests:** replaced an uncorrelatable local request counter with a unique request URL token. Each Web.GotText compares its returned `url` with the panel's active URL before updating the UI. Formal Quiz prose and runtime payload were updated together; the balanced answer distribution is preserved.
- **Topic 7 CloudDB retry behavior:** clarified that CloudDB is online-only and TinyDB owns the offline queue. Log readers deduplicate by `changeId`, because a device may retry an append if it closes before receiving `UpdateDone`. Conflict resolution remains explicit; CloudDB append atomicity does not imply exactly-once delivery.
- **Topic 9 media references:** added a distinct FilePicker PDF attachment path to the project. FilePicker.Selection may be a content URI; it is not passed to File.ReadFrom or Image.Picture as a filesystem path. ImagePicker retains at most 10 picked images, deleting older ones when the limit is exceeded, so it is not presented as a permanent archive.
- **Topic 13 timer behavior:** renamed the focus to Performance, Timers, and App Efficiency. The lesson sets `TimerEnabled=false` initially and `TimerAlwaysFires=false`; it no longer assumes Screen exposes OnPause/OnResume blocks. The background behavior must still be confirmed on the target Companion and APK.
- These are editorial/technical source corrections only. No module runtime integration, database, activation, publication, enrollment, assignment, application source, main merge, or Production deployment was performed. All 16 device test cases remain **Belum diuji**.


## 11. Further pedagogical checks (2026-12-26)

- Topic 3 Block Recipe now follows the lesson's local monotonic ID counter stored in TinyDB; removed the unused Clock component from that recipe.
- Topic 7 conflict records now include `baseRevision` and `revision`. A conflict is identified when distinct changeIds for the same record were created from the same baseRevision; this is clearer than comparing revision numbers alone.
- Topic 14 now asks students to test focus order and control announcements with Android TalkBack where available. It explicitly avoids promising universal screen-reader support from App Inventor components.
- Runtime matrix ADV-RT-07 and ADV-RT-14 now include these cases. All runtime/device cases remain **Belum diuji**.


## 12. Additional official-contract pass — 2026-12-26

- Topics 6, 10, 11, and 12 received a further official-contract review. Pagination now handles timeout/stale/empty-last-page behavior; sensor availability is independent and azimuth wrap-around is covered; Bluetooth device selection is explicitly paired-only with permission/Clock lifecycle handling; LocationChanged uses its actual three-parameter signature and checks HasAccuracy/HasLongitudeLatitude instead of treating zero values as missing.
- Runtime matrix ADV-RT-06, ADV-RT-10, ADV-RT-11, and ADV-RT-12 include these cases. All runtime/device cases remain **Belum diuji**.


## 13. Release readiness vs student runtime pilot (2026-12-26)

The static audit and Block Recipes review are the pre-pilot quality gate. AI2 Companion and physical Android execution remain unverified and must be recorded honestly; however, completing every device test for all 16 projects before students can begin is not a blanket prerequisite. Under supervised learning, students test incrementally in AI2 Companion and tutors record evidence in the Runtime Test Matrix. Device-dependent topics must be used only with compatible devices, permissions, privacy guidance, and a safe fallback. APK build/install/execution is a separate milestone and must be recorded separately from Companion results.

This staged approach does not waive Bits2Bytes integration, CI/Playwright, data authorization, publication, enrollment, assignment, or student-release gates.

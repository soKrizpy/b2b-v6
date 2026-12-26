# Bits2Bytes — Master Curriculum Rules

**Purpose:** This is the single, durable rulebook for designing, authoring, auditing, documenting, and integrating curriculum in Bits2Bytes. Any AI agent or human continuing curriculum work must read this file first, then read the module-specific blueprint and current authority documents.

**Owner direction (2026-12-25):** The planned MIT App Inventor curriculum consists of three separate levels: **Beginner, Intermediate, and Advance**. **Scratch Beginner (module 29) is the reference model** for Bits2Bytes' learning structure, lesson experience, assessments, and quality—not a source to copy its Scratch subject matter into App Inventor.

## 1. Curriculum roadmap and source of truth

| Curriculum | Role | Status / audience |
|---|---|---|
| Scratch Beginner (module 29) | Reference implementation and system standard | Existing canonical reference; 16 topics, designed for younger elementary learners |
| MIT App Inventor Beginner | First Android-app development level | Runtime data imported as inactive draft (module 36, 16 topics); target kelas 4–6 SD; Admin preview integration and device validation pending |
| MIT App Inventor Intermediate | Second level; builds on Beginner; target siswa SMP kelas 7–9 | Editorial authoring and static audit complete: 16 topics, 192 nodes, 80 formal Quiz questions, and 20 Final Boss questions; runtime and tutor/learner review not performed |
| MIT App Inventor Advance | Third level; more complex independent applications | Planned; define progression from the completed Intermediate curriculum before authoring |

The three App Inventor levels are distinct curricula, not one oversized module. MIT App Inventor Intermediate has completed editorial authoring and static review in Git documentation only; it has no verified runtime module/topic records and is not active, assigned, published, or runtime-tested. MIT App Inventor Advance remains planned. Never infer runtime availability from authored documents.

The existing App Inventor Beginner documents are editorial source material only until valid runtime records exist. Their presence in Git does not prove that a module exists in Supabase or is available to students.

## 2. What to copy from Scratch Beginner—and what not to copy

Use Scratch Beginner module 29 as the reference for:
- The Bits2Bytes 16-topic / 16-meeting curriculum rhythm.
- The 12 authored learning nodes per topic and their instructional progression.
- The four-field Project Brief contract.
- The existing Lesson Engine workflow and its stage semantics.
- One A/B Cek Pemahaman per topic, with immediate explanatory feedback.
- One Reflection after Cek Pemahaman.
- Five formal four-option Quiz questions per topic, including answer explanations.
- A 20-question module Final Boss with balanced answer keys.
- Child-friendly Indonesian, practical learning, visible outcomes, and consistent editorial quality.
- Reusable project briefs, challenges, examples, test cases, and debugging guidance.

Do **not** copy:
- Scratch blocks, sprites, Scratch-specific vocabulary, projects, or topic sequence as if they were App Inventor content.
- Scratch module IDs, topic IDs, engine mappings, quizzes, Final Boss questions, student progress, or enrollments.
- Age assumptions without checking the target learner level for the specific App Inventor tier.
- Old or archived curriculum drafts instead of the current source of truth.

The reference is a contract for learning quality and Bits2Bytes integration. Each App Inventor tier must teach genuine App Inventor concepts and produce Android applications appropriate to that tier.

## 3. Standard module structure

Unless the owner explicitly approves a different structure, each MIT App Inventor level is planned as:
- 16 topics = 16 learning meetings.
- 12 learning nodes per topic = 192 nodes per module.
- One Project Brief per topic with exactly four fields: `title`, `description`, `instructions`, `referenceUrl`.
- One runnable main project per topic.
- One specific optional Bonus Mission per topic. Bonus work is never required to complete the main project.
- One Cek Pemahaman question per topic, exactly two options (A/B), one correct answer, and explanatory feedback.
- One Reflection after Cek Pemahaman, using the standard three prompts.
- Five formal Quiz questions per topic, each with four options, one correct answer, and an explanation: 80 questions per 16-topic module.
- One 20-question Final Boss per module, with four options and one correct answer per question. A post-answer explanation is optional and is not required by the shared curriculum standard.
- Balanced answer-key distribution: each 16-topic module's 80 formal Quiz questions must have A/B/C/D = 20/20/20/20; each module Final Boss must have A/B/C/D = 5/5/5/5.
- A technical audit, test matrix, and explicit record of what has and has not been runtime-tested.

Do not confuse the 12 authored learning nodes with the six Student Lesson Workspace workflow stages. They are separate concepts and must remain separate.

## 4. Standard 12 learning nodes

Keep this instructional sequence unless a specific subject requires a documented, owner-approved adjustment:

1. **Misi Proyek** — show the useful, observable result the learner will build.
2. **Kenali Konsep** — explain the key idea in simple, concrete language.
3. **Kenali Komponen** — identify the Designer components and Blocks needed.
4. **Rancang Tampilan** — plan the screen and important component properties.
5. **Lihat Contoh Blocks** — demonstrate the relevant block behavior.
6. **Praktik 1** — make the first meaningful component or screen change.
7. **Praktik 2** — build the first interaction or logic.
8. **Praktik 3** — complete and connect the feature flow.
9. **Rangkai Blocks Lengkap** — provide the complete, internally consistent block arrangement.
10. **Uji di Android** — test in AI2 Companion or the appropriate Android test environment.
11. **Cari dan Perbaiki** — describe symptom, likely cause, and concrete repair steps.
12. **Rangkuman dan Siap Kirim** — verify acceptance criteria and prepare evidence.

The Project Brief is shown in its own workflow stage; do not duplicate it as an extra learning node or create redundant Brief instructions.

## 5. Teaching and writing standards

- Write in clear, warm, encouraging Indonesian appropriate to the stated learner age. Avoid both overly technical explanations and babyish language.
- Practice must dominate theory. Keep explanations short and immediately useful for the next action.
- Each topic should introduce no more than two major new programming concepts. Components needed to build the product may be introduced as tools.
- Each practice node should focus on one meaningful change, use numbered steps, and state what the learner should see after completing it.
- Use the exact same component names in Designer descriptions, Blocks examples, practice steps, and test cases.
- Explain an official English component/block term in simple Indonesian the first time it appears.
- App Inventor block examples must describe real App Inventor blocks and their connections. Do not present Java, Kotlin, JavaScript, or ordinary pseudocode as if students can paste it into the Blocks editor.
- Build from small steps. The complete block arrangement belongs in node 9 and must agree with the preceding practice nodes.
- Every main project must produce an application that can actually be run and tested. A worksheet, diagram, or disconnected exercise is not a project.
- Every project must include expected behavior, practical test cases, and at least one useful troubleshooting path.
- Do not invent official documentation links. Use an empty `referenceUrl` when no reliable relevant reference exists.
- Use permissions only when a project needs them. Explain why camera, media, location, or other permissions are requested. Never request unrelated permissions.
- Do not assume every learner has a Google account, stable internet, a compatible Android device, or permission to install APKs. Offer paired work or tutor demonstration as a reasonable alternative; never frame lack of device/network access as the learner's fault.

## 6. Progression across App Inventor levels

The levels must form a real learning progression. Do not merely rename the same 16 Beginner projects.

### Beginner
- Audience baseline: kelas 4–6 SD (as defined by the current Beginner blueprint).
- Teach the Designer/Blocks environment, basic components, events, input/output, simple conditions, variables, lists, media, sensors/device features when appropriate, storage, timers, sprites/canvas, and simple app/game logic.
- Use tightly guided, small applications with clear outcomes.
- Introduce local TinyDB only when needed. Do not introduce Firebase, cloud backends, or external service dependencies as a Beginner requirement.
- AI2 Companion is the primary development-time testing path. Include safe APK build/install guidance in the capstone.

### Intermediate
- MIT App Inventor Intermediate target is defined in its module blueprint as siswa SMP (kelas 7–9), with completion of Beginner or equivalent skills as prerequisite. This is a curriculum target, not proof of runtime module creation.
- Require more independent planning, multiple screens or coordinated components where appropriate, reusable procedures, structured data, richer state management, and more involved user flows.
- Projects should combine previously learned concepts and require learners to make some design decisions, not just follow every step.
- Introduce persistent data, device capabilities, or external services only when the prerequisite concepts, privacy, permissions, connectivity, and failure handling can be taught responsibly.
- Avoid repeating Beginner projects with only cosmetic changes.

### Advance
- Audience assumption is provisional: learners who have completed Intermediate or demonstrate equivalent skills, typically secondary level.
- Focus on architecture, modularity, robust state and data handling, validation, performance, accessibility, security/privacy awareness, and larger integrated applications.
- Capstone work should require independent problem definition, design decisions, implementation, testing, debugging, and explanation.
- Do not introduce secrets, production credentials, unsafe data collection, or real-user deployment as student exercises.

The audience assumptions for Intermediate and Advance must be reviewed during their blueprint work; they are planning guidance, not fixed enrollment policy.

## 7. Assessment rules

### Cek Pemahaman
- Exactly one A/B question per topic.
- Exactly one correct option.
- Give immediate feedback explaining why the selected answer is right or wrong.
- Keep it formative and unscored, separate from the formal Quiz.
- Show it before Reflection.

### Reflection
- Reflection appears only after Cek Pemahaman; never duplicate it before Cek.
- Use the standard prompts:
  1. Apa hal baru yang kamu pelajari hari ini?
  2. Bagian mana yang paling kamu suka?
  3. Bagian mana yang masih terasa sulit?
- Preserve the existing Bits2Bytes reflection flow and persistence contract.

### Formal Quiz
- Five questions per topic, four options each, exactly one correct answer, and a meaningful explanation.
- Distribute correct answers evenly across the module: 20 each for A/B/C/D across 80 questions.
- Do not make the correct option consistently longer, more detailed, or easier to spot.
- Distractors must be plausible and unambiguous; avoid trick wording and accidental multiple-correct answers.
- Questions must test understanding and practical decisions, not only vocabulary recall.
- Never change an existing student's completed assessment snapshot or score as a side effect of curriculum editing.

### Final Boss
- Exactly 20 integrative questions per module, four options, and one correct answer each. Final Boss explanations are optional; the assessment may present the result without per-question discussion.
- Balanced key distribution A/B/C/D = 5 each.
- Cover the whole module, including practical debugging and safe project decisions.

## 8. Quality assurance and evidence

Audit every module in four separate passes:
1. **Editorial audit:** age suitability, clarity, completeness, no duplication, correct progression, and consistency of names/terms.
2. **Structural audit:** exact topic/node/brief/project/bonus/check/reflection/quiz counts and answer-key distribution.
3. **Technical audit:** component availability, property names, event/method names, block compatibility, state transitions, permissions, error handling, and project feasibility against authoritative MIT App Inventor documentation.
4. **Runtime audit:** assemble projects in the current App Inventor editor, test in AI2 Companion on Android, build APK where required, install/run on target devices, and record actual results.

A static document review is never runtime verification. Mark every unperformed test **Belum diuji**. Never claim that an app, APK, device, or project works unless that exact test was performed and its result recorded. Record editor version, device model, Android version, steps, expected result, actual result, and defects.

Use Playwright for Bits2Bytes web UI behavior only when a relevant runtime page is available. Playwright cannot prove that an Android App Inventor project works.

## 9. Bits2Bytes integration rules

- Reuse the existing Bits2Bytes Lesson Engine and its existing Brief, Materi, Praktik, Cek Pemahaman, Reflection, Challenge, and submission flow. Do not build a parallel lesson engine.
- Map the authored content to the existing `lesson_content` contract and current application readers; inspect the actual code and data contract before making assumptions.
- Admin → Materi & Proyek must present the correct module and its topic content using supported editor capabilities. Do not claim an editor supports fields it cannot edit.
- Student access continues to follow explicit enrollment/assignment and topic release. Never auto-enroll, auto-assign, or expose a draft module to students.
- A Git-tracked blueprint is not a runtime module. Verify module/topic records and published state before describing a curriculum as active.
- Never invent module IDs, topic IDs, engine IDs, enrollment records, assessment IDs, or mappings.
- Preserve existing Scratch module 29 content, identifiers, mappings, assessments, and student progress. Scratch Beginner is the reference and must not be modified as a side effect of App Inventor work.
- If required runtime records or editor write capabilities are missing, report the exact blocker and request the relevant owner authorization. Do not insert fake records, use mock/localStorage fallback, or silently broaden write permissions.

## 10. Change authority and safety

- Work on the existing `preview` branch unless the owner explicitly directs otherwise. Do not create additional branches.
- Curriculum design, authoring, editorial/technical audit, and curriculum documentation are within ChatGPT responsibility.
- Internal Bits2Bytes application-level curriculum read/query and presentation integration is allowed only within the owner's explicit approval and the existing system contracts.
- Supabase/database mutations, schema/tables/columns/rows, SQL, migrations, RPCs, triggers, RLS/policies, Storage, seeds, backup/restore, enrollment, assignments, student progress, and assessment runtime writes are not authorized by this rulebook. Stop and obtain separate explicit operation-specific authorization before any such operation.
- Auth/security, sessions, credentials, roles/permissions, tokens, MPIN, secrets/environment, Vercel/infrastructure, and CI/CD are outside curriculum authority. MPIN must remain unchanged absent explicit operation-specific written authorization.
- No merge to `main`, Production deployment, release, or promotion without separate explicit owner approval.
- Keep changes focused. Update this master rulebook, [Curriculum Authority](CURRICULUM_AUTHORITY.md), and [README](../README.md) when a durable curriculum rule or roadmap changes.
- Do not delete, overwrite, or silently reinterpret historical student work or completed assessments.

## 11. Required reading order for future curriculum sessions

1. This file: **Curriculum Master Rules**.
2. [Curriculum Authority](CURRICULUM_AUTHORITY.md): current active modules and runtime truth.
3. The specific module blueprint and its topic batches.
4. [Curriculum Technical Audit](MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md) or the corresponding audit for the target module.
5. [AI Agent Responsibilities](AI_AGENT_RESPONSIBILITIES.md) and `AGENTS.md` before repository/application changes.

When resuming work, first verify the current `preview` branch head and read the relevant current files. Treat this rulebook as the durable curriculum standard, but always verify live database/runtime status rather than trusting an old status statement.


## 12. Multi-program curriculum roadmap

Bits2Bytes is a multi-program learning platform, not a single-subject Scratch or App Inventor course. Future curriculum planning must use a reusable program structure so additional subjects can be added without changing the core learning contract.

### Planned program families

| Program / subject | Planned levels | Status |
|---|---|---|
| Scratch | Beginner is the reference module; further levels are separate future curriculum decisions | Beginner reference exists |
| MIT App Inventor | Beginner, Intermediate, Advance | Beginner blueprint drafted; Intermediate and Advance planned |
| Python | Beginner, Intermediate, Advance | Beginner editorially final; Intermediate blueprint and Batch 01 authoring started; Advance planned |
| Roblox Studio | Beginner, Intermediate, Advance | Planned |
| HTML/CSS / Web Development | Level structure to be defined in its own roadmap | Planned |
| Godot / Game Development | Level structure to be defined in its own roadmap | Planned |
| Other subjects/platforms | Define levels and prerequisites per subject | Open-ended roadmap |

The owner may add more programs at any time. Do not constrain Bits2Bytes to the rows in this table. Do not assume every program must have exactly three levels: use the level structure explicitly approved for that program. Python and Roblox are explicitly planned as three-level paths.

### Canonical curriculum hierarchy

Use this conceptual hierarchy when planning and organizing future curriculum:

**Program → Level/Course → Module → Topic/Lesson → Learning Nodes and Assessments**

- **Program:** subject or platform, such as Scratch, Python, Roblox Studio, MIT App Inventor, HTML/CSS, or Godot.
- **Level/Course:** Beginner, Intermediate, Advance, or another owner-approved level name.
- **Module:** a coherent course unit or curriculum package. A level may contain one or more modules if the curriculum design requires it.
- **Topic/Lesson:** one scheduled learning meeting with a defined outcome and project.
- **Learning Nodes and Assessments:** the lesson's instructional sequence, project brief, practice, checks, Quiz, reflection, challenge, and relevant evaluation.

Keep each program and level's content modular. Do not put every program, course, and lesson into one giant curriculum file. Give each level its own blueprint and topic-batch documents, while linking all of them to this master rulebook.

### Cross-program consistency and progression

- The shared Bits2Bytes learning contract in this document is the default across programs: clear learning outcomes, practical work, consistent topic composition, formative check, reflection, formal assessment, and meaningful capstone/project evidence.
- A program may need subject-specific changes to tools, projects, age range, node examples, or assessment format. Document those differences in that program's blueprint; do not silently break the shared contract.
- Beginner teaches foundations with strong guidance. Intermediate combines foundations into more independent, multi-feature work. Advance expects architecture/design decisions, robust implementation, testing, and independent problem solving.
- These level descriptions are progression principles, not permission to repeat the same projects with harder wording. Each level must have distinct competencies, prerequisites, projects, and assessment coverage.
- Define target ages, prerequisites, tools/software versions, device requirements, and expected learner outcomes for each program/level before authoring its full topic set.
- Reuse Scratch Beginner module 29 as the reference for Bits2Bytes pedagogy and runtime experience, not as a universal subject-matter template.
- Never mark a planned program or level as authored, runtime-ready, active, or assigned merely because it appears in this roadmap.


## 2026-12-25 — Owner clarification: Final Boss explanations are optional

- Formal Quiz questions must include meaningful explanations; this remains mandatory across programs and levels.
- Final Boss must contain 20 integrative questions with four options and one correct answer each, with balanced answer keys as specified above. Per-question explanations/discussion after answering are optional, not mandatory.
- Do not add database columns, migrations, or runtime explanation UI solely to satisfy a Final Boss explanation requirement. A program may include optional explanations when useful.

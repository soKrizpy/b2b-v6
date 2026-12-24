# Curriculum Authority — Bits2Bytes v6

**Status: SINGLE ACTIVE RUNTIME CURRICULUM.** This document is the current authority for Student, Tutor, Admin, AI agents, and curriculum content work.

## Active runtime module

- **Name:** Scratch Beginner — 16 Topik
- **Supabase module ID:** `29`
- **Status:** active
- **Audience:** kelas kecil, termasuk kelas 1 SD.
- **Structure:** exactly **16 topics = 16 learning meetings**.
- **Formative Check:** exactly one topic-specific multiple-choice question per topic, exactly two options (A/B), immediate explanatory feedback, and no score/attempt consumption. It is distinct from formal Quiz.
- **Verified database state:** 16/16 topics published; each topic has 12 learning nodes and 5 formal quiz questions (80 total).
- **Final Boss:** 20 questions covering the 16 topics.
- Module 29 runtime content in Supabase remains authoritative and must not be overwritten from old drafts.

## Rules for all agents

1. Preserve module 29 topic IDs, order, `engine_topic_id` mappings, lesson content, quiz keys, Final Boss, and student progress unless the owner explicitly approves a specific change.
2. Do not use obsolete `scratch-beginner-12-pertemuan.json` or historical drafts as a source.
3. Treat the database as runtime source of truth; source-controlled blueprints are editorial drafts, not active modules.
4. Never merge to `main` or deploy Production without separate owner approval.

## Scratch Intermediate — module 32

- Owner-approved 16-topic curriculum for larger students, planning target kelas 4–6 SD.
- Module 32 has 16 published topics and is exposed in Admin → Materi & Proyek for editorial management.
- Its Admin visibility does not assign it to students or change student progress.
- Scratch Beginner (29) remains the default Student curriculum unless a separate activation decision is approved.
- The source-controlled blueprint is [SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md).

## Scratch Advance — preparation approved

- Owner approved preparation of **Scratch Advance — 16 Topik** for **siswa SMP** on 2026-12-24.
- The source-controlled blueprint is [SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md](SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md).
- Advance must follow the **same complete learning and assessment system as Module 29**: 16 topics/meetings; 12 learning nodes per topic; Project Brief with the same four fields; one main project and one optional bonus per topic; one Cek Pemahaman A/B; one Refleksi after Cek using the same three prompts; five formal Quiz questions per topic (four options; 80 total with A/B/C/D answer distribution 20/20/20/20); and a 20-question Final Boss with five correct answers per option.
- Do not create new workflow stages, assessment rules, attempt rules, progress gates, or a separate Student Workspace. Reuse the shared Lesson Engine and approved Student Lesson visual standard.
- Content must be demonstrably more advanced than Scratch Intermediate (module 32), not a renamed repetition. Target computational thinking, algorithm design, data structures, state machines, procedural systems, pathfinding, simulation, AI decision-making, event architecture, data analysis, optimization, accessibility, and integrated systems.
- This is preparation only. No new Supabase module/topic IDs, database rows, runtime Quiz/Final Boss, student assignments/enrollments, schedules, progress, certificates, or activation are authorized by the blueprint task.

## Required reading and change policy

- Read this document before curriculum work.
- Update this document and README when curriculum authority changes.
- Keep all work on `preview` until the owner explicitly approves another step.

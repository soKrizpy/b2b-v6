# Bits2Bytes v6 — Master Blueprint

> Product blueprint carried forward from v5. Treat product goals as reference; verify current v6 implementation and owner decisions before assuming feature or infrastructure status.

## Product vision
Bits2Bytes is a tutor-supported coding learning platform for children and teenagers (approximately ages 6–16). The learning loop is **Learn → Practice → Create → Level Up**. The platform combines a manageable LMS with a reusable interactive Lesson Engine.

## Product principles
- Learning outcomes and student work take priority over decorative dashboards.
- A single complete learning cycle is more valuable than many unfinished modules.
- Student-facing experiences should be clear, encouraging, accessible, and age-appropriate.
- Gamification must motivate without shaming or punishing students.
- Parent reporting should be understandable and read-only.
- Production data must come from real, authorized services; never silently fall back to demo content.

## Roles and permissions
### Admin
Manage users, teachers, curriculum, topics, lessons, sessions/schedules, MPIN workflows, reports, invoices, certificates, and platform settings. Sensitive actions require server-side authorization and auditability.

### Teacher
Access assigned students and sessions; monitor progress; review project submissions; provide feedback; approve or request revisions. Teacher access must be scoped to assigned records.

### Student
Authenticate through the approved contact + six-digit MPIN flow. Access only their own learning path, enabled modules, lesson content, quizzes, challenges, submissions, feedback, progress, and achievements.

### Parent
Read linked child's progress, quiz/project outcomes, challenges, achievements, and teacher reports. Parent-child linkage must be verified server-side. Parent Hub may be staged after the core MVP.

## Functional domains
1. Identity, authentication, sessions, roles, and authorization.
2. Student and teacher administration.
3. Curriculum authoring and publication.
4. Lesson Engine and lesson progress.
5. Quizzes and optional challenges.
6. Project portfolio, submissions, reviews, and feedback.
7. Schedule, attendance, and session records.
8. Parent reporting.
9. Invoices and certificates.
10. Positive gamification and Cyber Pet.

## Technical direction
Target: Next.js App Router, React, strict TypeScript, Tailwind CSS, Supabase Auth/Postgres/Storage, Supabase SSR, Zod, Vitest, Testing Library, and fast-check. Verify current dependency versions and compatibility when scaffolding; do not assume versions from archived projects.

Use server actions/route handlers for sensitive operations. Keep service-role credentials server-only. Validate untrusted inputs on the server. Apply RLS and test access boundaries. Avoid duplicated lesson logic: curriculum content is data consumed by a reusable Lesson Engine.

## Learning content direction
Selected initial course: **Scratch Beginner — 16 Topik** (curriculum title: **Scratch Beginner: Petualangan Pertama**).
- 16 topics/meetings for grades 1–3 (approximately ages 6–9). The earlier 12-topic outline was a preliminary blueprint and is superseded by the owner-approved 16-topic module selection on 2026-12-15.
- The separate **Begin to Scratch** module (database module 11) is archived. Preserve its historical student records, but do not enroll new students in it or show it in the Student module picker.
- Student Lesson Workspace identifies each lesson with the actual module title resolved from the topic's `module_id`; do not hardcode the archived curriculum name into shared workspace UI.
- Approximately 10–20 learning nodes per topic.
- One main project per meeting.
- Introductory material appears first.
- Stage, Sprite, and Properties may be taught together when pedagogically appropriate.
- Quiz: 5 questions, 4 options each; used to check understanding and report progress.
- Optional challenge becomes a portfolio item and is visible in Parent Hub.
- Final Boss: 20 questions; certificate requires passing the defined gate.
- Badges reward positive behaviors such as quiz completion, challenge completion, Final Boss, and consistent attendance; never shame learners.

Other possible platforms (not MVP scope): ScratchJr, Python, Roblox, MIT App Inventor, HTML/CSS/JavaScript, MakeCode, Godot, Unity, and Pygame.

## UX and performance
- Compact, polished, child-friendly interface.
- Light and dark themes must remain consistent down to dialogs, forms, and small states.
- Prioritize student dashboard LCP, render delay, image weight, lazy loading, and unnecessary rerenders.
- Avatar style: lightweight 2D flat-shaded low-poly, androgynous; visual volume is stylistic, not a heavy 3D scene.
- Cyber Pet must react to meaningful learning activity and progression; it must not be a disconnected decoration.

## MVP acceptance journey
A real student can log in, complete one topic, complete a quiz, submit a project, receive tutor feedback, view that feedback, and have progress stored in Supabase and visible to Admin. Authentication, authorization, and data isolation must be tested.

## Explicit non-goals for the initial foundation
Do not build every curriculum platform at once. Do not migrate legacy data before audit and approval. Do not switch production domain or Vercel linkage during foundation setup. Do not implement advanced gamification before the core learning cycle works.

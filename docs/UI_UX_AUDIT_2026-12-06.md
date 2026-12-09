# UI/UX Audit — Bits2Bytes v5

**Audit date:** 2026-12-06  
**Branch:** `preview`  
**Scope:** Read-only source and layout audit; no application, database, MPIN, or Production changes.  
**Status:** Source audit complete. Live visual/browser audit is blocked because the connected browser context is unavailable in this session. Do not interpret source inspection as visual acceptance.

## Executive findings

The current interface is functional in selected flows but does not yet have a unified product-wide design system. The most important issue is not the absence of gemstone themes; it is the lack of shared layout, design tokens, and consistent page composition across roles.

### Confirmed source findings

1. **Global stylesheet is a monolith.** `src/app/globals.css` is 21,793 bytes and contains role-specific styles, authentication styles, lesson workspace styles, dashboard styles, and operational pages together.
2. **No centralized theme/token layer was found in the inspected root layout.** `src/app/layout.tsx` only imports the global stylesheet and renders the document body. It does not provide a theme provider or documented semantic token contract.
3. **Typography is inconsistent and basic.** The global body uses Arial/Helvetica. Some pages use explicit font declarations, while others inherit defaults.
4. **Page width and spacing are inconsistent.** The base `.page` width is 960px, while Admin operations uses 1120px, Student dashboard 1040px, and Parent Hub/Admin lessons override widths inline.
5. **Styling approaches are mixed.** Global CSS class names, Tailwind utility classes, and large inline style objects are all used. This makes cross-role consistency and safe theme changes harder.
6. **Admin route composition is incomplete at the root.** The inspected `src/app/admin` directory contains lessons, login, operations, and students routes; no `src/app/admin/page.tsx` was found. The Admin entry point currently appears to be a sub-route rather than a unified Admin home.
7. **Tutor home is too thin to function as a task workspace.** `/tutor` currently presents a greeting, a short description, one report link, and logout. Schedule, assigned students, pending reports, topic release, and project review are not composed into a single landing workspace on this page.
8. **Student dashboard has a clearer learning-first hierarchy.** It prioritizes the next learning action, progress, summary stats, tutor feedback, and lesson navigation. It is a useful structural reference, but still uses a dedicated one-off CSS system and fixed dark hero treatment.
9. **Parent Hub is visually inconsistent in implementation.** `/student/parent-hub` uses many inline styles and repeats layout/card declarations rather than shared components/tokens. It is a student-authenticated read-only view, not a separate Parent login.
10. **Admin performance needs a dedicated measurement pass.** Admin student listing already logs server-side auth and data durations and renders a PerformanceProbe. That is useful instrumentation, but does not establish actual LCP, INP, CLS, or mobile responsiveness. The Admin operations page also performs its overview query before rendering.

### Role-by-role source assessment

| Area | Current source shape | Main gap |
|---|---|---|
| Admin | Students, operations, lessons and MPIN routes; no root dashboard page found | Unified navigation, task prioritization, consistent data tables, performance baseline |
| Tutor | Minimal landing page; reports route | Real task-oriented home for sessions, assigned students, reports and reviews |
| Student | Learning-first dashboard with next action and progress | Reusable design tokens and consistent lesson/dashboard components |
| Parent | Parent Hub inside student session | Dedicated parent-friendly information hierarchy and shared components; preserve current auth model |

## Visual audit status

The intended Preview deployment URL is available in project handoff history, but the browser connector returned an originating-browser-context error. Therefore this audit could not inspect actual rendered screenshots, viewport overflow, visual alignment, color contrast in the rendered state, or role-specific mobile behavior.

**Required to close visual QA:** open the current Preview deployment in the user's browser and capture Admin, Tutor, Student, and Parent Hub at desktop and mobile widths. Record any blocking visual defects and retest after implementation. Until then, visual QA is explicitly **not passed**.

## Prioritized findings

### P0 — Establish a coherent foundation
- Add semantic design tokens for color, surfaces, text, borders, focus, status, spacing, radii, typography, and content widths.
- Establish one shared app shell and navigation primitives while retaining role-specific information architecture.
- Standardize page header, content container, section spacing, form controls, tables/lists, feedback messages, empty/loading/error states.
- Move inline styles and duplicated page-specific declarations into reusable primitives progressively.

### P1 — Admin workspace
- Design Admin as a desktop sidebar + top bar + content workspace, with a responsive mobile navigation pattern.
- Prioritize operational actions and exceptions over decorative KPI tiles.
- Use searchable/filterable tables for people and operational records; use compact summary metrics only when they support a decision.
- Preserve existing server authorization and data scopes.

### P1 — Tutor workspace
- Build a task-first landing page: today's sessions, assigned students, reports awaiting completion, topic releases, project reviews.
- Keep primary actions visible and avoid forcing Tutors to navigate between disconnected modules.
- Make session reporting readable and efficient on mobile.

### P1 — Student learning experience
- Keep Learn → Practice → Create → Level Up as the dominant flow.
- Make the next learning action the primary focus; progress and achievements remain supportive.
- Use friendly, age-appropriate visual cues without infantilizing older students or relying on AI clichés.

### P1 — Parent Hub
- Make progress, Tutor feedback, quiz outcome, project outcome, and attendance easy to scan.
- Use plain-language explanations and clear date/context labels.
- Preserve read-only behavior and the existing server-derived student scope.

### P2 — Performance and accessibility
- Measure real LCP, INP, CLS and server timings for each role at mobile and desktop.
- Reduce unnecessary client JavaScript, large dependencies, repeated queries, and oversized components.
- Verify keyboard navigation, visible focus, semantic landmarks, form labels, contrast, reduced motion, and touch target sizes.

## Non-goals for this audit
- No database or Supabase changes.
- No MPIN/authentication changes.
- No Production deployment, Vercel relinking, or `main` changes.
- No replacement of the existing product identity.
- No AI-themed decorative redesign.

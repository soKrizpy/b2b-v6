# UI/UX Blueprint — Bits2Bytes v6

> UX baseline inherited from the v5 predecessor. Use it as design guidance, not as proof that every listed UI behavior is present in v6.

**Status:** Design direction; not yet implemented.  
**Scope:** Shared design system and four role-specific experiences.

## 1. Product principles
- Human-centered, calm, clear, useful, and welcoming.
- Learning content and real operational tasks take priority over decoration.
- Avoid generic AI clichés: glowing gradients, ornamental AI orbs, robot mascots, default glassmorphism, gratuitous 3D, excessive pills, floating decorations, and unnecessary motion.
- Do not use emoji as a substitute for a coherent icon system.
- Use illustrations only when they explain a concept or improve learning.
- Support ages approximately 6–16 without making the entire product look like a preschool app.

## 2. Three independent design layers
1. **Product identity:** Bits2Bytes brand, logo, voice, content tone, educational character.
2. **Experience/layout:** role-specific navigation, information architecture, typography, spacing, geometry, and interactions.
3. **Gemstone color theme:** semantic color tokens only.

Changing a gemstone theme must never change layout, navigation, typography, illustrations, component geometry, information hierarchy, or behavior.

## 3. Gemstone themes
| Gemstone | Suggested accent | Intent |
|---|---|---|
| Ruby | `#991B3B` | Confident, focused |
| Sapphire | `#1D4ED8` | Clear, dependable |
| Amethyst | `#7C3AED` | Creative, expressive |
| Emerald | `#047857` | Growth, calm |

Each palette supports **Light**, **Dark**, and **System** (follows OS appearance): 12 combinations. Sapphire Light is a proposed default, subject to owner confirmation.

Implementation contract:
- CSS custom properties and semantic tokens; do not duplicate component trees/styles.
- Tokens cover page/surface, raised surface, text/muted text, border, accent/contrast, link, focus, success, warning, danger, and disabled states.
- Gemstone changes accent tonal scales; status colors retain semantic meaning.
- Light/Dark/System changes surfaces and text while preserving selected gemstone.
- Verify accessible contrast and focus in all 12 combinations.
- Persist preference per account; optional local cache for fast first paint; prevent theme flash.
- Respect reduced motion. Keep implementation lightweight; avoid heavy theme libraries.

## 4. Shared layout system
Desktop: consistent page frame, content widths, shared headers, section spacing, and predictable navigation. Admin uses sidebar + top bar; Tutor uses compact task navigation; Student uses minimal learning navigation; Parent uses simple report navigation.

Mobile: no horizontal page overflow; intentional collapsed navigation; reachable primary actions; comfortable touch targets; forms/tables adapt without unreadable shrinking.

Shared primitives: app shell/navigation, page and section headers, buttons/links, form fields and validation, tables/lists/timelines, restrained summary metrics, status labels, alerts/feedback, confirmation, loading/empty/error/success/disabled states, and dialogs/drawers when needed.

Do not turn every section into a card. Use tables, lists, timelines, and editorial layouts where they fit the information.

## 5. Role-specific information architecture

### Admin — operations workspace
Layout: desktop sidebar + top bar + workspace; responsive mobile navigation.
Primary areas: Overview, Students, Tutors, Curriculum/Lesson Engine, Meetings & Attendance, Tutor Assignment, Invoice & Payment, Monthly Progress Reports, Certificates, Audit & Security, Settings.
Overview prioritizes actionable exceptions (missing reports, unassigned sessions, overdue invoices, failed operations), then compact counts linked to filtered records. Use searchable/filterable tables, pagination, clear states, and auditable confirmation for sensitive actions. Keep MPIN actions separately protected.

### Tutor — teaching workspace
Layout: compact navigation + task workspace.
Home priority: today's/next sessions; assigned students and learning status; reports needing completion; topics to release; project submissions/reviews awaiting action.
Provide a fast session-to-report path, clear draft/submitted/waiting/reviewed states, and mobile-first reporting.

### Student — learning space
Layout: minimal navigation + clear learning canvas.
Home priority: continue/next action; current topic and stage; Learn → Practice → Create → Level Up progress; Tutor feedback and achievements as supporting information.
Lesson content receives the strongest visual hierarchy. Completed material remains easy to revisit. Quiz access is explained and gated by submitted Tutor report. Feedback is positive and specific; avoid punitive streaks or shame-based comparisons.

### Parent — progress and communication
Layout: simple navigation + report-focused content.
Priority: monthly progress summary; attendance and completed learning; Tutor feedback and next practice; quiz best score/attempt context; project submissions and review outcomes.
Use plain language, dates, and context. Read-only by default. This blueprint does not imply a new Parent authentication or parent-child data model; preserve the currently approved access model.

## 6. Typography and component rules
- Readable modern sans-serif with system fallbacks; no extra font families without measured need.
- Consistent type scale, spacing scale, and limited radii/elevation levels.
- Prefer clear borders and restrained surfaces over heavy shadows/glass effects.
- Button hierarchy: primary, secondary, tertiary/link, destructive.
- Status combines text and color; never rely on color alone.

## 7. Accessibility
Semantic landmarks and heading order; keyboard-operable navigation/dialogs/forms; visible focus in every theme; labels and associated errors; WCAG AA contrast target; reduced motion; comfortable touch targets; consistent loading, empty, error, success, disabled, and confirmation states.

## 8. Performance constraints
Use CSS variables, not duplicate page/component trees. Avoid unnecessary client providers, heavy theme libraries, font/icon packages, and oversized client bundles. Keep server components and server data fetching where possible. Measure LCP, INP, CLS, and server timings before/after on Admin, Tutor, Student, and Parent Hub at desktop and mobile sizes.

## 9. Implementation sequence and Definition of Done
1. Route/component inventory and baseline screenshots for all four roles.
2. Semantic tokens, typography, spacing, shared primitives.
3. Four gemstones × Light/Dark/System.
4. Shared role shells and navigation.
5. Redesign Admin first (including performance), then Tutor, Student, Parent.
6. Desktop/mobile visual regression and accessibility checks.
7. Before/after performance measurements and remediation.
8. Owner acceptance on Preview before Production release.

A role is complete only when primary tasks are clear, responsive layouts pass phone/tablet/desktop, all UI states are covered, keyboard/focus/labels/contrast pass, workflows and authorization remain intact, performance is measured, and the owner has inspected and accepted the rendered Preview.

**This is a design contract, not a claim that UI, themes, or dashboards have been implemented.**

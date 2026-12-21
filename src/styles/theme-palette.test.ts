import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const workspaceCss = readFileSync(join(root, "src/app/globals.css"), "utf8");
const componentTokens = readFileSync(join(root, "src/styles/v6-tokens.css"), "utf8");

function relativeLuminance(hex: string): number {
  const channels = hex
    .replace("#", "")
    .match(/.{2}/g)!
    .map((part) => parseInt(part, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("Bits2Bytes two-mode palette", () => {
  it("uses Blue in Light Mode, Violet in Dark Mode, and reserves Lime for accents", () => {
    expect(workspaceCss).toContain("--palette-primary:#1677E8");
    expect(workspaceCss).toContain("--palette-primary-btn:#1573E2");
    expect(workspaceCss).toContain("--palette-primary:#A78BFA");
    expect(workspaceCss).toContain("--palette-accent-lime:#B7E432");
    expect(componentTokens).toContain("--v6-color-primary:#1677E8");
    expect(componentTokens).toContain("--v6-color-primary-btn:#1573E2");
    expect(componentTokens).toContain("--v6-color-primary:#A78BFA");
    expect(componentTokens).toContain("--v6-color-accent-lime:#B7E432");
    expect(componentTokens).toContain("--v6-color-accent-lime-strong:#6B8E0B");
  });

  it("keeps the active Dark Mode legacy workspace layer violet instead of green or teal", () => {
    const darkPalette = workspaceCss.slice(workspaceCss.lastIndexOf("/* Authoritative two-mode Dark palette"));
    expect(darkPalette).toContain('html[data-theme="dark"][data-mode="dark"] {');
    expect(darkPalette).toContain("--palette-canvas: #120E1F;");
    expect(darkPalette).toContain("--palette-primary: #A78BFA;");
    expect(darkPalette).toContain("--palette-accent-lime-strong: #C4B5FD;");
    expect(darkPalette).toContain("--theme-shell: #120E1F;");
    expect(darkPalette).toContain("--theme-card: #1B1530;");
    expect(darkPalette).toContain("--theme-accent: #A78BFA;");
    expect(darkPalette).toContain("--theme-secondary: #C4A5FD;");
    expect(darkPalette).toContain("--success: #C4A5FD;");
    expect(darkPalette).toContain(".admin-student-module-status.is-active");
    expect(darkPalette).toContain(".student-enrolled-module-status.is-active");
    expect(darkPalette).toContain(".quest-enrollment-status.is-active");
    expect(darkPalette).toContain(".lesson-stage-card--check");
    expect(darkPalette).toContain("border-color: color-mix(in srgb, #A78BFA 32%");
    expect(darkPalette).not.toContain("#070a09");
    expect(darkPalette).not.toContain("#31d3c4");
    expect(darkPalette).not.toContain("#86efac");
  });

  it("enforces WCAG AA contrast tokens for Light muted/button/warning and Dark logout/active-icon", () => {
    expect(workspaceCss).toContain("--palette-text-muted:#5E6B64");
    expect(componentTokens).toContain("--v6-color-text-muted:#5E6B64");
    expect(workspaceCss).toContain("--warning:#92400E");
    expect(workspaceCss).toContain("color:var(--danger-strong,var(--danger))");
    expect(workspaceCss).toContain("color:var(--palette-on-primary,#FFFFFF)");

    // Light Mode text >= 4.5:1
    expect(contrastRatio("#5E6B64", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#5E6B64", "#F6F8F5")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#5E6B64", "#EEF3EC")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#FFFFFF", "#1573E2")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#92400E", "#FEF3C7")).toBeGreaterThanOrEqual(4.5);

    // Dark Mode logout text >= 4.5:1 and active sidebar icons >= 3.0:1
    expect(contrastRatio("#FCA5A5", "#3B2028")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#171022", "#A78BFA")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#171022", "#B7E432")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#6B8E0B", "#EEF3EC")).toBeGreaterThanOrEqual(3.0);
    expect(contrastRatio("#D9F99D", "#3B82F6")).toBeGreaterThanOrEqual(3.0);
    expect(contrastRatio("#0A0F0C", "#A3CB24")).toBeGreaterThanOrEqual(3.0);
    expect(contrastRatio("#FFFFFF", "#1677E8")).toBeGreaterThanOrEqual(3.0);
  });

  it("keeps the Student hero on its explicit Light blue and Dark violet contract", () => {
    const heroStart = workspaceCss.indexOf("/* Student dashboard hero: one authoritative");
    const heroEnd = workspaceCss.indexOf("/* ==========================================================================", heroStart);
    const heroRules = workspaceCss.slice(heroStart, heroEnd === -1 ? undefined : heroEnd);

    expect(heroRules).toContain("background:#3B82F6 !important");
    expect(heroRules).toContain("linear-gradient(135deg,#7C3AED 0%,#6D28D9 52%,#5B21B6 100%) !important");
    expect(heroRules).toContain("background-color:#6D28D9 !important");
    expect(heroRules).toContain("background:#B7E432 !important");
    expect(heroRules).toContain("color:#1E40AF !important");
    expect(heroRules).toContain("color:#5B21B6 !important");
    expect(heroRules).not.toMatch(/#84CC16|#8B70D8|#241638|#172554/);
    expect(workspaceCss).not.toContain("/* Student hero follows the same semantic palette");
  });

  it("keeps Login skip link, eye toggle, input focus ring, and header touch targets accessible in Light and Dark modes", () => {
    expect(workspaceCss).toContain("background: var(--v6-color-primary-btn, var(--v6-color-primary));");
    expect(workspaceCss).toContain("color: var(--v6-color-on-primary, #ffffff);");
    expect(workspaceCss).toContain(".v6-input:focus-visible{border-color:var(--v6-color-primary,#1677E8);outline:3px solid var(--v6-color-focus-ring,#1677E8);outline-offset:2px}");
    expect(workspaceCss).toContain("color:var(--v6-color-text-muted,#5e6b64)");
    expect(workspaceCss).toContain("background:var(--v6-color-surface-muted,#eef3ec);color:var(--v6-color-text,#18211d)");
    expect(workspaceCss).not.toContain("#294e64");
    expect(workspaceCss).not.toContain("#edf6fb");
    expect(workspaceCss).not.toContain("#327da5");
    expect(workspaceCss).toContain("min-width:48px; min-height:48px;");
    expect(workspaceCss).toContain("html[data-mode] .v6-auth-brandbar .workspace-theme-mode-button");

    // Dark Mode skip link uses the Violet primary with dark ink; eye toggle stays muted.
    expect(contrastRatio("#171022", "#A78BFA")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#9AA7A2", "#070A09")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#F5F7F6", "#1A2421")).toBeGreaterThanOrEqual(4.5);
    // Light Mode eye toggle (#5E6B64 on #FFFFFF)
    expect(contrastRatio("#5E6B64", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
  });

  it("enforces Final UI/UX audit regressions for danger tokens, mobile cascade isolation, and lesson/quiz buttons", () => {
    const lessonWorkspace = readFileSync(
      join(root, "src/app/student/lessons/[topicId]/workspace.tsx"),
      "utf8",
    );
    const quizRunner = readFileSync(
      join(root, "src/app/student/lessons/[topicId]/quiz/quiz-runner.tsx"),
      "utf8",
    );
    const loginTabs = readFileSync(join(root, "src/app/login-tabs.tsx"), "utf8");

    expect(workspaceCss).toContain("--danger-strong:#B91C1C;");
    expect(contrastRatio("#B91C1C", "#FEF2F2")).toBeGreaterThanOrEqual(4.5);
    expect(workspaceCss).toContain(".admin-operations-actions");
    expect(workspaceCss).toContain(".admin-danger-outline-button");
    expect(workspaceCss).toContain("background:var(--palette-primary-btn,var(--palette-primary)); color:var(--palette-on-primary,#fff);");

    // Ensure desktop sidebar active nav rules are scoped to >=761px so mobile bottom nav is not overridden
    expect(workspaceCss).toContain('@media (min-width:761px) {\n  html[data-theme][data-mode="light"] :is(');
    expect(workspaceCss).toContain('@media (min-width:761px) {\n  html[data-mode] :is(.admin-sidebar-link');
    expect(workspaceCss).toContain("@media (min-width:761px) {\n  .student-sidebar-nav");

    expect(lessonWorkspace).toContain("var(--v6-color-primary-btn");
    expect(lessonWorkspace).not.toContain("var(--background, white)");
    expect(quizRunner).toContain("var(--v6-color-primary-btn");
    expect(loginTabs).not.toContain("<style jsx global>");
  });

  it("includes Studio Kreatif Ringan SVG/CSS classes, honors prefers-reduced-motion, and keeps islands disabled", () => {
    const questMapDialog = readFileSync(
      join(root, "src/app/student/lessons/quest-map-dialog.tsx"),
      "utf8",
    );
    expect(questMapDialog).not.toContain("QuestMapArchipelago");
    expect(questMapDialog).not.toContain("quest-archipelago-stage");
    expect(workspaceCss).toContain(".studio-celebration");
    expect(workspaceCss).toContain(".studio-empty-state");
    expect(workspaceCss).toContain(".studio-cert-plaque");
    expect(workspaceCss).toContain(".v6-auth-stage");
    expect(workspaceCss).toContain("@media (prefers-reduced-motion: reduce)");
  });
  it("resolves live Preview contrast and touch-target audit fixes without breaking themes", () => {
    const parentHub = readFileSync(join(root, "src/app/student/parent-hub/page.tsx"), "utf8");
    const reportForm = readFileSync(
      join(root, "src/app/tutor/reports/[meetingId]/[studentId]/report-form.tsx"),
      "utf8",
    );
    const lessonWorkspace = readFileSync(
      join(root, "src/app/student/lessons/[topicId]/workspace.tsx"),
      "utf8",
    );
    expect(workspaceCss).toContain("--palette-text-muted:#9AA7A2");
    expect(workspaceCss).toContain("--palette-primary-text:#125FC0");
    expect(workspaceCss).toContain("color: #3F6212 !important;");
    expect(workspaceCss).toContain(".admin-billing-totals span { color:var(--palette-text-muted,var(--text-muted, #5E6B64));");
    expect(workspaceCss).toContain(".quest-workflow-map");
    expect(componentTokens).toContain("--v6-color-star-filled:#FACC15");
    expect(componentTokens).toContain("--v6-color-star-outline:#A16207");
    expect(componentTokens).toContain("--v6-color-star-outline:#D4A017");
    expect(componentTokens).toContain("--v6-color-success:#C4A5FD");
    expect(componentTokens).toContain("--v6-color-success-soft:rgba(167,139,250,.16)");
    expect(workspaceCss).toContain("--palette-success:#C4A5FD; --palette-success-soft:rgba(167,139,250,.16);");
    expect(workspaceCss).toContain("--success-tint:var(--palette-success-soft,var(--palette-accent-lime-soft));");
    expect(contrastRatio("#9AA7A2", "#10161A")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#9AA7A2", "#151C2C")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#6B8E0B", "#EEF3EC")).toBeGreaterThanOrEqual(3.0);
    expect(contrastRatio("#125FC0", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#3F6212", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(parentHub).not.toContain("#A77B13");
    expect(reportForm).not.toContain("#A77B13");
    expect(reportForm).toContain("className=\"tutor-class-back\"");
    expect(lessonWorkspace).toContain("var(--v6-color-success-text, #14532D)");
  });

  it("applies reduced-motion preferences globally in Light and Dark modes", () => {
    const scrollBehaviorIndex = workspaceCss.lastIndexOf("scroll-behavior: auto !important");
    const reducedMotionIndex = workspaceCss.lastIndexOf(
      "@media (prefers-reduced-motion: reduce)",
      scrollBehaviorIndex,
    );
    expect(reducedMotionIndex).toBeGreaterThan(-1);
    const reducedMotionRules = workspaceCss.slice(
      reducedMotionIndex,
      workspaceCss.indexOf("\n}", scrollBehaviorIndex) + 2,
    );
    expect(reducedMotionRules).toContain("*,");
    expect(reducedMotionRules).toContain("*::before");
    expect(reducedMotionRules).toContain("*::after");
    expect(reducedMotionRules).toContain("scroll-behavior: auto !important");
    expect(reducedMotionRules).toContain("animation-duration: 0.01ms !important");
    expect(reducedMotionRules).toContain("animation-iteration-count: 1 !important");
    expect(reducedMotionRules).toContain("transition-duration: 0.01ms !important");
    expect(reducedMotionRules).toContain("transition-delay: 0ms !important");
  });

  it("uses semantic warning and danger tokens independently from learning encouragement", () => {
    const accessDenied = readFileSync(join(root, "src/app/akses-ditolak/page.tsx"), "utf8");
    expect(componentTokens).toContain("--v6-color-warning:#92400E");
    expect(componentTokens).toContain("--v6-color-danger:#B91C1C");
    expect(componentTokens).toContain("--v6-color-warning:#FCD34D");
    expect(componentTokens).toContain("--v6-color-danger:#FCA5A5");
    expect(componentTokens).toContain(".v6-card--danger");
    expect(accessDenied).toContain('v6-auth-card v6-denied-card v6-card--danger');
    expect(accessDenied).not.toContain('tone="encourage"');
    expect(accessDenied).toContain('src="/logo/b2b-white-128.webp"');
    expect(accessDenied).toContain("v6-color-danger-border");
  });

  it("uses lime for every progress bar, gold-outlined yellow stars, red logout, and icon-only collapsed navigation", () => {
    const starRating = readFileSync(join(root, "src/components/ui/StarRating.tsx"), "utf8");
    const sessionLogout = readFileSync(join(root, "src/components/session-logout-button.tsx"), "utf8");
    const accessDeniedActions = readFileSync(join(root, "src/app/akses-ditolak/actions.tsx"), "utf8");
    const workspaceNav = readFileSync(join(root, "src/components/workspace-nav.tsx"), "utf8");
    const reportForm = readFileSync(
      join(root, "src/app/tutor/reports/[meetingId]/[studentId]/report-form.tsx"),
      "utf8",
    );

    expect(componentTokens).toContain("--v6-color-progress-fill:#B7E432");
    expect(componentTokens).toContain("--v6-color-star-filled:#FACC15");
    expect(componentTokens).toContain("--v6-color-star-outline:#A16207");
    expect(componentTokens).toContain("--v6-color-star-outline:#D4A017");
    expect(workspaceCss).toContain('[role="progressbar"] > :is(span,div)');
    expect(workspaceCss).toContain(".student-dashboard-progress-track > span");
    expect(workspaceCss).toContain(".quest-adventure-progress-track > span");
    expect(workspaceCss).toContain(".parent-hub-progress-track > span");
    expect(workspaceCss).toContain(".staff-preview-deck-track > span");
    expect(workspaceCss).toContain("background: #B7E432 !important;");
    expect(workspaceCss).toContain(".v6-star-icon path");
    expect(starRating).toContain("v6-star-icon--filled");
    expect(reportForm).toContain("WebkitTextStroke");
    expect(reportForm).toContain("var(--v6-color-star-filled, #FACC15)");
    expect(workspaceCss).toContain("color: var(--danger-strong, var(--v6-color-danger-text, #B91C1C)) !important;");
    expect(sessionLogout).toContain("workspace-logout-icon");
    expect(accessDeniedActions).toContain('className="v6-btn--danger"');
    expect(workspaceCss).toContain("html[data-theme][data-mode] .v6-btn--danger");
    expect(sessionLogout).toContain('aria-label={busy ? "Sedang keluar" : "Keluar"}');
    expect(workspaceNav).toContain("aria-label={item.label} title={item.label}");
    expect(workspaceCss).toContain(".workspace-nav-copy");
    expect(workspaceCss).toContain(".workspace-logout-button > span");
    expect(workspaceCss).toContain(".workspace-sidebar-toggle span");
  });

  it("matches the Dark Mode login primary action to the Student hero violet gradient", () => {
    expect(workspaceCss).toContain('html[data-theme="dark"][data-mode="dark"] body .v6-auth-card .v6-btn--primary');
    expect(workspaceCss).toContain('linear-gradient(135deg, #7C3AED 0%, #6D28D9 52%, #5B21B6 100%)');
    expect(workspaceCss).toContain('background-color: #6D28D9 !important;');
    expect(workspaceCss).toContain('color: #FFFFFF !important;');
    expect(workspaceCss).toContain('.v6-auth-card .v6-btn--primary:hover:not(:disabled)');
  });

  it("keeps the Light wordmark navy with a lime numeral, swaps Dark logo asset, and softens placeholders", () => {
    const loginTabs = readFileSync(join(root, "src/app/login-tabs.tsx"), "utf8");
    const adminShell = readFileSync(join(root, "src/components/admin-shell.tsx"), "utf8");
    const tutorShell = readFileSync(join(root, "src/components/tutor-shell.tsx"), "utf8");
    const studentShell = readFileSync(join(root, "src/components/student-shell.tsx"), "utf8");
    expect(loginTabs).toContain('v6-auth-brand-logo--dark" src="/logo/b2b-white-128.webp"');
    expect(adminShell).toContain('workspace-brand-logo--dark" src="/logo/b2b-white-128.webp"');
    for (const shell of [tutorShell, studentShell]) {
      expect(shell).toContain('workspace-brand-logo--dark" src="/logo/b2b-white-128.webp"');
    }
    expect(workspaceCss).toContain("color:#142B4F !important;");
    expect(workspaceCss).toContain("-webkit-text-fill-color:#84CC16 !important;");
    expect(workspaceCss).toContain('html[data-theme][data-mode="light"] :is(input,textarea,select)::placeholder');
    expect(workspaceCss).toContain("color:#667085 !important;");
    expect(workspaceCss).toContain('html[data-theme][data-mode="dark"] :is(input,textarea,select)::placeholder');
    expect(workspaceCss).toContain("color:#9B8FB3 !important;");
  });

  it("keeps the Admin header concise and removes inactive Light Mode nav outlines", () => {
    const adminShell = readFileSync(join(root, "src/components/admin-shell.tsx"), "utf8");
    expect(adminShell).not.toContain("<small>RUANG ADMIN</small>");
    expect(adminShell).toContain('<strong className="admin-topbar-title">Ruang Admin</strong>');
    expect(workspaceCss).toContain('html[data-mode="light"] .admin-sidebar-nav .workspace-nav-link:not(.is-active)');
    expect(workspaceCss).toContain("border-color:transparent !important;");
    expect(workspaceCss).toContain(".admin-sidebar-nav .workspace-nav-link.is-active");
    expect(workspaceCss).toContain(".admin-sidebar-nav .workspace-nav-link:focus-visible");
  });
  it("keeps Admin mobile navigation fixed at the bottom with six unique touch targets", () => {
    const adminShell = readFileSync(join(root, "src/components/admin-shell.tsx"), "utf8");
    expect(adminShell.match(/<SessionLogoutButton\b/g)).toHaveLength(1);
    expect(adminShell).toContain("mobileAction=");
    expect(workspaceCss).toContain("@media (max-width:760px) {\n  .admin-shell { display:block; min-height:100vh; }");
    expect(workspaceCss).toContain("position:fixed;\n    inset:auto 0 0;");
    expect(workspaceCss).toContain("grid-template-columns:repeat(6,minmax(0,1fr));");
    expect(workspaceCss).toContain("display:grid !important;\n    grid-template-columns:repeat(6,minmax(0,1fr));");
    expect(workspaceCss).toContain("min-height:64px;");
    expect(workspaceCss).toContain("env(safe-area-inset-bottom, 0px)");
    expect(workspaceCss).toContain("padding-bottom:calc(112px + env(safe-area-inset-bottom, 0px)) !important;");
  });
});

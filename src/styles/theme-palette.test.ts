import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const workspaceCss = readFileSync(join(root, "src/app/globals.css"), "utf8");
const componentTokens = readFileSync(join(root, "src/styles/v6-tokens.css"), "utf8");

describe("Bits2Bytes two-mode palette", () => {
  it("uses Blue as Light primary and Lime as Dark primary", () => {
    expect(workspaceCss).toContain('--palette-primary:#1677E8');
    expect(workspaceCss).toContain('--palette-primary:#B7E432');
    expect(componentTokens).toContain('--v6-color-primary:#1677E8');
    expect(componentTokens).toContain('--v6-color-primary:#B7E432');
  });

  it("keeps Teal secondary and Gold achievement semantics in both modes", () => {
    expect(workspaceCss).toContain('--palette-secondary:#087F78');
    expect(workspaceCss).toContain('--palette-tertiary:#A77B13');
    expect(workspaceCss).toContain('--palette-secondary:#31D3C4');
    expect(workspaceCss).toContain('--palette-tertiary:#DEBA4A');
    expect(workspaceCss).toContain('--theme-tertiary:var(--palette-tertiary)');
  });

  it("keeps the Student hero on its explicit Light blue and Dark lime contract", () => {
    const heroRules = workspaceCss.slice(
      workspaceCss.indexOf("/* Student dashboard hero: one authoritative"),
    );
    expect(heroRules).toContain('html[data-theme][data-mode="light"] body .student-content .student-dashboard-hero');
    expect(heroRules).toContain('html[data-theme][data-mode="dark"] body .student-content .student-dashboard-hero');
    expect(heroRules).toContain("#3B82F6");
    expect(heroRules).toContain("#84CC16");
    expect(heroRules).toContain("#1E40AF");
    expect(heroRules).toContain("#172033");
    expect(heroRules).not.toMatch(/#8B70D8|#241638|#172554/);
    expect(workspaceCss).not.toContain("/* Student hero follows the same semantic palette");
  });
});

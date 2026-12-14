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

  it("does not reintroduce hardcoded purple Student hero overrides", () => {
    const heroRules = workspaceCss.slice(
      workspaceCss.indexOf("/* Student hero follows the same semantic palette"),
      workspaceCss.indexOf("/* Staff topic preview"),
    );
    expect(heroRules).toContain("var(--palette-primary)");
    expect(heroRules).toContain("var(--palette-on-primary)");
    expect(heroRules).not.toMatch(/#8B70D8|#241638|#172554/);
  });
});

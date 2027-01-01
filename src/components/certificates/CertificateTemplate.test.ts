import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import CertificateTemplate, { type CertificateTier } from "./CertificateTemplate";

const base = {
  certificateNumber: "B2B-20261231-PREVIEW01",
  recipientName: "Nadia Pratama",
  moduleTitle: "Scratch Creative Explorer · Sample Module",
  score: 96,
  issueSource: "assessment" as const,
  issuedAt: "2026-12-31T05:00:00.000Z",
  issuerName: null,
  verificationQrDataUrl: "data:image/png;base64,FAKEQR",
  preview: true,
};

const descriptions: Record<CertificateTier, string> = {
  excellent: "For completing the module with strong problem-solving and standout project work.",
  achievement: "For completing all lessons and showing steady progress throughout the module.",
  completion: "For taking part in every session and completing this workshop program.",
  participant: "For joining the sessions with curiosity and completing this learning experience.",
};

describe("CertificateTemplate", () => {
  it.each<[CertificateTier, string, string, string]>([
    ["excellent", "Excellent", "Certificate of Excellence", "/certificate/emas.webp"],
    ["achievement", "Achievement", "Certificate of Achievement", "/certificate/emerald.webp"],
    ["completion", "Completion", "Certificate of Completion", "/certificate/teal.webp"],
    ["participant", "Participation", "Certificate of Participation", "/certificate/slate-blue.webp"],
  ])("renders the %s tier in English without exposing a score", (tier, label, title, batikAsset) => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier }));
    expect(html).toContain(label);
    expect(html).toContain(title);
    expect(html).toContain(descriptions[tier]);
    expect(html).toContain("Nadia Pratama");
    expect(html).toContain("B2B-20261231-PREVIEW01");
    expect(html).toContain("Scan to verify score &amp; learning details");
    expect(html).toContain("PRATINJAU · CONTOH");
    expect(html).not.toContain("LEARNING RECOGNITION");
    expect(html).toContain("December 31, 2026");
    expect(html).toContain("Academic Team, Bits2Bytes");
    expect(html).toContain('src="/logo/b2b-green-256.webp"');
    expect(html).toContain('alt="Logo resmi Bits2Bytes"');
    expect(html).toContain(`data-testid="certificate-batik"`);
    expect(html).toContain(`src="${batikAsset}"`);
    expect(html).not.toContain("Score");
    expect(html).not.toContain("96/100");
  });

  it("does not render any score even when a numeric score is supplied", () => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier: "achievement", score: 76 }));
    expect(html).not.toMatch(/(?:Score|Nilai)\s*\d+\/100/);
    expect(html).not.toContain("76/100");
  });

  it("keeps the four tier descriptions warm and concise", () => {
    for (const description of Object.values(descriptions)) {
      expect(description.length).toBeLessThanOrEqual(120);
      expect(description).toMatch(/\\.$/);
    }
  });

  it("keeps corner ornaments behind the content and outside the footer safe area", () => {
    const css = readFileSync(new URL("./CertificateTemplate.module.css", import.meta.url), "utf8");
    expect(css).toMatch(/\.cornerAccent\s*\{[^}]*z-index:\s*0/);
    expect(css).toMatch(/\.cornerAccent\s*\{[^}]*pointer-events:\s*none/);
    expect(css).toMatch(/\.frame\s*\{[^}]*z-index:\s*0/);
    expect(css).toMatch(/\.frame\s*\{[^}]*pointer-events:\s*none/);
    expect(css).toMatch(/\.footer\s*\{[^}]*z-index:\s*1/);
    expect(css).toMatch(/\.previewMark\s*\{[^}]*right:\s*72px/);
    expect(css).toContain(".previewMark { top: 8mm; right: 18mm; }");
    expect(css).toMatch(/\.batikSideLeft\s*\{[^}]*z-index:\s*0/);
    expect(css).toMatch(/\.batikSideLeft\s*\{[^}]*pointer-events:\s*none/);
    expect(css).toMatch(/\.batikSideLeft\s*\{[^}]*width:\s*auto/);
    expect(css).not.toMatch(/\.batikSideLeft\s*\{[^}]*border-right:/);
    expect(css).not.toMatch(/\.batikSideLeft\s*\{[^}]*box-shadow:/);
    expect(css).not.toContain(".sheet::before");
    expect(css).not.toContain("repeating-conic-gradient");
    expect(css).toContain("width: auto; height: calc(100% - 10mm); aspect-ratio: 1 / 4; object-fit: contain; object-position: left center;");
    expect(css).toContain("height: calc(100% - 50px);");
    expect(css).toContain("padding: 4.2% 6.2% 3.7% calc(19% + 16px);");
    expect(css).toContain("padding: 13mm 18mm 11mm calc(60mm + 16px) !important;");
    expect(css).not.toContain("object-fit: fill");
    expect(css).toMatch(/\.signature\s*\{[^}]*padding-right:\s*58px;[^}]*padding-bottom:\s*20px/);
    expect(css).toContain(".signature { padding-right: 18mm; padding-bottom: 6mm; }");
    expect(css).toMatch(/print-color-adjust:\s*exact\s*!important/);
    expect(css).toMatch(/\.cornerAccent\s*\{[^}]*right:\s*17px;[^}]*bottom:\s*17px/);
  });

  it("uses the Admin fallback when no issuer is stored", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "participant", issuerName: null }),
    );
    expect(html).toContain("Dwi Santoso S.T.");
    expect(html).toContain("Academic Team, Bits2Bytes");
  });
});

describe("Certificate PNG download control", () => {
  it("exports only the certificate sheet as a high-resolution PNG without browser print", () => {
    const source = readFileSync(
      new URL("../../app/admin/operations/certificates/[certificateId]/print/print-button.tsx", import.meta.url),
      "utf8",
    );
    expect(source).toContain('document.querySelector<HTMLElement>(\'[data-testid="certificate-sheet"]\')');
    expect(source).toContain('await document.fonts.ready');
    expect(source).toContain('await toPng(sheet, {');
    expect(source).toContain('pixelRatio: 3');
    expect(source).toContain('backgroundColor: "#ffffff"');
    expect(source).toContain('"Menyiapkan PNG..."');
    expect(source).toContain('link.download = `${certificateNumber}${tier ? `-${tier}` : ""}.png`');
    expect(source).toContain('await import("html-to-image")');
    expect(source).not.toContain("window.print()");
  });
});

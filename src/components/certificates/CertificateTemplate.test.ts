import { createElement } from "react";
import { describe, expect, it } from "vitest";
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

describe("CertificateTemplate", () => {
  it.each<[CertificateTier, string, string]>([
    ["excellent", "Excellent", "Certificate of Excellence"],
    ["achievement", "Achievement", "Certificate of Achievement"],
    ["completion", "Completion", "Certificate of Completion"],
    ["participant", "Participation", "Certificate of Participation"],
  ])("renders the %s tier in English without exposing a score", (tier, label, title) => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier }));
    expect(html).toContain(label);
    expect(html).toContain(title);
    expect(html).toContain("Nadia Pratama");
    expect(html).toContain("B2B-20261231-PREVIEW01");
    expect(html).toContain("Scan to verify score &amp; learning details");
    expect(html).toContain("PRATINJAU · CONTOH");
    expect(html).toContain('src="/logo/b2b-green-256.webp"');
    expect(html).toContain('alt="Logo resmi Bits2Bytes"');
    expect(html).not.toContain("Score");
    expect(html).not.toContain("96/100");
  });

  it("does not render any score even when a numeric score is supplied", () => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier: "achievement", score: 76 }));
    expect(html).not.toMatch(/(?:Score|Nilai)\s*\d+\/100/);
    expect(html).not.toContain("76/100");
  });

  it("uses the Admin fallback when no issuer is stored", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "participant", issuerName: null }),
    );
    expect(html).toContain("Dwi Santoso S.T.");
    expect(html).toContain("Tim Akademik Bits2Bytes");
  });
});

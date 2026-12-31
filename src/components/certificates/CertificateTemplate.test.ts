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
  ])("renders the %s tier in English", (tier, label, title) => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier }));
    expect(html).toContain(label);
    expect(html).toContain(title);
    expect(html).toContain("Nadia Pratama");
    expect(html).toContain("B2B-20261231-PREVIEW01");
    expect(html).toContain("Scan to verify");
    expect(html).toContain("PRATINJAU · CONTOH");
  });

  it("omits the score for a completion certificate", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "completion", issueSource: "manual", score: null }),
    );
    expect(html).not.toContain("Score");
  });

  it("shows the score for an assessment certificate", () => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier: "excellent" }));
    expect(html).toContain("Score");
    expect(html).toContain("96/100");
  });

  it("uses the Admin fallback when no issuer is stored", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "participant", issuerName: null }),
    );
    expect(html).toContain("Dwi Santoso S.T.");
    expect(html).toContain("Tim Akademik Bits2Bytes");
  });
});

import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import CertificateTemplate, { type CertificateTier } from "./CertificateTemplate";

const base = {
  certificateNumber: "B2B-20261231-PREVIEW01",
  recipientName: "Nadia Pratama",
  moduleTitle: "Scratch Creative Explorer · Contoh Modul",
  score: 96,
  issueSource: "assessment" as const,
  issuedAt: "2026-12-31T05:00:00.000Z",
  issuerName: "Tim Akademik Bits2Bytes",
  verificationQrDataUrl: "data:image/png;base64,FAKEQR",
  preview: true,
};

describe("CertificateTemplate", () => {
  it.each<[CertificateTier, string, string]>([
    ["excellent", "Unggul", "Sertifikat Penyelesaian Modul"],
    ["achievement", "Berprestasi", "Sertifikat Penyelesaian Modul"],
    ["completion", "Penyelesaian", "Sertifikat Keikutsertaan / Penyelesaian"],
    ["participant", "Partisipasi", "Sertifikat Penyelesaian Modul"],
  ])("renders the %s tier in Indonesian", (tier, label, title) => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier }));
    expect(html).toContain(label);
    expect(html).toContain(title);
    expect(html).toContain("Nadia Pratama");
    expect(html).toContain("B2B-20261231-PREVIEW01");
    expect(html).toContain("Pindai untuk verifikasi");
    expect(html).toContain("PRATINJAU · CONTOH");
  });

  it("omits the score for a completion certificate", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "completion", issueSource: "manual", score: null }),
    );
    expect(html).not.toContain("Nilai");
  });

  it("shows the score for an assessment certificate", () => {
    const html = renderToStaticMarkup(createElement(CertificateTemplate, { ...base, tier: "excellent" }));
    expect(html).toContain("Nilai");
    expect(html).toContain("96/100");
  });

  it("uses the Admin fallback when no issuer is stored", () => {
    const html = renderToStaticMarkup(
      createElement(CertificateTemplate, { ...base, tier: "participant", issuerName: null }),
    );
    expect(html).toContain("Admin Bits2Bytes");
  });
});

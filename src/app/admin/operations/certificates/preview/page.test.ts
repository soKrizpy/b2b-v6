import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getSignatureUrl: vi.fn(),
  toDataURL: vi.fn(),
  headers: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("qrcode", () => ({ default: { toDataURL: mocks.toDataURL } }));
vi.mock("@/lib/admin/certificate-signature", () => ({ getAdminCertificateSignatureUrl: mocks.getSignatureUrl }));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("../[certificateId]/print/print-button", () => ({ default: () => null }));

import CertificateTemplatePreviewPage, { metadata } from "./page";

describe("Admin certificate template preview", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SITE_URL = "https://bits2bytes.example";
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-preview" } });
    mocks.getSignatureUrl.mockResolvedValue(null);
    mocks.toDataURL.mockResolvedValue("data:image/png;base64,DUMMYQR");
    mocks.headers.mockResolvedValue(new Headers({ host: "preview.bits2bytes.example", "x-forwarded-proto": "https" }));
  });

  it("requires Admin before generating a preview QR", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthenticated", 401));
    await expect(CertificateTemplatePreviewPage({ searchParams: Promise.resolve({}) }))
      .rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.toDataURL).not.toHaveBeenCalled();
  });

  it.each([
    ["excellent", "Excellent"],
    ["achievement", "Achievement"],
    ["completion", "Completion"],
    ["participant", "Participation"],
  ])("renders the fictional %s sample", async (tier, label) => {
    const html = renderToStaticMarkup(await CertificateTemplatePreviewPage({
      searchParams: Promise.resolve({ tier }),
    }));
    expect(html).toContain("PRATINJAU · CONTOH");
    expect(html).toContain("B2B-20261231-PREVIEW01");
    expect(html).toContain("Nadia Pratama");
    expect(html).toContain(label);
    expect(html).not.toContain("Score");
    expect(html).not.toContain("96/100");
    expect(html).not.toContain("76/100");
    expect(html).not.toContain("48/100");
    expect(html).toContain("Scan to verify score &amp; learning details");
    expect(html).toContain('src="/logo/b2b-green-256.webp"');
    expect(html).toContain("Dwi Santoso S.T.");
    expect(html).toContain("DUMMYQR");
    expect(mocks.toDataURL).toHaveBeenCalledWith(
      "https://preview.bits2bytes.example/verify/certificate/00000000-0000-4000-8000-000000000001",
      expect.objectContaining({ margin: 1 }),
    );
  });

  it("defaults unknown tier query values to excellent", async () => {
    const html = renderToStaticMarkup(await CertificateTemplatePreviewPage({
      searchParams: Promise.resolve({ tier: "not-a-tier" }),
    }));
    expect(html).toContain("Excellent");
  });

  it("is excluded from search indexing", () => {
    expect(metadata).toMatchObject({ robots: { index: false, follow: false } });
  });
});

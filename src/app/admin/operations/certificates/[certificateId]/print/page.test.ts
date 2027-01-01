import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getAdminCertificateById: vi.fn(),
  getSignatureUrl: vi.fn(),
  toDataURL: vi.fn(),
  headers: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
  notFound: vi.fn(() => { throw new Error("NOT_FOUND"); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/certificates", () => ({ getAdminCertificateById: mocks.getAdminCertificateById }));
vi.mock("@/lib/admin/certificate-signature", () => ({ getAdminCertificateSignatureUrl: mocks.getSignatureUrl }));
vi.mock("qrcode", () => ({ default: { toDataURL: mocks.toDataURL } }));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect, notFound: mocks.notFound }));
vi.mock("./print-button", () => ({ default: () => null }));

import CertificatePrintPage from "./page";

const certificate = {
  id: 7,
  certificateNumber: "B2B-2026-0007",
  studentName: "Contoh Siswa",
  moduleTitle: "Begin to Scratch",
  score: 82,
  tier: "achievement",
  issueSource: "assessment",
  issuedAt: "2026-12-10T03:00:00Z",
  issuerName: null,
  verificationPath: "/verify/certificate/token-abc",
  verificationToken: "token-abc",
};

const render = async (id: string) => renderToStaticMarkup(await CertificatePrintPage({ params: Promise.resolve({ certificateId: id }) }));

describe("Admin certificate print page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SITE_URL = "https://bits2bytes.vercel.app";
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    mocks.getAdminCertificateById.mockResolvedValue(certificate);
    mocks.getSignatureUrl.mockResolvedValue("https://signed.example/signature.png");
    mocks.toDataURL.mockResolvedValue("data:image/png;base64,QR");
    mocks.headers.mockResolvedValue(new Headers({ host: "localhost:3000" }));
  });

  it("redirects unauthenticated users to the admin login", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthenticated", 401));
    await expect(render("7")).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.getAdminCertificateById).not.toHaveBeenCalled();
  });

  it("returns not found for a malformed id without reading data", async () => {
    await expect(render("abc")).rejects.toThrow("NOT_FOUND");
    expect(mocks.getAdminCertificateById).not.toHaveBeenCalled();
  });

  it("returns not found when the certificate does not exist", async () => {
    mocks.getAdminCertificateById.mockResolvedValue(null);
    await expect(render("999")).rejects.toThrow("NOT_FOUND");
  });

  it("renders stored certificate data and a QR pointing to its verification route", async () => {
    const html = await render("7");
    expect(html).toContain("Contoh Siswa");
    expect(html).toContain("Begin to Scratch");
    expect(html).toContain("Achievement");
    expect(html).not.toContain("82/100");
    expect(html).toContain("Scan to verify score &amp; learning details");
    expect(html).toContain('src="/logo/b2b-green-256.webp"');
    expect(html).toContain("B2B-2026-0007");
    expect(html).toContain("Dwi Santoso S.T.");
    expect(html).toContain("Academic Team, Bits2Bytes");
    expect(html).toContain("https://signed.example/signature.png");
    expect(html).toContain("data:image/png;base64,QR");
    expect(mocks.toDataURL).toHaveBeenCalledWith(
      "https://bits2bytes.vercel.app/verify/certificate/token-abc",
      expect.objectContaining({ margin: 1 }),
    );
  });

  it("refuses to print an unknown tier", async () => {
    mocks.getAdminCertificateById.mockResolvedValue({ ...certificate, tier: "mystery" });
    const html = await render("7");
    expect(html).toContain("Sertifikat belum dapat dicetak");
    expect(mocks.toDataURL).not.toHaveBeenCalled();
  });
});

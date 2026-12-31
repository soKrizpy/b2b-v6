import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  upload: vi.fn(),
  remove: vi.fn(),
  signatureUrl: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: () => true }));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: () => ({
    storage: { from: () => ({ upload: mocks.upload, remove: mocks.remove }) },
  }),
}));
vi.mock("@/lib/admin/certificate-signature", () => ({
  CERTIFICATE_SIGNATURE_BUCKET: "b2b-certificate-assets",
  CERTIFICATE_SIGNATURE_PATHS: ["admin-signature.png", "admin-signature.webp"],
  getAdminCertificateSignatureUrl: mocks.signatureUrl,
}));

import { GET, POST, DELETE } from "./route";

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
function uploadRequest(file: File) {
  const form = new FormData();
  form.set("signature", file);
  return new Request("https://bits2bytes.example/api/admin/certificate-signature", {
    method: "POST",
    body: form,
    headers: { origin: "https://bits2bytes.example" },
  });
}

describe("Admin certificate signature API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    mocks.upload.mockResolvedValue({ error: null });
    mocks.remove.mockResolvedValue({ error: null });
    mocks.signatureUrl.mockResolvedValue("https://signed.example/admin-signature.png");
  });

  it("requires Admin for signature reads", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthenticated", 401));
    const response = await GET();
    expect(response.status).toBe(401);
    expect(mocks.signatureUrl).not.toHaveBeenCalled();
  });

  it("accepts valid PNG bytes and stores them privately", async () => {
    const response = await POST(uploadRequest(new File([png], "signature.png", { type: "image/png" })));
    expect(response.status).toBe(200);
    expect(mocks.upload).toHaveBeenCalledWith("admin-signature.png", png, expect.objectContaining({
      contentType: "image/png",
      upsert: true,
    }));
    expect(mocks.remove).toHaveBeenCalledWith(["admin-signature.webp"]);
  });

  it("rejects SVG even when submitted as a file", async () => {
    const file = new File(["<svg></svg>"], "signature.svg", { type: "image/svg+xml" });
    const response = await POST(uploadRequest(file));
    expect(response.status).toBe(415);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("rejects a PNG MIME type with non-PNG content", async () => {
    const file = new File(["<html>not an image</html>"], "signature.png", { type: "image/png" });
    const response = await POST(uploadRequest(file));
    expect(response.status).toBe(415);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("rejects files larger than one MiB", async () => {
    const file = new File([new Uint8Array(1024 * 1024 + 1)], "large.png", { type: "image/png" });
    const response = await POST(uploadRequest(file));
    expect(response.status).toBe(413);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("removes both supported signature objects on Admin delete", async () => {
    const response = await DELETE(new Request("https://bits2bytes.example/api/admin/certificate-signature", {
      method: "DELETE",
      headers: { origin: "https://bits2bytes.example" },
    }));
    expect(response.status).toBe(200);
    expect(mocks.remove).toHaveBeenCalledWith(["admin-signature.png", "admin-signature.webp"]);
  });
});

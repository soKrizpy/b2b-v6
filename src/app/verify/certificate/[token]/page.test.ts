import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  notFound: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: mocks.notFound,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

import VerifyCertificatePage from "./page";

const VALID_TOKEN = "11111111-1111-4111-8111-111111111111";
const STUDENT_ID = "22222222-2222-4222-8222-222222222222";

function makeAdminClient({
  certificate,
  profile = { full_name: "Siti Aminah" },
  moduleData = { title: "Begin to Scratch" },
}: {
  certificate: Record<string, unknown> | null;
  profile?: Record<string, unknown> | null;
  moduleData?: Record<string, unknown> | null;
}) {
  return {
    from: vi.fn((table: string) => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn(async () => {
        if (table === "certificates") return { data: certificate, error: null };
        if (table === "profiles") return { data: profile, error: null };
        if (table === "modules") return { data: moduleData, error: null };
        return { data: null, error: null };
      }),
    })),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("/verify/certificate/[token] public verification", () => {
  it("shows score, tier, module, issue date and learning details without exposing private account data", async () => {
    mocks.createSupabaseAdminClient.mockReturnValue(
      makeAdminClient({
        certificate: {
          student_id: STUDENT_ID,
          module_id: 1,
          score: 92,
          tier: "excellent",
          certificate_number: "B2B-2026-0001",
          issued_at: "2026-12-05T00:00:00Z",
          learning_record: [
            { topic_title: "Variables and Sequences" },
            { title: "Events and Interaction" },
          ],
        },
        profile: {
          full_name: "Siti Aminah",
          email: "siti.private@example.com",
          whatsapp: "081234567890",
          mpin: "123456",
        },
      })
    );

    const html = renderToStaticMarkup(
      await VerifyCertificatePage({ params: Promise.resolve({ token: VALID_TOKEN }) })
    );
    expect(html).toContain("Sertifikat Valid");
    expect(html).toContain("B2B-2026-0001");
    expect(html).toContain("Siti Aminah");
    expect(html).toContain("Begin to Scratch");
    expect(html).toContain("92/100");
    expect(html).toContain("Excellent");
    expect(html).toContain("5 Desember 2026");
    expect(html).toContain("Detail pembelajaran");
    expect(html).toContain("Variables and Sequences");
    expect(html).toContain("Events and Interaction");
    expect(html).not.toContain(STUDENT_ID);
    expect(html).not.toContain("siti.private@example.com");
    expect(html).not.toContain("081234567890");
    expect(html).not.toContain("123456");
    expect(html).not.toContain("whatsapp");
    expect(html).not.toContain("123456");
  });

  it("shows Belum dinilai if certificate score is empty", async () => {
    mocks.createSupabaseAdminClient.mockReturnValue(
      makeAdminClient({
        certificate: {
          student_id: STUDENT_ID,
          module_id: 1,
          score: null,
          tier: "achievement",
          certificate_number: "B2B-2026-0002",
          issued_at: "2026-12-05T00:00:00Z",
          learning_record: null,
        },
      })
    );
    const html = renderToStaticMarkup(
      await VerifyCertificatePage({ params: Promise.resolve({ token: VALID_TOKEN }) })
    );
    expect(html).toContain("Belum dinilai");
    expect(html).toContain("Detail pembelajaran tidak tersedia");
    expect(html).not.toContain("null/100");
  });

  it("keeps the numeric score available on verification for completion certificates", async () => {
    mocks.createSupabaseAdminClient.mockReturnValue(
      makeAdminClient({
        certificate: {
          student_id: STUDENT_ID,
          module_id: 1,
          score: 76,
          tier: "completion",
          certificate_number: "B2B-2026-0003",
          issued_at: "2026-12-05T00:00:00Z",
          learning_record: ["Workshop practice"],
        },
      })
    );
    const html = renderToStaticMarkup(
      await VerifyCertificatePage({ params: Promise.resolve({ token: VALID_TOKEN }) })
    );
    expect(html).toContain("Completion");
    expect(html).toContain("76/100");
    expect(html).toContain("Workshop practice");
  });

  it("rejects malformed or unknown tokens with notFound", async () => {
    await expect(
      VerifyCertificatePage({ params: Promise.resolve({ token: "not-a-uuid" }) })
    ).rejects.toThrow("NOT_FOUND");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();

    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient({ certificate: null }));
    await expect(
      VerifyCertificatePage({ params: Promise.resolve({ token: VALID_TOKEN }) })
    ).rejects.toThrow("NOT_FOUND");
  });
});

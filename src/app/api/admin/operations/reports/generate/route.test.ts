import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getMonthlyReportWorkspace: vi.fn(),
  isGeminiMonthlyReportConfigured: vi.fn(),
  generateGeminiMonthlyReportDraft: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/monthly-reports", () => ({
  getMonthlyReportWorkspace: mocks.getMonthlyReportWorkspace,
}));
vi.mock("@/lib/ai/gemini-monthly-report", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/ai/gemini-monthly-report")>();
  return {
    ...actual,
    isGeminiMonthlyReportConfigured: mocks.isGeminiMonthlyReportConfigured,
    generateGeminiMonthlyReportDraft: mocks.generateGeminiMonthlyReportDraft,
  };
});

import { POST } from "./route";

const STUDENT_ID = "11111111-1111-4111-8111-111111111111";

function postReq() {
  return new Request("https://app.example.test/api/admin/operations/reports/generate", {
    method: "POST",
    headers: {
      origin: "https://app.example.test",
      host: "app.example.test",
      "content-type": "application/json",
    },
    body: JSON.stringify({ studentId: STUDENT_ID, monthYear: "2026-12" }),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.isGeminiMonthlyReportConfigured.mockReturnValue(true);
  mocks.getMonthlyReportWorkspace.mockResolvedValue([
    {
      studentId: STUDENT_ID,
      studentName: "Raka",
      tutorId: "tutor-1",
      period: "2026-12",
      sessions: [
        {
          meetingId: 1,
          date: "2026-12-01T09:00:00Z",
          meetingTitle: "Sesi 1",
          topicTitle: "Topik 1",
          tutorName: "Kak Rifki",
          taughtContent: "Gerak dasar",
          strengths: "Cepat paham",
          difficulties: "",
          feedback: "Bagus",
          nextPractice: "Lanjut loop",
          tutorNote: "Aktif",
          evaluation: { participation: 5 },
        },
      ],
      evaluation: null,
    },
  ]);
});

describe("POST /api/admin/operations/reports/generate", () => {
  it("returns 403 for non-admin without calling Gemini", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden", 403));
    const response = await POST(postReq());
    expect(response.status).toBe(403);
    expect(mocks.generateGeminiMonthlyReportDraft).not.toHaveBeenCalled();
  });

  it("returns HTTP 429 with a friendly Indonesian message when Gemini free tier rate limit is reached", async () => {
    mocks.generateGeminiMonthlyReportDraft.mockRejectedValue(new Error("GEMINI_RATE_LIMIT"));
    const response = await POST(postReq());
    expect(response.status).toBe(429);
    const body = (await response.json()) as { error?: string };
    expect(body.error).toContain("Batas penggunaan Gemini Free Tier sedang tercapai");
  });

  it("returns server-generated draft without leaking any API key", async () => {
    mocks.generateGeminiMonthlyReportDraft.mockResolvedValue({
      summary: "Perkembangan sangat baik sepanjang bulan ini.",
      strengths: "Mandiri dan kreatif.",
      nextGoals: "Pelajari loop bertingkat.",
      rating: "Baik",
    });
    const response = await POST(postReq());
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).toContain("Perkembangan sangat baik sepanjang bulan ini.");
    expect(text).not.toContain("GEMINI_API_KEY");
  });
});

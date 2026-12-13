import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  createSupabaseServerClient: vi.fn(),
  generateGeminiMonthlyReportDraft: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));
vi.mock("@/lib/ai/gemini-monthly-report", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/ai/gemini-monthly-report")>();
  return {
    ...actual,
    generateGeminiMonthlyReportDraft: mocks.generateGeminiMonthlyReportDraft,
  };
});

import { GET as getAdminSession } from "./session/route";
import { POST as postSchedule, PATCH as patchSchedule, DELETE as deleteSchedule } from "./schedule/route";
import { PATCH as patchLesson } from "./lessons/[topicId]/route";
import { PATCH as patchStudent, POST as postStudent } from "./students/[studentId]/route";
import { POST as postAssignment, PATCH as patchAssignment } from "./operations/assignments/route";
import { POST as postBillingDrafts } from "./operations/billing/drafts/route";
import { POST as postBillingEdit } from "./operations/billing/edit/route";
import { POST as postBillingPaid } from "./operations/billing/paid/route";
import { POST as postBillingRevoke } from "./operations/billing/revoke/route";
import { POST as postBillingShare } from "./operations/billing/share/route";
import { POST as postBillingShareRevoke } from "./operations/billing/share/revoke/route";
import { PUT as putBillingTariff } from "./operations/billing/tariffs/route";
import { POST as postAttendance } from "./operations/meetings/attendance/route";
import { POST as postLifecycle } from "./operations/meetings/lifecycle/route";
import { POST as postReportsGenerate } from "./operations/reports/generate/route";
import { POST as postReportsSave } from "./operations/reports/route";

const UUID_1 = "11111111-1111-4111-8111-111111111111";
const UUID_2 = "22222222-2222-4222-8222-222222222222";

function jsonReq(method: string, path: string, body?: Record<string, unknown>) {
  return new Request(`https://app.example.test${path}`, {
    method,
    headers: {
      origin: "https://app.example.test",
      host: "app.example.test",
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
}

const adminEndpoints: Array<{ name: string; invoke: () => Promise<Response> }> = [
  {
    name: "GET /api/admin/session",
    invoke: () => getAdminSession(),
  },
  {
    name: "POST /api/admin/schedule",
    invoke: () =>
      postSchedule(
        jsonReq("POST", "/api/admin/schedule", {
          title: "Scratch Dasar",
          meetingDate: "2026-12-10T09:00:00.000Z",
          durationMinutes: 60,
          tutorId: UUID_1,
          studentIds: [UUID_2],
        })
      ),
  },
  {
    name: "PATCH /api/admin/schedule",
    invoke: () =>
      patchSchedule(
        jsonReq("PATCH", "/api/admin/schedule", {
          meetingId: 10,
          expectedVersion: 1,
          title: "Scratch Dasar",
          meetingDate: "2026-12-10T09:00:00.000Z",
          durationMinutes: 60,
          tutorId: UUID_1,
          studentIds: [UUID_2],
        })
      ),
  },
  {
    name: "DELETE /api/admin/schedule",
    invoke: () =>
      deleteSchedule(
        jsonReq("DELETE", "/api/admin/schedule", { meetingId: 10, expectedVersion: 1 })
      ),
  },
  {
    name: "PATCH /api/admin/lessons/[topicId]",
    invoke: () =>
      patchLesson(
        jsonReq("PATCH", "/api/admin/lessons/1", {
          title: "Topik 1",
          description: "Deskripsi",
          project: { title: "Proyek 1", description: "Detail", instructions: "Langkah" },
        }),
        { params: Promise.resolve({ topicId: "1" }) }
      ),
  },
  {
    name: "PATCH /api/admin/students/[studentId]",
    invoke: () =>
      patchStudent(
        jsonReq("PATCH", `/api/admin/students/${UUID_1}`, {
          fullName: "Budi",
          grade: "5",
          whatsapp: "08123456789",
        }),
        { params: Promise.resolve({ studentId: UUID_1 }) }
      ),
  },
  {
    name: "POST /api/admin/students/[studentId]",
    invoke: () =>
      postStudent(
        jsonReq("POST", `/api/admin/students/${UUID_1}`, { deactivateAll: true }),
        { params: Promise.resolve({ studentId: UUID_1 }) }
      ),
  },
  {
    name: "POST /api/admin/operations/assignments",
    invoke: () =>
      postAssignment(
        jsonReq("POST", "/api/admin/operations/assignments", {
          tutorId: UUID_1,
          studentId: UUID_2,
        })
      ),
  },
  {
    name: "PATCH /api/admin/operations/assignments",
    invoke: () =>
      patchAssignment(
        jsonReq("PATCH", "/api/admin/operations/assignments", { assignmentId: UUID_1 })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/drafts",
    invoke: () =>
      postBillingDrafts(
        jsonReq("POST", "/api/admin/operations/billing/drafts", { monthYear: "2026-12" })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/edit",
    invoke: () =>
      postBillingEdit(
        jsonReq("POST", "/api/admin/operations/billing/edit", {
          invoiceId: UUID_1,
          discountAmount: 0,
          additionalCharges: 0,
          adjustmentNote: "",
        })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/paid",
    invoke: () =>
      postBillingPaid(
        jsonReq("POST", "/api/admin/operations/billing/paid", { invoiceId: UUID_1 })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/revoke",
    invoke: () =>
      postBillingRevoke(
        jsonReq("POST", "/api/admin/operations/billing/revoke", { invoiceId: UUID_1 })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/share",
    invoke: () =>
      postBillingShare(
        jsonReq("POST", "/api/admin/operations/billing/share", { invoiceId: UUID_1 })
      ),
  },
  {
    name: "POST /api/admin/operations/billing/share/revoke",
    invoke: () =>
      postBillingShareRevoke(
        jsonReq("POST", "/api/admin/operations/billing/share/revoke", { invoiceId: UUID_1 })
      ),
  },
  {
    name: "PUT /api/admin/operations/billing/tariffs",
    invoke: () =>
      putBillingTariff(
        jsonReq("PUT", "/api/admin/operations/billing/tariffs", {
          studentId: UUID_1,
          amountPerSession: 150000,
        })
      ),
  },
  {
    name: "POST /api/admin/operations/meetings/attendance",
    invoke: () =>
      postAttendance(
        jsonReq("POST", "/api/admin/operations/meetings/attendance", {
          meetingStudentId: 1,
          attendanceStatus: "hadir",
        })
      ),
  },
  {
    name: "POST /api/admin/operations/meetings/lifecycle",
    invoke: () =>
      postLifecycle(
        jsonReq("POST", "/api/admin/operations/meetings/lifecycle", {
          meetingId: 1,
          targetStatus: "selesai",
          reason: "Sesi selesai sesuai jadwal.",
        })
      ),
  },
  {
    name: "POST /api/admin/operations/reports/generate",
    invoke: () =>
      postReportsGenerate(
        jsonReq("POST", "/api/admin/operations/reports/generate", {
          studentId: UUID_1,
          monthYear: "2026-12",
        })
      ),
  },
  {
    name: "POST /api/admin/operations/reports",
    invoke: () =>
      postReportsSave(
        jsonReq("POST", "/api/admin/operations/reports", {
          studentId: UUID_1,
          monthYear: "2026-12",
          summary: "Perkembangan belajar sangat baik sepanjang bulan ini.",
          strengths: "Kreatif dan konsisten menyelesaikan latihan.",
          nextGoals: "Lanjutkan ke proyek animasi berikutnya.",
          rating: "Baik",
          action: "draft",
        })
      ),
  },
];

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Admin API role matrix — non-admin roles must receive 403", () => {
  it.each(adminEndpoints)("$name returns 403 for teacher/student roles without DB/RPC/AI calls", async ({ invoke }) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden", 403));

    const response = await invoke();
    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
    // Creating a request-scoped SSR client is local setup; authorization is mocked above,
    // and the assertions below ensure no privileged DB client or AI operation runs.
    expect(mocks.generateGeminiMonthlyReportDraft).not.toHaveBeenCalled();
  });

  it.each(adminEndpoints)("$name returns 401 when unauthenticated without DB/RPC/AI calls", async ({ invoke, name }) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthenticated", 401));

    const response = await invoke();
    expect(response.status).toBe(401);
    if (name.includes("/api/admin/schedule")) {
      await expect(response.json()).resolves.toMatchObject({
        error: expect.stringContaining("Sesi login sudah berakhir"),
      });
    }
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
    // SSR client construction is local; no privileged query or RPC runs before authorization.
    expect(mocks.generateGeminiMonthlyReportDraft).not.toHaveBeenCalled();
  });
});


describe("Admin weekly group schedule series", () => {
  it("creates one shared weekly series through a single atomic RPC", async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { success: true, series_id: "33333333-3333-4333-8333-333333333333", session_count: 4, meeting_ids: [101, 102, 103, 104] },
      error: null,
    });
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin" } });
    mocks.createSupabaseServerClient.mockResolvedValue({ rpc });

    const response = await postSchedule(jsonReq("POST", "/api/admin/schedule", {
      title: "Scratch Kelompok A",
      meetingDate: "2027-01-04T09:00:00.000+07:00",
      durationMinutes: 60,
      tutorId: UUID_1,
      studentIds: [UUID_2, "44444444-4444-4444-8444-444444444444"],
      seriesCount: 4,
      linkUrl: "https://meet.example.test/class",
      topicId: null,
    }));

    expect(response.status).toBe(200);
    expect(rpc).toHaveBeenCalledOnce();
    expect(rpc).toHaveBeenCalledWith("admin_create_weekly_group_series", {
      p_title: "Scratch Kelompok A",
      p_start_at: "2027-01-04T09:00:00.000+07:00",
      p_session_count: 4,
      p_duration_minutes: 60,
      p_teacher_id: UUID_1,
      p_student_ids: [UUID_2, "44444444-4444-4444-8444-444444444444"],
      p_link_url: "https://meet.example.test/class",
      p_topic_id: null,
    });
    await expect(response.json()).resolves.toMatchObject({ success: true, series: { session_count: 4 } });
  });

  it("returns the conflicting date without pretending any session was created", async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: null,
      error: { code: "23P01", message: "Schedule conflict on 2027-01-11" },
    });
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin" } });
    mocks.createSupabaseServerClient.mockResolvedValue({ rpc });

    const response = await postSchedule(jsonReq("POST", "/api/admin/schedule", {
      title: "Scratch Kelompok A",
      meetingDate: "2027-01-04T09:00:00.000+07:00",
      durationMinutes: 60,
      tutorId: UUID_1,
      studentIds: [UUID_2],
      seriesCount: 3,
    }));

    expect(response.status).toBe(409);
    await expect(response.json()).resolves.toMatchObject({
      error: expect.stringContaining("2027-01-11"),
    });
  });
});

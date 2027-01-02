import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  requireTeacher: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error("REDIRECT:" + path);
  }),
  notFound: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  createSupabaseAdminClient: vi.fn(),
  createSupabaseServerClient: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return {
    ...actual,
    requireAdmin: mocks.requireAdmin,
    requireTeacher: mocks.requireTeacher,
  };
});
vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
  notFound: mocks.notFound,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));
vi.mock("next/link", () => ({ default: "a" }));

import AdminLayout from "./admin/layout";
import AdminOverviewPage from "./admin/page";
import AdminStudentsPage from "./admin/students/page";
import AdminStudentEditPage from "./admin/students/[studentId]/edit/page";
import AdminUsersPage from "./admin/users/page";
import AdminTutorsPage from "./admin/users/tutors/page";
import AdminSchedulePage from "./admin/schedule/page";
import AdminLessonsPage from "./admin/lessons/page";
import AdminOperationsPage from "./admin/operations/page";
import AdminBillingPage from "./admin/operations/billing/page";
import AdminBillingTariffsPage from "./admin/operations/billing/tariffs/page";
import AdminMonthlyReportsPage from "./admin/operations/reports/page";
import AdminMeetingsPage from "./admin/operations/meetings/page";
import AdminAssignmentsPage from "./admin/operations/assignments/page";
import AdminCertificatesPage from "./admin/operations/certificates/page";

import TutorLayout from "./tutor/layout";
import TutorHomePage from "./tutor/page";
import TutorClassPage from "./tutor/classes/[meetingId]/page";
import TutorReportsPage from "./tutor/reports/page";
import TutorReportPage from "./tutor/reports/[meetingId]/[studentId]/page";

const validUuid = "11111111-1111-4111-8111-111111111111";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Fase 4A role matrix — /admin and /tutor pages", () => {
  const adminRoutes: Array<{ name: string; run: () => Promise<unknown>; redirectTo: string }> = [
    { name: "/admin/layout", run: () => AdminLayout({ children: null }), redirectTo: "/akses-ditolak" },
    { name: "/admin", run: () => AdminOverviewPage({ searchParams: Promise.resolve({}) }), redirectTo: "/admin/login" },
    { name: "/admin/students", run: () => AdminStudentsPage({}), redirectTo: "/admin/login" },
    {
      name: "/admin/students/[studentId]/edit",
      run: () => AdminStudentEditPage({ params: Promise.resolve({ studentId: validUuid }) }),
      redirectTo: "/admin/login",
    },
    { name: "/admin/users", run: () => AdminUsersPage(), redirectTo: "/admin/login" },
    { name: "/admin/users/tutors", run: () => AdminTutorsPage(), redirectTo: "/admin/login" },
    {
      name: "/admin/schedule",
      run: () => AdminSchedulePage({ searchParams: Promise.resolve({}) }),
      redirectTo: "/admin/login",
    },
    { name: "/admin/lessons", run: () => AdminLessonsPage({}), redirectTo: "/admin/login" },
    { name: "/admin/operations", run: () => AdminOperationsPage(), redirectTo: "/admin/login" },
    { name: "/admin/operations/billing", run: () => AdminBillingPage({ searchParams: Promise.resolve({}) }), redirectTo: "/admin/login" },
    { name: "/admin/operations/billing/tariffs", run: () => AdminBillingTariffsPage(), redirectTo: "/admin/login" },
    {
      name: "/admin/operations/reports",
      run: () => AdminMonthlyReportsPage({ searchParams: Promise.resolve({}) }),
      redirectTo: "/admin/login",
    },
    {
      name: "/admin/operations/meetings",
      run: () => AdminMeetingsPage({ searchParams: Promise.resolve({}) }),
      redirectTo: "/admin/login",
    },
    { name: "/admin/operations/assignments", run: () => AdminAssignmentsPage(), redirectTo: "/admin/login" },
    { name: "/admin/operations/certificates", run: () => AdminCertificatesPage(), redirectTo: "/admin/login" },
  ];

  const tutorRoutes: Array<{ name: string; run: () => Promise<unknown>; redirectTo: string }> = [
    { name: "/tutor/layout", run: () => TutorLayout({ children: null }), redirectTo: "/akses-ditolak" },
    { name: "/tutor", run: () => TutorHomePage(), redirectTo: "/tutor/login" },
    {
      name: "/tutor/classes/[meetingId]",
      run: () => TutorClassPage({ params: Promise.resolve({ meetingId: "1" }) }),
      redirectTo: "/tutor/login",
    },
    { name: "/tutor/reports", run: () => TutorReportsPage({}), redirectTo: "/tutor/login" },
    {
      name: "/tutor/reports/[meetingId]/[studentId]",
      run: () => TutorReportPage({ params: Promise.resolve({ meetingId: "1", studentId: validUuid }) }),
      redirectTo: "/tutor/login",
    },
  ];

  it.each(adminRoutes)(
    "$name blocks unauthenticated (401) and non-admin (403: teacher/student) before DB queries",
    async ({ run, redirectTo }) => {
      for (const status of [401, 403] as const) {
        vi.clearAllMocks();
        mocks.requireAdmin.mockRejectedValue(
          new AuthorizationError(status === 401 ? "Unauthenticated" : "Forbidden", status)
        );
        await expect(run()).rejects.toThrow("REDIRECT:" + redirectTo);
        expect(mocks.requireAdmin).toHaveBeenCalledOnce();
        expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
        expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
      }
    }
  );

  it.each(tutorRoutes)(
    "$name blocks unauthenticated (401) and non-tutor (403: admin/student) before DB queries",
    async ({ run, redirectTo }) => {
      for (const status of [401, 403] as const) {
        vi.clearAllMocks();
        mocks.requireTeacher.mockRejectedValue(
          new AuthorizationError(status === 401 ? "Unauthenticated" : "Forbidden", status)
        );
        await expect(run()).rejects.toThrow("REDIRECT:" + redirectTo);
        expect(mocks.requireTeacher).toHaveBeenCalledOnce();
        expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
        expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
      }
    }
  );
});

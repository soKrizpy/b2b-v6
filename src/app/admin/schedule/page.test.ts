import { beforeEach, describe, expect, it, vi } from "vitest";
const { requireAdmin, getCalendar, redirect, TestAuthorizationError } = vi.hoisted(() => {
 class TestAuthorizationError extends Error {
  status: 401 | 403;
  constructor(message: string, status: 401 | 403) { super(message); this.status = status; }
 }
 return { requireAdmin: vi.fn(), getCalendar: vi.fn(), redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }), TestAuthorizationError };
});
vi.mock("@/lib/auth/require-admin", () => ({ AuthorizationError: TestAuthorizationError, requireAdmin }));
vi.mock("@/lib/admin/schedule-calendar", () => ({ getAdminScheduleCalendar: getCalendar }));
vi.mock("next/navigation", () => ({ redirect }));
import AdminSchedulePage from "./page";
describe("Admin schedule page", () => {
 beforeEach(() => { vi.clearAllMocks(); requireAdmin.mockResolvedValue({}); getCalendar.mockResolvedValue({ events: [], tutors: [], students: [] }); });
 it("requires an Admin session", async () => { requireAdmin.mockRejectedValue(new TestAuthorizationError("no", 401)); await expect(AdminSchedulePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/admin/login"); });
 it("loads the requested valid month", async () => { const result = await AdminSchedulePage({ searchParams: Promise.resolve({ month: "2026-12" }) }); expect(getCalendar).toHaveBeenCalledWith("2026-12"); expect(result).toBeTruthy(); });
 it("falls back to current month for invalid input", async () => { await AdminSchedulePage({ searchParams: Promise.resolve({ month: "2026-99" }) }); expect(getCalendar).toHaveBeenCalledWith(expect.stringMatching(/^\d{4}-\d{2}$/)); });
});

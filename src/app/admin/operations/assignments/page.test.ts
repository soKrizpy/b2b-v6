import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getTutorAssignmentWorkspace: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/tutor-assignments", () => ({ getTutorAssignmentWorkspace: mocks.getTutorAssignmentWorkspace }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("@/components/session-logout-button", () => ({ default: () => null }));
vi.mock("./assignment-manager", () => ({ default: () => null }));

import AdminAssignmentsPage from "./page";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.getTutorAssignmentWorkspace.mockResolvedValue({ tutors: [], students: [], assignments: [] });
});

describe("Admin Tutor Assignment page authorization", () => {
  it.each([401, 403])("redirects unauthorized status %i before loading assignments", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminAssignmentsPage()).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.getTutorAssignmentWorkspace).not.toHaveBeenCalled();
  });
  it("loads assignment data only after Admin authorization", async () => {
    await expect(AdminAssignmentsPage()).resolves.toBeTruthy();
    expect(mocks.getTutorAssignmentWorkspace).toHaveBeenCalledOnce();
  });
});

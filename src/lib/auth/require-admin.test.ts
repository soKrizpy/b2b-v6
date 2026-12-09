import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ createSupabaseServerClient: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

import { AuthorizationError, requireAdmin, requireStudent, requireTeacher } from "./require-admin";

function setup(input: {
  user?: Record<string, unknown> | null;
  profileRole?: string | null;
  profileError?: Error | null;
} = {}) {
  const getUser = vi.fn().mockResolvedValue({
    data: { user: input.user === undefined ? { id: "user-1" } : input.user }, error: null,
  });
  const maybeSingle = vi.fn().mockResolvedValue({
    data: input.profileRole ? { role: input.profileRole } : null, error: input.profileError ?? null,
  });
  const eq = vi.fn().mockReturnValue({ maybeSingle });
  const select = vi.fn().mockReturnValue({ eq });
  const from = vi.fn().mockReturnValue({ select });
  mocks.createSupabaseServerClient.mockResolvedValue({ auth: { getUser }, from });
  return { getUser, from, select, eq, maybeSingle };
}

beforeEach(() => vi.clearAllMocks());

describe("trusted server-side role guard", () => {
  it("authorizes Admin only from the caller's trusted profiles.role, never user_metadata", async () => {
    const fakes = setup({ user: { id: "user-1", user_metadata: { role: "admin" } }, profileRole: "student" });
    await expect(requireAdmin()).rejects.toBeInstanceOf(AuthorizationError);
    await expect(requireAdmin()).rejects.toHaveProperty("status", 403);
    expect(fakes.from).toHaveBeenCalledWith("profiles");
    expect(fakes.select).toHaveBeenCalledWith("role, full_name");
    expect(fakes.eq).toHaveBeenCalledWith("id", "user-1");
  });

  it("returns the Auth user when the trusted database profile is Admin", async () => {
    setup({ user: { id: "admin-1", user_metadata: { role: "student" } }, profileRole: "admin" });
    await expect(requireAdmin()).resolves.toMatchObject({ user: { id: "admin-1" } });
  });

  it("authorizes Tutor only when the trusted profile role is teacher", async () => {
    setup({ user: { id: "tutor-1", user_metadata: { role: "admin" } }, profileRole: "teacher" });
    await expect(requireTeacher()).resolves.toMatchObject({ user: { id: "tutor-1" } });
  });

  it("rejects a student profile from the Tutor guard", async () => {
    setup({ user: { id: "student-1" }, profileRole: "student" });
    await expect(requireTeacher()).rejects.toMatchObject({ status: 403 });
  });

  it("authorizes a student only when the trusted profile role is student", async () => {
    setup({ user: { id: "student-1", user_metadata: { role: "admin" } }, profileRole: "student" });
    await expect(requireStudent()).resolves.toMatchObject({ user: { id: "student-1" } });
  });

  it("rejects missing Auth sessions before querying profiles", async () => {
    const fakes = setup({ user: null, profileRole: "admin" });
    await expect(requireAdmin()).rejects.toMatchObject({ status: 401 });
    expect(fakes.from).not.toHaveBeenCalled();
    expect(fakes.getUser).toHaveBeenCalledTimes(1);
  });

  it("fails closed when the profile query errors", async () => {
    setup({ user: { id: "admin-1" }, profileError: new Error("database unavailable") });
    await expect(requireAdmin()).rejects.toThrow("Unable to verify account authorization.");
  });

  it("rejects profiles with no trusted role", async () => {
    setup({ user: { id: "user-1" }, profileRole: null });
    await expect(requireStudent()).rejects.toMatchObject({ status: 403 });
  });
});

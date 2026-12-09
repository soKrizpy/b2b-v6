import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  requireTeacher: vi.fn(),
  requireStudent: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error("REDIRECT:" + path);
  }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return {
    ...actual,
    requireAdmin: mocks.requireAdmin,
    requireTeacher: mocks.requireTeacher,
    requireStudent: mocks.requireStudent,
  };
});
vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/components/admin-shell", () => ({
  default: ({ children }: { children: unknown }) => createElement("div", { "data-shell": "admin" }, children as never),
}));
vi.mock("@/components/tutor-shell", () => ({
  default: ({ children }: { children: unknown }) => createElement("div", { "data-shell": "tutor" }, children as never),
}));
vi.mock("@/components/student-shell", () => ({
  default: ({ children }: { children: unknown }) => createElement("div", { "data-shell": "student" }, children as never),
}));
vi.mock("@/styles/v6-tokens.css", () => ({}));

import AdminLayout from "./admin/layout";
import TutorLayout from "./tutor/layout";
import StudentLayout from "./student/layout";
import AccessDeniedPage from "./akses-ditolak/page";
import LegacyAdminLoginRedirect from "./admin/login/page";
import LegacyTutorLoginRedirect from "./tutor/login/page";
import LegacySiswaLoginRedirect from "./student/login/page";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Role access matrix across protected layouts", () => {
  it("allows admin into /admin but blocks admin from /tutor and /student", async () => {
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" }, profile: { role: "admin", full_name: "Admin" } });
    mocks.requireTeacher.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));

    const adminTree = await AdminLayout({ children: createElement("p", null, "Admin Area") });
    expect(renderToStaticMarkup(adminTree)).toContain("Admin Area");

    await expect(TutorLayout({ children: createElement("p", null, "Tutor Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
    await expect(StudentLayout({ children: createElement("p", null, "Student Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
  });

  it("allows teacher into /tutor but blocks teacher from /admin and /student", async () => {
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-1" }, profile: { role: "teacher", full_name: "Tutor" } });
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));

    const tutorTree = await TutorLayout({ children: createElement("p", null, "Tutor Area") });
    expect(renderToStaticMarkup(tutorTree)).toContain("Tutor Area");

    await expect(AdminLayout({ children: createElement("p", null, "Admin Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
    await expect(StudentLayout({ children: createElement("p", null, "Student Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
  });

  it("allows student into /student but blocks student from /admin and /tutor", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" }, profile: { role: "student", full_name: "Siswa" } });
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));
    mocks.requireTeacher.mockRejectedValue(new AuthorizationError("Required account role is not available.", 403));

    const studentTree = await StudentLayout({ children: createElement("p", null, "Student Area") });
    expect(renderToStaticMarkup(studentTree)).toContain("Student Area");

    await expect(AdminLayout({ children: createElement("p", null, "Admin Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
    await expect(TutorLayout({ children: createElement("p", null, "Tutor Area") })).rejects.toThrow("REDIRECT:/akses-ditolak");
  });

  it("blocks unauthenticated or logged-out visitors from all protected layouts", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Authentication required.", 401));
    mocks.requireTeacher.mockRejectedValue(new AuthorizationError("Authentication required.", 401));
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Authentication required.", 401));

    await expect(AdminLayout({ children: null })).rejects.toThrow("REDIRECT:/akses-ditolak");
    await expect(TutorLayout({ children: null })).rejects.toThrow("REDIRECT:/akses-ditolak");
    await expect(StudentLayout({ children: null })).rejects.toThrow("REDIRECT:/akses-ditolak");
  });

  it("propagates infrastructure errors in protected layouts", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("supabase unreachable"));
    await expect(AdminLayout({ children: null })).rejects.toThrow("supabase unreachable");
  });
});

describe("/akses-ditolak page", () => {
  it("displays the clear Indonesian message with Keluar and Kembali ke beranda buttons", () => {
    const html = renderToStaticMarkup(AccessDeniedPage());

    expect(html).toContain("Akun ini tidak punya akses ke halaman ini.");
    expect(html).toContain("Keluar");
    expect(html).toContain("Kembali ke beranda");
  });
});

describe("Legacy login route redirects", () => {
  it("redirects /admin/login, /tutor/login, and /student/login to / with the matching tab", () => {
    expect(() => LegacyAdminLoginRedirect()).toThrow("REDIRECT:/?tab=staff");
    expect(() => LegacyTutorLoginRedirect()).toThrow("REDIRECT:/?tab=staff");
    expect(() => LegacySiswaLoginRedirect()).toThrow("REDIRECT:/?tab=student");
  });
});

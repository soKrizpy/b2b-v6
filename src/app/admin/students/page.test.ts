import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  listAdminStudentsPage: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/list-students", () => ({
  ADMIN_STUDENTS_MAX_PAGE_SIZE: 25,
  listAdminStudentsPage: mocks.listAdminStudentsPage,
}));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("@/components/session-logout-button", () => ({ default: () => null }));

import AdminStudentsPage from "./page";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.listAdminStudentsPage.mockResolvedValue({
    students: [],
    total: 0,
    page: 1,
    pageSize: 25,
    totalPages: 1,
  });
});

describe("Admin dashboard server-page authorization and pagination", () => {
  it.each([401, 403])("redirects authorization status %i to the role login", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError(status === 401 ? "Unauthenticated" : "Forbidden", status as 401 | 403));
    await expect(AdminStudentsPage({})).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.listAdminStudentsPage).not.toHaveBeenCalled();
  });

  it("does not hide authorization infrastructure failures as a login redirect", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("database unavailable"));
    await expect(AdminStudentsPage({})).rejects.toThrow("database unavailable");
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("clamps pageSize to 25 and renders paginated students without any MPIN value", async () => {
    const twentyFive = Array.from({ length: 25 }, (_, index) => ({
      id: `student-${index + 1}`,
      displayName: `Siswa ${index + 1}`,
      role: "student" as const,
      whatsapp: "081234567890",
      gradeLevel: index === 0 ? "Kelas Kelas 10" : "5",
    }));
    mocks.listAdminStudentsPage.mockResolvedValue({
      students: twentyFive,
      total: 32,
      page: 1,
      pageSize: 25,
      totalPages: 2,
    });

    const page = await AdminStudentsPage({
      searchParams: Promise.resolve({ page: "1", pageSize: "100" }),
    });
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.listAdminStudentsPage).toHaveBeenCalledWith({
      page: 1,
      pageSize: 25,
      search: "",
    });

    const html = renderToStaticMarkup(page);
    expect(html).toContain("32 siswa · Hal 1/2");
    expect(html).toContain("Menampilkan 25 dari 32 siswa (Halaman 1 dari 2)");
    expect(html).toContain("Berikutnya");
    expect(html).toContain("Buka Topik");
    expect(html).toContain("<small>Kelas 10</small>");
    expect(html).not.toContain("Kelas Kelas 10");
    expect(html).not.toMatch(/\b\d{6}\b/);
  });
});

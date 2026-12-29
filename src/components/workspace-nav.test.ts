import { describe, expect, it } from "vitest";
import { getActiveWorkspaceNavHref, type WorkspaceNavItem } from "./workspace-nav";

const adminItems: WorkspaceNavItem[] = [
  { href: "/admin", label: "Beranda", description: "Ringkasan aktivitas" },
  {
    href: "/admin/users",
    label: "Pengguna",
    description: "Kelola siswa & tutor",
    matchPaths: ["/admin/students"],
  },
  { href: "/admin/schedule", label: "Jadwal", description: "Kalender & sesi kelas" },
  { href: "/admin/lessons", label: "Materi & Proyek", description: "Kurikulum pembelajaran" },
  { href: "/admin/operations", label: "Operasional", description: "Sesi, tagihan & laporan" },
];

describe("workspace navigation active route", () => {
  it("keeps Pengguna active after /admin/users redirects to /admin/students", () => {
    expect(getActiveWorkspaceNavHref("/admin/students", adminItems)).toBe("/admin/users");
  });

  it("keeps Pengguna active on nested student management routes", () => {
    expect(getActiveWorkspaceNavHref("/admin/students/123/edit", adminItems)).toBe("/admin/users");
  });

  it("keeps nested tutor management routes under Pengguna", () => {
    expect(getActiveWorkspaceNavHref("/admin/users/tutors/123", adminItems)).toBe("/admin/users");
  });

  it("selects the most specific menu item instead of the Admin root", () => {
    expect(getActiveWorkspaceNavHref("/admin/schedule", adminItems)).toBe("/admin/schedule");
    expect(getActiveWorkspaceNavHref("/admin/lessons/modules", adminItems)).toBe("/admin/lessons");
  });

  it("selects Beranda only for the exact Admin root", () => {
    expect(getActiveWorkspaceNavHref("/admin", adminItems)).toBe("/admin");
  });
});

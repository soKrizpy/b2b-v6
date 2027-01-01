import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

import { ADMIN_STUDENTS_MAX_PAGE_SIZE, listAdminStudents, listAdminStudentsPage } from "./list-students";

function setup(input: {
  profiles?: Array<{ id: string; full_name: string | null }>;
  students?: Array<{ id: string; grade: string | null; whatsapp: string | null }>;
  profilesError?: Error | null;
  studentsError?: Error | null;
  totalCount?: number;
  assignments?: Array<{ student_id: string; module_id: number }>;
  modules?: Array<{ id: number; title: string }>;
} = {}) {
  const allProfiles = input.profiles ?? [
    { id: "student-1", full_name: "  Joni  " },
    { id: "student-2", full_name: null },
  ];
  const profileRange = vi.fn((from: number, to: number) =>
    Promise.resolve({
      data: allProfiles.slice(from, to + 1),
      count: input.totalCount ?? allProfiles.length,
      error: input.profilesError ?? null,
    }),
  );
  const profileOrder = vi.fn(() => {
    const result = Promise.resolve({
      data: allProfiles,
      error: input.profilesError ?? null,
    }) as Promise<{ data: typeof allProfiles; error: Error | null }> & {
      range: typeof profileRange;
    };
    result.range = profileRange;
    return result;
  });
  const profileIlike = vi.fn(() => ({ order: profileOrder }));
  const profileEq = vi.fn(() => ({ order: profileOrder, ilike: profileIlike }));
  const profileSelect = vi.fn(() => ({ eq: profileEq }));

  const studentIn = vi.fn().mockResolvedValue({
    data: input.students ?? [
      { id: "student-1", grade: "5", whatsapp: "08123456789" },
    ],
    error: input.studentsError ?? null,
  });
  const studentSelect = vi.fn().mockReturnValue({ in: studentIn });

  const assignmentEq = vi.fn().mockResolvedValue({
    data: input.assignments ?? [],
    error: null,
  });
  const assignmentIn = vi.fn(() => ({ eq: assignmentEq }));
  const assignmentSelect = vi.fn(() => ({ in: assignmentIn }));

  const moduleEq = vi.fn().mockResolvedValue({
    data: input.modules ?? [],
    error: null,
  });
  const moduleIn = vi.fn(() => ({ eq: moduleEq }));
  const moduleSelect = vi.fn(() => ({ in: moduleIn }));

  const from = vi.fn((table: string) => {
    if (table === "profiles") return { select: profileSelect };
    if (table === "students") return { select: studentSelect };
    if (table === "student_modules") return { select: assignmentSelect };
    if (table === "modules") return { select: moduleSelect };
    throw new Error("Unexpected table");
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });

  return { from, profileEq, profileRange, profileSelect, studentSelect, studentIn, assignmentEq, moduleEq };
}

beforeEach(() => vi.clearAllMocks());

describe("listAdminStudents", () => {
  it("loads student details and active module titles in batched queries", async () => {
    const fakes = setup({
      assignments: [{ student_id: "student-1", module_id: 29 }],
      modules: [{ id: 29, title: "Scratch Beginner" }],
    });
    await expect(listAdminStudents()).resolves.toEqual([
      {
        id: "student-1",
        displayName: "Joni",
        role: "student",
        whatsapp: "08123456789",
        gradeLevel: "5",
        activeModuleTitle: "Scratch Beginner",
      },
      {
        id: "student-2",
        displayName: "Siswa tanpa nama",
        role: "student",
        whatsapp: undefined,
        gradeLevel: undefined,
        activeModuleTitle: undefined,
      },
    ]);
    expect(fakes.from).toHaveBeenCalledTimes(4);
    expect(fakes.profileEq).toHaveBeenCalledWith("role", "student");
    expect(fakes.studentIn).toHaveBeenCalledWith("id", ["student-1", "student-2"]);
    expect(fakes.assignmentEq).toHaveBeenCalledWith("status", "active");
    expect(fakes.moduleEq).toHaveBeenCalledWith("is_active", true);
  });

  it("skips detail queries when no student profiles exist", async () => {
    const fakes = setup({ profiles: [] });
    await expect(listAdminStudents()).resolves.toEqual([]);
    expect(fakes.from).toHaveBeenCalledTimes(1);
  });

  it("fails closed when the profiles query fails", async () => {
    setup({ profilesError: new Error("database unavailable") });
    await expect(listAdminStudents()).rejects.toThrow("Unable to load student profiles.");
  });

  it("fails closed when the student-details query fails", async () => {
    setup({ studentsError: new Error("database unavailable") });
    await expect(listAdminStudents()).rejects.toThrow("Unable to load student details and active modules.");
  });
});

describe("listAdminStudentsPage pagination", () => {
  it("enforces max 25 rows per page and returns exact counts for page 1 and page 2", async () => {
    const generated = Array.from({ length: 30 }, (_, index) => ({
      id: `student-${String(index + 1).padStart(2, "0")}`,
      full_name: `Siswa ${String(index + 1).padStart(2, "0")}`,
    }));
    const fakes = setup({
      profiles: generated,
      students: generated.map((item) => ({ id: item.id, grade: "5", whatsapp: null })),
      totalCount: 30,
    });

    const page1 = await listAdminStudentsPage({ page: 1, pageSize: 100 });
    expect(page1.pageSize).toBe(ADMIN_STUDENTS_MAX_PAGE_SIZE);
    expect(page1.total).toBe(30);
    expect(page1.totalPages).toBe(2);
    expect(page1.page).toBe(1);
    expect(page1.students).toHaveLength(25);
    expect(fakes.profileRange).toHaveBeenCalledWith(0, 24);

    const page2 = await listAdminStudentsPage({ page: 2, pageSize: 25 });
    expect(page2.page).toBe(2);
    expect(page2.students).toHaveLength(5);
    expect(fakes.profileRange).toHaveBeenLastCalledWith(25, 49);

    expect(fakes.studentSelect).toHaveBeenCalledWith("id, grade, whatsapp");
    expect(fakes.studentSelect).not.toHaveBeenCalledWith(expect.stringContaining("mpin"));
  });
});

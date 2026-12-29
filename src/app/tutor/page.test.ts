import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/lesson-engine/student";

const mocks = vi.hoisted(() => ({
  requireTeacher: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
  from: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireTeacher: mocks.requireTeacher };
});
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: () => ({ from: mocks.from }) }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));

import TutorHomePage from "./page";

function collectRenderedValues(node: unknown, values: string[] = []): string[] {
  if (typeof node === "string" || typeof node === "number") {
    values.push(String(node));
    return values;
  }
  if (Array.isArray(node)) {
    node.forEach((child) => collectRenderedValues(child, values));
    return values;
  }
  if (node && typeof node === "object") {
    const element = node as { type?: unknown; props?: { href?: unknown; children?: unknown } };
    if (typeof element.type === "function" && element.type.name) values.push(element.type.name);
    if (element.props?.href) values.push(String(element.props.href));
    collectRenderedValues(element.props?.children, values);
  }
  return values;
}

let topicStatus = "published";

function query(result: unknown) {
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "is", "gte", "lte", "not", "order", "limit", "in"]) {
    builder[method] = vi.fn(() => builder);
  }
  builder.then = (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve);
  return builder;
}

beforeEach(() => {
  vi.clearAllMocks();
  topicStatus = "published";
  mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-1" }, profile: { full_name: "Tutor One" } });
  mocks.from.mockImplementation((table: string) => {
    if (table === "tutor_student_assignments") return query({ count: 3, error: null });
    if (table === "meetings") return query({
      count: 1,
      data: [{
        id: 42, title: "Scratch Dasar", meeting_date: new Date().toISOString(),
        duration_minutes: 60, completion_status: "scheduled", module_id: BEGIN_TO_SCRATCH_MODULE_ID, topic_id: 10, version: 1, link_url: "https://meet.example.test/class",
      }],
      error: null,
    });
    if (table === "meeting_students") return query({ data: [{ meeting_id: 42, student_id: "student-1" }], error: null });
    if (table === "student_modules") return query({ data: [{ student_id: "student-1", module_id: BEGIN_TO_SCRATCH_MODULE_ID }], error: null });
    if (table === "session_reports" || table === "stage3_test_session_reports") return query({ data: [], error: null });
    if (table === "topics") return query({ data: [{ id: 10, module_id: BEGIN_TO_SCRATCH_MODULE_ID, status: topicStatus, published_at: topicStatus === "published" ? "2026-12-01T00:00:00Z" : null }], error: null });
    if (table === "modules") return query({ data: [{ id: BEGIN_TO_SCRATCH_MODULE_ID }], error: null });
    if (table === "profiles") return query({ data: [{ id: "student-1", full_name: "Joni" }], error: null });
    throw new Error("Unexpected table: " + table);
  });
});

describe("Tutor dashboard server-page authorization and schedule", () => {
  it.each([401, 403])("redirects authorization status %i to the role login", async (status) => {
    mocks.requireTeacher.mockRejectedValue(new AuthorizationError(status === 401 ? "Unauthenticated" : "Forbidden", status as 401 | 403));
    await expect(TutorHomePage()).rejects.toThrow("REDIRECT:/tutor/login");
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("keeps a visible report status and explains when an unpublished topic blocks report entry", async () => {
    topicStatus = "draft";
    const page = await TutorHomePage();
    const rendered = collectRenderedValues(page).join(" ");
    expect(rendered).toContain("Belum Dilaporkan");
    expect(rendered).toContain("Topik belum dipublikasikan.");
    expect(rendered).not.toContain("/tutor/reports/42/student-1");
  });

  it("propagates authorization infrastructure failures instead of redirecting", async () => {
    mocks.requireTeacher.mockRejectedValue(new Error("database unavailable"));
    await expect(TutorHomePage()).rejects.toThrow("database unavailable");
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("renders today's class cards and students needing assessment from meetings and meeting_students", async () => {
    const page = await TutorHomePage();
    const rendered = collectRenderedValues(page).join(" ").replace(/\s+/g, " ").trim();
    expect(rendered).toContain("Tutor One");
    expect(rendered).toContain("Siswa bimbingan");
    expect(rendered).toContain("Kelas hari ini");
    expect(rendered).toContain("Perlu dinilai");
    expect(rendered).toContain("Jadwal kelas hari ini");
    expect(rendered).toContain("Siswa yang perlu dinilai");
    expect(rendered).toContain("Joni");
    expect(rendered).toContain("TutorScheduleCardActions");
    expect(rendered).toContain("Isi Laporan");
    expect(rendered).toContain("Belum Dilaporkan");
    expect(rendered).toContain("Laporan Sesi");
    expect(rendered).toContain("Nilai Sekarang");
    expect(rendered).toContain("/tutor/reports/42/student-1");
    expect(rendered).toContain("/tutor/reports?meetingId=42");
    expect(mocks.requireTeacher).toHaveBeenCalledOnce();
    expect(mocks.from).toHaveBeenCalledTimes(9);
  });
});

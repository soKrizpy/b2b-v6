import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  queries: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

import { getStudentUpcomingMeetings } from "./upcoming-meetings";

function query(table: string, response: { data: unknown; error: unknown }) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.queries.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "is", "gt", "in", "order", "limit"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }
  builder.then = (resolve: (value: typeof response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

describe("getStudentUpcomingMeetings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
  });

  it("requires an authenticated student identity before querying", async () => {
    await expect(getStudentUpcomingMeetings("")).rejects.toThrow("A student identity is required.");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("returns no meetings without querying the global meetings table when the student has no links", async () => {
    mocks.from.mockImplementation((table: string) => query(table, { data: [], error: null }));
    await expect(getStudentUpcomingMeetings("student-a")).resolves.toEqual([]);
    expect(mocks.queries.map((item) => item.table)).toEqual(["meeting_students"]);
    expect(mocks.queries[0].calls).toContainEqual(["eq", "student_id", "student-a"]);
    expect(mocks.queries[0].calls).toContainEqual(["limit", 200]);
  });

  it("returns only the student's next three scheduled meetings and resolves tutor names", async () => {
    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") {
        return query(table, { data: [{ meeting_id: 7 }, { meeting_id: "8" }, { meeting_id: 7 }, { meeting_id: -1 }], error: null });
      }
      if (table === "meetings") {
        return query(table, { data: [
          { id: 7, title: " Scratch ", meeting_date: "2026-12-09T03:00:00.000Z", duration_minutes: 60, teacher_id: "tutor-a" },
          { id: 8, title: null, meeting_date: "2026-12-10T03:00:00.000Z", duration_minutes: 45, teacher_id: "tutor-b" },
        ], error: null });
      }
      return query(table, { data: [{ id: "tutor-a", full_name: " Tutor A " }], error: null });
    });

    const result = await getStudentUpcomingMeetings("student-a");
    expect(result).toEqual([
      { id: 7, title: "Scratch", meetingDate: "2026-12-09T03:00:00.000Z", durationMinutes: 60, tutorName: "Tutor A" },
      { id: 8, title: "Sesi belajar", meetingDate: "2026-12-10T03:00:00.000Z", durationMinutes: 45, tutorName: "Tutor" },
    ]);
    expect(mocks.queries.find((item) => item.table === "meetings")?.calls).toEqual(expect.arrayContaining([
      ["in", "id", [7, 8]],
      ["eq", "completion_status", "scheduled"],
      ["is", "deleted_at", null],
      ["order", "meeting_date", { ascending: true }],
      ["limit", 3],
    ]));
    expect(mocks.queries.find((item) => item.table === "profiles")?.calls).toContainEqual(["in", "id", ["tutor-a", "tutor-b"]]);
  });

  it("fails closed when the student's meeting links cannot be read", async () => {
    mocks.from.mockImplementation((table: string) => query(table, { data: null, error: new Error("db error") }));
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load student schedule.");
    expect(mocks.queries).toHaveLength(1);
  });

  it("fails closed when meeting or tutor details cannot be read", async () => {
    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") return query(table, { data: [{ meeting_id: 7 }], error: null });
      if (table === "meetings") return query(table, { data: null, error: new Error("db error") });
      return query(table, { data: null, error: new Error("db error") });
    });
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load upcoming student meetings.");

    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") return query(table, { data: [{ meeting_id: 7 }], error: null });
      if (table === "meetings") return query(table, { data: [{ id: 7, title: "Class", meeting_date: "2026-12-09T03:00:00.000Z", duration_minutes: 60, teacher_id: "tutor-a" }], error: null });
      return query(table, { data: null, error: new Error("db error") });
    });
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load meeting tutor names.");
  });
});

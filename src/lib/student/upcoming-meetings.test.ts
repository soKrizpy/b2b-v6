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
  for (const method of ["select", "eq", "is", "gt", "gte", "in", "order", "limit"]) {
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

  it("returns upcoming and recently started meetings with their topic and tutor names", async () => {
    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") {
        return query(table, { data: [{ meeting_id: 7 }, { meeting_id: "8" }, { meeting_id: 7 }, { meeting_id: -1 }], error: null });
      }
      if (table === "meetings") {
        return query(table, { data: [
          { id: 7, title: " Scratch ", meeting_date: "2026-12-09T03:00:00.000Z", duration_minutes: 60, teacher_id: "tutor-a", topic_id: 12, link_url: "https://meet.example.com/room" },
          { id: 8, title: null, meeting_date: "2026-12-10T03:00:00.000Z", duration_minutes: 45, teacher_id: "tutor-b", topic_id: null, link_url: null },
        ], error: null });
      }
      if (table === "profiles") return query(table, { data: [{ id: "tutor-a", full_name: " Tutor A " }], error: null });
      return query(table, { data: [{ id: 12, title: "Belajar Scratch" }], error: null });
    });

    const result = await getStudentUpcomingMeetings("student-a");
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual(expect.objectContaining({
      id: 7, title: "Scratch", meetingDate: "2026-12-09T03:00:00.000Z",
      durationMinutes: 60, tutorName: "Tutor A", topicTitle: "Belajar Scratch",
      linkUrl: "https://meet.example.com/room",
    }));
    expect(result[1]).toEqual(expect.objectContaining({
      id: 8, title: "Sesi belajar", durationMinutes: 45, tutorName: "Tutor",
      topicTitle: null, linkUrl: null,
    }));
    const meetingCalls = mocks.queries.find((item) => item.table === "meetings")?.calls ?? [];
    expect(meetingCalls).toContainEqual(["in", "id", [7, 8]]);
    expect(meetingCalls).toContainEqual(["in", "completion_status", ["scheduled", "selesai", "terlewat"]]);
    expect(meetingCalls).toContainEqual(["is", "deleted_at", null]);
    expect(meetingCalls).toContainEqual(["order", "meeting_date", { ascending: true }]);
    expect(meetingCalls).toContainEqual(["limit", 3]);
    expect(meetingCalls.some(([method, field]) => method === "gte" && field === "meeting_date")).toBe(true);
    expect(mocks.queries.find((item) => item.table === "profiles")?.calls).toContainEqual(["in", "id", ["tutor-a", "tutor-b"]]);
    expect(mocks.queries.find((item) => item.table === "topics")?.calls).toContainEqual(["in", "id", [12]]);
  });

  it("fails closed when the student's meeting links cannot be read", async () => {
    mocks.from.mockImplementation((table: string) => query(table, { data: null, error: new Error("db error") }));
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load student schedule.");
    expect(mocks.queries).toHaveLength(1);
  });

  it("fails closed when meeting, tutor, or topic details cannot be read", async () => {
    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") return query(table, { data: [{ meeting_id: 7 }], error: null });
      if (table === "meetings") return query(table, { data: null, error: new Error("db error") });
      return query(table, { data: null, error: new Error("db error") });
    });
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load upcoming student meetings.");

    mocks.from.mockImplementation((table: string) => {
      if (table === "meeting_students") return query(table, { data: [{ meeting_id: 7 }], error: null });
      if (table === "meetings") return query(table, { data: [{ id: 7, title: "Class", meeting_date: "2026-12-09T03:00:00.000Z", duration_minutes: 60, teacher_id: "tutor-a", topic_id: 9, link_url: null }], error: null });
      if (table === "profiles") return query(table, { data: [{ id: "tutor-a", full_name: "Tutor" }], error: null });
      return query(table, { data: null, error: new Error("db error") });
    });
    await expect(getStudentUpcomingMeetings("student-a")).rejects.toThrow("Unable to load meeting topic names.");
  });
});

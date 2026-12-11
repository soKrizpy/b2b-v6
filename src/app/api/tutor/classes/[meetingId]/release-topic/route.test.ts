import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireTeacher: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  operational: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireTeacher: mocks.requireTeacher,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("@/lib/lesson-engine/storage", () => ({ isOperationalLessonEngineEnabled: mocks.operational }));
vi.mock("@/lib/lesson-engine/student", () => ({ BEGIN_TO_SCRATCH_MODULE_ID: 11 }));

const studentId = "123e4567-e89b-42d3-a456-426614174000";
const secondStudentId = "123e4567-e89b-42d3-a456-426614174001";
const context = { params: Promise.resolve({ meetingId: "101" }) };
const request = (body: unknown = { studentId }) => new Request("https://preview.example.test/api/tutor/classes/101/release-topic", {
  method: "POST",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});

function setupDatabase({
  attendees = [studentId],
  assignments = [studentId],
  meetingModuleId = 29,
}: { attendees?: string[]; assignments?: string[]; meetingModuleId?: number | null } = {}) {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const from = vi.fn((table: string) => {
    const query: Record<string, any> = {};
    for (const method of ["select", "eq", "is", "not", "limit", "in"]) query[method] = vi.fn(() => query);
    query.maybeSingle = vi.fn().mockResolvedValue({
      data: table === "meetings" ? { id: 101, module_id: meetingModuleId, topic_id: 28, completion_status: "scheduled" }
        : table === "topics" ? { id: 28, module_id: 29 }
          : table === "modules" ? { id: 29, is_active: true } : null,
      error: null,
    });
    query.then = (resolve: (value: unknown) => unknown) => Promise.resolve({
      data: table === "meeting_students" ? attendees.map(id => ({ student_id: id }))
        : table === "student_modules" ? assignments.map(id => ({ student_id: id })) : [],
      error: null,
    }).then(resolve);
    query.upsert = upsert;
    return query;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, upsert };
}

describe("POST Tutor explicit topic release", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-1" } });
    mocks.operational.mockReturnValue(false);
  });

  it("rejects cross-origin requests before authorization", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await POST(request(), context);
    expect(response.status).toBe(403);
    expect(mocks.requireTeacher).not.toHaveBeenCalled();
  });

  it("rejects invalid student IDs", async () => {
    const response = await POST(request({ studentId: "not-a-uuid" }), context);
    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("records an idempotent release only for the tutor's assigned class attendee", async () => {
    const { from, upsert } = setupDatabase();
    const response = await POST(request(), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(from).toHaveBeenCalledWith("meetings");
    expect(from).toHaveBeenCalledWith("meeting_students");
    expect(from).toHaveBeenCalledWith("student_modules");
    expect(upsert).toHaveBeenCalledWith([expect.objectContaining({
      student_id: studentId, topic_id: 28, release_source: "meeting",
      source_ref: "meeting:101", released_by: "tutor-1",
    })], { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
  });

  it("supports legacy topic-linked meetings whose module_id was not populated", async () => {
    const { from, upsert } = setupDatabase({ meetingModuleId: null });
    const response = await POST(request(), context);
    expect(response.status).toBe(200);
    expect(upsert).toHaveBeenCalledOnce();
    expect(from).toHaveBeenCalledWith("student_modules");
  });

  it("releases the topic to every eligible student in the owned class in one idempotent write", async () => {
    const { from, upsert } = setupDatabase({
      attendees: [studentId, secondStudentId],
      assignments: [studentId, secondStudentId],
    });
    const response = await POST(request({ allStudents: true }), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.releasedStudents).toBe(2);
    expect(upsert).toHaveBeenCalledWith([
      expect.objectContaining({ student_id: studentId, topic_id: 28, release_source: "meeting", source_ref: "tutor:101" }),
      expect.objectContaining({ student_id: secondStudentId, topic_id: 28, release_source: "meeting", source_ref: "tutor:101" }),
    ], { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
    expect(from).not.toHaveBeenCalledWith("lesson_engine_student_topic_stage_progress");
  });

  it("does not mark progress complete and still opens the Tutor topic when there are no attendees", async () => {
    const { from, upsert } = setupDatabase({ attendees: [], assignments: [] });
    const response = await POST(request({ allStudents: true }), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.releasedStudents).toBe(0);
    expect(upsert).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalledWith("lesson_engine_student_topic_stage_progress");
  });
});

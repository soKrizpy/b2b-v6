import { beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE, PATCH } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireTeacher: vi.fn(),
  createSupabaseServerClient: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireTeacher: mocks.requireTeacher,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: mocks.createSupabaseServerClient }));

const request = (method: string, body: unknown) => new Request("https://preview.example.test/api/tutor/schedule", {
  method,
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});

describe("Tutor schedule API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-1" } });
    mocks.rpc.mockResolvedValue({ data: { success: true, id: 101 }, error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({ rpc: mocks.rpc });
  });

  it("rejects cross-origin writes before authorization", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await DELETE(request("DELETE", { meetingId: 101, expectedVersion: 1 }));
    expect(response.status).toBe(403);
    expect(mocks.requireTeacher).not.toHaveBeenCalled();
  });

  it("rejects invalid edit payloads before reaching the database", async () => {
    const response = await PATCH(request("PATCH", { meetingId: 101, title: "x" }));
    expect(response.status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("uses the Tutor-owned update RPC with bounded editable fields", async () => {
    const response = await PATCH(request("PATCH", {
      meetingId: 101, expectedVersion: 4, title: "Scratch A",
      meetingDate: "2026-12-11T02:00:00.000Z", durationMinutes: 60,
      linkUrl: "https://meet.example.test/class", topicId: 28,
    }));
    expect(response.status).toBe(200);
    expect(mocks.requireTeacher).toHaveBeenCalledWith({ rpc: mocks.rpc });
    expect(mocks.rpc).toHaveBeenCalledWith("tutor_update_scheduled_meeting", {
      p_meeting_id: 101, p_expected_version: 4, p_title: "Scratch A",
      p_meeting_date: "2026-12-11T02:00:00.000Z", p_duration_minutes: 60,
      p_link_url: "https://meet.example.test/class", p_topic_id: 28,
    });
  });

  it("uses the Tutor-owned soft-delete RPC", async () => {
    const response = await DELETE(request("DELETE", { meetingId: 101, expectedVersion: 4 }));
    expect(response.status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("tutor_delete_scheduled_meeting", {
      p_meeting_id: 101, p_expected_version: 4,
    });
  });

  it("maps Tutor or student schedule conflict errors to HTTP 409", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { code: "23P01", message: "conflict" } });
    const response = await PATCH(request("PATCH", {
      meetingId: 101, expectedVersion: 4, title: "Scratch A",
      meetingDate: "2026-12-11T02:00:00.000Z", durationMinutes: 60,
      linkUrl: "https://meet.example.test/class", topicId: 28,
    }));
    expect(response.status).toBe(409);
  });
});

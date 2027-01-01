import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ client: { from: vi.fn(), meetingIs: vi.fn() } }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: () => mocks.client }));

import { getOperationsOverview } from "./operations-overview";

function queryResult(table: string, filters: Array<[string, string, unknown]>) {
  if (table === "tutor_student_assignments") return { data: [{ tutor_id: "tutor-a" }, { tutor_id: "tutor-a" }, { tutor_id: "tutor-b" }], error: null };
  if (table === "meetings") {
    const status = filters.find(([kind, column]) => kind === "eq" && column === "completion_status")?.[2];
    return { count: status === "scheduled" ? 42 : status === "selesai" ? 500 : 542, error: null };
  }
  const counts: Record<string, number> = { meeting_students: 540, invoices: 27, invoice_payments: 0, certificates: 2, invoice_items: 43 };
  if (table === "invoices") {
    const status = filters.find(([kind, column]) => kind === "eq" && column === "status")?.[2];
    return { count: status === "draft" ? 2 : status === "sent" ? 3 : counts.invoices, error: null };
  }
  return { count: counts[table] ?? 0, error: null };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.client.from.mockImplementation((table: string) => {
    const filters: Array<[string, string, unknown]> = [];
    const builder: Record<string, unknown> = {};
    builder.select = vi.fn(() => builder);
    builder.eq = vi.fn((column: string, value: unknown) => { filters.push(["eq", column, value]); return builder; });
    builder.is = vi.fn((column: string, value: unknown) => { filters.push(["is", column, value]); if (table === "meetings") mocks.client.meetingIs(table, column, value); return builder; });
    builder.range = vi.fn(() => builder);
    builder.then = (resolve: (value: unknown) => unknown, reject: (reason: unknown) => unknown) => Promise.resolve(queryResult(table, filters)).then(resolve, reject);
    return builder;
  });
});

describe("Admin Operations overview KPI source", () => {
  it("counts active tutor accounts once and excludes soft-deleted meetings", async () => {
    const result = await getOperationsOverview();
    expect(result.activeTutors).toBe(2);
    expect(result.meetings).toBe(542);
    expect(mocks.client.meetingIs).toHaveBeenCalledTimes(3);
    expect(mocks.client.meetingIs).toHaveBeenCalledWith("meetings", "deleted_at", null);
  });
});

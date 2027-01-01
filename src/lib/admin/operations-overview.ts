import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type OperationsOverview = {
  meetings: number;
  scheduledMeetings: number;
  completedMeetings: number;
  attendanceRows: number;
  activeTutors: number;
  invoices: number;
  draftInvoices: number;
  issuedInvoices: number;
  payments: number;
  certificates: number;
  invoiceItems: number;
};

async function countRows(
  client: ReturnType<typeof createSupabaseAdminClient>,
  table: string,
  filter?: { column: string; value: string },
): Promise<number> {
  let query = client.from(table).select("id", { count: "exact", head: true });
  if (filter) query = query.eq(filter.column, filter.value);
  const { count, error } = await query;
  if (error) throw new Error("Unable to load the Admin Operations overview.");
  return count ?? 0;
}

async function countMeetingRows(
  client: ReturnType<typeof createSupabaseAdminClient>, status?: string,
): Promise<number> {
  let query = client.from("meetings").select("id", { count: "exact", head: true }).is("deleted_at", null);
  if (status) query = query.eq("completion_status", status);
  const { count, error } = await query;
  if (error) throw new Error("Unable to load the Admin Operations overview.");
  return count ?? 0;
}

async function countUniqueActiveTutors(client: ReturnType<typeof createSupabaseAdminClient>): Promise<number> {
  const tutorIds = new Set<string>();
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await client.from("tutor_student_assignments").select("tutor_id").eq("status", "active").range(from, from + pageSize - 1);
    if (error) throw new Error("Unable to load active tutor accounts.");
    for (const row of data ?? []) if (typeof row.tutor_id === "string" && row.tutor_id) tutorIds.add(row.tutor_id);
    if (!data || data.length < pageSize) break;
  }
  return tutorIds.size;
}

/** Counts only: no operational records or personal data are fetched for the overview. */
export async function getOperationsOverview(): Promise<OperationsOverview> {
  const client = createSupabaseAdminClient();
  const [
    meetings,
    scheduledMeetings,
    completedMeetings,
    attendanceRows,
    activeTutors,
    invoices,
    draftInvoices,
    issuedInvoices,
    payments,
    certificates,
    invoiceItems,
  ] = await Promise.all([
    countMeetingRows(client),
    countMeetingRows(client, "scheduled"),
    countMeetingRows(client, "selesai"),
    countRows(client, "meeting_students"),
    countUniqueActiveTutors(client),
    countRows(client, "invoices"),
    countRows(client, "invoices", { column: "status", value: "draft" }),
    countRows(client, "invoices", { column: "status", value: "sent" }),
    countRows(client, "invoice_payments"),
    countRows(client, "certificates"),
    countRows(client, "invoice_items"),
  ]);

  return {
    meetings,
    scheduledMeetings,
    completedMeetings,
    attendanceRows,
    activeTutors,
    invoices,
    draftInvoices,
    issuedInvoices,
    payments,
    certificates,
    invoiceItems,
  };
}

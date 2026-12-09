import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type OperationsOverview = {
  meetings: number;
  scheduledMeetings: number;
  completedMeetings: number;
  attendanceRows: number;
  activeAssignments: number;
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

/** Counts only: no operational records or personal data are fetched for the overview. */
export async function getOperationsOverview(): Promise<OperationsOverview> {
  const client = createSupabaseAdminClient();
  const [
    meetings,
    scheduledMeetings,
    completedMeetings,
    attendanceRows,
    activeAssignments,
    invoices,
    draftInvoices,
    issuedInvoices,
    payments,
    certificates,
    invoiceItems,
  ] = await Promise.all([
    countRows(client, "meetings"),
    countRows(client, "meetings", { column: "completion_status", value: "scheduled" }),
    countRows(client, "meetings", { column: "completion_status", value: "selesai" }),
    countRows(client, "meeting_students"),
    countRows(client, "tutor_student_assignments", { column: "status", value: "active" }),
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
    activeAssignments,
    invoices,
    draftInvoices,
    issuedInvoices,
    payments,
    certificates,
    invoiceItems,
  };
}

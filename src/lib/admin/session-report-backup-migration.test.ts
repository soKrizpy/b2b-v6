import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Admin backup migration safety contract", () => {
  const sql = readFileSync("supabase/migrations/20261231120000_admin_session_report_backup.sql", "utf8");
  it("creates only the new private audit table and backup RPC entry points", () => {
    expect(sql).toContain("create table private.session_report_backup_audit_events");
    expect(sql).toContain("create or replace function private.admin_submit_session_report_backup");
    expect(sql).toContain("create or replace function public.admin_submit_session_report_backup");
    expect(sql).not.toMatch(/alter\s+table\s+public\.session_reports/i);
    expect(sql).not.toMatch(/alter\s+table\s+private\.(student_mpin|tutor_password)/i);
  });
  it("enforces ten minutes, five ratings, note, submitted lock, and original tutor attribution", () => {
    expect(sql).toContain("v_now >= v_meeting.meeting_date + interval '10 minutes'");
    expect(sql).toContain("five_valid_ratings_required");
    expect(sql).toContain("tutor_note_required");
    expect(sql).toContain("report_already_submitted");
    expect(sql).toContain("tutor_id = v_meeting.teacher_id");
    expect(sql).toContain("original_tutor_id");
  });
  it("restricts both RPC entry points to service_role and protects audit table", () => {
    expect(sql).toContain("enable row level security");
    expect(sql).toContain("from public, anon, authenticated, service_role");
    expect(sql).toContain("to service_role");
  });
});

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const migrationPath = new URL("../../../supabase/migrations/20261201130000_student_mpin_v5.sql", import.meta.url);
const migration = readFileSync(fileURLToPath(migrationPath), "utf8");
const rewrapMigrationPath = new URL("../../../supabase/migrations/20261201170000_student_mpin_v5_rewrap.sql", import.meta.url);
const rewrapMigration = readFileSync(fileURLToPath(rewrapMigrationPath), "utf8");

describe("v5 MPIN migration source safeguards", () => {
  it("defines complete v5 lockout and credential tables", () => {
    const lockout = migration.match(/create table private\.student_mpin_v5_login_attempts \(([\s\S]*?)\n\);/i)?.[1] ?? "";
    const credentials = migration.match(/create table private\.student_mpin_credentials \(([\s\S]*?)\n\);/i)?.[1] ?? "";
    expect(lockout).toContain("identifier_hash text primary key");
    expect(lockout).toContain("check (identifier_hash ~ '^[0-9a-f]{64}$')");
    expect(lockout).toContain("attempts integer not null default 0");
    expect(lockout).toContain("window_started_at timestamptz");
    expect(credentials).toContain("student_id uuid primary key references public.students(id)");
    expect(credentials).toContain("envelope jsonb not null");
    expect(migration.indexOf("create table private.student_mpin_credentials")).toBeGreaterThan(
      migration.indexOf("create table private.student_mpin_v5_login_attempts"),
    );
  });

  it("contains each table definition once and ends at one transaction commit", () => {
    expect((migration.match(/create table private\.student_mpin_v5_login_attempts/gi) ?? []).length).toBe(1);
    expect((migration.match(/create table private\.student_mpin_credentials/gi) ?? []).length).toBe(1);
    expect((migration.match(/create table private\.student_mpin_audit_events/gi) ?? []).length).toBe(1);
    expect((migration.match(/\bcommit;/gi) ?? []).length).toBe(1);
    expect(migration.slice(migration.lastIndexOf("commit;") + "commit;".length).trim()).toBe("");
  });

  it("never reads or writes legacy lockout or MPIN values", () => {
    expect(migration).not.toContain("private.student_login_attempts");
    expect(migration).not.toMatch(/\bs\.mpin\b/i);
  });

  it("isolates private tables and exposes RPC wrappers only to service_role", () => {
    expect(migration).toContain("alter table private.student_mpin_v5_login_attempts enable row level security");
    expect(migration).toContain("alter table private.student_mpin_credentials enable row level security");
    expect(migration).toContain("alter table private.student_mpin_audit_events enable row level security");
    expect(migration).toContain("grant execute on function public.begin_student_mpin_login_v5(text) to service_role");
    expect(migration).toContain("revoke all on function public.admin_update_student_mpin_v5(uuid,uuid,jsonb) from public,anon,authenticated");
  });

  it("adds service-only keyset listing and audited DEK rewrap without exposing plaintext", () => {
    expect(rewrapMigration).toContain("create function private.admin_list_student_mpin_envelopes_v5");
    expect(rewrapMigration).toContain("p_limit < 1 or p_limit > 200");
    expect(rewrapMigration).toContain("order by c.student_id");
    expect(rewrapMigration).toContain("and c.envelope = p_expected_envelope");
    expect(rewrapMigration).toContain("'failure', 'envelope_changed'");
    expect(rewrapMigration).toContain("create function private.admin_rewrap_student_mpin_v5");
    expect(rewrapMigration).toContain("values ('rewrap', p_actor_id, p_student_id, 'success', 'dek_rewrapped')");
    expect(rewrapMigration).toContain("grant execute on function public.admin_list_student_mpin_envelopes_v5(uuid,integer) to service_role");
    expect(rewrapMigration).toContain("grant execute on function public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) to service_role");
    expect(rewrapMigration).toContain("revoke all on function public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) from public, anon, authenticated");
    expect(rewrapMigration).toContain("event_type in ('reveal','update','rewrap')");
    expect(rewrapMigration).not.toMatch(/\bs\.mpin\b/i);
    expect(rewrapMigration).not.toMatch(/insert into private\.student_mpin_audit_events\s*\([^)]*(mpin|ciphertext|dek|kek)/i);
  });

  it("records reveal/update failure outcomes without credential material", () => {
    expect(migration).toContain("values('reveal',p_actor_id,p_student_id,'failure','credential_missing')");
    expect(migration).toContain("values('update',p_actor_id,p_student_id,'failure','invalid_envelope')");
    expect(migration).toContain("returns boolean language plpgsql security definer");
    expect(migration).toContain("returns boolean language sql security definer");
    expect(migration).not.toMatch(/insert into private\.student_mpin_audit_events\s*\([^)]*(mpin|ciphertext|dek|kek)/i);
    expect((migration.match(/\$mpin\$/g) ?? []).length % 2).toBe(0);
  });
});

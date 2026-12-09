-- Bits2Bytes v5 MPIN DEK rewrap support.
-- Source-only until the owner separately approves the additive production migration.
begin;

do $$
begin
  if to_regclass('private.student_mpin_credentials') is null
     or to_regclass('private.student_mpin_audit_events') is null
     or to_regclass('public.profiles') is null then
    raise exception 'The installed MPIN v5 credential/audit schema is required.';
  end if;
  if to_regprocedure('private.admin_list_student_mpin_envelopes_v5(uuid,integer)') is not null
     or to_regprocedure('private.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)') is not null
     or to_regprocedure('public.admin_list_student_mpin_envelopes_v5(uuid,integer)') is not null
     or to_regprocedure('public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)') is not null then
    raise exception 'MPIN v5 rewrap objects already exist; inspect before applying.';
  end if;
end $$;

alter table private.student_mpin_audit_events
  drop constraint if exists student_mpin_audit_events_event_type_check;
alter table private.student_mpin_audit_events
  add constraint student_mpin_audit_events_event_type_check
  check (event_type in ('reveal','update','rewrap'));

comment on constraint student_mpin_audit_events_event_type_check
  on private.student_mpin_audit_events is
  'Secret-free audit event types; rewrap records DEK key rotation without recording plaintext or key material.';

-- Service-only keyset pagination over encrypted envelopes. No plaintext MPIN
-- or DEK is ever returned by this function.
create function private.admin_list_student_mpin_envelopes_v5(
  p_after uuid,
  p_limit integer
)
returns table(student_id uuid, envelope jsonb)
language plpgsql
security definer
set search_path = pg_catalog, private
as $$
begin
  if p_limit is null or p_limit < 1 or p_limit > 200 then
    raise exception 'Invalid MPIN rewrap page size.';
  end if;

  return query
    select c.student_id, c.envelope
    from private.student_mpin_credentials c
    where p_after is null or c.student_id > p_after
    order by c.student_id
    limit p_limit;
end $$;

-- Replaces an existing envelope only. The application unwraps the old DEK
-- and wraps that same DEK with the active KEK; MPIN ciphertext stays intact.
create function private.admin_rewrap_student_mpin_v5(
  p_student_id uuid,
  p_actor_id uuid,
  p_expected_envelope jsonb,
  p_envelope jsonb
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, private
as $mpin$
begin
  if p_student_id is null or p_actor_id is null then
    return false;
  end if;

  if not exists (
    select 1 from public.profiles
    where id = p_actor_id and role = 'admin'
  ) then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'admin_not_authorized');
    return false;
  end if;

  if not exists (
    select 1 from public.students s
    join public.profiles p on p.id = s.id and p.role = 'student'
    where s.id = p_student_id
  ) then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'student_not_found');
    return false;
  end if;

  if not exists (
    select 1 from private.student_mpin_credentials c
    where c.student_id = p_student_id
  ) then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'credential_missing');
    return false;
  end if;

  -- Optimistic concurrency prevents a rewrap from overwriting a newer Admin
  -- MPIN update made after the encrypted envelope was listed.
  if p_expected_envelope is null or not exists (
    select 1 from private.student_mpin_credentials c
    where c.student_id = p_student_id
      and c.envelope = p_expected_envelope
  ) then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'envelope_changed');
    return false;
  end if;

  if jsonb_typeof(p_envelope) is distinct from 'object'
     or p_envelope->>'version' is distinct from '1'
     or p_envelope->>'algorithm' is distinct from 'A256GCM'
     or p_envelope->>'aadVersion' is distinct from '1'
     or jsonb_typeof(p_envelope->'wrappedDek') is distinct from 'object'
     or jsonb_typeof(p_envelope->'data') is distinct from 'object'
     or jsonb_typeof(p_envelope->'keyId') is distinct from 'string'
     or length(p_envelope->>'keyId') not between 1 and 128
     or jsonb_typeof(p_envelope#>'{wrappedDek,nonce}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{wrappedDek,ciphertext}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{wrappedDek,tag}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,nonce}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,ciphertext}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,tag}') is distinct from 'string' then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'invalid_envelope');
    return false;
  end if;

  update private.student_mpin_credentials
  set envelope = p_envelope,
      updated_at = clock_timestamp(),
      updated_by = p_actor_id
  where student_id = p_student_id
    and envelope = p_expected_envelope;

  if not found then
    insert into private.student_mpin_audit_events(
      event_type, actor_id, student_id, outcome, reason_code
    ) values ('rewrap', p_actor_id, p_student_id, 'failure', 'envelope_changed');
    return false;
  end if;

  insert into private.student_mpin_audit_events(
    event_type, actor_id, student_id, outcome, reason_code
  ) values ('rewrap', p_actor_id, p_student_id, 'success', 'dek_rewrapped');

  return true;
end $mpin$;

create function public.admin_list_student_mpin_envelopes_v5(
  p_after uuid,
  p_limit integer
)
returns table(student_id uuid, envelope jsonb)
language sql
security definer
set search_path = pg_catalog, public, private
as $$ select * from private.admin_list_student_mpin_envelopes_v5(p_after, p_limit); $$;

create function public.admin_rewrap_student_mpin_v5(
  p_student_id uuid,
  p_actor_id uuid,
  p_expected_envelope jsonb,
  p_envelope jsonb
)
returns boolean
language sql
security definer
set search_path = pg_catalog, public, private
as $$ select private.admin_rewrap_student_mpin_v5(p_student_id, p_actor_id, p_expected_envelope, p_envelope); $$;

alter function private.admin_list_student_mpin_envelopes_v5(uuid,integer) owner to postgres;
alter function private.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) owner to postgres;
alter function public.admin_list_student_mpin_envelopes_v5(uuid,integer) owner to postgres;
alter function public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) owner to postgres;

revoke all on function private.admin_list_student_mpin_envelopes_v5(uuid,integer) from public, anon, authenticated, service_role;
revoke all on function private.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) from public, anon, authenticated, service_role;
revoke all on function public.admin_list_student_mpin_envelopes_v5(uuid,integer) from public, anon, authenticated;
revoke all on function public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) from public, anon, authenticated;

grant execute on function public.admin_list_student_mpin_envelopes_v5(uuid,integer) to service_role;
grant execute on function public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb) to service_role;

commit;

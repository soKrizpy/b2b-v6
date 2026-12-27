-- Retire the legacy one-way verifier after a recoverable encrypted MPIN is stored.
-- Applying this migration changes function behavior only; it does not mutate rows.
-- Each Admin update atomically stores the envelope and clears that student's
-- old bcrypt value. Unenrolled students retain legacy login until Admin sets a new MPIN.

create or replace function private.admin_update_student_mpin_v5(
  p_student_id uuid,
  p_actor_id uuid,
  p_envelope jsonb
)
returns boolean
language plpgsql
security definer
set search_path to 'pg_catalog', 'public', 'private'
as $function$
begin
  if not exists(select 1 from public.profiles where id=p_actor_id and role='admin') then
    return false;
  end if;

  if not exists(
    select 1 from public.students s
    join public.profiles p on p.id=s.id and p.role='student'
    where s.id=p_student_id
  ) then
    insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
    values('update',p_actor_id,p_student_id,'failure','student_not_found');
    return false;
  end if;

  if jsonb_typeof(p_envelope) is distinct from 'object'
     or p_envelope->>'version' is distinct from '1'
     or p_envelope->>'algorithm' is distinct from 'A256GCM'
     or p_envelope->>'aadVersion' is distinct from '1'
     or jsonb_typeof(p_envelope->'wrappedDek') is distinct from 'object'
     or jsonb_typeof(p_envelope->'data') is distinct from 'object'
     or jsonb_typeof(p_envelope->'keyId') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{wrappedDek,nonce}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{wrappedDek,ciphertext}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{wrappedDek,tag}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,nonce}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,ciphertext}') is distinct from 'string'
     or jsonb_typeof(p_envelope#>'{data,tag}') is distinct from 'string' then
    insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
    values('update',p_actor_id,p_student_id,'failure','invalid_envelope');
    return false;
  end if;

  insert into private.student_mpin_credentials(student_id,envelope,updated_by)
  values(p_student_id,p_envelope,p_actor_id)
  on conflict(student_id) do update set envelope=excluded.envelope,
    updated_at=clock_timestamp(),updated_by=excluded.updated_by;

  -- The recoverable envelope is stored in this transaction before the
  -- legacy one-way verifier is removed.
  update public.students set mpin = null where id = p_student_id;
  if not found then
    raise exception 'Student row disappeared during MPIN update' using errcode='P0002';
  end if;

  insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
  values('update',p_actor_id,p_student_id,'success','encrypted_envelope_replaced');
  return true;
end
$function$;

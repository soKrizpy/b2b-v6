-- Bits2Bytes v5 MPIN. Source-only; never apply to production without separate approval.
begin;

do $$
begin
  if to_regnamespace('private') is null
     or to_regclass('public.students') is null
     or to_regclass('public.profiles') is null then
    raise exception 'Required verified Bits2Bytes schemas/tables are missing.';
  end if;
  if not exists (select 1 from information_schema.columns where table_schema='public' and table_name='students' and column_name='whatsapp' and data_type='text')
     or not exists (select 1 from information_schema.columns where table_schema='public' and table_name='students' and column_name='email_or_phone' and data_type='text') then
    raise exception 'Verified student contact columns are missing; aborting.';
  end if;
  if to_regclass('private.student_mpin_v5_login_attempts') is not null
     or to_regclass('private.student_mpin_credentials') is not null
     or to_regclass('private.student_mpin_audit_events') is not null
     or to_regprocedure('public.begin_student_mpin_login_v5(text)') is not null
     or to_regprocedure('public.finish_student_mpin_login_v5(text,boolean)') is not null
     or to_regprocedure('public.admin_reveal_student_mpin_v5(uuid,uuid)') is not null
     or to_regprocedure('public.admin_update_student_mpin_v5(uuid,uuid,jsonb)') is not null then
    raise exception 'A v5 MPIN object already exists; inspect before applying.';
  end if;
end $$;

-- Keep v5 rate limiting isolated from the legacy login's attempt counter.
create table private.student_mpin_v5_login_attempts (
  identifier_hash text primary key
    check (identifier_hash ~ '^[0-9a-f]{64}$'),
  attempts integer not null default 0
    check (attempts between 0 and 5),
  window_started_at timestamptz not null default clock_timestamp(),
  locked_until timestamptz
);
comment on table private.student_mpin_v5_login_attempts is
  'v5-only hashed login identifiers and lockout state; never shared with the legacy verifier.';

create table private.student_mpin_credentials (
  student_id uuid primary key references public.students(id) on delete cascade,
  envelope jsonb not null,
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  updated_by uuid references public.profiles(id) on delete set null,
  constraint student_mpin_envelope_object check (jsonb_typeof(envelope) is not distinct from 'object'),
  constraint student_mpin_envelope_version check ((envelope->>'version') is not distinct from '1'),
  constraint student_mpin_envelope_algorithm check ((envelope->>'algorithm') is not distinct from 'A256GCM'),
  constraint student_mpin_envelope_aad check ((envelope->>'aadVersion') is not distinct from '1'),
  constraint student_mpin_envelope_key check (
    jsonb_typeof(envelope->'keyId') is not distinct from 'string'
    and length(envelope->>'keyId') between 1 and 128
  ),
  constraint student_mpin_envelope_parts check (
    jsonb_typeof(envelope->'wrappedDek') is not distinct from 'object'
    and jsonb_typeof(envelope->'data') is not distinct from 'object'
    and jsonb_typeof(envelope#>'{wrappedDek,nonce}') is not distinct from 'string'
    and jsonb_typeof(envelope#>'{wrappedDek,ciphertext}') is not distinct from 'string'
    and jsonb_typeof(envelope#>'{wrappedDek,tag}') is not distinct from 'string'
    and jsonb_typeof(envelope#>'{data,nonce}') is not distinct from 'string'
    and jsonb_typeof(envelope#>'{data,ciphertext}') is not distinct from 'string'
    and jsonb_typeof(envelope#>'{data,tag}') is not distinct from 'string'
  )
);
comment on table private.student_mpin_credentials is
  'v5 AES-256-GCM encrypted MPIN envelopes only; never plaintext or legacy bcrypt.';

create table private.student_mpin_audit_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in ('reveal','update')),
  actor_id uuid not null,
  student_id uuid not null,
  outcome text not null check (outcome in ('success','failure')),
  reason_code text not null check (reason_code ~ '^[a-z0-9_.-]{1,64}$'),
  request_id uuid,
  created_at timestamptz not null default clock_timestamp()
);
comment on table private.student_mpin_audit_events is
  'Secret-free Admin MPIN audit history. UUID identifiers intentionally have no cascading FKs so history survives account deletion.';
create index student_mpin_audit_student_time_idx on private.student_mpin_audit_events(student_id, created_at desc);
create index student_mpin_audit_actor_time_idx on private.student_mpin_audit_events(actor_id, created_at desc);

alter table private.student_mpin_v5_login_attempts enable row level security;
alter table private.student_mpin_credentials enable row level security;
alter table private.student_mpin_audit_events enable row level security;
revoke all on table private.student_mpin_v5_login_attempts from public, anon, authenticated, service_role;
revoke all on table private.student_mpin_credentials from public, anon, authenticated, service_role;
revoke all on table private.student_mpin_audit_events from public, anon, authenticated, service_role;
revoke all on sequence private.student_mpin_audit_events_id_seq from public, anon, authenticated, service_role;

-- Same phone normalization as the inspected legacy verifier, but no legacy
-- bcrypt function or legacy students.mpin value is accessed.
create function private.normalize_student_phone_v5(p_phone text)
returns text language plpgsql immutable strict
set search_path = pg_catalog
as $$
declare v_digits text;
begin
  v_digits := regexp_replace(p_phone, '[^0-9]', '', 'g');
  if length(v_digits) < 10 or length(v_digits) > 15 then return null; end if;
  return case
    when left(v_digits,3)='620' then '62'||substr(v_digits,4)
    when left(v_digits,1)='0' then '62'||substr(v_digits,2)
    else v_digits
  end;
end $$;
revoke all on function private.normalize_student_phone_v5(text) from public, anon, authenticated, service_role;

-- Reserve before decrypt/compare. Abandoned reservations count as attempts.
create function private.begin_student_mpin_login_v5(p_phone text)
returns table(student_id uuid, envelope jsonb, allowed boolean)
language plpgsql security definer
set search_path = pg_catalog, public, private, extensions
as $$
declare
  v_phone text;
  v_hash text;
  v_attempts integer := 0;
  v_window timestamptz;
  v_locked timestamptz;
  v_now timestamptz := clock_timestamp();
  v_found boolean;
  v_matches integer;
  v_student uuid;
  v_envelope jsonb;
begin
  v_phone := private.normalize_student_phone_v5(p_phone);
  if v_phone is null then return; end if;
  v_hash := encode(extensions.digest(v_phone,'sha256'),'hex');
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_hash,0));

  select a.attempts,a.window_started_at,a.locked_until
    into v_attempts,v_window,v_locked
  from private.student_mpin_v5_login_attempts a
  where a.identifier_hash=v_hash for update;
  v_found := found;

  if v_found and v_locked is not null and v_locked>v_now then return; end if;
  if not v_found or v_window<v_now-interval '15 minutes' then
    v_attempts:=0; v_window:=v_now;
  end if;

  if v_attempts>=5 then
    insert into private.student_mpin_v5_login_attempts(identifier_hash,attempts,window_started_at,locked_until)
    values(v_hash,v_attempts,v_window,v_now+interval '15 minutes')
    on conflict(identifier_hash) do update set attempts=excluded.attempts,
      window_started_at=excluded.window_started_at,locked_until=excluded.locked_until;
    return;
  end if;

  v_attempts:=v_attempts+1;
  insert into private.student_mpin_v5_login_attempts(identifier_hash,attempts,window_started_at,locked_until)
  values(v_hash,v_attempts,v_window,null)
  on conflict(identifier_hash) do update set attempts=excluded.attempts,
    window_started_at=excluded.window_started_at,locked_until=null;

  select count(*) into v_matches
  from public.students s
  join public.profiles p on p.id=s.id and p.role='student'
  cross join lateral (
    select regexp_replace(coalesce(nullif(btrim(s.whatsapp),''),nullif(btrim(s.email_or_phone),''),''),'[^0-9]','','g') digits
  ) n
  where (case when left(n.digits,3)='620' then '62'||substr(n.digits,4)
              when left(n.digits,1)='0' then '62'||substr(n.digits,2)
              else n.digits end)=v_phone;

  if v_matches<>1 then return; end if;

  select s.id,c.envelope into v_student,v_envelope
  from public.students s
  join public.profiles p on p.id=s.id and p.role='student'
  left join private.student_mpin_credentials c on c.student_id=s.id
  cross join lateral (
    select regexp_replace(coalesce(nullif(btrim(s.whatsapp),''),nullif(btrim(s.email_or_phone),''),''),'[^0-9]','','g') digits
  ) n
  where (case when left(n.digits,3)='620' then '62'||substr(n.digits,4)
              when left(n.digits,1)='0' then '62'||substr(n.digits,2)
              else n.digits end)=v_phone
  limit 1;

  return query select v_student,v_envelope,v_envelope is not null;
end $$;

create function private.finish_student_mpin_login_v5(p_phone text,p_success boolean)
returns void language plpgsql security definer
set search_path = pg_catalog, public, private, extensions
as $$
declare
  v_phone text;
  v_hash text;
  v_attempts integer;
begin
  v_phone:=private.normalize_student_phone_v5(p_phone);
  if v_phone is null then return; end if;
  v_hash:=encode(extensions.digest(v_phone,'sha256'),'hex');
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_hash,0));
  select a.attempts into v_attempts from private.student_mpin_v5_login_attempts a
    where a.identifier_hash=v_hash for update;
  if not found then return; end if;
  if p_success is true then
    delete from private.student_mpin_v5_login_attempts where identifier_hash=v_hash;
  elsif v_attempts>=5 then
    update private.student_mpin_v5_login_attempts set locked_until=clock_timestamp()+interval '15 minutes'
      where identifier_hash=v_hash;
  end if;
end $$;

create function private.admin_reveal_student_mpin_v5(p_student_id uuid,p_actor_id uuid)
returns table(envelope jsonb) language plpgsql security definer
set search_path = pg_catalog, public, private
as $mpin$
declare
  v_envelope jsonb;
begin
  if not exists(select 1 from public.profiles where id=p_actor_id and role='admin') then
    return;
  end if;

  if not exists(
    select 1 from public.students s
    join public.profiles p on p.id=s.id and p.role='student'
    where s.id=p_student_id
  ) then
    insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
    values('reveal',p_actor_id,p_student_id,'failure','student_not_found');
    return;
  end if;

  select c.envelope into v_envelope
  from private.student_mpin_credentials c
  where c.student_id=p_student_id;

  if v_envelope is null then
    insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
    values('reveal',p_actor_id,p_student_id,'failure','credential_missing');
    return;
  end if;

  insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
  values('reveal',p_actor_id,p_student_id,'success','envelope_released_to_server');
  return query select v_envelope;
end $mpin$;

create function private.admin_update_student_mpin_v5(p_student_id uuid,p_actor_id uuid,p_envelope jsonb)
returns boolean language plpgsql security definer
set search_path = pg_catalog, public, private
as $mpin$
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

  insert into private.student_mpin_audit_events(event_type,actor_id,student_id,outcome,reason_code)
  values('update',p_actor_id,p_student_id,'success','encrypted_envelope_replaced');
  return true;
end $mpin$;

-- Public wrappers are the only exposed RPC entry points (PostgREST public
-- schema). Implementations and storage remain in private; no client role
-- receives EXECUTE on these wrappers.
create function public.begin_student_mpin_login_v5(p_phone text)
returns table(student_id uuid,envelope jsonb,allowed boolean)
language sql security definer set search_path=pg_catalog,public,private
as $$ select * from private.begin_student_mpin_login_v5(p_phone); $$;

create function public.finish_student_mpin_login_v5(p_phone text,p_success boolean)
returns void language plpgsql security definer set search_path=pg_catalog,public,private
as $$ begin perform private.finish_student_mpin_login_v5(p_phone,p_success); end $$;

create function public.admin_reveal_student_mpin_v5(p_student_id uuid,p_actor_id uuid)
returns table(envelope jsonb)
language sql security definer set search_path=pg_catalog,public,private
as $$ select * from private.admin_reveal_student_mpin_v5(p_student_id,p_actor_id); $$;

create function public.admin_update_student_mpin_v5(p_student_id uuid,p_actor_id uuid,p_envelope jsonb)
returns boolean language sql security definer set search_path=pg_catalog,public,private
as $mpin$ select private.admin_update_student_mpin_v5(p_student_id,p_actor_id,p_envelope); $mpin$;

alter function private.begin_student_mpin_login_v5(text) owner to postgres;
alter function private.finish_student_mpin_login_v5(text,boolean) owner to postgres;
alter function private.admin_reveal_student_mpin_v5(uuid,uuid) owner to postgres;
alter function private.admin_update_student_mpin_v5(uuid,uuid,jsonb) owner to postgres;
alter function public.begin_student_mpin_login_v5(text) owner to postgres;
alter function public.finish_student_mpin_login_v5(text,boolean) owner to postgres;
alter function public.admin_reveal_student_mpin_v5(uuid,uuid) owner to postgres;
alter function public.admin_update_student_mpin_v5(uuid,uuid,jsonb) owner to postgres;

revoke all on function private.begin_student_mpin_login_v5(text) from public,anon,authenticated,service_role;
revoke all on function private.finish_student_mpin_login_v5(text,boolean) from public,anon,authenticated,service_role;
revoke all on function private.admin_reveal_student_mpin_v5(uuid,uuid) from public,anon,authenticated,service_role;
revoke all on function private.admin_update_student_mpin_v5(uuid,uuid,jsonb) from public,anon,authenticated,service_role;
revoke all on function public.begin_student_mpin_login_v5(text) from public,anon,authenticated;
revoke all on function public.finish_student_mpin_login_v5(text,boolean) from public,anon,authenticated;
revoke all on function public.admin_reveal_student_mpin_v5(uuid,uuid) from public,anon,authenticated;
revoke all on function public.admin_update_student_mpin_v5(uuid,uuid,jsonb) from public,anon,authenticated;

grant execute on function public.begin_student_mpin_login_v5(text) to service_role;
grant execute on function public.finish_student_mpin_login_v5(text,boolean) to service_role;
grant execute on function public.admin_reveal_student_mpin_v5(uuid,uuid) to service_role;
grant execute on function public.admin_update_student_mpin_v5(uuid,uuid,jsonb) to service_role;

commit;

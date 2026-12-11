-- Source migration for Preview. Do not apply to the shared Supabase project without explicit approval.
begin;
do $$ begin
  if to_regnamespace('private') is null or to_regclass('public.profiles') is null then
    raise exception 'Required Bits2Bytes schema is missing.';
  end if;
  if to_regclass('private.tutor_password_credentials') is not null
     or to_regclass('private.tutor_password_audit_events') is not null
     or to_regprocedure('public.admin_reveal_tutor_password_v1(uuid,uuid)') is not null
     or to_regprocedure('public.admin_update_tutor_password_v1(uuid,uuid,jsonb)') is not null then
    raise exception 'Tutor password v1 objects already exist; inspect before applying.';
  end if;
end $$;

alter table public.profiles add column if not exists whatsapp text;

create table private.tutor_password_credentials (
  tutor_id uuid primary key references public.profiles(id) on delete cascade,
  envelope jsonb not null,
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  updated_by uuid references public.profiles(id) on delete set null,
  constraint tutor_password_envelope_object check (jsonb_typeof(envelope) = 'object'),
  constraint tutor_password_envelope_version check (envelope->>'version' = '1'),
  constraint tutor_password_envelope_algorithm check (envelope->>'algorithm' = 'A256GCM'),
  constraint tutor_password_envelope_aad check (envelope->>'aadVersion' = '1')
);
create table private.tutor_password_audit_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in ('reveal','update')),
  actor_id uuid not null,
  tutor_id uuid not null,
  outcome text not null check (outcome in ('success','failure')),
  reason_code text not null check (reason_code ~ '^[a-z0-9_.-]{1,64}$'),
  created_at timestamptz not null default clock_timestamp()
);
create index tutor_password_audit_tutor_time_idx on private.tutor_password_audit_events(tutor_id,created_at desc);
alter table private.tutor_password_credentials enable row level security;
alter table private.tutor_password_audit_events enable row level security;
revoke all on table private.tutor_password_credentials from public,anon,authenticated,service_role;
revoke all on table private.tutor_password_audit_events from public,anon,authenticated,service_role;
revoke all on sequence private.tutor_password_audit_events_id_seq from public,anon,authenticated,service_role;

create function private.admin_update_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid,p_envelope jsonb)
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private
as $$
begin
  if not exists(select 1 from public.profiles where id=p_actor_id and role='admin')
     or not exists(select 1 from public.profiles where id=p_tutor_id and role='teacher') then
    insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
    values('update',p_actor_id,p_tutor_id,'failure','authorization_or_target');
    return false;
  end if;
  if jsonb_typeof(p_envelope) is distinct from 'object'
     or p_envelope->>'version' is distinct from '1'
     or p_envelope->>'algorithm' is distinct from 'A256GCM'
     or p_envelope->>'aadVersion' is distinct from '1'
     or jsonb_typeof(p_envelope->'wrappedDek') is distinct from 'object'
     or jsonb_typeof(p_envelope->'data') is distinct from 'object'
     or jsonb_typeof(p_envelope->'keyId') is distinct from 'string' then
    insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
    values('update',p_actor_id,p_tutor_id,'failure','invalid_envelope');
    return false;
  end if;
  insert into private.tutor_password_credentials(tutor_id,envelope,updated_by)
  values(p_tutor_id,p_envelope,p_actor_id)
  on conflict(tutor_id) do update set envelope=excluded.envelope,updated_at=clock_timestamp(),updated_by=excluded.updated_by;
  insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
  values('update',p_actor_id,p_tutor_id,'success','encrypted_envelope_replaced');
  return true;
end $$;

create function private.admin_reveal_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid)
returns table(envelope jsonb) language plpgsql security definer set search_path=pg_catalog,public,private
as $$
begin
  if not exists(select 1 from public.profiles where id=p_actor_id and role='admin')
     or not exists(select 1 from public.profiles where id=p_tutor_id and role='teacher') then
    insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
    values('reveal',p_actor_id,p_tutor_id,'failure','authorization_or_target');
    return;
  end if;
  return query select c.envelope from private.tutor_password_credentials c where c.tutor_id=p_tutor_id;
  if found then
    insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
    values('reveal',p_actor_id,p_tutor_id,'success','encrypted_envelope_returned');
  else
    insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
    values('reveal',p_actor_id,p_tutor_id,'failure','credential_missing');
  end if;
end $$;

create function private.admin_delete_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid)
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private
as $$
begin
  if not exists(select 1 from public.profiles where id=p_actor_id and role='admin')
     or not exists(select 1 from public.profiles where id=p_tutor_id and role='teacher') then
    return false;
  end if;
  delete from private.tutor_password_credentials where tutor_id=p_tutor_id;
  insert into private.tutor_password_audit_events(event_type,actor_id,tutor_id,outcome,reason_code)
  values('update',p_actor_id,p_tutor_id,'success','credential_rollback');
  return true;
end $$;

create function public.admin_update_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid,p_envelope jsonb)
returns boolean language sql security definer set search_path=pg_catalog,public,private
as $$ select private.admin_update_tutor_password_v1(p_tutor_id,p_actor_id,p_envelope); $$;
create function public.admin_delete_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid)
returns boolean language sql security definer set search_path=pg_catalog,public,private
as $$ select private.admin_delete_tutor_password_v1(p_tutor_id,p_actor_id); $$;
create function public.admin_reveal_tutor_password_v1(p_tutor_id uuid,p_actor_id uuid)
returns table(envelope jsonb) language sql security definer set search_path=pg_catalog,public,private
as $$ select * from private.admin_reveal_tutor_password_v1(p_tutor_id,p_actor_id); $$;

alter function private.admin_update_tutor_password_v1(uuid,uuid,jsonb) owner to postgres;
alter function private.admin_reveal_tutor_password_v1(uuid,uuid) owner to postgres;
alter function private.admin_delete_tutor_password_v1(uuid,uuid) owner to postgres;
alter function public.admin_update_tutor_password_v1(uuid,uuid,jsonb) owner to postgres;
alter function public.admin_reveal_tutor_password_v1(uuid,uuid) owner to postgres;
alter function public.admin_delete_tutor_password_v1(uuid,uuid) owner to postgres;
revoke all on function private.admin_update_tutor_password_v1(uuid,uuid,jsonb) from public,anon,authenticated,service_role;
revoke all on function private.admin_reveal_tutor_password_v1(uuid,uuid) from public,anon,authenticated,service_role;
revoke all on function private.admin_delete_tutor_password_v1(uuid,uuid) from public,anon,authenticated,service_role;
revoke all on function public.admin_update_tutor_password_v1(uuid,uuid,jsonb) from public,anon,authenticated;
revoke all on function public.admin_reveal_tutor_password_v1(uuid,uuid) from public,anon,authenticated;
revoke all on function public.admin_delete_tutor_password_v1(uuid,uuid) from public,anon,authenticated;
grant execute on function public.admin_update_tutor_password_v1(uuid,uuid,jsonb) to service_role;
grant execute on function public.admin_reveal_tutor_password_v1(uuid,uuid) to service_role;
grant execute on function public.admin_delete_tutor_password_v1(uuid,uuid) to service_role;
commit;

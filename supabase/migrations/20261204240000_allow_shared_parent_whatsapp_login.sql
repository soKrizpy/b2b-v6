-- Allow one parent/guardian WhatsApp number to identify multiple student accounts.
-- The server disambiguates candidates by each student's independently encrypted MPIN.
begin;

do $$
begin
  if to_regclass('public.students') is null
     or to_regclass('public.profiles') is null
     or to_regclass('private.student_mpin_credentials') is null
     or to_regclass('private.student_mpin_v5_login_attempts') is null
     or to_regprocedure('private.normalize_student_phone_v5(text)') is null
     or to_regprocedure('public.begin_student_mpin_login_v5(text)') is null then
    raise exception 'Expected v5 student MPIN schema is missing; aborting shared-phone login migration.';
  end if;
end $$;

create or replace function private.begin_student_mpin_login_v5(p_phone text)
returns table(student_id uuid, envelope jsonb, allowed boolean)
language plpgsql
security definer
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
begin
  v_phone := private.normalize_student_phone_v5(p_phone);
  if v_phone is null then return; end if;

  -- Keep lockout scoped to the normalized guardian contact, not an individual
  -- student. This prevents candidate enumeration and brute-force across siblings.
  v_hash := encode(extensions.digest(v_phone, 'sha256'), 'hex');
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_hash, 0));

  select a.attempts, a.window_started_at, a.locked_until
    into v_attempts, v_window, v_locked
  from private.student_mpin_v5_login_attempts a
  where a.identifier_hash = v_hash
  for update;
  v_found := found;

  if v_found and v_locked is not null and v_locked > v_now then return; end if;
  if not v_found or v_window < v_now - interval '15 minutes' then
    v_attempts := 0;
    v_window := v_now;
  end if;

  if v_attempts >= 5 then
    insert into private.student_mpin_v5_login_attempts(
      identifier_hash, attempts, window_started_at, locked_until
    ) values (v_hash, v_attempts, v_window, v_now + interval '15 minutes')
    on conflict (identifier_hash) do update
      set attempts = excluded.attempts,
          window_started_at = excluded.window_started_at,
          locked_until = excluded.locked_until;
    return;
  end if;

  v_attempts := v_attempts + 1;
  insert into private.student_mpin_v5_login_attempts(
    identifier_hash, attempts, window_started_at, locked_until
  ) values (v_hash, v_attempts, v_window, null)
  on conflict (identifier_hash) do update
    set attempts = excluded.attempts,
        window_started_at = excluded.window_started_at,
        locked_until = null;

  -- Bound work and response size. Typical families have only a few students;
  -- unusually large matches fail closed instead of returning an unbounded set.
  select count(*) into v_matches
  from public.students s
  join public.profiles p on p.id = s.id and p.role = 'student'
  cross join lateral (
    select regexp_replace(
      coalesce(nullif(btrim(s.whatsapp), ''), nullif(btrim(s.email_or_phone), ''), ''),
      '[^0-9]', '', 'g'
    ) digits
  ) n
  where (case
    when left(n.digits, 3) = '620' then '62' || substr(n.digits, 4)
    when left(n.digits, 1) = '0' then '62' || substr(n.digits, 2)
    else n.digits
  end) = v_phone;

  if v_matches < 1 or v_matches > 10 then return; end if;

  -- Return only encrypted credential envelopes. A student without an enrolled
  -- v5 credential is represented as not allowed and cannot authenticate.
  return query
  select s.id, c.envelope, c.envelope is not null
  from public.students s
  join public.profiles p on p.id = s.id and p.role = 'student'
  left join private.student_mpin_credentials c on c.student_id = s.id
  cross join lateral (
    select regexp_replace(
      coalesce(nullif(btrim(s.whatsapp), ''), nullif(btrim(s.email_or_phone), ''), ''),
      '[^0-9]', '', 'g'
    ) digits
  ) n
  where (case
    when left(n.digits, 3) = '620' then '62' || substr(n.digits, 4)
    when left(n.digits, 1) = '0' then '62' || substr(n.digits, 2)
    else n.digits
  end) = v_phone
  order by s.id;
end
$$;

create or replace function public.begin_student_mpin_login_v5(p_phone text)
returns table(student_id uuid, envelope jsonb, allowed boolean)
language sql
security definer
set search_path = pg_catalog, public, private
as $$ select * from private.begin_student_mpin_login_v5(p_phone); $$;

alter function private.begin_student_mpin_login_v5(text) owner to postgres;
alter function public.begin_student_mpin_login_v5(text) owner to postgres;

revoke all on function private.begin_student_mpin_login_v5(text) from public, anon, authenticated, service_role;
revoke all on function public.begin_student_mpin_login_v5(text) from public, anon, authenticated;
grant execute on function public.begin_student_mpin_login_v5(text) to service_role;

comment on function private.begin_student_mpin_login_v5(text) is
  'Reserves one rate-limited login attempt and returns up to ten encrypted student credential candidates sharing the normalized guardian WhatsApp. Server must select exactly one by MPIN; ambiguous matches fail closed.';

commit;

-- Atomic Admin weekly series for one Tutor and a shared group of 1–20 students.
-- Keep the existing one-session Admin creation path on the same advisory-lock
-- namespace so it cannot race the new weekly group-series preflight.
create or replace function private.admin_create_scheduled_meeting_impl(
  p_title text,
  p_meeting_date timestamptz,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text,
  p_topic_id bigint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $
declare
  v_id integer;
  v_student_id uuid;
begin
  perform private.admin_assert_schedule_actor();
  if p_title is null or length(btrim(p_title)) not between 3 and 120
     or p_meeting_date is null or p_duration_minutes not between 15 and 240 then
    raise exception 'Invalid schedule details' using errcode = '22023';
  end if;
  if p_link_url is not null and (
    length(btrim(p_link_url)) > 2048
    or btrim(p_link_url) !~ '^https?://[^[:space:]]+-- Additive only: reuses meetings, meeting_students, and the existing series columns.
create or replace function public.admin_create_scheduled_meeting(
  p_title text,
  p_meeting_date timestamptz,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text,
  p_topic_id bigint
)
returns jsonb
language sql
security invoker
set search_path = ''
as $
  select private.admin_create_scheduled_meeting_impl(
    p_title, p_meeting_date, p_duration_minutes,
    p_teacher_id, p_student_ids, p_link_url, p_topic_id
  );
$;

revoke all on function public.admin_create_scheduled_meeting(text,timestamptz,integer,uuid,uuid[],text,bigint) from public, anon;
grant execute on function public.admin_create_scheduled_meeting(text,timestamptz,integer,uuid,uuid[],text,bigint) to authenticated;

create or replace function private.admin_create_weekly_group_series(
  p_title text,
  p_start_at timestamptz,
  p_session_count integer,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text default null,
  p_topic_id bigint default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_series_id uuid := gen_random_uuid();
  v_slot timestamptz;
  v_meeting_id integer;
  v_ids integer[] := array[]::integer[];
  v_index integer;
  v_student_id uuid;
begin
  perform private.admin_assert_schedule_actor();

  if p_title is null or length(btrim(p_title)) not between 3 and 120
     or p_start_at is null or p_start_at <= now()
     or p_session_count is null or p_session_count not between 2 and 52
     or p_duration_minutes is null or p_duration_minutes not between 15 and 240 then
    raise exception 'Invalid weekly series details' using errcode = '22023';
  end if;

  if p_link_url is not null and (
    length(btrim(p_link_url)) > 2048
    or btrim(p_link_url) !~ '^https?://[^[:space:]]+$'
  ) then
    raise exception 'Meeting link must be a valid HTTP(S) URL' using errcode = '22023';
  end if;

  if p_topic_id is not null and not exists (
    select 1 from public.topics t
    join public.modules m on m.id = t.module_id
    where t.id = p_topic_id and t.status = 'published'
      and t.published_at is not null and m.is_active is true
  ) then
    raise exception 'Selected topic is not published or active' using errcode = '22023';
  end if;

  perform private.admin_validate_schedule_people(p_teacher_id, p_student_ids);

  -- Use the same lock namespace/order as the existing recurring/replacement workflows.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('bits2bytes:tutor:' || p_teacher_id::text, 0)
  );
  for v_student_id in
    select selected.id from unnest(p_student_ids) as selected(id) order by selected.id
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('bits2bytes:student:' || v_student_id::text, 0)
    );
  end loop;

  -- Preflight every weekly slot before inserting anything. A conflict aborts the whole RPC.
  for v_index in 1..p_session_count loop
    v_slot := p_start_at + ((v_index - 1) * interval '7 days');
    if exists (
      select 1
      from public.meetings m
      left join public.meeting_students ms on ms.meeting_id = m.id
      where (m.teacher_id = p_teacher_id or ms.student_id = any(p_student_ids))
        and m.deleted_at is null
        and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
        and m.meeting_date < v_slot + make_interval(mins => p_duration_minutes)
        and m.meeting_date + make_interval(mins => coalesce(m.duration_minutes, 60)) > v_slot
    ) then
      raise exception 'Schedule conflict on %', to_char(v_slot at time zone 'Asia/Jakarta', 'YYYY-MM-DD')
        using errcode = '23P01';
    end if;
  end loop;

  for v_index in 1..p_session_count loop
    v_slot := p_start_at + ((v_index - 1) * interval '7 days');
    insert into public.meetings(
      title, meeting_date, duration_minutes, teacher_id, completion_status,
      link_url, topic_id, session_count, series_id, session_number
    )
    values (
      btrim(p_title), v_slot, p_duration_minutes, p_teacher_id, 'scheduled',
      nullif(btrim(p_link_url), ''), p_topic_id, p_session_count, v_series_id, v_index
    )
    returning id into v_meeting_id;

    v_ids := array_append(v_ids, v_meeting_id);
    insert into public.meeting_students(meeting_id, student_id)
    select v_meeting_id, selected.id
    from unnest(p_student_ids) as selected(id);
  end loop;

  return jsonb_build_object(
    'success', true,
    'series_id', v_series_id,
    'session_count', p_session_count,
    'meeting_ids', to_jsonb(v_ids)
  );
end;
$$;

create or replace function public.admin_create_weekly_group_series(
  p_title text,
  p_start_at timestamptz,
  p_session_count integer,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text default null,
  p_topic_id bigint default null
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.admin_create_weekly_group_series(
    p_title, p_start_at, p_session_count, p_duration_minutes,
    p_teacher_id, p_student_ids, p_link_url, p_topic_id
  );
$$;

revoke all on function private.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) from public, anon, authenticated;
grant execute on function private.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) to authenticated;
revoke all on function public.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) from public, anon;
grant execute on function public.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) to authenticated;

  ) then
    raise exception 'Meeting link must be a valid HTTP(S) URL' using errcode = '22023';
  end if;
  if p_topic_id is not null and not exists (
    select 1 from public.topics t
    join public.modules m on m.id = t.module_id
    where t.id = p_topic_id and t.status = 'published'
      and t.published_at is not null and m.is_active is true
  ) then
    raise exception 'Selected topic is not published or active' using errcode = '22023';
  end if;

  perform private.admin_validate_schedule_people(p_teacher_id, p_student_ids);
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('bits2bytes:tutor:' || p_teacher_id::text, 0)
  );
  for v_student_id in
    select selected.id from unnest(p_student_ids) as selected(id) order by selected.id
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('bits2bytes:student:' || v_student_id::text, 0)
    );
  end loop;

  if exists (
    select 1
    from public.meetings m
    left join public.meeting_students ms on ms.meeting_id = m.id
    where (m.teacher_id = p_teacher_id or ms.student_id = any(p_student_ids))
      and m.deleted_at is null
      and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
      and m.meeting_date < p_meeting_date + make_interval(mins => p_duration_minutes)
      and m.meeting_date + make_interval(mins => coalesce(m.duration_minutes, 60)) > p_meeting_date
  ) then
    raise exception 'Schedule conflicts with tutor or student calendar' using errcode = '23P01';
  end if;

  insert into public.meetings(
    title, meeting_date, duration_minutes, teacher_id, completion_status, link_url, topic_id
  )
  values (
    btrim(p_title), p_meeting_date, p_duration_minutes, p_teacher_id, 'scheduled',
    nullif(btrim(p_link_url), ''), p_topic_id
  )
  returning id into v_id;

  insert into public.meeting_students(meeting_id, student_id)
  select v_id, selected.id from unnest(p_student_ids) as selected(id);

  return jsonb_build_object('id', v_id, 'success', true);
end;
$;

-- Additive only: reuses meetings, meeting_students, and the existing series columns.
create or replace function private.admin_create_weekly_group_series(
  p_title text,
  p_start_at timestamptz,
  p_session_count integer,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text default null,
  p_topic_id bigint default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_series_id uuid := gen_random_uuid();
  v_slot timestamptz;
  v_meeting_id integer;
  v_ids integer[] := array[]::integer[];
  v_index integer;
  v_student_id uuid;
begin
  perform private.admin_assert_schedule_actor();

  if p_title is null or length(btrim(p_title)) not between 3 and 120
     or p_start_at is null or p_start_at <= now()
     or p_session_count is null or p_session_count not between 2 and 52
     or p_duration_minutes is null or p_duration_minutes not between 15 and 240 then
    raise exception 'Invalid weekly series details' using errcode = '22023';
  end if;

  if p_link_url is not null and (
    length(btrim(p_link_url)) > 2048
    or btrim(p_link_url) !~ '^https?://[^[:space:]]+$'
  ) then
    raise exception 'Meeting link must be a valid HTTP(S) URL' using errcode = '22023';
  end if;

  if p_topic_id is not null and not exists (
    select 1 from public.topics t
    join public.modules m on m.id = t.module_id
    where t.id = p_topic_id and t.status = 'published'
      and t.published_at is not null and m.is_active is true
  ) then
    raise exception 'Selected topic is not published or active' using errcode = '22023';
  end if;

  perform private.admin_validate_schedule_people(p_teacher_id, p_student_ids);

  -- Use the same lock namespace/order as the existing recurring/replacement workflows.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('bits2bytes:tutor:' || p_teacher_id::text, 0)
  );
  for v_student_id in
    select selected.id from unnest(p_student_ids) as selected(id) order by selected.id
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('bits2bytes:student:' || v_student_id::text, 0)
    );
  end loop;

  -- Preflight every weekly slot before inserting anything. A conflict aborts the whole RPC.
  for v_index in 1..p_session_count loop
    v_slot := p_start_at + ((v_index - 1) * interval '7 days');
    if exists (
      select 1
      from public.meetings m
      left join public.meeting_students ms on ms.meeting_id = m.id
      where (m.teacher_id = p_teacher_id or ms.student_id = any(p_student_ids))
        and m.deleted_at is null
        and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
        and m.meeting_date < v_slot + make_interval(mins => p_duration_minutes)
        and m.meeting_date + make_interval(mins => coalesce(m.duration_minutes, 60)) > v_slot
    ) then
      raise exception 'Schedule conflict on %', to_char(v_slot at time zone 'Asia/Jakarta', 'YYYY-MM-DD')
        using errcode = '23P01';
    end if;
  end loop;

  for v_index in 1..p_session_count loop
    v_slot := p_start_at + ((v_index - 1) * interval '7 days');
    insert into public.meetings(
      title, meeting_date, duration_minutes, teacher_id, completion_status,
      link_url, topic_id, session_count, series_id, session_number
    )
    values (
      btrim(p_title), v_slot, p_duration_minutes, p_teacher_id, 'scheduled',
      nullif(btrim(p_link_url), ''), p_topic_id, p_session_count, v_series_id, v_index
    )
    returning id into v_meeting_id;

    v_ids := array_append(v_ids, v_meeting_id);
    insert into public.meeting_students(meeting_id, student_id)
    select v_meeting_id, selected.id
    from unnest(p_student_ids) as selected(id);
  end loop;

  return jsonb_build_object(
    'success', true,
    'series_id', v_series_id,
    'session_count', p_session_count,
    'meeting_ids', to_jsonb(v_ids)
  );
end;
$$;

create or replace function public.admin_create_weekly_group_series(
  p_title text,
  p_start_at timestamptz,
  p_session_count integer,
  p_duration_minutes integer,
  p_teacher_id uuid,
  p_student_ids uuid[],
  p_link_url text default null,
  p_topic_id bigint default null
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.admin_create_weekly_group_series(
    p_title, p_start_at, p_session_count, p_duration_minutes,
    p_teacher_id, p_student_ids, p_link_url, p_topic_id
  );
$$;

revoke all on function private.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) from public, anon, authenticated;
grant execute on function private.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) to authenticated;
revoke all on function public.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) from public, anon;
grant execute on function public.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint) to authenticated;

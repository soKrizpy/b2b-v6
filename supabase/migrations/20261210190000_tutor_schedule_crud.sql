-- Tutor-only schedule editing and soft deletion.
-- Tutors may update only their own scheduled meetings; attendees and ownership stay unchanged.

create or replace function private.tutor_assert_schedule_actor()
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
begin
  if v_actor is null or not exists (
    select 1 from public.profiles p
    where p.id = v_actor and p.role = 'teacher'
  ) then
    raise exception 'Tutor role required' using errcode = '42501';
  end if;
  return v_actor;
end;
$$;

create or replace function private.tutor_update_scheduled_meeting_impl(
  p_meeting_id integer,
  p_expected_version integer,
  p_title text,
  p_meeting_date timestamptz,
  p_duration_minutes integer,
  p_link_url text,
  p_topic_id bigint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := private.tutor_assert_schedule_actor();
  v_meeting public.meetings;
begin
  if p_meeting_id is null or p_meeting_id <= 0
     or p_expected_version is null or p_expected_version <= 0
     or p_title is null or length(btrim(p_title)) not between 3 and 120
     or p_meeting_date is null
     or p_duration_minutes is null or p_duration_minutes not between 15 and 240 then
    raise exception 'Invalid schedule details' using errcode = '22023';
  end if;

  if p_link_url is not null and (
    length(btrim(p_link_url)) > 2048
    or btrim(p_link_url) !~ '^https?://[^[:space:]]+$'
  ) then
    raise exception 'Meeting link must be a valid HTTP(S) URL' using errcode = '22023';
  end if;

  if p_topic_id is not null and not exists (
    select 1
    from public.topics t
    join public.modules m on m.id = t.module_id
    where t.id = p_topic_id
      and t.status = 'published'
      and t.published_at is not null
      and m.is_active is true
  ) then
    raise exception 'Selected topic is not published or active' using errcode = '22023';
  end if;

  select * into v_meeting
  from public.meetings
  where id = p_meeting_id
    and teacher_id = v_actor
    and deleted_at is null
  for update;

  if not found then
    raise exception 'Schedule not found' using errcode = 'P0002';
  end if;
  if v_meeting.completion_status <> 'scheduled' then
    raise exception 'Only scheduled meetings can be edited' using errcode = '55000';
  end if;
  if v_meeting.version <> p_expected_version then
    raise exception 'Schedule changed; reload before editing' using errcode = '40001';
  end if;
  if exists (
    select 1 from public.meeting_students ms
    where ms.meeting_id = p_meeting_id
      and ms.attendance_recorded_at is not null
  ) then
    raise exception 'Schedules with recorded attendance cannot be edited' using errcode = '55000';
  end if;

  update public.meetings
  set title = btrim(p_title),
      meeting_date = p_meeting_date,
      duration_minutes = p_duration_minutes,
      link_url = nullif(btrim(p_link_url), ''),
      topic_id = p_topic_id
  where id = p_meeting_id;

  return jsonb_build_object('id', p_meeting_id, 'success', true);
end;
$$;

create or replace function private.tutor_delete_scheduled_meeting_impl(
  p_meeting_id integer,
  p_expected_version integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := private.tutor_assert_schedule_actor();
  v_meeting public.meetings;
begin
  if p_meeting_id is null or p_meeting_id <= 0
     or p_expected_version is null or p_expected_version <= 0 then
    raise exception 'Invalid schedule reference' using errcode = '22023';
  end if;

  select * into v_meeting
  from public.meetings
  where id = p_meeting_id
    and teacher_id = v_actor
    and deleted_at is null
  for update;

  if not found then
    raise exception 'Schedule not found' using errcode = 'P0002';
  end if;
  if v_meeting.completion_status <> 'scheduled' then
    raise exception 'Only scheduled meetings can be deleted' using errcode = '55000';
  end if;
  if v_meeting.version <> p_expected_version then
    raise exception 'Schedule changed; reload before deleting' using errcode = '40001';
  end if;
  if exists (
    select 1 from public.meeting_students ms
    where ms.meeting_id = p_meeting_id
      and ms.attendance_recorded_at is not null
  ) then
    raise exception 'Schedules with recorded attendance cannot be deleted' using errcode = '55000';
  end if;

  update public.meetings
  set completion_status = 'soft_deleted'
  where id = p_meeting_id;

  return jsonb_build_object('id', p_meeting_id, 'success', true);
end;
$$;

create or replace function public.tutor_update_scheduled_meeting(
  p_meeting_id integer,
  p_expected_version integer,
  p_title text,
  p_meeting_date timestamptz,
  p_duration_minutes integer,
  p_link_url text,
  p_topic_id bigint
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.tutor_update_scheduled_meeting_impl(
    p_meeting_id, p_expected_version, p_title, p_meeting_date,
    p_duration_minutes, p_link_url, p_topic_id
  );
$$;

create or replace function public.tutor_delete_scheduled_meeting(
  p_meeting_id integer,
  p_expected_version integer
)
returns jsonb
language sql
security invoker
set search_path = ''
as $$
  select private.tutor_delete_scheduled_meeting_impl(p_meeting_id, p_expected_version);
$$;

revoke all on function private.tutor_assert_schedule_actor() from public, anon, authenticated;
revoke all on function private.tutor_update_scheduled_meeting_impl(integer, integer, text, timestamptz, integer, text, bigint) from public, anon, authenticated;
revoke all on function private.tutor_delete_scheduled_meeting_impl(integer, integer) from public, anon, authenticated;
revoke all on function public.tutor_update_scheduled_meeting(integer, integer, text, timestamptz, integer, text, bigint) from public, anon;
revoke all on function public.tutor_delete_scheduled_meeting(integer, integer) from public, anon;

grant execute on function private.tutor_assert_schedule_actor() to authenticated;
grant execute on function private.tutor_update_scheduled_meeting_impl(integer, integer, text, timestamptz, integer, text, bigint) to authenticated;
grant execute on function private.tutor_delete_scheduled_meeting_impl(integer, integer) to authenticated;
grant execute on function public.tutor_update_scheduled_meeting(integer, integer, text, timestamptz, integer, text, bigint) to authenticated;
grant execute on function public.tutor_delete_scheduled_meeting(integer, integer) to authenticated;

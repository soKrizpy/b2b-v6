-- Source migration for Preview. Do not apply to the shared Supabase project without explicit approval.
-- Add Tutor reschedule conflict protection matching Admin schedule conflict checks.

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
  v_student_ids uuid[];
  v_student_id uuid;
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

  select * into v_meeting
  from public.meetings
  where id = p_meeting_id
    and teacher_id = v_actor
    and deleted_at is null
  for update;

  if not found then
    raise exception 'Schedule not found' using errcode = 'P0002';
  end if;

  if p_topic_id is not null and not exists (
    select 1
    from public.topics t
    join public.modules m on m.id = t.module_id
    where t.id = p_topic_id
      and t.module_id = v_meeting.module_id
      and t.status = 'published'
      and t.published_at is not null
      and m.is_active is true
  ) then
    raise exception 'Selected topic must be published in this meeting module' using errcode = '22023';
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

  select coalesce(array_agg(ms.student_id order by ms.student_id), '{}'::uuid[])
    into v_student_ids
  from public.meeting_students ms
  where ms.meeting_id = p_meeting_id;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('bits2bytes:tutor:' || v_actor::text, 0)
  );
  foreach v_student_id in array v_student_ids
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('bits2bytes:student:' || v_student_id::text, 0)
    );
  end loop;

  if exists (
    select 1
    from public.meetings m
    left join public.meeting_students ms on ms.meeting_id = m.id
    where m.id <> p_meeting_id
      and m.deleted_at is null
      and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
      and (m.teacher_id = v_actor or ms.student_id = any(v_student_ids))
      and m.meeting_date < p_meeting_date + make_interval(mins => p_duration_minutes)
      and m.meeting_date + make_interval(mins => coalesce(m.duration_minutes, 60)) > p_meeting_date
  ) then
    raise exception 'Schedule conflicts with tutor or student calendar' using errcode = '23P01';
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

revoke all on function private.tutor_update_scheduled_meeting_impl(integer, integer, text, timestamptz, integer, text, bigint) from public, anon, authenticated;
grant execute on function private.tutor_update_scheduled_meeting_impl(integer, integer, text, timestamptz, integer, text, bigint) to authenticated;

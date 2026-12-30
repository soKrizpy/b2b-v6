-- Admin backup submission for Tutor session reports.
-- Strictly additive: creates one private audit table and one service-role-only RPC.
-- Does not alter session_reports, existing RLS, or MPIN/password audit objects.

begin;

create table private.session_report_backup_audit_events (
  id bigint generated always as identity primary key,
  actor_admin_id uuid not null,
  meeting_id integer not null,
  student_id uuid not null,
  report_id uuid not null,
  original_tutor_id uuid not null,
  outcome text not null check (outcome in ('success','failure')),
  reason_code text not null,
  created_at timestamptz not null default now()
);

create index session_report_backup_audit_actor_created_idx
  on private.session_report_backup_audit_events(actor_admin_id, created_at desc);
create index session_report_backup_audit_meeting_student_idx
  on private.session_report_backup_audit_events(meeting_id, student_id, created_at desc);

alter table private.session_report_backup_audit_events enable row level security;
revoke all on table private.session_report_backup_audit_events from public, anon, authenticated, service_role;

create or replace function private.admin_submit_session_report_backup(
  p_actor_admin_id uuid,
  p_meeting_id integer,
  p_student_id uuid,
  p_evaluation jsonb,
  p_tutor_note text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_meeting record;
  v_topic record;
  v_report record;
  v_report_id uuid;
  v_version integer;
  v_now timestamptz := pg_catalog.now();
begin
  if p_actor_admin_id is null or not exists (
    select 1 from public.profiles p
    where p.id = p_actor_admin_id and p.role = 'admin'
  ) then
    raise exception using errcode = 'P0001', message = 'admin_required';
  end if;

  if p_evaluation is null or pg_catalog.jsonb_typeof(p_evaluation) <> 'object'
     or (case when pg_catalog.jsonb_typeof(p_evaluation) = 'object'
               then (select count(*) from pg_catalog.jsonb_object_keys(p_evaluation))
               else 0 end) <> 5
     or coalesce(p_evaluation->>'participation','') !~ '^[1-5]$'
     or coalesce(p_evaluation->>'problem_solving','') !~ '^[1-5]$'
     or coalesce(p_evaluation->>'understanding','') !~ '^[1-5]$'
     or coalesce(p_evaluation->>'creativity','') !~ '^[1-5]$'
     or coalesce(p_evaluation->>'independence','') !~ '^[1-5]$' then
    raise exception using errcode = 'P0001', message = 'five_valid_ratings_required';
  end if;
  if pg_catalog.char_length(pg_catalog.btrim(coalesce(p_tutor_note,''))) = 0
     or pg_catalog.char_length(p_tutor_note) > 2000 then
    raise exception using errcode = 'P0001', message = 'tutor_note_required';
  end if;

  -- Serialize backup attempts for the same meeting before checking/inserting a report.
  select m.id, m.meeting_date, m.teacher_id, m.topic_id, m.module_id, m.completion_status
    into v_meeting
  from public.meetings m
  where m.id = p_meeting_id and m.deleted_at is null
  for update;
  if not found or v_meeting.teacher_id is null then
    raise exception using errcode = 'P0001', message = 'meeting_or_original_tutor_unavailable';
  end if;
  if not (v_now >= v_meeting.meeting_date + interval '10 minutes') then
    raise exception using errcode = 'P0001', message = 'backup_not_yet_available';
  end if;
  if v_meeting.completion_status in ('cancelled','soft_deleted') then
    raise exception using errcode = 'P0001', message = 'meeting_not_reportable';
  end if;
  if not exists (
    select 1 from public.meeting_students ms
    where ms.meeting_id = p_meeting_id and ms.student_id = p_student_id
  ) then
    raise exception using errcode = 'P0001', message = 'student_not_in_meeting';
  end if;

  select t.id, t.title, t.module_id, m.title as module_title
    into v_topic
  from public.topics t
  join public.modules m on m.id = t.module_id and m.is_active = true
  where t.id = v_meeting.topic_id
    and t.status = 'published' and t.published_at is not null
    and (v_meeting.module_id is null or v_meeting.module_id = t.module_id);
  if not found then
    raise exception using errcode = 'P0001', message = 'published_topic_and_active_module_required';
  end if;
  if not exists (
    select 1 from public.student_modules sm
    where sm.student_id = p_student_id and sm.module_id = v_topic.module_id and sm.status = 'active'
  ) then
    raise exception using errcode = 'P0001', message = 'active_student_module_enrollment_required';
  end if;

  select sr.id, sr.status, sr.version
    into v_report
  from public.session_reports sr
  where sr.meeting_id = p_meeting_id and sr.student_id = p_student_id
  for update;
  if found and v_report.status = 'submitted' then
    raise exception using errcode = 'P0001', message = 'report_already_submitted';
  end if;

  if found then
    v_report_id := v_report.id;
    v_version := coalesce(v_report.version, 0) + 1;
    update public.session_reports
    set status = 'submitted',
        submitted_at = v_now,
        updated_at = v_now,
        version = v_version,
        evaluation = p_evaluation,
        tutor_note = pg_catalog.btrim(p_tutor_note),
        tutor_id = v_meeting.teacher_id,
        topic_id = v_topic.id,
        topic = v_topic.title,
        module_name = v_topic.module_title
    where id = v_report_id and status <> 'submitted';
    if not found then
      raise exception using errcode = 'P0001', message = 'report_already_submitted';
    end if;
  else
    v_version := 1;
    insert into public.session_reports (
      student_id, tutor_id, meeting_id, session_date, topic, module_name,
      topic_id, evaluation, tutor_note, status, version, submitted_at, updated_at
    ) values (
      p_student_id, v_meeting.teacher_id, p_meeting_id, v_meeting.meeting_date::date,
      v_topic.title, v_topic.module_title, v_topic.id, p_evaluation,
      pg_catalog.btrim(p_tutor_note), 'submitted', v_version, v_now, v_now
    ) returning id into v_report_id;
  end if;

  insert into private.session_report_backup_audit_events (
    actor_admin_id, meeting_id, student_id, report_id, original_tutor_id, outcome, reason_code
  ) values (
    p_actor_admin_id, p_meeting_id, p_student_id, v_report_id, v_meeting.teacher_id, 'success', 'admin_backup_submitted'
  );

  return pg_catalog.jsonb_build_object(
    'success', true, 'status', 'submitted', 'report_id', v_report_id,
    'version', v_version, 'original_tutor_id', v_meeting.teacher_id
  );
end;
$function$;

revoke all on function private.admin_submit_session_report_backup(uuid, integer, uuid, jsonb, text)
  from public, anon, authenticated, service_role;
grant usage on schema private to service_role;
grant execute on function private.admin_submit_session_report_backup(uuid, integer, uuid, jsonb, text)
  to service_role;

-- Public PostgREST entry point remains executable by service_role only.
create or replace function public.admin_submit_session_report_backup(
  p_actor_admin_id uuid,
  p_meeting_id integer,
  p_student_id uuid,
  p_evaluation jsonb,
  p_tutor_note text
)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.admin_submit_session_report_backup(
    p_actor_admin_id, p_meeting_id, p_student_id, p_evaluation, p_tutor_note
  );
$function$;
revoke all on function public.admin_submit_session_report_backup(uuid, integer, uuid, jsonb, text)
  from public, anon, authenticated;
grant execute on function public.admin_submit_session_report_backup(uuid, integer, uuid, jsonb, text)
  to service_role;

commit;

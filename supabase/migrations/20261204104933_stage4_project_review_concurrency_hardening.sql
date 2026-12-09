-- Stage 4 hardening: serialize concurrent submits/reviews and tighten RPC input guards.
-- Only Stage 4 test RPCs are replaced; no primary/legacy tables are changed.

create or replace function public.stage4_test_submit_project(
  p_student_id uuid, p_topic_id bigint, p_submission_url text, p_submission_note text
)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_current public.stage3_test_student_topic_submissions%rowtype;
  v_latest public.stage4_test_project_submissions%rowtype;
  v_version integer;
  v_now timestamptz := now();
  v_result_id uuid;
begin
  if p_student_id is null or p_topic_id is null or p_topic_id <= 0
     or (nullif(btrim(coalesce(p_submission_url, '')), '') is null
         and nullif(btrim(coalesce(p_submission_note, '')), '') is null)
     or char_length(coalesce(p_submission_url, '')) > 2048
     or char_length(coalesce(p_submission_note, '')) > 5000 then
    raise exception 'Invalid project submission';
  end if;
  if nullif(btrim(coalesce(p_submission_url, '')), '') is not null
     and p_submission_url !~* '^https?://' then
    raise exception 'Invalid project URL';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_student_id::text || ':' || p_topic_id::text, 0)
  );

  select * into v_current from public.stage3_test_student_topic_submissions
  where student_id = p_student_id and topic_id = p_topic_id for update;
  select * into v_latest from public.stage4_test_project_submissions
  where student_id = p_student_id and topic_id = p_topic_id order by version desc limit 1;

  if v_current.id is null then
    if v_latest.id is not null then raise exception 'Existing submission projection is not initialized'; end if;
    v_version := 1;
    insert into public.stage3_test_student_topic_submissions
      (student_id, topic_id, submission_url, submission_note, status, submitted_at, updated_at)
    values (p_student_id, p_topic_id, nullif(btrim(p_submission_url), ''),
      nullif(btrim(p_submission_note), ''), 'submitted', v_now, v_now);
  else
    if v_latest.id is null then raise exception 'Existing submission history is not initialized'; end if;
    if not exists (select 1 from public.stage4_test_project_reviews
      where submission_version_id = v_latest.id and decision = 'revision_requested') then
      raise exception 'A revision can only be submitted after a tutor requests changes';
    end if;
    v_version := v_latest.version + 1;
    update public.stage3_test_student_topic_submissions
    set submission_url = nullif(btrim(p_submission_url), ''),
        submission_note = nullif(btrim(p_submission_note), ''),
        status = 'resubmitted', submitted_at = v_now, updated_at = v_now
    where id = v_current.id;
  end if;

  insert into public.stage4_test_project_submissions
    (student_id, topic_id, version, submission_url, submission_note, submitted_at)
  values (p_student_id, p_topic_id, v_version,
    nullif(btrim(p_submission_url), ''), nullif(btrim(p_submission_note), ''), v_now)
  returning id into v_result_id;
  return jsonb_build_object('success', true, 'version', v_version, 'submission_version_id', v_result_id);
end;
$$;

create or replace function public.stage4_test_review_project(
  p_tutor_id uuid, p_meeting_id integer, p_student_id uuid, p_topic_id bigint,
  p_submission_version_id uuid, p_decision text, p_feedback text
)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_submission public.stage4_test_project_submissions%rowtype;
  v_review_id uuid;
begin
  if p_tutor_id is null or p_meeting_id is null or p_meeting_id <= 0
     or p_student_id is null or p_topic_id is null or p_topic_id <= 0
     or p_submission_version_id is null or p_decision is null
     or p_decision not in ('approved', 'revision_requested')
     or char_length(btrim(coalesce(p_feedback, ''))) not between 5 and 3000 then
    raise exception 'A valid decision and constructive feedback are required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_student_id::text || ':' || p_topic_id::text, 0)
  );

  if not exists (
    select 1 from public.meetings m
    join public.meeting_students ms on ms.meeting_id = m.id
    join public.profiles p on p.id = m.teacher_id and p.role = 'teacher'
    where m.id = p_meeting_id and m.teacher_id = p_tutor_id
      and ms.student_id = p_student_id and m.topic_id = p_topic_id
      and m.module_id = 11 and m.deleted_at is null
      and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
  ) then raise exception 'Tutor is not assigned to this student, meeting, and topic'; end if;

  if not exists (
    select 1 from public.stage3_test_session_reports r
    where r.meeting_id = p_meeting_id and r.student_id = p_student_id
      and r.topic_id = p_topic_id and r.tutor_id = p_tutor_id and r.status = 'submitted'
  ) then raise exception 'Submit the tutor session report before reviewing the project'; end if;

  select * into v_submission from public.stage4_test_project_submissions
  where id = p_submission_version_id and student_id = p_student_id and topic_id = p_topic_id;
  if v_submission.id is null then raise exception 'Project submission version not found'; end if;
  if exists (select 1 from public.stage4_test_project_reviews where submission_version_id = p_submission_version_id) then
    raise exception 'This submission version has already been reviewed';
  end if;
  if exists (select 1 from public.stage4_test_project_submissions s
    where s.student_id = p_student_id and s.topic_id = p_topic_id and s.version > v_submission.version) then
    raise exception 'Only the latest project submission can be reviewed';
  end if;

  insert into public.stage4_test_project_reviews
    (submission_version_id, student_id, topic_id, meeting_id, reviewed_by, decision, feedback)
  values (p_submission_version_id, p_student_id, p_topic_id, p_meeting_id, p_tutor_id, p_decision, btrim(p_feedback))
  returning id into v_review_id;
  return jsonb_build_object('success', true, 'review_id', v_review_id, 'decision', p_decision);
end;
$$;

revoke all on function public.stage4_test_submit_project(uuid, bigint, text, text) from public, anon, authenticated;
revoke all on function public.stage4_test_review_project(uuid, integer, uuid, bigint, uuid, text, text) from public, anon, authenticated;
grant execute on function public.stage4_test_submit_project(uuid, bigint, text, text) to service_role;
grant execute on function public.stage4_test_review_project(uuid, integer, uuid, bigint, uuid, text, text) to service_role;

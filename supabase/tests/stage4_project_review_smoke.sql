-- Exercises Stage 4 migrations against the disposable PostgreSQL fixture.
do $precheck$
begin
  if not exists (
    select 1 from public.stage4_test_project_submissions
    where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and version=1
  ) then raise exception 'Stage 3 submission was not backfilled into Stage 4 history'; end if;
  if not exists (
    select 1 from pg_class where oid='public.stage4_test_project_submissions'::regclass and relrowsecurity
  ) or not exists (
    select 1 from pg_class where oid='public.stage4_test_project_reviews'::regclass and relrowsecurity
  ) then raise exception 'Stage 4 RLS is not enabled'; end if;
  if has_table_privilege('anon','public.stage4_test_project_submissions','select')
     or has_table_privilege('authenticated','public.stage4_test_project_reviews','select') then
    raise exception 'Stage 4 tables are exposed to API roles'; end if;
  if has_function_privilege('anon','public.stage4_test_submit_project(uuid,bigint,text,text)','execute')
     or has_function_privilege('authenticated','public.stage4_test_review_project(uuid,integer,uuid,bigint,uuid,text,text)','execute')
     or not has_function_privilege('service_role','public.stage4_test_submit_project(uuid,bigint,text,text)','execute')
     or not has_function_privilege('service_role','public.stage4_test_review_project(uuid,integer,uuid,bigint,uuid,text,text)','execute') then
    raise exception 'Stage 4 RPC grants are incorrect'; end if;
end
$precheck$;

set role service_role;
do $flow$
declare
  v_student uuid := '10000000-0000-4000-8000-000000000005';
  v_tutor uuid := '10000000-0000-4000-8000-000000000004';
  v_first uuid;
  v_second uuid;
  v_result jsonb;
  v_version integer;
  v_rejected boolean := false;
begin
  select id into v_first from public.stage4_test_project_submissions
  where student_id=v_student and topic_id=28 and version=1;
  v_result := public.stage4_test_review_project(
    p_tutor_id => v_tutor,
    p_meeting_id => 101,
    p_student_id => v_student,
    p_topic_id => 28,
    p_submission_version_id => v_first,
    p_decision => 'revision_requested',
    p_feedback => 'Please improve the project flow.'
  );
  if v_result->>'decision' <> 'revision_requested' then raise exception 'Revision review failed'; end if;

  v_result := public.stage4_test_submit_project(
    p_student_id => v_student,
    p_topic_id => 28,
    p_submission_url => 'https://example.test/project-v2',
    p_submission_note => 'Updated after Tutor feedback'
  );
  v_version := (v_result->>'version')::integer;
  v_second := (v_result->>'submission_version_id')::uuid;
  if v_version <> 2 or v_second is null then raise exception 'Resubmission did not create version 2'; end if;

  v_result := public.stage4_test_review_project(
    p_tutor_id => v_tutor,
    p_meeting_id => 101,
    p_student_id => v_student,
    p_topic_id => 28,
    p_submission_version_id => v_second,
    p_decision => 'approved',
    p_feedback => 'The revised project meets the learning goal.'
  );
  if v_result->>'decision' <> 'approved' then raise exception 'Final approval failed'; end if;

  begin
    perform public.stage4_test_review_project(
      p_tutor_id => v_tutor,
      p_meeting_id => 101,
      p_student_id => v_student,
      p_topic_id => 28,
      p_submission_version_id => v_second,
      p_decision => 'approved',
      p_feedback => 'Duplicate review should fail.'
    );
  exception when others then v_rejected := true;
  end;
  if not v_rejected then raise exception 'Duplicate review was not rejected'; end if;

  v_rejected := false;
  begin
    update public.stage4_test_project_submissions set submission_note='tampered' where id=v_second;
  exception when others then v_rejected := true;
  end;
  if not v_rejected then raise exception 'Append-only submission history allowed mutation'; end if;

  if (select count(*) from public.stage4_test_project_submissions where student_id=v_student and topic_id=28) <> 2
     or (select count(*) from public.stage4_test_project_reviews where student_id=v_student and topic_id=28) <> 2 then
    raise exception 'Unexpected submission/review history counts'; end if;
end
$flow$;
reset role;

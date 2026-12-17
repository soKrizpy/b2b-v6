do $$
declare
  v_count integer;
  v_rls boolean;
  v_archive text;
  v_project_first jsonb;
  v_project_second jsonb;
  v_review jsonb;
  v_first_project_id uuid;
  v_second_project_id uuid;
begin
  select count(*) into v_count
  from information_schema.columns
  where table_schema='public' and table_name='session_reports'
    and column_name in ('topic_id','taught_content','evaluation','tutor_note');
  if v_count <> 4 then raise exception 'Operational session report fields missing'; end if;

  select count(*) into v_count
  from information_schema.tables
  where table_schema='public' and table_name in (
    'lesson_engine_topic_release_events',
    'lesson_engine_student_topic_stage_progress',
    'lesson_engine_topic_submissions',
    'lesson_engine_topic_quiz_attempts',
    'lesson_engine_topic_quiz_attempt_snapshots',
    'lesson_engine_project_submissions',
    'lesson_engine_project_reviews',
    'lesson_engine_topic_quiz_feedback_progress'
  );
  if v_count <> 8 then raise exception 'Operational Lesson Engine tables missing'; end if;

  select relrowsecurity into v_rls
  from pg_class where oid='public.lesson_engine_topic_quiz_attempts'::regclass;
  if v_rls is distinct from true then raise exception 'Quiz attempts RLS is not enabled'; end if;

  select relrowsecurity into v_rls
  from pg_class where oid='public.lesson_engine_topic_quiz_feedback_progress'::regclass;
  if v_rls is distinct from true then raise exception 'Quiz feedback progress RLS is not enabled'; end if;

  if to_regprocedure('public.lesson_engine_record_quiz_feedback(uuid,bigint,smallint,smallint,smallint)') is null
     or to_regprocedure('public.lesson_engine_submit_quiz_attempt(uuid,bigint,jsonb)') is null
     or to_regprocedure('public.lesson_engine_submit_project(uuid,bigint,text,text)') is null
     or to_regprocedure('public.lesson_engine_review_project(uuid,integer,uuid,bigint,uuid,text,text)') is null then
    raise exception 'Operational Lesson Engine RPCs are missing';
  end if;

  if has_function_privilege('anon','public.lesson_engine_record_quiz_feedback(uuid,bigint,smallint,smallint,smallint)','execute')
     or has_function_privilege('authenticated','public.lesson_engine_record_quiz_feedback(uuid,bigint,smallint,smallint,smallint)','execute')
     or not has_function_privilege('service_role','public.lesson_engine_record_quiz_feedback(uuid,bigint,smallint,smallint,smallint)','execute')
     or has_function_privilege('anon','public.lesson_engine_submit_quiz_attempt(uuid,bigint,jsonb)','execute')
     or has_function_privilege('authenticated','public.lesson_engine_submit_quiz_attempt(uuid,bigint,jsonb)','execute')
     or not has_function_privilege('service_role','public.lesson_engine_submit_quiz_attempt(uuid,bigint,jsonb)','execute')
     or has_function_privilege('anon','public.lesson_engine_submit_project(uuid,bigint,text,text)','execute')
     or has_function_privilege('authenticated','public.lesson_engine_submit_project(uuid,bigint,text,text)','execute')
     or not has_function_privilege('service_role','public.lesson_engine_submit_project(uuid,bigint,text,text)','execute')
     or has_function_privilege('anon','public.lesson_engine_review_project(uuid,integer,uuid,bigint,uuid,text,text)','execute')
     or has_function_privilege('authenticated','public.lesson_engine_review_project(uuid,integer,uuid,bigint,uuid,text,text)','execute')
     or not has_function_privilege('service_role','public.lesson_engine_review_project(uuid,integer,uuid,bigint,uuid,text,text)','execute') then
    raise exception 'Operational Quiz RPC grants are unsafe';
  end if;

  if not exists (
    select 1
    from pg_trigger tr
    join pg_class c on c.oid = tr.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relname = 'topics'
      and tr.tgname = 'lesson_engine_reset_stale_quiz_progress'
      and not tr.tgisinternal
  ) then
    raise exception 'Quiz content change trigger is missing from the operational schema';
  end if;

  -- Exercise both sequential Quiz attempts against operational tables/RPCs.
  update public.topics
  set lesson_content = jsonb_build_object('quiz', jsonb_build_array(
    jsonb_build_object('question','Q1','options',jsonb_build_array('A','B','C','D'),'answer_index',0,'explanation','E1'),
    jsonb_build_object('question','Q2','options',jsonb_build_array('A','B','C','D'),'answer_index',1,'explanation','E2'),
    jsonb_build_object('question','Q3','options',jsonb_build_array('A','B','C','D'),'answer_index',2,'explanation','E3'),
    jsonb_build_object('question','Q4','options',jsonb_build_array('A','B','C','D'),'answer_index',3,'explanation','E4'),
    jsonb_build_object('question','Q5','options',jsonb_build_array('A','B','C','D'),'answer_index',0,'explanation','E5')
  ), 'quizVersion', 1)
  where id=28;

  insert into public.lesson_engine_topic_release_events
    (student_id,topic_id,release_source,source_ref)
  values ('10000000-0000-4000-8000-000000000005',28,'meeting','101');

  insert into public.lesson_engine_topic_submissions
    (student_id,topic_id,submission_note,status)
  values ('10000000-0000-4000-8000-000000000005',28,'Operational project','submitted');

  insert into public.session_reports
    (student_id,tutor_id,meeting_id,session_date,topic,topic_id,status,submitted_at,evaluation,tutor_note)
  values ('10000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000004',101,current_date,'Scratch Topic',28,
    'submitted',now(),
    '{"participation":5,"problem_solving":5,"understanding":5,"creativity":5,"independence":5}'::jsonb,
    'Good work and keep experimenting.');

  -- A direct scoring request without sequential feedback progress must be rejected.
  begin
    perform public.lesson_engine_submit_quiz_attempt(
      '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,'[0,1,2,3,0]'::jsonb
    );
    raise exception 'Quiz scoring bypassed required sequential feedback progress';
  exception when sqlstate '42501' then
    null;
  end;

  insert into public.lesson_engine_topic_quiz_feedback_progress(student_id,topic_id,attempt_num)
  values ('10000000-0000-4000-8000-000000000005',28,1);

  -- Editing a published Quiz mid-attempt must atomically reset only unfinished progress.
  perform public.lesson_engine_record_quiz_feedback(
    '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,1::smallint,0::smallint,0::smallint
  );
  update public.topics
  set lesson_content = jsonb_set(lesson_content, '{quiz,0,explanation}', '"Updated explanation"')
  where id = 28;
  if (select current_question_index from public.lesson_engine_topic_quiz_feedback_progress
      where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=1) <> 0
     or (select answers from public.lesson_engine_topic_quiz_feedback_progress
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=1) <> '[]'::jsonb
     or (select last_feedback from public.lesson_engine_topic_quiz_feedback_progress
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=1) is not null then
    raise exception 'Editing Quiz content did not reset unfinished attempt progress';
  end if;

  for i in 0..4 loop
    perform public.lesson_engine_record_quiz_feedback(
      '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,1::smallint,i::smallint,(case when i=4 then 0 else i end)::smallint
    );
  end loop;

  perform public.lesson_engine_submit_quiz_attempt(
    '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,'[0,1,2,3,0]'::jsonb
  );

  -- Start attempt 2, then edit the Quiz again. The trigger must reset attempt 2
  -- immediately while preserving attempt 1 and its immutable question snapshot.
  insert into public.lesson_engine_topic_quiz_feedback_progress(student_id,topic_id,attempt_num)
  values ('10000000-0000-4000-8000-000000000005',28,2);
  perform public.lesson_engine_record_quiz_feedback(
    '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,2::smallint,0::smallint,1::smallint
  );

  update public.topics
  set lesson_content = jsonb_set(lesson_content, '{quiz,0,explanation}', '"Changed after attempt completion"')
  where id = 28;

  if (select completed_at from public.lesson_engine_topic_quiz_feedback_progress
      where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=1) is null
     or (select answers from public.lesson_engine_topic_quiz_feedback_progress
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=1) <> '[0,1,2,3,0]'::jsonb then
    raise exception 'Editing Quiz content changed a completed attempt progress row';
  end if;

  if (select current_question_index from public.lesson_engine_topic_quiz_feedback_progress
      where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=2) <> 0
     or (select answers from public.lesson_engine_topic_quiz_feedback_progress
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=2) <> '[]'::jsonb
     or (select last_feedback from public.lesson_engine_topic_quiz_feedback_progress
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28 and attempt_num=2) is not null then
    raise exception 'Editing Quiz content did not atomically reset the unfinished second attempt';
  end if;

  if (select s.quiz_snapshot #>> '{questions,0,explanation}'
      from public.lesson_engine_topic_quiz_attempt_snapshots s
      join public.lesson_engine_topic_quiz_attempts a on a.id=s.attempt_id
      where a.student_id='10000000-0000-4000-8000-000000000005'
        and a.topic_id=28 and a.attempt_num=1) <> 'Updated explanation' then
    raise exception 'Editing Quiz content rewrote a completed attempt snapshot';
  end if;

  insert into public.lesson_engine_topic_quiz_feedback_progress(student_id,topic_id,attempt_num)
  values ('10000000-0000-4000-8000-000000000005',28,2);

  for i in 0..4 loop
    perform public.lesson_engine_record_quiz_feedback(
      '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,2::smallint,
      i::smallint, 1::smallint
    );
  end loop;

  if (public.lesson_engine_submit_quiz_attempt(
      '10000000-0000-4000-8000-000000000005'::uuid,28::bigint,'[1,1,1,1,1]'::jsonb
    ) ->> 'bestScore')::integer <> 100 then
    raise exception 'Best score across two operational attempts is incorrect';
  end if;

  if (select count(*) from public.lesson_engine_topic_quiz_attempts
      where student_id='10000000-0000-4000-8000-000000000005' and topic_id=28) <> 2
     or (select count(*) from public.lesson_engine_topic_quiz_attempt_snapshots s
         join public.lesson_engine_topic_quiz_attempts a on a.id=s.attempt_id
         where a.student_id='10000000-0000-4000-8000-000000000005' and a.topic_id=28) <> 2 then
    raise exception 'Operational Quiz attempts/snapshots are incomplete';
  end if;

  -- Exercise operational append-only project submission and review lifecycle.
  insert into public.topics(id,module_id,title,status,published_at,lesson_content)
  values (29,29,'Operational Project Topic','published',now(),'{}'::jsonb);

  insert into public.meetings(id,title,teacher_id,module_id,topic_id,meeting_date,completion_status)
  values (102,'Operational Project Review',
    '10000000-0000-4000-8000-000000000004',29,29,now(),'completed');

  insert into public.meeting_students(meeting_id,student_id)
  values (102,'10000000-0000-4000-8000-000000000005');

  insert into public.lesson_engine_topic_release_events
    (student_id,topic_id,release_source,source_ref)
  values ('10000000-0000-4000-8000-000000000005',29,'meeting','102');

  insert into public.lesson_engine_student_topic_stage_progress
    (student_id,topic_id,stage_key,status,completed_at)
  values
    ('10000000-0000-4000-8000-000000000005',29,'brief','completed',now()),
    ('10000000-0000-4000-8000-000000000005',29,'materials','completed',now()),
    ('10000000-0000-4000-8000-000000000005',29,'practice','completed',now()),
    ('10000000-0000-4000-8000-000000000005',29,'check','completed',now()),
    ('10000000-0000-4000-8000-000000000005',29,'challenge','skipped',now());

  insert into public.session_reports
    (student_id,tutor_id,meeting_id,session_date,topic,module_name,activities,achievements,
     difficulties,solutions,parent_recommendations,competencies,topic_id,status,submitted_at,evaluation,tutor_note)
  values ('10000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000004',102,current_date,'Operational Project Topic',
    'Begin to Scratch','Built a project','Completed core goals','No blocking issue',
    'Tutor guidance','Continue practicing','{"items":["sequence"]}'::jsonb,29,
    'submitted',now(),
    '{"participation":5,"problem_solving":4,"understanding":5,"creativity":5,"independence":4}'::jsonb,
    'Good progress and thoughtful effort.');

  v_project_first := public.lesson_engine_submit_project(
    '10000000-0000-4000-8000-000000000005'::uuid,29::bigint,
    'https://example.test/operational-project','First version'
  );
  v_first_project_id := (v_project_first ->> 'submission_version_id')::uuid;
  if (v_project_first ->> 'version')::integer <> 1 or v_first_project_id is null then
    raise exception 'Operational project first submission failed';
  end if;

  v_review := public.lesson_engine_review_project(
    '10000000-0000-4000-8000-000000000004'::uuid,102::integer,
    '10000000-0000-4000-8000-000000000005'::uuid,29::bigint,
    v_first_project_id,'revision_requested','Please improve the project explanation.'
  );
  if v_review ->> 'decision' <> 'revision_requested' then
    raise exception 'Operational project revision review failed';
  end if;

  v_project_second := public.lesson_engine_submit_project(
    '10000000-0000-4000-8000-000000000005'::uuid,29::bigint,
    'https://example.test/operational-project-v2','Revised version'
  );
  v_second_project_id := (v_project_second ->> 'submission_version_id')::uuid;
  if (v_project_second ->> 'version')::integer <> 2 or v_second_project_id is null then
    raise exception 'Operational project resubmission failed';
  end if;

  v_review := public.lesson_engine_review_project(
    '10000000-0000-4000-8000-000000000004'::uuid,102::integer,
    '10000000-0000-4000-8000-000000000005'::uuid,29::bigint,
    v_second_project_id,'approved','The revised project meets the learning goals.'
  );
  if v_review ->> 'decision' <> 'approved' then
    raise exception 'Operational project final review failed';
  end if;

  if (select count(*) from public.lesson_engine_project_submissions
      where student_id='10000000-0000-4000-8000-000000000005' and topic_id=29) <> 2
     or (select count(*) from public.lesson_engine_project_reviews
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=29) <> 2
     or (select status from public.lesson_engine_topic_submissions
         where student_id='10000000-0000-4000-8000-000000000005' and topic_id=29) <> 'resubmitted' then
    raise exception 'Operational project history/current projection is incomplete';
  end if;

  select note into v_archive from public.stage3_test_archive_fixture where id=1;
  if v_archive <> 'preserve archive' then raise exception 'Test archive was modified'; end if;

  if has_table_privilege('anon','public.lesson_engine_topic_quiz_attempts','select')
     or has_table_privilege('authenticated','public.lesson_engine_topic_quiz_attempts','select')
     or has_table_privilege('anon','public.lesson_engine_topic_quiz_feedback_progress','select')
     or has_table_privilege('authenticated','public.lesson_engine_topic_quiz_feedback_progress','select') then
    raise exception 'Operational quiz table is exposed to client roles';
  end if;
end;
$$;

-- Persist per-question Quiz progression so refresh/replay cannot reset the feedback sequence.
-- This is isolated Stage 3 QA data; no primary lesson, Auth, MPIN, or assignment table is changed.

create table public.stage3_test_topic_quiz_feedback_progress (
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  attempt_num smallint not null check (attempt_num in (1,2)),
  current_question_index smallint not null default 0 check (current_question_index between 0 and 5),
  answers jsonb not null default '[]'::jsonb check (jsonb_typeof(answers) = 'array'),
  last_feedback_question_index smallint check (last_feedback_question_index between 0 and 4),
  last_feedback jsonb,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (student_id, topic_id, attempt_num),
  check (jsonb_array_length(answers) = current_question_index),
  check ((last_feedback is null and last_feedback_question_index is null)
      or (last_feedback is not null and last_feedback_question_index is not null))
);

alter table public.stage3_test_topic_quiz_feedback_progress enable row level security;
revoke all on table public.stage3_test_topic_quiz_feedback_progress from public, anon, authenticated;
grant select, insert, update on table public.stage3_test_topic_quiz_feedback_progress to service_role;

create or replace function public.stage3_test_record_quiz_feedback(
  p_student_id uuid,
  p_topic_id bigint,
  p_attempt_num smallint,
  p_question_index smallint,
  p_answer_index smallint
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_progress public.stage3_test_topic_quiz_feedback_progress%rowtype;
  v_content jsonb;
  v_quiz jsonb;
  v_question jsonb;
  v_correct integer;
  v_feedback jsonb;
begin
  if p_student_id is null or p_topic_id is null
     or p_attempt_num is null or p_attempt_num not in (1,2)
     or p_question_index is null or p_question_index not between 0 and 4
     or p_answer_index is null or p_answer_index not between 0 and 3 then
    raise exception using errcode = '22023', message = 'Quiz feedback request is invalid';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(p_student_id::text || ':' || p_topic_id::text, 0)
  );

  if not exists (
    select 1 from public.stage3_test_topic_release_events e
    where e.student_id = p_student_id and e.topic_id = p_topic_id
      and e.released_at <= now()
  ) then
    raise exception using errcode = '42501', message = 'Topic has not been released to this student';
  end if;

  if not exists (
    select 1 from public.topics t
    where t.id = p_topic_id and t.module_id = 11
      and t.status = 'published' and t.published_at is not null
  ) then
    raise exception using errcode = '42501', message = 'Topic is not published';
  end if;

  if not exists (
    select 1 from public.stage3_test_student_topic_submissions s
    where s.student_id = p_student_id and s.topic_id = p_topic_id
      and s.status in ('submitted','resubmitted')
  ) then
    raise exception using errcode = '42501', message = 'Main project submission is required';
  end if;

  if not exists (
    select 1 from public.stage3_test_session_reports r
    where r.student_id = p_student_id and r.topic_id = p_topic_id
      and r.status = 'submitted' and r.submitted_at is not null
      and jsonb_typeof(r.evaluation) = 'object'
      and (r.evaluation ->> 'participation') ~ '^[1-5]$'
      and (r.evaluation ->> 'problem_solving') ~ '^[1-5]$'
      and (r.evaluation ->> 'understanding') ~ '^[1-5]$'
      and (r.evaluation ->> 'creativity') ~ '^[1-5]$'
      and (r.evaluation ->> 'independence') ~ '^[1-5]$'
      and nullif(btrim(r.tutor_note), '') is not null
  ) then
    raise exception using errcode = '42501',
      message = 'Complete Tutor report with five ratings and positive note is required before Quiz';
  end if;

  select p.* into v_progress
  from public.stage3_test_topic_quiz_feedback_progress p
  where p.student_id = p_student_id and p.topic_id = p_topic_id
    and p.attempt_num = p_attempt_num and p.completed_at is null
  for update;

  if not found or v_progress.current_question_index <> p_question_index
     or jsonb_array_length(v_progress.answers) <> p_question_index then
    raise exception using errcode = 'P0001',
      message = 'Quiz question is out of sequence or feedback was already submitted';
  end if;

  if (select count(*) from public.stage3_test_topic_quiz_attempts a
      where a.student_id = p_student_id and a.topic_id = p_topic_id) <> p_attempt_num - 1 then
    raise exception using errcode = '42501', message = 'Quiz attempt is no longer active';
  end if;

  select t.lesson_content into v_content
  from public.topics t
  where t.id = p_topic_id and t.module_id = 11
    and t.status = 'published' and t.published_at is not null;

  v_quiz := v_content -> 'quiz';
  if jsonb_typeof(v_quiz) <> 'array' or jsonb_array_length(v_quiz) <> 5 then
    raise exception using errcode = '22023', message = 'Published Quiz must contain exactly five questions';
  end if;

  v_question := v_quiz -> p_question_index;
  if jsonb_typeof(v_question -> 'options') <> 'array'
     or jsonb_array_length(v_question -> 'options') <> 4
     or (v_question ->> 'answer_index') !~ '^[0-3]$'
     or jsonb_typeof(v_question -> 'explanation') <> 'string' then
    raise exception using errcode = '22023', message = 'Published Quiz question content is invalid';
  end if;

  v_correct := (v_question ->> 'answer_index')::integer;
  v_feedback := jsonb_build_object(
    'isCorrect', p_answer_index = v_correct,
    'correctAnswer', v_question -> 'options' -> v_correct,
    'explanation', v_question -> 'explanation'
  );

  update public.stage3_test_topic_quiz_feedback_progress
  set answers = answers || jsonb_build_array(p_answer_index),
      current_question_index = p_question_index + 1,
      last_feedback_question_index = p_question_index,
      last_feedback = v_feedback,
      updated_at = now()
  where student_id = p_student_id and topic_id = p_topic_id
    and attempt_num = p_attempt_num;

  return jsonb_build_object(
    'feedback', v_feedback,
    'nextQuestionIndex', p_question_index + 1
  );
end;
$function$;

revoke all on function public.stage3_test_record_quiz_feedback(uuid, bigint, smallint, smallint, smallint)
  from public, anon, authenticated;
grant execute on function public.stage3_test_record_quiz_feedback(uuid, bigint, smallint, smallint, smallint)
  to service_role;

-- Formal Quiz unlock requires a genuinely complete, submitted Tutor Session Report.
-- Historical submitted rows with empty/partial ratings or an empty note must not unlock Quiz.

create or replace function public.stage3_test_submit_quiz_attempt(
  p_student_id uuid,
  p_topic_id bigint,
  p_answers jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_content jsonb;
  v_quiz jsonb;
  v_question jsonb;
  v_ordinal bigint;
  v_selected integer;
  v_correct integer;
  v_score integer := 0;
  v_attempt_count integer;
  v_attempt_num smallint;
  v_attempt_id uuid;
  v_best_score integer;
  v_quiz_version integer;
  v_progress_answers jsonb;
  v_progress_index smallint;
begin
  if p_student_id is null or p_topic_id is null or p_answers is null
     or jsonb_typeof(p_answers) <> 'array'
     or jsonb_array_length(p_answers) <> 5 then
    raise exception using errcode = '22023', message = 'Five quiz answers are required';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(p_student_id::text || ':' || p_topic_id::text, 0)
  );

  if not exists (
    select 1 from public.stage3_test_topic_release_events e
    where e.student_id = p_student_id and e.topic_id = p_topic_id
      and e.released_at <= now()
  ) then
    raise exception using errcode = '42501', message = 'Topic has not been released to this student';
  end if;

  if not exists (
    select 1 from public.topics t
    where t.id = p_topic_id and t.module_id = 11
      and t.status = 'published' and t.published_at is not null
  ) then
    raise exception using errcode = '42501', message = 'Topic is not published';
  end if;

  if not exists (
    select 1 from public.stage3_test_student_topic_submissions s
    where s.student_id = p_student_id and s.topic_id = p_topic_id
      and s.status in ('submitted','resubmitted')
  ) then
    raise exception using errcode = '42501', message = 'Main project submission is required';
  end if;

  if not exists (
    select 1
    from public.stage3_test_session_reports r
    where r.student_id = p_student_id
      and r.topic_id = p_topic_id
      and r.status = 'submitted'
      and r.submitted_at is not null
      and jsonb_typeof(r.evaluation) = 'object'
      and (r.evaluation ->> 'participation') ~ '^[1-5]$'
      and (r.evaluation ->> 'problem_solving') ~ '^[1-5]$'
      and (r.evaluation ->> 'understanding') ~ '^[1-5]$'
      and (r.evaluation ->> 'creativity') ~ '^[1-5]$'
      and (r.evaluation ->> 'independence') ~ '^[1-5]$'
      and nullif(btrim(r.tutor_note), '') is not null
  ) then
    raise exception using errcode = '42501',
      message = 'Complete Tutor report with five ratings and positive note is required before Quiz';
  end if;

  select t.lesson_content into v_content
  from public.topics t
  where t.id = p_topic_id and t.module_id = 11
    and t.status = 'published' and t.published_at is not null;

  v_quiz := v_content -> 'quiz';
  if jsonb_typeof(v_quiz) <> 'array' or jsonb_array_length(v_quiz) <> 5 then
    raise exception using errcode = '22023', message = 'Published Quiz must contain exactly five questions';
  end if;

  for v_question, v_ordinal in
    select q.question, q.ordinality
    from jsonb_array_elements(v_quiz) with ordinality as q(question, ordinality)
  loop
    if jsonb_typeof(v_question -> 'options') <> 'array'
       or jsonb_array_length(v_question -> 'options') <> 4 then
      raise exception using errcode = '22023', message = 'Each Quiz question must contain exactly four options';
    end if;

    v_selected := (p_answers ->> ((v_ordinal - 1)::integer))::integer;
    v_correct := (v_question ->> 'answer_index')::integer;
    if v_selected < 0 or v_selected > 3 or v_correct < 0 or v_correct > 3 then
      raise exception using errcode = '22023', message = 'Quiz answer index is invalid';
    end if;
    if v_selected = v_correct then
      v_score := v_score + 20;
    end if;
  end loop;

  select count(*)::integer into v_attempt_count
  from public.stage3_test_topic_quiz_attempts a
  where a.student_id = p_student_id and a.topic_id = p_topic_id;

  if v_attempt_count >= 2 then
    raise exception using errcode = 'P0001', message = 'Maximum of two Quiz attempts reached';
  end if;
  v_attempt_num := (v_attempt_count + 1)::smallint;

  select p.answers, p.current_question_index
    into v_progress_answers, v_progress_index
  from public.stage3_test_topic_quiz_feedback_progress p
  where p.student_id = p_student_id
    and p.topic_id = p_topic_id
    and p.attempt_num = v_attempt_num
    and p.completed_at is null
  for update;

  -- Compatibility for the already-deployed Preview while the new app version is not live:
  -- once the new app loads Quiz, getStudentQuizData creates this row before any attempt submission.
  -- Therefore every request through the new app is required to pass the sequential-progress check.
  if found and (v_progress_index <> 5 or v_progress_answers <> p_answers) then
    raise exception using errcode = '42501',
      message = 'All five Quiz questions must be answered sequentially before submission';
  end if;

  if (v_content ->> 'quizVersion') ~ '^[0-9]+$' then
    v_quiz_version := (v_content ->> 'quizVersion')::integer;
  else
    v_quiz_version := null;
  end if;

  insert into public.stage3_test_topic_quiz_attempts (
    student_id, topic_id, attempt_num, score, answers, quiz_version
  ) values (
    p_student_id, p_topic_id, v_attempt_num, v_score, p_answers, v_quiz_version
  ) returning id into v_attempt_id;

  update public.stage3_test_topic_quiz_feedback_progress
  set completed_at = now(), updated_at = now()
  where student_id = p_student_id and topic_id = p_topic_id
    and attempt_num = v_attempt_num and completed_at is null;

  insert into public.stage3_test_topic_quiz_attempt_snapshots (attempt_id, quiz_snapshot)
  values (
    v_attempt_id,
    jsonb_build_object('quizVersion', v_quiz_version, 'questions', v_quiz)
  );

  select max(a.score) into v_best_score
  from public.stage3_test_topic_quiz_attempts a
  where a.student_id = p_student_id and a.topic_id = p_topic_id;

  return jsonb_build_object(
    'attemptId', v_attempt_id,
    'attemptNumber', v_attempt_num,
    'score', v_score,
    'bestScore', v_best_score
  );
end;
$function$;

revoke all on function public.stage3_test_submit_quiz_attempt(uuid, bigint, jsonb)
  from public, anon, authenticated;
grant execute on function public.stage3_test_submit_quiz_attempt(uuid, bigint, jsonb)
  to service_role;

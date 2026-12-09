-- Operational per-question Quiz progress. This replaces the test-only progress store
-- during the application cutover; legacy test data remains untouched.
create table public.lesson_engine_topic_quiz_feedback_progress (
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
alter table public.lesson_engine_topic_quiz_feedback_progress enable row level security;
revoke all on table public.lesson_engine_topic_quiz_feedback_progress from public, anon, authenticated;
grant select, insert, update on table public.lesson_engine_topic_quiz_feedback_progress to service_role;

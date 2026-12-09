-- Persist the student's open-ended Check Understanding responses in the isolated Stage 3 test schema.
alter table public.stage3_test_student_topic_stage_progress
  add column if not exists check_answers jsonb not null default '[]'::jsonb;

alter table public.stage3_test_student_topic_stage_progress
  drop constraint if exists stage3_test_check_answers_shape;

alter table public.stage3_test_student_topic_stage_progress
  add constraint stage3_test_check_answers_shape
  check (
    (stage_key = 'check' and jsonb_typeof(check_answers) = 'array'
      and jsonb_array_length(check_answers) <= 3)
    or
    (stage_key <> 'check' and check_answers = '[]'::jsonb)
  );

comment on column public.stage3_test_student_topic_stage_progress.check_answers
  is 'Student-authored open-ended understanding-check responses; isolated Stage 3 test data only.';

-- Stage 3 Lesson Engine: isolated test tables.
-- This migration creates no test data and does not alter existing production tables.
-- All test records are separated by the stage3_test_ prefix.
-- Foreign keys reference stable production identities/topics only.

create table public.stage3_test_student_topic_stage_progress (
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  stage_key text not null check (stage_key in ('brief','materials','practice','check','challenge','submission')),
  status text not null check (status in ('in_progress','completed','skipped')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (student_id, topic_id, stage_key),
  check (stage_key <> 'submission' or status <> 'skipped'),
  check (stage_key <> 'challenge' or status in ('completed','skipped','in_progress'))
);

create table public.stage3_test_student_topic_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  submission_url text,
  submission_note text,
  status text not null default 'submitted' check (status in ('submitted','resubmitted')),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, topic_id),
  check (nullif(btrim(coalesce(submission_url,'')), '') is not null
      or nullif(btrim(coalesce(submission_note,'')), '') is not null)
);

create table public.stage3_test_topic_release_events (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  release_source text not null check (release_source in ('assignment','meeting','admin_release','migration_backfill')),
  source_ref text,
  released_at timestamptz not null default now(),
  released_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index stage3_test_topic_release_events_student_topic_idx
  on public.stage3_test_topic_release_events(student_id, topic_id, released_at desc);

create table public.stage3_test_session_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  tutor_id uuid not null references public.profiles(id) on delete restrict,
  meeting_id integer not null references public.meetings(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  taught_content text not null default '',
  competencies jsonb not null default '{}'::jsonb,
  strengths text not null default '',
  difficulties text not null default '',
  feedback text not null default '',
  next_practice text not null default '',
  status text not null default 'draft' check (status in ('draft','submitted')),
  version integer not null default 1 check (version > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  submitted_at timestamptz,
  unique (meeting_id, student_id),
  check ((status = 'draft' and submitted_at is null) or (status = 'submitted' and submitted_at is not null))
);

create table public.stage3_test_topic_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  attempt_num smallint not null check (attempt_num in (1,2)),
  score integer not null check (score between 0 and 100),
  answers jsonb not null default '[]'::jsonb,
  quiz_version integer,
  submitted_at timestamptz not null default now(),
  unique (student_id, topic_id, attempt_num)
);
create index stage3_test_topic_quiz_attempts_best_score_idx
  on public.stage3_test_topic_quiz_attempts(student_id, topic_id, score desc);

create table public.stage3_test_topic_quiz_attempt_snapshots (
  attempt_id uuid primary key references public.stage3_test_topic_quiz_attempts(id) on delete restrict,
  quiz_snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create or replace function public.stage3_test_reject_quiz_history_mutation()
returns trigger
language plpgsql
as $$
begin
  raise exception 'Stage 3 test quiz attempts and snapshots are immutable';
end;
$$;

create trigger stage3_test_quiz_attempts_immutable
before update or delete on public.stage3_test_topic_quiz_attempts
for each row execute function public.stage3_test_reject_quiz_history_mutation();

create trigger stage3_test_quiz_snapshots_immutable
before update or delete on public.stage3_test_topic_quiz_attempt_snapshots
for each row execute function public.stage3_test_reject_quiz_history_mutation();

alter table public.stage3_test_student_topic_stage_progress enable row level security;
alter table public.stage3_test_student_topic_submissions enable row level security;
alter table public.stage3_test_topic_release_events enable row level security;
alter table public.stage3_test_session_reports enable row level security;
alter table public.stage3_test_topic_quiz_attempts enable row level security;
alter table public.stage3_test_topic_quiz_attempt_snapshots enable row level security;

revoke all on table
  public.stage3_test_student_topic_stage_progress,
  public.stage3_test_student_topic_submissions,
  public.stage3_test_topic_release_events,
  public.stage3_test_session_reports,
  public.stage3_test_topic_quiz_attempts,
  public.stage3_test_topic_quiz_attempt_snapshots
from public, anon, authenticated;

grant select, insert, update, delete on table
  public.stage3_test_student_topic_stage_progress,
  public.stage3_test_student_topic_submissions,
  public.stage3_test_topic_release_events,
  public.stage3_test_session_reports,
  public.stage3_test_topic_quiz_attempts,
  public.stage3_test_topic_quiz_attempt_snapshots
to service_role;

revoke all on function public.stage3_test_reject_quiz_history_mutation() from public, anon, authenticated;

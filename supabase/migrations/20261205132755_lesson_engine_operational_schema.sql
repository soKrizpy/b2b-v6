-- Lesson Engine operational schema.
-- Additive only: preserve legacy operational data and all stage3_test_/stage4_test_ archives.
-- New application writes will be switched in a subsequent code migration.

alter table public.session_reports
  add column if not exists topic_id bigint references public.topics(id) on delete restrict,
  add column if not exists taught_content text not null default '',
  add column if not exists strengths text not null default '',
  add column if not exists feedback text not null default '',
  add column if not exists next_practice text not null default '',
  add column if not exists evaluation jsonb not null default '{}'::jsonb,
  add column if not exists tutor_note text not null default '';

alter table public.session_reports
  add constraint session_reports_evaluation_object_check
  check (jsonb_typeof(evaluation) = 'object');

create index if not exists session_reports_topic_period_idx
  on public.session_reports(topic_id, session_date desc)
  where topic_id is not null;

create table public.lesson_engine_topic_release_events (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  release_source text not null check (release_source in ('assignment','meeting','admin_release','migration_backfill')),
  source_ref text not null,
  released_at timestamptz not null default now(),
  released_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (student_id, topic_id, release_source, source_ref)
);
create index lesson_engine_release_student_topic_idx
  on public.lesson_engine_topic_release_events(student_id, topic_id, released_at desc);

create table public.lesson_engine_student_topic_stage_progress (
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  stage_key text not null check (stage_key in ('brief','materials','practice','check','challenge','submission')),
  status text not null check (status in ('in_progress','completed','skipped')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  check_answers jsonb not null default '[]'::jsonb,
  primary key (student_id, topic_id, stage_key),
  check (stage_key <> 'submission' or status <> 'skipped')
);
create index lesson_engine_stage_progress_topic_idx
  on public.lesson_engine_student_topic_stage_progress(topic_id, student_id);

create table public.lesson_engine_topic_submissions (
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

create table public.lesson_engine_topic_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  attempt_num smallint not null check (attempt_num in (1,2)),
  score integer not null check (score between 0 and 100),
  answers jsonb not null default '[]'::jsonb,
  quiz_version integer check (quiz_version is null or quiz_version > 0),
  submitted_at timestamptz not null default now(),
  unique (student_id, topic_id, attempt_num)
);
create index lesson_engine_quiz_best_score_idx
  on public.lesson_engine_topic_quiz_attempts(student_id, topic_id, score desc);

create table public.lesson_engine_topic_quiz_attempt_snapshots (
  attempt_id uuid primary key references public.lesson_engine_topic_quiz_attempts(id) on delete restrict,
  quiz_snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table public.lesson_engine_project_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  version integer not null check (version > 0),
  submission_url text,
  submission_note text,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (student_id, topic_id, version),
  check (nullif(btrim(coalesce(submission_url,'')), '') is not null
      or nullif(btrim(coalesce(submission_note,'')), '') is not null)
);
create index lesson_engine_project_submissions_latest_idx
  on public.lesson_engine_project_submissions(student_id, topic_id, version desc);

create table public.lesson_engine_project_reviews (
  id uuid primary key default gen_random_uuid(),
  submission_version_id uuid not null references public.lesson_engine_project_submissions(id) on delete restrict,
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  meeting_id integer not null references public.meetings(id) on delete restrict,
  reviewed_by uuid not null references public.profiles(id) on delete restrict,
  decision text not null check (decision in ('approved','revision_requested')),
  feedback text not null check (char_length(btrim(feedback)) between 5 and 3000),
  reviewed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (submission_version_id)
);
create index lesson_engine_project_reviews_student_topic_idx
  on public.lesson_engine_project_reviews(student_id, topic_id, reviewed_at desc);

create or replace function public.lesson_engine_reject_history_mutation()
returns trigger language plpgsql set search_path = ''
as $$
begin
  raise exception 'Lesson Engine quiz and project history is append-only';
end;
$$;

create trigger lesson_engine_quiz_attempts_immutable
before update or delete on public.lesson_engine_topic_quiz_attempts
for each row execute function public.lesson_engine_reject_history_mutation();
create trigger lesson_engine_quiz_snapshots_immutable
before update or delete on public.lesson_engine_topic_quiz_attempt_snapshots
for each row execute function public.lesson_engine_reject_history_mutation();
create trigger lesson_engine_project_submissions_immutable
before update or delete on public.lesson_engine_project_submissions
for each row execute function public.lesson_engine_reject_history_mutation();
create trigger lesson_engine_project_reviews_immutable
before update or delete on public.lesson_engine_project_reviews
for each row execute function public.lesson_engine_reject_history_mutation();

alter table public.lesson_engine_topic_release_events enable row level security;
alter table public.lesson_engine_student_topic_stage_progress enable row level security;
alter table public.lesson_engine_topic_submissions enable row level security;
alter table public.lesson_engine_topic_quiz_attempts enable row level security;
alter table public.lesson_engine_topic_quiz_attempt_snapshots enable row level security;
alter table public.lesson_engine_project_submissions enable row level security;
alter table public.lesson_engine_project_reviews enable row level security;

revoke all on table
  public.lesson_engine_topic_release_events,
  public.lesson_engine_student_topic_stage_progress,
  public.lesson_engine_topic_submissions,
  public.lesson_engine_topic_quiz_attempts,
  public.lesson_engine_topic_quiz_attempt_snapshots,
  public.lesson_engine_project_submissions,
  public.lesson_engine_project_reviews
from public, anon, authenticated;
grant select, insert, update, delete on table
  public.lesson_engine_topic_release_events,
  public.lesson_engine_student_topic_stage_progress,
  public.lesson_engine_topic_submissions,
  public.lesson_engine_topic_quiz_attempts,
  public.lesson_engine_topic_quiz_attempt_snapshots,
  public.lesson_engine_project_submissions,
  public.lesson_engine_project_reviews
to service_role;

revoke all on function public.lesson_engine_reject_history_mutation() from public, anon, authenticated;

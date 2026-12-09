-- Stage 4: isolated, append-only project submission and review history.
-- Additive only: Stage 3 test submission remains the current-state projection.
-- No legacy/primary progress, report, submission, or quiz table is modified.

create table public.stage4_test_project_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  version integer not null check (version > 0),
  submission_url text,
  submission_note text,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (student_id, topic_id, version),
  check (nullif(btrim(coalesce(submission_url, '')), '') is not null
      or nullif(btrim(coalesce(submission_note, '')), '') is not null)
);

create index stage4_test_project_submissions_latest_idx
  on public.stage4_test_project_submissions(student_id, topic_id, version desc);

create table public.stage4_test_project_reviews (
  id uuid primary key default gen_random_uuid(),
  submission_version_id uuid not null references public.stage4_test_project_submissions(id) on delete restrict,
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  meeting_id integer not null references public.meetings(id) on delete restrict,
  reviewed_by uuid not null references public.profiles(id) on delete restrict,
  decision text not null check (decision in ('approved', 'revision_requested')),
  feedback text not null check (char_length(btrim(feedback)) between 5 and 3000),
  reviewed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (submission_version_id)
);

create index stage4_test_project_reviews_student_topic_idx
  on public.stage4_test_project_reviews(student_id, topic_id, reviewed_at desc);
create index stage4_test_project_reviews_tutor_idx
  on public.stage4_test_project_reviews(reviewed_by, reviewed_at desc);

-- Preserve any Stage 3 submissions already collected before Stage 4 activation.
insert into public.stage4_test_project_submissions
  (student_id, topic_id, version, submission_url, submission_note, submitted_at)
select student_id, topic_id, 1, submission_url, submission_note, submitted_at
from public.stage3_test_student_topic_submissions
on conflict (student_id, topic_id, version) do nothing;

create or replace function public.stage4_test_reject_history_mutation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Stage 4 project submission and review history is append-only';
end;
$$;

create trigger stage4_test_project_submissions_immutable
before update or delete on public.stage4_test_project_submissions
for each row execute function public.stage4_test_reject_history_mutation();

create trigger stage4_test_project_reviews_immutable
before update or delete on public.stage4_test_project_reviews
for each row execute function public.stage4_test_reject_history_mutation();

create or replace function public.stage4_test_submit_project(
  p_student_id uuid,
  p_topic_id bigint,
  p_submission_url text,
  p_submission_note text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_current public.stage3_test_student_topic_submissions%rowtype;
  v_latest public.stage4_test_project_submissions%rowtype;
  v_version integer;
  v_now timestamptz := now();
  v_result_id uuid;
begin
  if p_student_id is null or p_topic_id is null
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

  select * into v_current
  from public.stage3_test_student_topic_submissions
  where student_id = p_student_id and topic_id = p_topic_id
  for update;

  select * into v_latest
  from public.stage4_test_project_submissions
  where student_id = p_student_id and topic_id = p_topic_id
  order by version desc
  limit 1;

  if v_current.id is null then
    v_version := 1;
    insert into public.stage3_test_student_topic_submissions
      (student_id, topic_id, submission_url, submission_note, status, submitted_at, updated_at)
    values (p_student_id, p_topic_id, nullif(btrim(p_submission_url), ''),
      nullif(btrim(p_submission_note), ''), 'submitted', v_now, v_now);
  else
    if v_latest.id is null then
      raise exception 'Existing submission history is not initialized';
    end if;
    if not exists (
      select 1 from public.stage4_test_project_reviews
      where submission_version_id = v_latest.id and decision = 'revision_requested'
    ) then
      raise exception 'A revision can only be submitted after a tutor requests changes';
    end if;
    v_version := v_latest.version + 1;
    update public.stage3_test_student_topic_submissions
    set submission_url = nullif(btrim(p_submission_url), ''),
        submission_note = nullif(btrim(p_submission_note), ''),
        status = 'resubmitted',
        submitted_at = v_now,
        updated_at = v_now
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
  p_tutor_id uuid,
  p_meeting_id integer,
  p_student_id uuid,
  p_topic_id bigint,
  p_submission_version_id uuid,
  p_decision text,
  p_feedback text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_submission public.stage4_test_project_submissions%rowtype;
  v_review_id uuid;
begin
  if p_decision not in ('approved', 'revision_requested')
     or char_length(btrim(coalesce(p_feedback, ''))) not between 5 and 3000 then
    raise exception 'A valid decision and constructive feedback are required';
  end if;

  if not exists (
    select 1
    from public.meetings m
    join public.meeting_students ms on ms.meeting_id = m.id
    join public.profiles p on p.id = m.teacher_id and p.role = 'teacher'
    where m.id = p_meeting_id
      and m.teacher_id = p_tutor_id
      and ms.student_id = p_student_id
      and m.topic_id = p_topic_id
      and m.module_id = 11
      and m.deleted_at is null
      and coalesce(m.completion_status, 'scheduled') not in ('cancelled', 'soft_deleted')
  ) then
    raise exception 'Tutor is not assigned to this student, meeting, and topic';
  end if;

  if not exists (
    select 1 from public.stage3_test_session_reports r
    where r.meeting_id = p_meeting_id
      and r.student_id = p_student_id
      and r.topic_id = p_topic_id
      and r.tutor_id = p_tutor_id
      and r.status = 'submitted'
  ) then
    raise exception 'Submit the tutor session report before reviewing the project';
  end if;

  select * into v_submission
  from public.stage4_test_project_submissions
  where id = p_submission_version_id
    and student_id = p_student_id
    and topic_id = p_topic_id;

  if v_submission.id is null then
    raise exception 'Project submission version not found';
  end if;

  if exists (
    select 1 from public.stage4_test_project_reviews
    where submission_version_id = p_submission_version_id
  ) then
    raise exception 'This submission version has already been reviewed';
  end if;

  if exists (
    select 1 from public.stage4_test_project_submissions s
    where s.student_id = p_student_id and s.topic_id = p_topic_id
      and s.version > v_submission.version
  ) then
    raise exception 'Only the latest project submission can be reviewed';
  end if;

  insert into public.stage4_test_project_reviews
    (submission_version_id, student_id, topic_id, meeting_id, reviewed_by, decision, feedback)
  values
    (p_submission_version_id, p_student_id, p_topic_id, p_meeting_id, p_tutor_id, p_decision, btrim(p_feedback))
  returning id into v_review_id;

  return jsonb_build_object('success', true, 'review_id', v_review_id, 'decision', p_decision);
end;
$$;

alter table public.stage4_test_project_submissions enable row level security;
alter table public.stage4_test_project_reviews enable row level security;

revoke all on table public.stage4_test_project_submissions, public.stage4_test_project_reviews
from public, anon, authenticated;
grant select, insert, update, delete on table
  public.stage4_test_project_submissions, public.stage4_test_project_reviews
to service_role;

revoke all on function public.stage4_test_reject_history_mutation() from public, anon, authenticated;
revoke all on function public.stage4_test_submit_project(uuid, bigint, text, text) from public, anon, authenticated;
revoke all on function public.stage4_test_review_project(uuid, integer, uuid, bigint, uuid, text, text) from public, anon, authenticated;
grant execute on function public.stage4_test_submit_project(uuid, bigint, text, text) to service_role;
grant execute on function public.stage4_test_review_project(uuid, integer, uuid, bigint, uuid, text, text) to service_role;

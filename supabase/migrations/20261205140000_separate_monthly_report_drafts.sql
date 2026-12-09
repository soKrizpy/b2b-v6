-- Keep the public-facing monthly_evaluations table as the published snapshot.
-- Admin working drafts are stored independently and never change the Parent Hub row.
create table if not exists public.monthly_evaluation_drafts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  tutor_id uuid not null references public.profiles(id),
  period character(7) not null,
  rating text,
  summary text not null default '',
  strengths text not null default '',
  next_goals text not null default '',
  version integer not null default 1 check (version > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint monthly_evaluation_drafts_student_period_unique unique (student_id, period),
  constraint monthly_evaluation_drafts_period_format check (period ~ '^[0-9]{4}-(0[1-9]|1[0-2])$')
);

create index if not exists monthly_evaluation_drafts_tutor_period_idx
  on public.monthly_evaluation_drafts (tutor_id, period desc);

alter table public.monthly_evaluation_drafts enable row level security;
revoke all on public.monthly_evaluation_drafts from public, anon, authenticated;
grant all on public.monthly_evaluation_drafts to service_role;

-- Preserve any existing unsent draft before removing it from the published table.
insert into public.monthly_evaluation_drafts (
  student_id, tutor_id, period, rating, summary, strengths, next_goals, version, created_at, updated_at
)
select student_id, tutor_id, period, rating, summary, strengths, next_goals,
       greatest(version, 1), created_at, updated_at
from public.monthly_evaluations
where status = 'draft'
on conflict (student_id, period) do update
set tutor_id = excluded.tutor_id,
    rating = excluded.rating,
    summary = excluded.summary,
    strengths = excluded.strengths,
    next_goals = excluded.next_goals,
    version = greatest(public.monthly_evaluation_drafts.version, excluded.version),
    updated_at = greatest(public.monthly_evaluation_drafts.updated_at, excluded.updated_at);

delete from public.monthly_evaluations where status = 'draft';

comment on table public.monthly_evaluation_drafts is
  'Admin-only working drafts. Parent Hub must read published snapshots only from monthly_evaluations.';

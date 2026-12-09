-- Disposable operational Lesson Engine schema fixture.
create table public.session_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id),
  tutor_id uuid not null references public.profiles(id),
  meeting_id integer,
  session_date date not null,
  session_number integer,
  topic text not null default '',
  module_name text,
  activities text not null default '',
  achievements text not null default '',
  difficulties text not null default '',
  solutions text not null default '',
  parent_recommendations text not null default '',
  competencies jsonb not null default '{}'::jsonb,
  status text not null default 'draft',
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  submitted_at timestamptz,
  unique (meeting_id, student_id)
);
create table public.stage3_test_archive_fixture(id integer primary key, note text not null);
insert into public.stage3_test_archive_fixture values (1,'preserve archive');

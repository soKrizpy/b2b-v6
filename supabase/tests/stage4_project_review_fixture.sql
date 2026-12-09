-- Disposable PostgreSQL fixture for Stage 4 project submission/review migrations.
-- Supabase service_role bypasses RLS; mirror that behavior in this isolated test database.
alter role service_role bypassrls;
create table public.topics (
  id bigint primary key,
  module_id integer not null,
  title text not null,
  status text not null default 'published',
  published_at timestamptz default now(),
  lesson_content jsonb not null default '{}'::jsonb
);
create table public.meetings (
  id integer primary key,
  title text not null,
  teacher_id uuid not null references public.profiles(id),
  module_id integer not null,
  topic_id bigint references public.topics(id),
  meeting_date timestamptz not null,
  completion_status text,
  deleted_at timestamptz
);
create table public.meeting_students (
  meeting_id integer not null references public.meetings(id),
  student_id uuid not null references public.students(id),
  primary key (meeting_id, student_id)
);
create table public.stage3_test_student_topic_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id),
  topic_id bigint not null references public.topics(id),
  submission_url text,
  submission_note text,
  status text not null,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, topic_id)
);
create table public.stage3_test_session_reports (
  meeting_id integer not null references public.meetings(id),
  student_id uuid not null references public.students(id),
  topic_id bigint not null references public.topics(id),
  tutor_id uuid not null references public.profiles(id),
  status text not null,
  primary key (meeting_id, student_id)
);

insert into public.profiles(id, role) values
  ('10000000-0000-4000-8000-000000000004','teacher'),
  ('10000000-0000-4000-8000-000000000005','student');
insert into public.students(id) values ('10000000-0000-4000-8000-000000000005');
insert into public.topics(id,module_id,title) values (28,11,'Scratch Topic');
insert into public.meetings(id,title,teacher_id,module_id,topic_id,meeting_date,completion_status)
values (101,'Scratch Session','10000000-0000-4000-8000-000000000004',11,28,now(),'completed');
insert into public.meeting_students(meeting_id,student_id)
values (101,'10000000-0000-4000-8000-000000000005');
insert into public.stage3_test_student_topic_submissions
  (student_id,topic_id,submission_url,submission_note,status)
values
  ('10000000-0000-4000-8000-000000000005',28,'https://example.test/project','Initial project','submitted');
insert into public.stage3_test_session_reports(meeting_id,student_id,topic_id,tutor_id,status)
values (101,'10000000-0000-4000-8000-000000000005',28,'10000000-0000-4000-8000-000000000004','submitted');

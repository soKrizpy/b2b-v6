-- Disposable fixture for the Admin session report backup RPC.
create schema private;

create table public.profiles (
  id uuid primary key,
  role text not null,
  full_name text
);
create table public.modules (
  id bigint primary key,
  title text not null,
  is_active boolean not null default true
);
create table public.topics (
  id bigint primary key,
  title text not null,
  module_id bigint not null references public.modules(id),
  status text not null,
  published_at timestamptz
);
create table public.meetings (
  id integer primary key,
  meeting_date timestamptz not null,
  teacher_id uuid,
  topic_id bigint,
  module_id bigint,
  completion_status text,
  deleted_at timestamptz
);
create table public.meeting_students (
  meeting_id integer not null,
  student_id uuid not null,
  primary key (meeting_id, student_id)
);
create table public.student_modules (
  student_id uuid not null,
  module_id bigint not null,
  status text not null,
  primary key (student_id, module_id)
);
create table public.session_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  tutor_id uuid not null,
  meeting_id integer not null,
  session_date date not null,
  topic text not null default '',
  module_name text,
  topic_id bigint,
  evaluation jsonb not null default '{}'::jsonb,
  tutor_note text not null default '',
  status text not null default 'draft',
  version integer not null default 1,
  submitted_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (meeting_id, student_id)
);

insert into public.profiles(id,role,full_name) values
 ('10000000-0000-4000-8000-000000000001','admin','Admin QA'),
 ('10000000-0000-4000-8000-000000000002','teacher','Tutor Original');
insert into public.modules(id,title,is_active) values (29,'Scratch Beginner',true);
insert into public.topics(id,title,module_id,status,published_at)
 values (2901,'Topik QA',29,'published',now());
insert into public.meetings(id,meeting_date,teacher_id,topic_id,module_id,completion_status)
 values
 (101,now() - interval '9 minutes','10000000-0000-4000-8000-000000000002',2901,29,'scheduled'),
 (102,now() - interval '11 minutes','10000000-0000-4000-8000-000000000002',2901,29,'scheduled');
insert into public.meeting_students(meeting_id,student_id) values
 (101,'10000000-0000-4000-8000-000000000003'),
 (102,'10000000-0000-4000-8000-000000000003');
insert into public.student_modules(student_id,module_id,status)
 values ('10000000-0000-4000-8000-000000000003',29,'active');

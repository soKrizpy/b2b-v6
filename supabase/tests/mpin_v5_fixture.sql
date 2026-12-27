-- Disposable PostgreSQL fixture for the source-only MPIN migration.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin;

create schema private;
create schema extensions;
grant usage on schema private to authenticated, service_role;
create extension pgcrypto with schema extensions;

create table public.profiles (
  id uuid primary key,
  role text not null check (role in ('admin','teacher','student')),
  email text
);

create table public.students (
  id uuid primary key references public.profiles(id) on delete cascade,
  whatsapp text,
  email_or_phone text,
  mpin text
);

-- Legacy table sentinel: v5 must never read or mutate this row.
create table private.student_login_attempts (
  identifier_hash text primary key,
  attempts integer not null default 0,
  window_started_at timestamptz not null default now(),
  locked_until timestamptz
);
insert into private.student_login_attempts(identifier_hash,attempts)
values(repeat('a',64),2);

insert into public.profiles(id,role) values
('00000000-0000-4000-8000-000000000001','admin'),
('00000000-0000-4000-8000-000000000002','student'),
('00000000-0000-4000-8000-000000000003','student'),
('00000000-0000-4000-8000-000000000004','teacher');

insert into public.students(id,whatsapp,email_or_phone,mpin) values
('00000000-0000-4000-8000-000000000002','081234567890',null,extensions.crypt('123456',extensions.gen_salt('bf',12))),
('00000000-0000-4000-8000-000000000003','081234567891',null,extensions.crypt('654321',extensions.gen_salt('bf',12)));

-- Disposable schema fixture for the single-active-module migration smoke test.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated; end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role; end if;
end;
$$;

create table public.students (
  id uuid primary key
);

create table public.modules (
  id bigint primary key,
  is_active boolean not null default true
);

create table public.student_modules (
  id integer generated always as identity primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  module_id bigint not null references public.modules(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'paused')),
  created_at timestamptz not null default now(),
  constraint student_modules_student_id_module_id_key unique (student_id, module_id)
);

grant select on public.modules to service_role;
grant select, insert, update on public.student_modules to service_role;
grant usage, select on sequence public.student_modules_id_seq to service_role;

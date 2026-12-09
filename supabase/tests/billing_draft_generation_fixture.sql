create schema if not exists auth;
create or replace function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to authenticated;
-- Extend the existing disposable Stage 4 fixture without replacing its profiles/students/meetings.
alter table public.meetings add column if not exists session_number integer;
alter table public.meeting_students add column if not exists attendance_status text not null default 'absen';
insert into public.profiles(id,role) values ('10000000-0000-4000-8000-000000000006','admin');
insert into public.profiles(id,role) values
 ('20000000-0000-4000-8000-000000000001','student'),
 ('20000000-0000-4000-8000-000000000002','student');
insert into public.students(id) values
 ('20000000-0000-4000-8000-000000000001'),
 ('20000000-0000-4000-8000-000000000002');
create table public.student_tariffs(
 student_id uuid primary key references public.students(id),
 amount_per_session integer not null,
 currency text not null default 'IDR',
 updated_at timestamptz not null default now(),
 updated_by uuid not null
);
create table public.invoices(
 id uuid primary key default gen_random_uuid(),
 student_id uuid references public.students(id),
 month_year varchar(7) not null,
 total_meetings integer not null default 0,
 attended_meetings integer not null default 0,
 price_per_meeting integer not null default 0,
 total_amount integer not null default 0,
 currency text not null default 'IDR',
 status varchar(20) default 'draft',
 discount_amount integer not null default 0,
 additional_charges integer not null default 0,
 adjustment_note text not null default '',
 created_by uuid,
 updated_by uuid,
 created_at timestamptz default now(),
 updated_at timestamptz not null default now(),
 issued_at timestamptz,
 issued_by uuid,
 paid_at timestamptz
);
create unique index invoices_student_period_unique on public.invoices(student_id,month_year) where student_id is not null;
create table public.invoice_items(
 id uuid primary key default gen_random_uuid(),
 invoice_id uuid not null references public.invoices(id) on delete cascade,
 meeting_id integer references public.meetings(id),
 session_number integer,
 session_date timestamptz,
 description text not null default '',
 amount integer not null,
 created_at timestamptz not null default now()
);
insert into public.student_tariffs(student_id,amount_per_session,updated_by)
values ('20000000-0000-4000-8000-000000000001',50000,'10000000-0000-4000-8000-000000000006');
insert into public.meetings(id,title,teacher_id,module_id,topic_id,meeting_date,session_number,completion_status,deleted_at) values
(201,'Hadir','10000000-0000-4000-8000-000000000004',11,28,'2026-11-02 10:00:00+07',1,'selesai',null),
(202,'Terlambat','10000000-0000-4000-8000-000000000004',11,28,'2026-11-09 10:00:00+07',2,'selesai',null),
(203,'Absen','10000000-0000-4000-8000-000000000004',11,28,'2026-11-16 10:00:00+07',3,'selesai',null),
(204,'Belum final','10000000-0000-4000-8000-000000000004',11,28,'2026-11-23 10:00:00+07',4,'scheduled',null),
(205,'Dihapus','10000000-0000-4000-8000-000000000004',11,28,'2026-11-24 10:00:00+07',5,'selesai','2026-11-25 00:00:00+07'),
(206,'Bulan lain','10000000-0000-4000-8000-000000000004',11,28,'2026-12-01 00:00:00+07',6,'selesai',null),
(207,'Tanpa tarif','10000000-0000-4000-8000-000000000004',11,28,'2026-11-05 10:00:00+07',1,'selesai',null);
insert into public.meeting_students(meeting_id,student_id,attendance_status) values
(201,'20000000-0000-4000-8000-000000000001','hadir'),
(202,'20000000-0000-4000-8000-000000000001','telat'),
(203,'20000000-0000-4000-8000-000000000001','absen'),
(204,'20000000-0000-4000-8000-000000000001','hadir'),
(205,'20000000-0000-4000-8000-000000000001','hadir'),
(206,'20000000-0000-4000-8000-000000000001','hadir'),
(207,'20000000-0000-4000-8000-000000000002','hadir');

create table public.monthly_evaluations(
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.students(id),
 tutor_id uuid not null references public.profiles(id),
 period char(7) not null,
 rating text,
 summary text not null default '',
 strengths text not null default '',
 next_goals text not null default '',
 status text not null default 'draft',
 version integer not null default 1,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 published_at timestamptz,
 unique(student_id,period)
);
insert into public.monthly_evaluations(student_id,tutor_id,period,summary,strengths,next_goals,status,published_at)
values('20000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000004','2026-11',
'Ringkasan perkembangan belajar bulan ini.','Kreatif dan tekun.','Berlatih menyusun proyek mandiri.','published',now());

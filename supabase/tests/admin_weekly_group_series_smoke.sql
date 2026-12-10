-- Verify atomic group series, weekly cadence, attendee fan-out, and conflict rollback.
insert into public.profiles(id,role) values
 ('10000000-0000-4000-8000-000000000001','admin'),
 ('10000000-0000-4000-8000-000000000002','teacher'),
 ('10000000-0000-4000-8000-000000000003','teacher'),
 ('10000000-0000-4000-8000-000000000007','teacher'),
 ('10000000-0000-4000-8000-000000000004','student'),
 ('10000000-0000-4000-8000-000000000005','student'),
 ('10000000-0000-4000-8000-000000000006','student');
insert into public.students(id) values
 ('10000000-0000-4000-8000-000000000004'),
 ('10000000-0000-4000-8000-000000000005'),
 ('10000000-0000-4000-8000-000000000006');
insert into public.modules(id,title,is_active) values(10,'Scratch',true);
insert into public.topics(id,module_id,status,published_at) values(700,10,'published',now());

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
set role authenticated;
select public.admin_create_weekly_group_series(
  'Scratch Kelompok A',
  '2027-01-04 09:00:00+07',
  3,
  60,
  '10000000-0000-4000-8000-000000000002',
  array['10000000-0000-4000-8000-000000000004'::uuid,'10000000-0000-4000-8000-000000000005'::uuid],
  'https://meet.example.test/class',
  700
);
reset role;

do $assert_series$
declare v_count integer; v_series_count integer; v_link_count integer; v_min date; v_max date;
begin
  select count(*),count(distinct series_id),min((meeting_date at time zone 'Asia/Jakarta')::date),max((meeting_date at time zone 'Asia/Jakarta')::date)
    into v_count,v_series_count,v_min,v_max
  from public.meetings where teacher_id='10000000-0000-4000-8000-000000000002';
  if v_count<>3 or v_series_count<>1 or v_min<>date '2027-01-04' or v_max<>date '2027-01-18' then
    raise exception 'Weekly series row count, series identity, or cadence is incorrect';
  end if;
  if exists(select 1 from public.meetings where teacher_id='10000000-0000-4000-8000-000000000002' and session_count<>3) then
    raise exception 'session_count is inconsistent';
  end if;
  if (select array_agg(session_number order by session_number) from public.meetings where teacher_id='10000000-0000-4000-8000-000000000002') <> array[1,2,3] then
    raise exception 'session_number sequence is incorrect';
  end if;
  if exists(
    select 1 from public.meetings m
    where m.teacher_id='10000000-0000-4000-8000-000000000002'
      and (select count(*) from public.meeting_students ms where ms.meeting_id=m.id)<>2
  ) then raise exception 'Each generated meeting must include the entire selected student group'; end if;
  if exists(select 1 from public.meetings where teacher_id='10000000-0000-4000-8000-000000000002' and (link_url is distinct from 'https://meet.example.test/class' or topic_id is distinct from 700)) then
    raise exception 'Link/topic was not copied to every generated session';
  end if;
end
$assert_series$;

-- An existing meeting for one student on the second weekly slot must reject all sessions.
insert into public.meetings(title,meeting_date,duration_minutes,teacher_id)
values('Student conflict','2027-01-11 09:30:00+07',60,'10000000-0000-4000-8000-000000000007');
insert into public.meeting_students(meeting_id,student_id)
select id,'10000000-0000-4000-8000-000000000006'
from public.meetings where title='Student conflict';

set role authenticated;
do $assert_conflict$
begin
  begin
    perform public.admin_create_weekly_group_series(
      'Scratch Kelompok B',
      '2027-01-04 09:00:00+07',
      3,
      60,
      '10000000-0000-4000-8000-000000000003',
      array['10000000-0000-4000-8000-000000000006'::uuid],
      null,
      null
    );
    raise exception 'Expected a student schedule conflict';
  exception when sqlstate '23P01' then
    if sqlerrm not like '%2027-01-11%' then raise; end if;
  end;
end
$assert_conflict$;
reset role;

do $assert_rollback$
begin
  if exists(select 1 from public.meetings where teacher_id='10000000-0000-4000-8000-000000000003') then
    raise exception 'Conflicting weekly series left partial meeting rows behind';
  end if;
end
$assert_rollback$;

-- The original one-session Admin API remains callable and shares the same locking namespace.
set role authenticated;
select public.admin_create_scheduled_meeting(
  'Single Admin session',
  '2027-02-01 10:00:00+07',
  60,
  '10000000-0000-4000-8000-000000000003',
  array['10000000-0000-4000-8000-000000000004'::uuid],
  null,
  null
);
reset role;

do $assert_single$
begin
  if (select count(*) from public.meetings where title='Single Admin session')<>1 then
    raise exception 'Single-session Admin creation regressed';
  end if;
end
$assert_single$;

do $assert_rpc_grants$
begin
  if has_function_privilege('anon','private.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint)','EXECUTE')
     or has_function_privilege('anon','private.admin_create_scheduled_meeting_impl(text,timestamptz,integer,uuid,uuid[],text,bigint)','EXECUTE') then
    raise exception 'Anonymous role must not execute private Admin schedule functions';
  end if;
  if not has_function_privilege('authenticated','public.admin_create_weekly_group_series(text,timestamptz,integer,integer,uuid,uuid[],text,bigint)','EXECUTE')
     or not has_function_privilege('authenticated','public.admin_create_scheduled_meeting(text,timestamptz,integer,uuid,uuid[],text,bigint)','EXECUTE') then
    raise exception 'Authenticated wrappers must remain executable';
  end if;
end
$assert_rpc_grants$;

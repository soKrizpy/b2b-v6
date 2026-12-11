-- Tutor schedule RPC regression checks on the disposable Stage 7 fixture.
alter table public.meetings
  add column if not exists link_url text,
  add column if not exists duration_minutes integer not null default 60;

insert into auth.users(id) values ('10000000-0000-4000-8000-000000000007') on conflict do nothing;

insert into public.profiles(id, role) values
  ('10000000-0000-4000-8000-000000000007','teacher')
on conflict (id) do nothing;

insert into public.meetings(id,title,teacher_id,module_id,topic_id,meeting_date,completion_status,version,link_url)
values
 (401,'Tutor edit smoke','10000000-0000-4000-8000-000000000004',11,28,now(),'scheduled',1,'https://old.example.test'),
 (402,'Tutor attendance lock smoke','10000000-0000-4000-8000-000000000004',11,28,now(),'scheduled',1,null),
 (403,'Other Tutor ownership smoke','10000000-0000-4000-8000-000000000007',11,28,now(),'scheduled',1,null);

insert into public.meeting_students(meeting_id,student_id)
values
 (401,'10000000-0000-4000-8000-000000000005'),
 (402,'10000000-0000-4000-8000-000000000005'),
 (403,'10000000-0000-4000-8000-000000000005');

update public.meeting_students
set attendance_recorded_at = now()
where meeting_id = 402;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000004',false);
set role authenticated;
select public.tutor_update_scheduled_meeting(
  401,1,'Tutor edit smoke updated',now() + interval '1 day',60,
  'https://new.example.test/class',28
);
reset role;

do $tutor$
begin
  if (select title from public.meetings where id=401) <> 'Tutor edit smoke updated' then
    raise exception 'Tutor schedule title update failed';
  end if;
  if (select link_url from public.meetings where id=401) <> 'https://new.example.test/class' then
    raise exception 'Tutor schedule link update failed';
  end if;
  if (select version from public.meetings where id=401) <> 2 then
    raise exception 'Tutor schedule version was not incremented';
  end if;
end $tutor$;

set role authenticated;
do $tutor$
begin
  begin
    perform public.tutor_update_scheduled_meeting(
      401,1,'Stale edit',now() + interval '2 days',60,null,28
    );
    raise exception 'Stale Tutor schedule edit unexpectedly succeeded';
  exception when serialization_failure then null;
  end;

  begin
    perform public.tutor_update_scheduled_meeting(
      402,1,'Attendance edit',now() + interval '1 day',60,null,28
    );
    raise exception 'Tutor edited a meeting with recorded attendance';
  exception when object_not_in_prerequisite_state then null;
  end;

  begin
    perform public.tutor_update_scheduled_meeting(
      403,1,'Other Tutor edit',now() + interval '1 day',60,null,28
    );
    raise exception 'Tutor edited another Tutor meeting';
  exception when no_data_found then null;
  end;
end $tutor$;

select public.tutor_delete_scheduled_meeting(401,2);
reset role;

do $$
begin
  if (select completion_status from public.meetings where id=401) <> 'soft_deleted' then
    raise exception 'Tutor delete did not archive the schedule';
  end if;
  if (select deleted_at from public.meetings where id=401) is null then
    raise exception 'Tutor archive timestamp missing';
  end if;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000006',false);
set role authenticated;
do $$
begin
  begin
    perform public.tutor_delete_scheduled_meeting(402,1);
    raise exception 'Admin unexpectedly passed the Tutor-only RPC';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

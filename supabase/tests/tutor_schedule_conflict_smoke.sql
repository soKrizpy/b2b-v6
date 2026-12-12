-- Tutor reschedule conflict protection smoke test on the disposable Stage 7 fixture.
insert into public.meetings(id,title,teacher_id,module_id,topic_id,meeting_date,completion_status,version,link_url,duration_minutes)
values
 (411,'Tutor conflict source','10000000-0000-4000-8000-000000000004',11,28,now() + interval '5 days','scheduled',1,null,60),
 (412,'Tutor conflict target','10000000-0000-4000-8000-000000000004',11,28,now() + interval '6 days','scheduled',1,null,60)
on conflict (id) do nothing;

insert into public.meeting_students(meeting_id,student_id)
values
 (411,'10000000-0000-4000-8000-000000000005'),
 (412,'10000000-0000-4000-8000-000000000005')
on conflict do nothing;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000004',false);
set role authenticated;
do $$
begin
  begin
    perform public.tutor_update_scheduled_meeting(
      411,1,'Tutor conflict overlap',now() + interval '6 days' + interval '30 minutes',60,null,28
    );
    raise exception 'Tutor reschedule unexpectedly allowed overlapping schedule';
  exception when sqlstate '23P01' then null;
  end;

  perform public.tutor_update_scheduled_meeting(
    411,1,'Tutor non-overlapping move',now() + interval '7 days',60,null,28
  );
end $$;
reset role;

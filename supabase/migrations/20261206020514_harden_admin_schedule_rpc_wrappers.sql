-- Keep exposed RPC wrappers SECURITY INVOKER; privileged implementation stays in private schema.
create or replace function private.admin_create_scheduled_meeting_impl(p_title text,p_meeting_date timestamptz,p_duration_minutes integer,p_teacher_id uuid,p_student_ids uuid[])
returns jsonb language plpgsql security definer set search_path=''
as $$
declare v_id integer;
begin
 perform private.admin_assert_schedule_actor();
 if p_title is null or length(btrim(p_title)) not between 3 and 120 or p_meeting_date is null or p_duration_minutes not between 15 and 240 then raise exception 'Invalid schedule details' using errcode='22023'; end if;
 perform private.admin_validate_schedule_people(p_teacher_id,p_student_ids);
 insert into public.meetings(title,meeting_date,duration_minutes,teacher_id,completion_status) values(btrim(p_title),p_meeting_date,p_duration_minutes,p_teacher_id,'scheduled') returning id into v_id;
 insert into public.meeting_students(meeting_id,student_id) select v_id,selected.id from unnest(p_student_ids) as selected(id);
 return jsonb_build_object('id',v_id,'success',true);
end;
$$;
create or replace function private.admin_update_scheduled_meeting_impl(p_meeting_id integer,p_expected_version integer,p_title text,p_meeting_date timestamptz,p_duration_minutes integer,p_teacher_id uuid,p_student_ids uuid[])
returns jsonb language plpgsql security definer set search_path=''
as $$
declare v_meeting public.meetings;
begin
 perform private.admin_assert_schedule_actor();
 if p_meeting_id is null or p_meeting_id<=0 or p_expected_version is null or p_title is null or length(btrim(p_title)) not between 3 and 120 or p_meeting_date is null or p_duration_minutes not between 15 and 240 then raise exception 'Invalid schedule details' using errcode='22023'; end if;
 perform private.admin_validate_schedule_people(p_teacher_id,p_student_ids);
 select * into v_meeting from public.meetings where id=p_meeting_id for update;
 if not found or v_meeting.deleted_at is not null then raise exception 'Schedule not found' using errcode='P0002'; end if;
 if v_meeting.completion_status<>'scheduled' then raise exception 'Only scheduled meetings can be edited' using errcode='55000'; end if;
 if v_meeting.version<>p_expected_version then raise exception 'Schedule changed; reload before editing' using errcode='40001'; end if;
 if exists(select 1 from public.meeting_students ms where ms.meeting_id=p_meeting_id and ms.attendance_recorded_at is not null) then raise exception 'Schedules with recorded attendance cannot be edited' using errcode='55000'; end if;
 update public.meetings set title=btrim(p_title),meeting_date=p_meeting_date,duration_minutes=p_duration_minutes,teacher_id=p_teacher_id where id=p_meeting_id;
 delete from public.meeting_students where meeting_id=p_meeting_id;
 insert into public.meeting_students(meeting_id,student_id) select p_meeting_id,selected.id from unnest(p_student_ids) as selected(id);
 return jsonb_build_object('id',p_meeting_id,'success',true);
end;
$$;
create or replace function private.admin_delete_scheduled_meeting_impl(p_meeting_id integer,p_expected_version integer)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare v_meeting public.meetings;
begin
 perform private.admin_assert_schedule_actor();
 if p_meeting_id is null or p_meeting_id<=0 or p_expected_version is null then raise exception 'Invalid schedule reference' using errcode='22023'; end if;
 select * into v_meeting from public.meetings where id=p_meeting_id for update;
 if not found or v_meeting.deleted_at is not null then raise exception 'Schedule not found' using errcode='P0002'; end if;
 if v_meeting.completion_status<>'scheduled' then raise exception 'Only scheduled meetings can be deleted' using errcode='55000'; end if;
 if v_meeting.version<>p_expected_version then raise exception 'Schedule changed; reload before deleting' using errcode='40001'; end if;
 if exists(select 1 from public.meeting_students ms where ms.meeting_id=p_meeting_id and ms.attendance_recorded_at is not null) then raise exception 'Schedules with recorded attendance cannot be deleted' using errcode='55000'; end if;
 update public.meetings set completion_status='soft_deleted' where id=p_meeting_id;
 return jsonb_build_object('id',p_meeting_id,'success',true);
end;
$$;
create or replace function public.admin_create_scheduled_meeting(p_title text,p_meeting_date timestamptz,p_duration_minutes integer,p_teacher_id uuid,p_student_ids uuid[])
returns jsonb language sql security invoker set search_path='' as $$ select private.admin_create_scheduled_meeting_impl(p_title,p_meeting_date,p_duration_minutes,p_teacher_id,p_student_ids); $$;
create or replace function public.admin_update_scheduled_meeting(p_meeting_id integer,p_expected_version integer,p_title text,p_meeting_date timestamptz,p_duration_minutes integer,p_teacher_id uuid,p_student_ids uuid[])
returns jsonb language sql security invoker set search_path='' as $$ select private.admin_update_scheduled_meeting_impl(p_meeting_id,p_expected_version,p_title,p_meeting_date,p_duration_minutes,p_teacher_id,p_student_ids); $$;
create or replace function public.admin_delete_scheduled_meeting(p_meeting_id integer,p_expected_version integer)
returns jsonb language sql security invoker set search_path='' as $$ select private.admin_delete_scheduled_meeting_impl(p_meeting_id,p_expected_version); $$;
revoke all on function private.admin_create_scheduled_meeting_impl(text,timestamptz,integer,uuid,uuid[]) from public,anon,authenticated;
revoke all on function private.admin_update_scheduled_meeting_impl(integer,integer,text,timestamptz,integer,uuid,uuid[]) from public,anon,authenticated;
revoke all on function private.admin_delete_scheduled_meeting_impl(integer,integer) from public,anon,authenticated;
revoke all on function public.admin_create_scheduled_meeting(text,timestamptz,integer,uuid,uuid[]) from public,anon;
revoke all on function public.admin_update_scheduled_meeting(integer,integer,text,timestamptz,integer,uuid,uuid[]) from public,anon;
revoke all on function public.admin_delete_scheduled_meeting(integer,integer) from public,anon;
grant execute on function public.admin_create_scheduled_meeting(text,timestamptz,integer,uuid,uuid[]) to authenticated;
grant execute on function public.admin_update_scheduled_meeting(integer,integer,text,timestamptz,integer,uuid,uuid[]) to authenticated;
grant execute on function public.admin_delete_scheduled_meeting(integer,integer) to authenticated;

create or replace function public.admin_record_meeting_attendance(p_meeting_student_id integer,p_attendance_status text)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_actor_id uuid; v_role text; v_meeting_id bigint; v_completion_status text; v_student_id uuid; v_recorded_at timestamptz;
begin
 v_actor_id:=auth.uid();
 if v_actor_id is null then raise exception 'Authentication required' using errcode='42501'; end if;
 select p.role into v_role from public.profiles p where p.id=v_actor_id;
 if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501'; end if;
 if p_meeting_student_id is null or p_meeting_student_id<=0 then raise exception 'Invalid meeting student id' using errcode='22023'; end if;
 if p_attendance_status is null or p_attendance_status not in ('hadir','telat','absen') then raise exception 'Invalid attendance status' using errcode='22023'; end if;
 select ms.meeting_id,ms.student_id into v_meeting_id,v_student_id from public.meeting_students ms where ms.id=p_meeting_student_id for update;
 if not found then raise exception 'Meeting attendance row not found' using errcode='P0002'; end if;
 select m.completion_status into v_completion_status from public.meetings m where m.id=v_meeting_id for update;
 if not found then raise exception 'Meeting not found' using errcode='P0002'; end if;
 if v_completion_status is distinct from 'scheduled' then raise exception 'Attendance can only be recorded for scheduled meetings' using errcode='55000'; end if;
 update public.meeting_students ms set attendance_status=p_attendance_status,has_joined=(p_attendance_status in ('hadir','telat')),attendance_recorded_by=v_actor_id,attendance_recorded_at=pg_catalog.clock_timestamp()
 where ms.id=p_meeting_student_id and ms.meeting_id=v_meeting_id returning ms.attendance_recorded_at into v_recorded_at;
 if not found then raise exception 'Meeting attendance row changed before recording' using errcode='40001'; end if;
 return pg_catalog.jsonb_build_object('meeting_student_id',p_meeting_student_id,'meeting_id',v_meeting_id,'student_id',v_student_id,'attendance_status',p_attendance_status,'attendance_recorded_by',v_actor_id,'attendance_recorded_at',v_recorded_at);
end;
$function$;
revoke all on function public.admin_record_meeting_attendance(integer,text) from public;
revoke all on function public.admin_record_meeting_attendance(integer,text) from anon;
grant execute on function public.admin_record_meeting_attendance(integer,text) to authenticated;
comment on function public.admin_record_meeting_attendance(integer,text) is 'Admin-only atomic attendance recording. Locks attendance row then parent meeting, accepts only scheduled meetings, and stamps verified auth.uid() actor and timestamp.';

-- Stage 7 meeting lifecycle + Final Boss seed regression checks.
create trigger meetings_stage7_lifecycle
before update on public.meetings
for each row execute function private.stamp_meeting_lifecycle();

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000006',false);
set role authenticated;
select public.admin_transition_meeting(301,'selesai','');
select public.admin_transition_meeting(302,'terlewat','Siswa tidak hadir');
select public.admin_transition_meeting(303,'cancelled','Tutor berhalangan');
reset role;

do $$
begin
 if (select completion_status from public.meetings where id=301) <> 'selesai' then raise exception 'finalize transition failed'; end if;
 if (select finalized_by from public.meetings where id=301) <> '10000000-0000-4000-8000-000000000006'::uuid then raise exception 'finalized actor attribution failed'; end if;
 if (select finalized_at from public.meetings where id=301) is null then raise exception 'finalized timestamp missing'; end if;
 if (select completion_status from public.meetings where id=302) <> 'terlewat' then raise exception 'missed transition failed'; end if;
 if (select completion_status from public.meetings where id=303) <> 'cancelled' then raise exception 'cancel transition failed'; end if;
 if (select replacement_required from public.meetings where id=303) is not true then raise exception 'cancel replacement flag missing'; end if;
end $$;

-- Exercise the lifecycle trigger as the database owner while retaining the
-- Admin JWT claim; authenticated users are separately denied by table grants/RLS.
do $$
begin
 begin
  update public.meetings set completion_status='scheduled' where id=302;
  raise exception 'terminal meeting state was reopened';
 exception when sqlstate '55000' then null;
 end;
end $$;

set role authenticated;
do $$
begin
 begin
  perform public.admin_transition_meeting(304,'terlewat','no');
  raise exception 'short missed reason was accepted';
 exception when invalid_parameter_value then null;
 end;
end $$;
reset role;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000004',false);
set role authenticated;
do $$
begin
 begin
  perform public.admin_transition_meeting(301,'terlewat','Tutor mencoba');
  raise exception 'non-admin meeting transition unexpectedly succeeded';
 exception when insufficient_privilege then null;
 end;
end $$;
reset role;

do $$
begin
 if (select count(*) from public.module_assessment_questions where assessment_id=2) <> 20 then raise exception 'Final Boss must contain exactly 20 questions'; end if;
 if (select count(distinct order_index) from public.module_assessment_questions where assessment_id=2) <> 20 then raise exception 'Final Boss order indexes must be unique'; end if;
 if (select min(order_index) from public.module_assessment_questions where assessment_id=2) <> 1
    or (select max(order_index) from public.module_assessment_questions where assessment_id=2) <> 20 then raise exception 'Final Boss order must be 1..20'; end if;
 if exists(select 1 from public.module_assessment_questions where assessment_id=2 and (length(btrim(question_text))=0 or correct_option not in ('A','B','C','D'))) then raise exception 'Final Boss question content invalid'; end if;
end $$;

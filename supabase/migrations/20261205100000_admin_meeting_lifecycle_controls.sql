-- Admin-only terminal meeting transitions with explicit actor/time attribution.
alter table public.meetings add column if not exists finalized_at timestamptz,
  add column if not exists finalized_by uuid references auth.users(id) on delete set null,
  add column if not exists finalization_note text not null default '';
create index if not exists meetings_finalized_by_idx on public.meetings(finalized_by);

create or replace function private.stamp_meeting_lifecycle()
returns trigger language plpgsql set search_path to ''
as $function$
begin
  if new.completion_status is distinct from old.completion_status
     and new.completion_status in ('selesai','terlewat','cancelled')
     and not private.is_admin_actor() then
    raise exception 'Only Admin can finalize or cancel a meeting' using errcode='42501';
  end if;
  if old.completion_status in ('selesai','terlewat','cancelled','soft_deleted')
     and new.completion_status is distinct from old.completion_status then
    raise exception 'A terminal meeting state cannot be reopened or changed; create a replacement when needed' using errcode='55000';
  end if;
  if old.completion_status='cancelled' and new.cancellation_reason is distinct from old.cancellation_reason then
    raise exception 'A cancellation reason is immutable after cancellation' using errcode='55000';
  end if;
  new.updated_at:=now();new.version:=old.version+1;
  if new.completion_status in ('selesai','terlewat') and old.completion_status is distinct from new.completion_status then
    new.is_completed:=true;new.finalized_at:=now();new.finalized_by:=auth.uid();
    new.finalization_note:=coalesce(nullif(btrim(new.finalization_note),''),'');
  elsif new.completion_status='cancelled' and old.completion_status is distinct from 'cancelled' then
    if length(btrim(coalesce(new.cancellation_reason,'')))=0 then raise exception 'A cancellation reason is required' using errcode='22023'; end if;
    new.cancelled_at:=now();new.cancelled_by:=auth.uid();new.replacement_required:=true;
  elsif new.completion_status='soft_deleted' and old.completion_status is distinct from 'soft_deleted' then
    new.deleted_at:=now();new.deleted_by:=auth.uid();new.replacement_required:=true;
  end if;
  return new;
end;
$function$;
create or replace function private.admin_transition_meeting_impl(p_meeting_id integer,p_target_status text,p_reason text default '')
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare v_actor uuid:=auth.uid();v_role text;v_meeting public.meetings;
begin
  if v_actor is null then raise exception 'Authentication required' using errcode='42501';end if;
  select p.role into v_role from public.profiles p where p.id=v_actor;
  if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501';end if;
  if p_meeting_id is null or p_meeting_id<=0 or p_target_status is null or p_target_status not in ('selesai','terlewat','cancelled')
     or length(coalesce(p_reason,''))>500 or (p_target_status in ('terlewat','cancelled') and length(btrim(coalesce(p_reason,'')))<5) then
    raise exception 'Invalid meeting transition or reason' using errcode='22023';
  end if;
  select * into v_meeting from public.meetings m where m.id=p_meeting_id for update;
  if not found then raise exception 'Meeting not found' using errcode='P0002';end if;
  if v_meeting.completion_status is distinct from 'scheduled' then raise exception 'Only scheduled meetings can be finalized' using errcode='55000';end if;
  if p_target_status='cancelled' then
    update public.meetings set completion_status='cancelled',cancellation_reason=btrim(p_reason) where id=p_meeting_id returning * into v_meeting;
  else
    update public.meetings set completion_status=p_target_status,finalization_note=btrim(coalesce(p_reason,'')) where id=p_meeting_id returning * into v_meeting;
  end if;
  return pg_catalog.jsonb_build_object('id',v_meeting.id,'completion_status',v_meeting.completion_status,
    'finalized_at',v_meeting.finalized_at,'finalized_by',v_meeting.finalized_by,'finalization_note',v_meeting.finalization_note,
    'cancelled_at',v_meeting.cancelled_at,'cancelled_by',v_meeting.cancelled_by,'cancellation_reason',v_meeting.cancellation_reason,'version',v_meeting.version);
end;
$function$;
revoke all on function private.admin_transition_meeting_impl(integer,text,text) from public,anon;
grant execute on function private.admin_transition_meeting_impl(integer,text,text) to authenticated;
create or replace function public.admin_transition_meeting(p_meeting_id integer,p_target_status text,p_reason text default '')
returns jsonb language sql security invoker set search_path to ''
as $function$ select private.admin_transition_meeting_impl(p_meeting_id,p_target_status,p_reason); $function$;
revoke all on function public.admin_transition_meeting(integer,text,text) from public,anon;
grant execute on function public.admin_transition_meeting(integer,text,text) to authenticated;
comment on function public.admin_transition_meeting(integer,text,text) is 'Admin-only atomic meeting finalization; attendance required to complete; reason required for missed/cancelled; terminal states immutable.';

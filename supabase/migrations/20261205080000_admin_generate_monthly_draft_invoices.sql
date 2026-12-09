create or replace function private.admin_generate_monthly_draft_invoices_impl(p_month_year text)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
  v_actor_id uuid; v_role text; v_start timestamptz; v_end timestamptz;
  v_student record; v_invoice_id uuid;
  v_generated integer := 0; v_skipped_existing integer := 0;
  v_skipped_no_tariff integer := 0; v_skipped_no_sessions integer := 0;
  v_total_amount bigint;
begin
  v_actor_id := auth.uid();
  if v_actor_id is null then raise exception 'Authentication required' using errcode='42501'; end if;
  select p.role into v_role from public.profiles p where p.id=v_actor_id;
  if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501'; end if;
  if p_month_year is null or p_month_year !~ '^[0-9]{4}-(0[1-9]|1[0-2])$' then raise exception 'Invalid invoice period' using errcode='22023'; end if;
  v_start := pg_catalog.make_timestamptz(substring(p_month_year from 1 for 4)::integer,substring(p_month_year from 6 for 2)::integer,1,0,0,0,'Asia/Jakarta');
  v_end := v_start + interval '1 month';

  for v_student in
    select ms.student_id, st.amount_per_session, count(*)::integer as total_sessions,
      count(*) filter(where ms.attendance_status in ('hadir','telat'))::integer as billable_sessions
    from public.meeting_students ms join public.meetings m on m.id=ms.meeting_id
    left join public.student_tariffs st on st.student_id=ms.student_id
    where m.completion_status='selesai' and m.deleted_at is null and m.meeting_date>=v_start and m.meeting_date<v_end
    group by ms.student_id,st.amount_per_session order by ms.student_id
  loop
    if v_student.billable_sessions=0 then v_skipped_no_sessions:=v_skipped_no_sessions+1; continue; end if;
    if v_student.amount_per_session is null or v_student.amount_per_session<=0 then v_skipped_no_tariff:=v_skipped_no_tariff+1; continue; end if;
    v_total_amount:=v_student.billable_sessions::bigint*v_student.amount_per_session::bigint;
    if v_total_amount>2147483647 then raise exception 'Invoice total exceeds supported amount for student %',v_student.student_id using errcode='22003'; end if;
    v_invoice_id:=null;
    insert into public.invoices(student_id,month_year,total_meetings,attended_meetings,price_per_meeting,total_amount,currency,status,discount_amount,additional_charges,adjustment_note,created_by,updated_by,created_at,updated_at)
    values(v_student.student_id,p_month_year,v_student.total_sessions,v_student.billable_sessions,v_student.amount_per_session,v_total_amount::integer,'IDR','draft',0,0,'',v_actor_id,v_actor_id,pg_catalog.clock_timestamp(),pg_catalog.clock_timestamp())
    on conflict(student_id,month_year) where student_id is not null do nothing returning id into v_invoice_id;
    if v_invoice_id is null then v_skipped_existing:=v_skipped_existing+1; continue; end if;
    insert into public.invoice_items(invoice_id,meeting_id,session_number,session_date,description,amount)
    select v_invoice_id,m.id,m.session_number,m.meeting_date,coalesce(nullif(pg_catalog.btrim(m.title),''),'Sesi belajar'),v_student.amount_per_session
    from public.meeting_students ms join public.meetings m on m.id=ms.meeting_id
    where ms.student_id=v_student.student_id and m.completion_status='selesai' and m.deleted_at is null
      and m.meeting_date>=v_start and m.meeting_date<v_end and ms.attendance_status in ('hadir','telat')
    order by m.meeting_date,m.id;
    v_generated:=v_generated+1;
  end loop;
  return pg_catalog.jsonb_build_object('period',p_month_year,'generated',v_generated,'skipped_existing',v_skipped_existing,'skipped_no_tariff',v_skipped_no_tariff,'skipped_no_sessions',v_skipped_no_sessions);
end;
$function$;
revoke all on function private.admin_generate_monthly_draft_invoices_impl(text) from public,anon;
grant execute on function private.admin_generate_monthly_draft_invoices_impl(text) to authenticated;
create or replace function public.admin_generate_monthly_draft_invoices(p_month_year text)
returns jsonb language sql security invoker set search_path=''
as $function$ select private.admin_generate_monthly_draft_invoices_impl(p_month_year); $function$;
revoke all on function public.admin_generate_monthly_draft_invoices(text) from public,anon;
grant execute on function public.admin_generate_monthly_draft_invoices(text) to authenticated;
comment on function public.admin_generate_monthly_draft_invoices(text) is 'Admin-only atomic and idempotent monthly draft generation. Uses finalized sessions in Asia/Jakarta, bills hadir/telat only, snapshots per-student tariffs, and never modifies an existing invoice.';

create or replace function private.admin_issue_invoice_for_sharing_impl(p_invoice_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_actor uuid; v_role text; v_student uuid; v_period text; v_status text; v_issued_at timestamptz;
begin
 v_actor:=auth.uid();
 if v_actor is null then raise exception 'Authentication required' using errcode='42501'; end if;
 select role into v_role from public.profiles where id=v_actor;
 if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501'; end if;
 select student_id,month_year,status,issued_at into v_student,v_period,v_status,v_issued_at
 from public.invoices where id=p_invoice_id for update;
 if not found then raise exception 'Invoice not found' using errcode='P0002'; end if;
 if not exists(select 1 from public.monthly_evaluations where student_id=v_student and period=v_period and status='published') then
   raise exception 'Monthly progress report must be published before sharing' using errcode='55000';
 end if;
 if v_status='draft' then
   update public.invoices set status='sent',issued_at=pg_catalog.clock_timestamp(),issued_by=v_actor,updated_at=pg_catalog.clock_timestamp(),updated_by=v_actor
   where id=p_invoice_id returning issued_at into v_issued_at;
 elsif v_status not in ('sent','paid') then
   raise exception 'Invoice status cannot be shared' using errcode='55000';
 end if;
 return pg_catalog.jsonb_build_object('invoice_id',p_invoice_id,'status',case when v_status='draft' then 'sent' else v_status end,'issued_at',v_issued_at);
end;
$function$;
revoke all on function private.admin_issue_invoice_for_sharing_impl(uuid) from public,anon;
grant execute on function private.admin_issue_invoice_for_sharing_impl(uuid) to authenticated;
create or replace function public.admin_issue_invoice_for_sharing(p_invoice_id uuid)
returns jsonb language sql security invoker set search_path=''
as $function$ select private.admin_issue_invoice_for_sharing_impl(p_invoice_id); $function$;
revoke all on function public.admin_issue_invoice_for_sharing(uuid) from public,anon;
grant execute on function public.admin_issue_invoice_for_sharing(uuid) to authenticated;

create or replace function private.admin_mark_invoice_paid_impl(p_invoice_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_actor uuid; v_role text; v_status text; v_paid_at timestamptz;
begin
 v_actor:=auth.uid();
 if v_actor is null then raise exception 'Authentication required' using errcode='42501'; end if;
 select role into v_role from public.profiles where id=v_actor;
 if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501'; end if;
 select status,paid_at into v_status,v_paid_at from public.invoices where id=p_invoice_id for update;
 if not found then raise exception 'Invoice not found' using errcode='P0002'; end if;
 if v_status='paid' then
   return pg_catalog.jsonb_build_object('invoice_id',p_invoice_id,'status','paid','already_paid',true);
 end if;
 if v_status is distinct from 'sent' then raise exception 'Only sent invoices can be marked paid' using errcode='55000'; end if;
 update public.invoices set status='paid',paid_at=pg_catalog.clock_timestamp(),updated_at=pg_catalog.clock_timestamp(),updated_by=v_actor
 where id=p_invoice_id returning paid_at into v_paid_at;
 return pg_catalog.jsonb_build_object('invoice_id',p_invoice_id,'status','paid','already_paid',false,'paid_at',v_paid_at);
end;
$function$;
revoke all on function private.admin_mark_invoice_paid_impl(uuid) from public,anon;
grant execute on function private.admin_mark_invoice_paid_impl(uuid) to authenticated;
create or replace function public.admin_mark_invoice_paid(p_invoice_id uuid)
returns jsonb language sql security invoker set search_path=''
as $function$ select private.admin_mark_invoice_paid_impl(p_invoice_id); $function$;
revoke all on function public.admin_mark_invoice_paid(uuid) from public,anon;
grant execute on function public.admin_mark_invoice_paid(uuid) to authenticated;
comment on function public.admin_mark_invoice_paid(uuid) is 'Admin-only manual paid confirmation. Requires a sent invoice, stamps server time and verified actor, and intentionally creates no partial-payment record.';

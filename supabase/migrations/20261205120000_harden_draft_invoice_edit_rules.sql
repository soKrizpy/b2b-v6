-- Recalculate Draft invoice line items from authoritative completed meetings and attendance.
-- The legacy parameters remain in the signature for compatibility, but non-NULL client overrides are rejected.
create or replace function private.update_draft_invoice(
  p_invoice_id uuid,
  p_discount_amount integer,
  p_additional_charges integer,
  p_adjustment_note text,
  p_meeting_ids integer[] default null,
  p_manual_total integer default null
)
returns public.invoices
language plpgsql
security definer
set search_path=''
as $function$
declare
  v_invoice public.invoices;
  v_start timestamptz;
  v_end timestamptz;
  v_total_meetings integer;
  v_billable_meetings integer;
  v_subtotal bigint;
  v_calculated_total bigint;
begin
  if not private.is_admin_actor() then
    raise exception 'Only admins can update invoices' using errcode='42501';
  end if;
  if p_discount_amount is null or p_additional_charges is null
     or p_discount_amount < 0 or p_additional_charges < 0
     or p_discount_amount > 2147483647 or p_additional_charges > 2147483647
     or length(coalesce(p_adjustment_note,'')) > 500 then
    raise exception 'Invalid invoice adjustment' using errcode='22023';
  end if;
  if p_meeting_ids is not null or p_manual_total is not null then
    raise exception 'Session selection and manual total overrides are not allowed' using errcode='22023';
  end if;

  select * into v_invoice
  from public.invoices
  where id=p_invoice_id
  for update;
  if not found then
    raise exception 'Invoice not found' using errcode='P0002';
  end if;
  if v_invoice.status is distinct from 'draft' then
    raise exception 'Only draft invoices can be updated' using errcode='55000';
  end if;
  if v_invoice.student_id is null or v_invoice.price_per_meeting is null or v_invoice.price_per_meeting <= 0 then
    raise exception 'Invoice is missing a valid student or tariff snapshot' using errcode='22023';
  end if;

  v_start := pg_catalog.make_timestamptz(
    substring(v_invoice.month_year,1,4)::integer,
    substring(v_invoice.month_year,6,2)::integer,
    1,0,0,0,'Asia/Jakarta'
  );
  v_end := v_start + interval '1 month';

  -- Lock eligible source meetings while rebuilding invoice items.
  perform m.id
  from public.meetings m
  join public.meeting_students ms on ms.meeting_id=m.id
  where ms.student_id=v_invoice.student_id
    and m.completion_status='selesai'
    and m.deleted_at is null
    and m.meeting_date>=v_start and m.meeting_date<v_end
  order by m.id
  for update of m;

  select count(*)::integer
  into v_total_meetings
  from public.meetings m
  join public.meeting_students ms on ms.meeting_id=m.id
  where ms.student_id=v_invoice.student_id
    and m.completion_status='selesai'
    and m.deleted_at is null
    and m.meeting_date>=v_start and m.meeting_date<v_end;

  delete from public.invoice_items where invoice_id=p_invoice_id;

  insert into public.invoice_items(invoice_id,meeting_id,session_number,session_date,description,amount)
  select p_invoice_id,m.id,m.session_number,m.meeting_date,
    coalesce(nullif(pg_catalog.btrim(m.title),''),'Sesi belajar'),
    v_invoice.price_per_meeting
  from public.meetings m
  join public.meeting_students ms on ms.meeting_id=m.id
  where ms.student_id=v_invoice.student_id
    and ms.attendance_status in ('hadir','telat')
    and m.completion_status='selesai'
    and m.deleted_at is null
    and m.meeting_date>=v_start and m.meeting_date<v_end
  order by m.meeting_date,m.id;

  select count(*)::integer,coalesce(sum(amount::bigint),0)
  into v_billable_meetings,v_subtotal
  from public.invoice_items where invoice_id=p_invoice_id;

  v_calculated_total:=greatest(0::bigint,v_subtotal-p_discount_amount::bigint+p_additional_charges::bigint);
  if v_calculated_total>2147483647 then
    raise exception 'Calculated invoice total exceeds supported amount' using errcode='22003';
  end if;

  update public.invoices
  set total_meetings=v_total_meetings,
      attended_meetings=v_billable_meetings,
      total_amount=v_calculated_total::integer,
      discount_amount=p_discount_amount,
      additional_charges=p_additional_charges,
      adjustment_note=coalesce(p_adjustment_note,''),
      updated_at=pg_catalog.clock_timestamp(),
      updated_by=auth.uid()
  where id=p_invoice_id
  returning * into v_invoice;

  return v_invoice;
end;
$function$;

revoke all on function private.update_draft_invoice(uuid,integer,integer,text,integer[],integer) from public,anon;
grant execute on function private.update_draft_invoice(uuid,integer,integer,text,integer[],integer) to authenticated;

create or replace function public.update_draft_invoice(
  p_invoice_id uuid,
  p_discount_amount integer,
  p_additional_charges integer,
  p_adjustment_note text,
  p_meeting_ids integer[] default null,
  p_manual_total integer default null
)
returns public.invoices
language sql
security invoker
set search_path=''
as $function$
  select private.update_draft_invoice(p_invoice_id,p_discount_amount,p_additional_charges,p_adjustment_note,p_meeting_ids,p_manual_total);
$function$;

revoke all on function public.update_draft_invoice(uuid,integer,integer,text,integer[],integer) from public,anon;
grant execute on function public.update_draft_invoice(uuid,integer,integer,text,integer[],integer) to authenticated;
comment on function public.update_draft_invoice(uuid,integer,integer,text,integer[],integer)
is 'Admin-only Draft invoice adjustment. Rebuilds line items from all completed Hadir/Terlambat sessions in the invoice period, preserves the tariff snapshot, and calculates total server-side. Client session selection and manual total overrides are rejected.';

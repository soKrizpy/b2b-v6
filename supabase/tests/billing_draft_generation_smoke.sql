select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000006',false);
set role authenticated;
select public.admin_generate_monthly_draft_invoices('2026-11');
reset role;
do $$ begin
 if (select count(*) from public.invoices) <> 1 then raise exception 'expected exactly one invoice'; end if;
 if (select total_meetings from public.invoices limit 1) <> 3 then raise exception 'expected all finalized sessions in denominator'; end if;
 if (select attended_meetings from public.invoices limit 1) <> 2 then raise exception 'only hadir/telat must be billable'; end if;
 if (select total_amount from public.invoices limit 1) <> 100000 then raise exception 'invoice total mismatch'; end if;
 if (select count(*) from public.invoice_items) <> 2 then raise exception 'expected two billable invoice items'; end if;
end $$;
select id as invoice_id from public.invoices limit 1 \gset
set role authenticated;
select public.admin_issue_invoice_for_sharing(:'invoice_id');
reset role;
do $$ begin
 if (select status from public.invoices limit 1) <> 'sent' then raise exception 'sharing should issue draft invoice'; end if;
 if (select issued_at from public.invoices limit 1) is null then raise exception 'issued_at was not stamped'; end if;
end $$;
set role authenticated;
select public.admin_mark_invoice_paid(:'invoice_id');
reset role;
do $$ begin
 if (select status from public.invoices limit 1) <> 'paid' then raise exception 'invoice not marked paid'; end if;
 if (select paid_at from public.invoices limit 1) is null then raise exception 'paid_at was not stamped'; end if;
end $$;
set role authenticated;
select public.admin_mark_invoice_paid(:'invoice_id');
reset role;
do $$ begin
 if (select count(*) from public.invoices) <> 1 then raise exception 'idempotency failed: duplicate invoice'; end if;
 if (select count(*) from public.invoice_items) <> 2 then raise exception 'idempotency failed: duplicate invoice items'; end if;
end $$;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000005',false);
set role authenticated;
do $$ begin
 perform public.admin_generate_monthly_draft_invoices('2026-11');
 raise exception 'non-admin call unexpectedly succeeded';
exception when insufficient_privilege then null;
end $$;
reset role;

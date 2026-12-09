-- Verify Stage 7 hardening migration in the disposable PostgreSQL fixture.
do $$
begin
  if to_regclass('public.invoice_share_links') is null then raise exception 'invoice share registry missing'; end if;
  if not (select relrowsecurity from pg_class where oid='public.invoice_share_links'::regclass) then raise exception 'invoice share registry RLS is disabled'; end if;
  if has_table_privilege('anon','public.invoice_share_links','select') then raise exception 'anon can read invoice share registry'; end if;
  if has_table_privilege('authenticated','public.invoice_share_links','select') then raise exception 'authenticated can read invoice share registry directly'; end if;
  if not has_table_privilege('service_role','public.invoice_share_links','select') then raise exception 'service_role cannot access invoice share registry'; end if;
  if to_regprocedure('public.admin_issue_invoice_share_link(uuid,text,timestamp with time zone)') is null then raise exception 'issue share RPC missing'; end if;
  if to_regprocedure('public.admin_revoke_invoice_share_link(uuid)') is null then raise exception 'revoke share RPC missing'; end if;
  if has_function_privilege('anon','public.admin_issue_invoice_share_link(uuid,text,timestamp with time zone)','execute') then raise exception 'anon can issue invoice links'; end if;
  if not has_function_privilege('authenticated','public.admin_issue_invoice_share_link(uuid,text,timestamp with time zone)','execute') then raise exception 'authenticated cannot call guarded issue RPC'; end if;
  if has_function_privilege('anon','public.admin_revoke_invoice_share_link(uuid)','execute') then raise exception 'anon can revoke invoice links'; end if;
  if not has_function_privilege('authenticated','public.admin_revoke_invoice_share_link(uuid)','execute') then raise exception 'authenticated cannot call guarded revoke RPC'; end if;
  if to_regprocedure('public.admin_save_monthly_report(uuid,uuid,uuid,text,text,text,text,text,text)') is null then raise exception 'atomic monthly report RPC missing'; end if;
  if has_function_privilege('authenticated','public.admin_save_monthly_report(uuid,uuid,uuid,text,text,text,text,text,text)','execute') then raise exception 'authenticated can bypass server-only monthly report RPC'; end if;
  if not has_function_privilege('service_role','public.admin_save_monthly_report(uuid,uuid,uuid,text,text,text,text,text,text)','execute') then raise exception 'service_role cannot call monthly report RPC'; end if;
end $$;

-- The pre-existing published snapshot must remain intact while a new draft is saved.
insert into public.monthly_evaluation_drafts(student_id,tutor_id,period,rating,summary,strengths,next_goals)
values('10000000-0000-4000-8000-000000000005','10000000-0000-4000-8000-000000000004','2026-12','baik','Draft smoke','Konsisten','Latihan')
on conflict(student_id,period) do update set summary=excluded.summary;
do $$
begin
 if not exists(select 1 from public.monthly_evaluation_drafts where student_id='10000000-0000-4000-8000-000000000005' and period='2026-12') then raise exception 'monthly draft was not retained'; end if;
end $$;

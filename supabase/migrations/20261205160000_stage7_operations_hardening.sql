-- Stage 7: active/revocable invoice links and atomic monthly report writes.
create table if not exists public.invoice_share_links(invoice_id uuid primary key references public.invoices(id) on delete cascade,token_hash text not null check(token_hash ~ '^[0-9a-f]{64}$'),expires_at timestamptz not null,issued_at timestamptz not null default now());
alter table public.invoice_share_links enable row level security;
revoke all on public.invoice_share_links from public,anon,authenticated;
grant all on public.invoice_share_links to service_role;

create or replace function private.admin_issue_invoice_share_link_impl(p_invoice_id uuid,p_token_hash text,p_expires_at timestamptz)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_actor uuid;v_role text;v_status text;
begin
 v_actor:=auth.uid();if v_actor is null then raise exception 'Authentication required' using errcode='42501';end if;
 select role into v_role from public.profiles where id=v_actor;if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501';end if;
 if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' or p_expires_at<=pg_catalog.clock_timestamp() or p_expires_at>pg_catalog.clock_timestamp()+interval '31 days' then raise exception 'Invalid share token metadata' using errcode='22023';end if;
 perform private.admin_issue_invoice_for_sharing_impl(p_invoice_id);
 insert into public.invoice_share_links(invoice_id,token_hash,expires_at,issued_at) values(p_invoice_id,p_token_hash,p_expires_at,pg_catalog.clock_timestamp())
 on conflict(invoice_id) do update set token_hash=excluded.token_hash,expires_at=excluded.expires_at,issued_at=excluded.issued_at;
 select status into v_status from public.invoices where id=p_invoice_id;
 return pg_catalog.jsonb_build_object('invoice_id',p_invoice_id,'status',v_status,'expires_at',p_expires_at);
end;$function$;
revoke all on function private.admin_issue_invoice_share_link_impl(uuid,text,timestamptz) from public,anon;
grant execute on function private.admin_issue_invoice_share_link_impl(uuid,text,timestamptz) to authenticated;
create or replace function public.admin_issue_invoice_share_link(p_invoice_id uuid,p_token_hash text,p_expires_at timestamptz)
returns jsonb language sql security invoker set search_path='' as $function$ select private.admin_issue_invoice_share_link_impl(p_invoice_id,p_token_hash,p_expires_at); $function$;
revoke all on function public.admin_issue_invoice_share_link(uuid,text,timestamptz) from public,anon;
grant execute on function public.admin_issue_invoice_share_link(uuid,text,timestamptz) to authenticated;

create or replace function private.admin_revoke_invoice_share_link_impl(p_invoice_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_actor uuid;v_role text;v_deleted integer;
begin
 v_actor:=auth.uid();if v_actor is null then raise exception 'Authentication required' using errcode='42501';end if;
 select role into v_role from public.profiles where id=v_actor;if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501';end if;
 delete from public.invoice_share_links where invoice_id=p_invoice_id;get diagnostics v_deleted=row_count;
 return pg_catalog.jsonb_build_object('revoked',v_deleted>0);
end;$function$;
revoke all on function private.admin_revoke_invoice_share_link_impl(uuid) from public,anon;
grant execute on function private.admin_revoke_invoice_share_link_impl(uuid) to authenticated;
create or replace function public.admin_revoke_invoice_share_link(p_invoice_id uuid)
returns jsonb language sql security invoker set search_path='' as $function$ select private.admin_revoke_invoice_share_link_impl(p_invoice_id); $function$;
revoke all on function public.admin_revoke_invoice_share_link(uuid) from public,anon;
grant execute on function public.admin_revoke_invoice_share_link(uuid) to authenticated;

create or replace function private.admin_save_monthly_report_impl(p_actor_id uuid,p_student_id uuid,p_tutor_id uuid,p_period text,p_rating text,p_summary text,p_strengths text,p_next_goals text,p_action text)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_role text;v_version integer;v_start timestamptz;v_end timestamptz;
begin
 select role into v_role from public.profiles where id=p_actor_id;if v_role is distinct from 'admin' then raise exception 'Admin role required' using errcode='42501';end if;
 if p_period is null or p_period !~ '^[0-9]{4}-(0[1-9]|1[0-2])$' or p_action not in ('draft','publish') then raise exception 'Invalid monthly report input' using errcode='22023';end if;
 v_start:=pg_catalog.make_timestamptz(substring(p_period from 1 for 4)::integer,substring(p_period from 6 for 2)::integer,1,0,0,0,'Asia/Jakarta');v_end:=v_start+interval '1 month';
 if not exists(select 1 from public.stage3_test_session_reports sr join public.meetings m on m.id=sr.meeting_id where sr.student_id=p_student_id and sr.tutor_id=p_tutor_id and sr.status='submitted' and m.completion_status='selesai' and m.deleted_at is null and m.meeting_date>=v_start and m.meeting_date<v_end) then raise exception 'No submitted tutor report for this period' using errcode='55000';end if;
 if p_action='draft' then
  insert into public.monthly_evaluation_drafts(student_id,tutor_id,period,rating,summary,strengths,next_goals,version,created_at,updated_at)
  values(p_student_id,p_tutor_id,p_period,p_rating,coalesce(p_summary,''),coalesce(p_strengths,''),coalesce(p_next_goals,''),1,pg_catalog.clock_timestamp(),pg_catalog.clock_timestamp())
  on conflict(student_id,period) do update set tutor_id=excluded.tutor_id,rating=excluded.rating,summary=excluded.summary,strengths=excluded.strengths,next_goals=excluded.next_goals,version=public.monthly_evaluation_drafts.version+1,updated_at=pg_catalog.clock_timestamp()
  returning version into v_version;return pg_catalog.jsonb_build_object('status','draft','draftVersion',v_version);
 end if;
 insert into public.monthly_evaluations(student_id,tutor_id,period,rating,summary,strengths,next_goals,status,version,created_at,updated_at,published_at)
 values(p_student_id,p_tutor_id,p_period,p_rating,p_summary,p_strengths,p_next_goals,'published',1,pg_catalog.clock_timestamp(),pg_catalog.clock_timestamp(),pg_catalog.clock_timestamp())
 on conflict(student_id,period) do update set tutor_id=excluded.tutor_id,rating=excluded.rating,summary=excluded.summary,strengths=excluded.strengths,next_goals=excluded.next_goals,status='published',version=public.monthly_evaluations.version+1,updated_at=pg_catalog.clock_timestamp(),published_at=pg_catalog.clock_timestamp()
 returning version into v_version;
 delete from public.monthly_evaluation_drafts where student_id=p_student_id and period=p_period;
 return pg_catalog.jsonb_build_object('status','published','version',v_version);
end;$function$;
revoke all on function private.admin_save_monthly_report_impl(uuid,uuid,uuid,text,text,text,text,text,text) from public,anon,authenticated;
grant execute on function private.admin_save_monthly_report_impl(uuid,uuid,uuid,text,text,text,text,text,text) to service_role;
create or replace function public.admin_save_monthly_report(p_actor_id uuid,p_student_id uuid,p_tutor_id uuid,p_period text,p_rating text,p_summary text,p_strengths text,p_next_goals text,p_action text)
returns jsonb language sql security invoker set search_path='' as $function$ select private.admin_save_monthly_report_impl(p_actor_id,p_student_id,p_tutor_id,p_period,p_rating,p_summary,p_strengths,p_next_goals,p_action); $function$;
revoke all on function public.admin_save_monthly_report(uuid,uuid,uuid,text,text,text,text,text,text) from public,anon,authenticated;
grant execute on function public.admin_save_monthly_report(uuid,uuid,uuid,text,text,text,text,text,text) to service_role;
comment on table public.invoice_share_links is 'One active hashed share token per invoice. Reissue replaces previous token; Admin revocation deletes it.';

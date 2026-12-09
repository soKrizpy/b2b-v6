-- Verify Admin monthly-report writes validate against operational Tutor reports.
do $$
declare
  v_definition text;
begin
  select pg_get_functiondef(
    'private.admin_save_monthly_report_impl(uuid,uuid,uuid,text,text,text,text,text,text)'::regprocedure
  ) into v_definition;

  if position('public.session_reports' in v_definition) = 0
     or position('stage3_test_session_reports' in v_definition) > 0 then
    raise exception 'Monthly report implementation still depends on archived test reports';
  end if;
end;
$$;

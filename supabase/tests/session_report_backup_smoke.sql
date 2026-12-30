begin;

do $$
declare
  v_result jsonb;
  v_failed boolean := false;
  v_report public.session_reports%rowtype;
begin
  begin
    perform public.admin_submit_session_report_backup(
      '10000000-0000-4000-8000-000000000001',101,
      '10000000-0000-4000-8000-000000000003',
      '{"participation":5,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
      'Catatan QA'
    );
  exception when sqlstate 'P0001' then
    v_failed := sqlerrm = 'backup_not_yet_available';
  end;
  if not v_failed then raise exception 'Backup must be rejected before 10 minutes'; end if;

  update public.meetings set meeting_date = now() - interval '10 minutes' where id = 101;
  v_result := public.admin_submit_session_report_backup(
    '10000000-0000-4000-8000-000000000001',101,
    '10000000-0000-4000-8000-000000000003',
    '{"participation":5,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
    'Siswa aktif mencoba dan menyelesaikan tantangan.'
  );
  if v_result->>'status' <> 'submitted' then raise exception 'Valid backup did not submit'; end if;
  select * into v_report from public.session_reports where meeting_id=101
    and student_id='10000000-0000-4000-8000-000000000003';
  if v_report.status <> 'submitted' then raise exception 'Report status is not submitted'; end if;
  if v_report.tutor_id <> '10000000-0000-4000-8000-000000000002' then
    raise exception 'Original Tutor attribution was not preserved';
  end if;
  if v_report.tutor_note <> 'Siswa aktif mencoba dan menyelesaikan tantangan.' then
    raise exception 'Tutor note was not persisted';
  end if;
  if not exists (
    select 1 from private.session_report_backup_audit_events
    where actor_admin_id='10000000-0000-4000-8000-000000000001'
      and meeting_id=101 and student_id='10000000-0000-4000-8000-000000000003'
      and original_tutor_id='10000000-0000-4000-8000-000000000002'
      and outcome='success' and reason_code='admin_backup_submitted'
  ) then raise exception 'Admin backup audit event is missing'; end if;

  v_failed := false;
  begin
    perform public.admin_submit_session_report_backup(
      '10000000-0000-4000-8000-000000000001',101,
      '10000000-0000-4000-8000-000000000003',
      '{"participation":5,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
      'Repeat'
    );
  exception when sqlstate 'P0001' then
    v_failed := sqlerrm = 'report_already_submitted';
  end;
  if not v_failed then raise exception 'Already submitted report must be locked with 409 contract'; end if;

  v_failed := false;
  begin
    perform public.admin_submit_session_report_backup(
      '10000000-0000-4000-8000-000000000001',102,
      '10000000-0000-4000-8000-000000000003',
      '{"participation":6,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
      'Invalid rating'
    );
  exception when sqlstate 'P0001' then
    v_failed := sqlerrm = 'five_valid_ratings_required';
  end;
  if not v_failed then raise exception 'Invalid rating must be rejected'; end if;

  v_failed := false;
  begin
    perform public.admin_submit_session_report_backup(
      '10000000-0000-4000-8000-000000000001',102,
      '10000000-0000-4000-8000-000000000003',
      '{"participation":5,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
      '   '
    );
  exception when sqlstate 'P0001' then
    v_failed := sqlerrm = 'tutor_note_required';
  end;
  if not v_failed then raise exception 'Empty Tutor note must be rejected'; end if;

  v_failed := false;
  begin
    perform public.admin_submit_session_report_backup(
      '10000000-0000-4000-8000-000000000002',102,
      '10000000-0000-4000-8000-000000000003',
      '{"participation":5,"problem_solving":4,"understanding":3,"creativity":5,"independence":4}'::jsonb,
      'Wrong role'
    );
  exception when sqlstate 'P0001' then
    v_failed := sqlerrm = 'admin_required';
  end;
  if not v_failed then raise exception 'Non-Admin must be rejected'; end if;

  if not (select relrowsecurity from pg_class where oid='private.session_report_backup_audit_events'::regclass) then
    raise exception 'Backup audit table RLS must be enabled';
  end if;
  if has_table_privilege('service_role','private.session_report_backup_audit_events','select') then
    raise exception 'service_role must not have direct audit-table SELECT';
  end if;
  if not has_function_privilege('service_role','public.admin_submit_session_report_backup(uuid,integer,uuid,jsonb,text)','execute') then
    raise exception 'service_role RPC execute grant is missing';
  end if;
  if has_function_privilege('authenticated','public.admin_submit_session_report_backup(uuid,integer,uuid,jsonb,text)','execute') then
    raise exception 'authenticated must not execute Admin backup RPC';
  end if;
  if (select relrowsecurity from pg_class where oid='public.session_reports'::regclass) then
    raise exception 'Migration must not change existing session_reports RLS';
  end if;
end;
$$;

rollback;

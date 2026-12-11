-- Runs after the Tutor password migration against the disposable PostgreSQL fixture.
set role service_role;
do $tutor_test$
declare
  v_admin uuid := '00000000-0000-4000-8000-000000000001';
  v_tutor uuid := '00000000-0000-4000-8000-000000000004';
  v_non_admin uuid := '00000000-0000-4000-8000-000000000002';
  v_envelope jsonb := jsonb_build_object(
    'version',1,'algorithm','A256GCM','aadVersion',1,'keyId','ci-key',
    'wrappedDek',jsonb_build_object('nonce','AAAAAAAAAAAAAAAA','ciphertext','AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=','tag','AAAAAAAAAAAAAAAAAAAAAA=='),
    'data',jsonb_build_object('nonce','AAAAAAAAAAAAAAAA','ciphertext','AAAAAAAA','tag','AAAAAAAAAAAAAAAAAAAAAA==')
  );
  v_result boolean;
  v_returned jsonb;
  v_count integer;
begin
  v_result := public.admin_update_tutor_password_v1(v_tutor,v_admin,v_envelope);
  if v_result is distinct from true then raise exception 'Admin Tutor password update failed.'; end if;
  select envelope into v_returned from public.admin_reveal_tutor_password_v1(v_tutor,v_admin);
  if v_returned is distinct from v_envelope then raise exception 'Tutor password reveal returned a different envelope.'; end if;
  v_result := public.admin_update_tutor_password_v1(v_tutor,v_non_admin,v_envelope);
  if v_result is distinct from false then raise exception 'Non-Admin updated Tutor password.'; end if;
  v_result := public.admin_delete_tutor_password_v1(v_tutor,v_non_admin);
  if v_result is distinct from false then raise exception 'Non-Admin deleted Tutor password.'; end if;
  v_result := public.admin_delete_tutor_password_v1(v_tutor,v_admin);
  if v_result is distinct from true then raise exception 'Admin rollback delete failed.'; end if;
  select count(*) into v_count from public.admin_reveal_tutor_password_v1(v_tutor,v_admin);
  if v_count <> 0 then raise exception 'Deleted Tutor credential was still revealed.'; end if;
  if has_table_privilege('service_role','private.tutor_password_credentials','SELECT') then
    raise exception 'service_role has direct credential table SELECT privilege.';
  end if;
  if has_function_privilege('service_role','private.admin_update_tutor_password_v1(uuid,uuid,jsonb)','EXECUTE')
     or has_function_privilege('service_role','private.admin_reveal_tutor_password_v1(uuid,uuid)','EXECUTE')
     or has_function_privilege('service_role','private.admin_delete_tutor_password_v1(uuid,uuid)','EXECUTE') then
    raise exception 'service_role can execute a private Tutor password implementation directly.';
  end if;
  if has_function_privilege('anon','public.admin_update_tutor_password_v1(uuid,uuid,jsonb)','EXECUTE')
     or has_function_privilege('authenticated','public.admin_update_tutor_password_v1(uuid,uuid,jsonb)','EXECUTE')
     or not has_function_privilege('service_role','public.admin_update_tutor_password_v1(uuid,uuid,jsonb)','EXECUTE')
     or has_function_privilege('anon','public.admin_reveal_tutor_password_v1(uuid,uuid)','EXECUTE')
     or has_function_privilege('authenticated','public.admin_reveal_tutor_password_v1(uuid,uuid)','EXECUTE')
     or not has_function_privilege('service_role','public.admin_reveal_tutor_password_v1(uuid,uuid)','EXECUTE') then
    raise exception 'Tutor password RPC grants are incorrect.';
  end if;
end
$tutor_test$;
reset role;
do $audit_test$
begin
  if not exists(select 1 from private.tutor_password_audit_events where event_type='update' and outcome='success' and reason_code='encrypted_envelope_replaced') then
    raise exception 'Tutor password update audit event is missing.';
  end if;
  if not exists(select 1 from private.tutor_password_audit_events where event_type='reveal' and outcome='success' and reason_code='encrypted_envelope_returned') then
    raise exception 'Tutor password reveal audit event is missing.';
  end if;
  if not exists(select 1 from private.tutor_password_audit_events where event_type='update' and outcome='success' and reason_code='credential_rollback') then
    raise exception 'Tutor password rollback audit event is missing.';
  end if;
  if not exists(select 1 from private.tutor_password_audit_events where event_type='reveal' and outcome='failure' and reason_code='credential_missing') then
    raise exception 'Missing Tutor credential audit event is missing.';
  end if;
end
$audit_test$;

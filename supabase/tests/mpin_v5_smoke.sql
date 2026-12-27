-- Runs after the MPIN migration against an ephemeral PostgreSQL 17 database.
-- Exercise the exposed RPCs as service_role, not as the migration owner.
set role service_role;

do $mpin_test$
declare
  v_admin uuid := '00000000-0000-4000-8000-000000000001';
  v_student uuid := '00000000-0000-4000-8000-000000000002';
  v_non_admin uuid := '00000000-0000-4000-8000-000000000003';
  v_missing uuid := '00000000-0000-4000-8000-000000000099';
  v_envelope jsonb := jsonb_build_object(
    'version',1,
    'algorithm','A256GCM',
    'aadVersion',1,
    'keyId','ci-key',
    'wrappedDek',jsonb_build_object('nonce','AAAAAAAAAAAAAAAA','ciphertext','AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=','tag','AAAAAAAAAAAAAAAAAAAAAA=='),
    'data',jsonb_build_object('nonce','AAAAAAAAAAAAAAAA','ciphertext','AAAAAAAA','tag','AAAAAAAAAAAAAAAAAAAAAA==')
  );
  v_result boolean;
  v_returned jsonb;
  v_allowed boolean;
  v_count integer;
  v_page_student uuid;
  v_page_envelope jsonb;
  v_rewrap_result boolean;
  v_rewrapped_envelope jsonb := jsonb_set(v_envelope,'{keyId}','"ci-rotated-key"'::jsonb);
  v_updated_envelope jsonb := jsonb_set(v_envelope,'{keyId}','"admin-updated-key"'::jsonb);
begin
  v_result := public.admin_update_student_mpin_v5(v_student,v_admin,v_envelope);
  if v_result is distinct from true then
    raise exception 'Admin update RPC did not return true for a valid envelope.';
  end if;

  select envelope into v_returned
  from public.admin_reveal_student_mpin_v5(v_student,v_admin);
  if v_returned is distinct from v_envelope then
    raise exception 'Admin reveal RPC did not return the stored envelope.';
  end if;

  v_result := public.admin_update_student_mpin_v5(v_student,v_non_admin,v_envelope);
  if v_result is distinct from false then
    raise exception 'Admin update RPC accepted a non-Admin actor.';
  end if;

  select student_id,envelope into v_page_student,v_page_envelope
  from public.admin_list_student_mpin_envelopes_v5(null,10);
  if v_page_student is distinct from v_student or v_page_envelope is distinct from v_envelope then
    raise exception 'Encrypted-envelope list RPC returned an unexpected page.';
  end if;

  v_rewrap_result := public.admin_rewrap_student_mpin_v5(v_student,v_admin,v_envelope,v_rewrapped_envelope);
  if v_rewrap_result is distinct from true then
    raise exception 'Admin DEK rewrap RPC did not update an existing credential.';
  end if;

  v_rewrap_result := public.admin_rewrap_student_mpin_v5(v_student,v_non_admin,v_rewrapped_envelope,v_envelope);
  if v_rewrap_result is distinct from false then
    raise exception 'Admin DEK rewrap RPC accepted a non-Admin actor.';
  end if;

  v_rewrap_result := public.admin_rewrap_student_mpin_v5(v_missing,v_admin,v_envelope,v_rewrapped_envelope);
  if v_rewrap_result is distinct from false then
    raise exception 'Admin DEK rewrap RPC did not reject a missing student.';
  end if;

  v_rewrap_result := public.admin_rewrap_student_mpin_v5(v_student,v_admin,v_rewrapped_envelope,'{}'::jsonb);
  if v_rewrap_result is distinct from false then
    raise exception 'Admin DEK rewrap RPC did not reject an invalid envelope.';
  end if;

  v_result := public.admin_update_student_mpin_v5(v_student,v_admin,v_updated_envelope);
  if v_result is distinct from true then
    raise exception 'Admin update setup for the stale-envelope race test failed.';
  end if;

  v_rewrap_result := public.admin_rewrap_student_mpin_v5(v_student,v_admin,v_rewrapped_envelope,v_envelope);
  if v_rewrap_result is distinct from false then
    raise exception 'DEK rewrap overwrote a newer Admin MPIN update.';
  end if;

  select count(*) into v_count
  from public.admin_list_student_mpin_envelopes_v5(v_student,10);
  if v_count <> 0 then
    raise exception 'Encrypted-envelope list RPC did not honor keyset pagination.';
  end if;

  v_result := public.admin_update_student_mpin_v5(v_student,v_admin,'{}'::jsonb);
  if v_result is distinct from false then
    raise exception 'Admin update RPC did not reject an invalid envelope.';
  end if;

  v_result := public.admin_update_student_mpin_v5(v_missing,v_admin,v_envelope);
  if v_result is distinct from false then
    raise exception 'Admin update RPC did not reject a missing student.';
  end if;

  select count(*) into v_count
  from public.admin_reveal_student_mpin_v5('00000000-0000-4000-8000-000000000003',v_admin);
  if v_count <> 0 then
    raise exception 'Admin reveal unexpectedly returned a missing credential.';
  end if;

  for i in 1..5 loop
    select allowed into v_allowed
    from public.begin_student_mpin_login_v5('081234567890');
    if v_allowed is distinct from true then
      raise exception 'Login attempt % was not reserved as expected.',i;
    end if;
    perform public.finish_student_mpin_login_v5('081234567890',false);
  end loop;

  select count(*) into v_count
  from public.begin_student_mpin_login_v5('081234567890');
  if v_count <> 0 then
    raise exception 'Sixth login attempt was not blocked.';
  end if;

  if has_table_privilege('service_role','private.student_mpin_credentials','SELECT') then
    raise exception 'service_role has direct credential table SELECT privilege.';
  end if;

  if has_function_privilege('service_role','private.admin_update_student_mpin_v5(uuid,uuid,jsonb)','EXECUTE')
     or has_function_privilege('service_role','private.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)','EXECUTE')
     or has_function_privilege('service_role','private.admin_list_student_mpin_envelopes_v5(uuid,integer)','EXECUTE') then
    raise exception 'service_role can execute a private implementation directly.';
  end if;

  if has_function_privilege('anon','public.begin_student_mpin_login_v5(text)','EXECUTE')
     or has_function_privilege('authenticated','public.begin_student_mpin_login_v5(text)','EXECUTE')
     or not has_function_privilege('service_role','public.begin_student_mpin_login_v5(text)','EXECUTE')
     or has_function_privilege('anon','public.admin_list_student_mpin_envelopes_v5(uuid,integer)','EXECUTE')
     or has_function_privilege('authenticated','public.admin_list_student_mpin_envelopes_v5(uuid,integer)','EXECUTE')
     or not has_function_privilege('service_role','public.admin_list_student_mpin_envelopes_v5(uuid,integer)','EXECUTE')
     or has_function_privilege('anon','public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)','EXECUTE')
     or has_function_privilege('authenticated','public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)','EXECUTE')
     or not has_function_privilege('service_role','public.admin_rewrap_student_mpin_v5(uuid,uuid,jsonb,jsonb)','EXECUTE') then
    raise exception 'Public RPC execute grants are incorrect.';
  end if;
end
$mpin_test$;

reset role;

do $legacy_hash_test$
begin
  if (select mpin from public.students where id='00000000-0000-4000-8000-000000000002') is not null then
    raise exception 'Legacy bcrypt MPIN was not cleared after encrypted enrollment.';
  end if;
end
$legacy_hash_test$;

do $audit_test$
declare
  v_attempts integer;
begin
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='update' and outcome='success' and reason_code='encrypted_envelope_replaced'
  ) then
    raise exception 'Successful Admin update audit event is missing.';
  end if;
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='update' and outcome='failure' and reason_code='invalid_envelope'
  ) then
    raise exception 'Invalid-envelope audit failure is missing.';
  end if;
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='reveal' and outcome='failure' and reason_code='credential_missing'
  ) then
    raise exception 'Missing-credential reveal audit failure is missing.';
  end if;
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='rewrap' and outcome='success' and reason_code='dek_rewrapped'
  ) then
    raise exception 'Successful DEK rewrap audit event is missing.';
  end if;
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='rewrap' and outcome='failure' and reason_code='invalid_envelope'
  ) then
    raise exception 'Invalid DEK rewrap audit failure is missing.';
  end if;
  if not exists (
    select 1 from private.student_mpin_audit_events
    where event_type='rewrap' and outcome='failure' and reason_code='envelope_changed'
  ) then
    raise exception 'Stale-envelope rewrap failure audit event is missing.';
  end if;

  select attempts into v_attempts
  from private.student_login_attempts
  where identifier_hash=repeat('a',64);
  if v_attempts <> 2 then
    raise exception 'Legacy login attempt row was changed by v5.';
  end if;

  if has_table_privilege('anon','private.student_mpin_credentials','SELECT')
     or has_table_privilege('authenticated','private.student_mpin_credentials','SELECT')
     or has_table_privilege('service_role','private.student_mpin_credentials','SELECT') then
    raise exception 'An API role has direct credential table SELECT privilege.';
  end if;
end
$audit_test$;

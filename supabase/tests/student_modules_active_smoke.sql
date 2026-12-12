-- Verify atomic module switching, pause behavior, per-student isolation, and DB enforcement.
insert into public.students(id) values
  ('10000000-0000-4000-8000-000000000001'),
  ('10000000-0000-4000-8000-000000000002')
on conflict do nothing;

insert into public.modules(id, is_active) values
  (11, true), (12, true), (13, true), (99, false)
on conflict (id) do update set is_active = excluded.is_active;

insert into public.student_modules(student_id, module_id, status) values
  ('10000000-0000-4000-8000-000000000001', 11, 'active'),
  ('10000000-0000-4000-8000-000000000001', 12, 'paused'),
  ('10000000-0000-4000-8000-000000000002', 11, 'active')
on conflict (student_id, module_id) do update set status = excluded.status;

set role service_role;
select public.set_student_module_status('10000000-0000-4000-8000-000000000001', 12, 'active');
reset role;

do $$
begin
  if (select count(*) from public.student_modules
      where student_id = '10000000-0000-4000-8000-000000000001' and status = 'active') <> 1
     or not exists (select 1 from public.student_modules
                    where student_id = '10000000-0000-4000-8000-000000000001'
                      and module_id = 12 and status = 'active')
     or not exists (select 1 from public.student_modules
                    where student_id = '10000000-0000-4000-8000-000000000001'
                      and module_id = 11 and status = 'paused') then
    raise exception 'Activating a module did not atomically pause the previous module';
  end if;

  if (select count(*) from public.student_modules
      where student_id = '10000000-0000-4000-8000-000000000002' and status = 'active') <> 1 then
    raise exception 'Switching one student changed another student assignment';
  end if;

  begin
    update public.student_modules
    set status = 'active'
    where student_id = '10000000-0000-4000-8000-000000000001'
      and module_id = 11;
    raise exception 'Partial unique index allowed two active modules';
  exception when unique_violation then
    null;
  end;

  if (select status from public.student_modules
      where student_id = '10000000-0000-4000-8000-000000000001' and module_id = 11) <> 'paused' then
    raise exception 'Failed direct activation was not rolled back';
  end if;
end;
$$;

set role service_role;
select public.set_student_module_status('10000000-0000-4000-8000-000000000001', null, 'paused');
select public.set_student_module_status('10000000-0000-4000-8000-000000000001', 13, 'active');
reset role;

do $$
begin
  if exists (select 1 from public.student_modules
             where student_id = '10000000-0000-4000-8000-000000000001'
               and status = 'active' and module_id <> 13) then
    raise exception 'Pause-all did not clear the active module before the next activation';
  end if;
  if (select count(*) from public.student_modules
      where student_id = '10000000-0000-4000-8000-000000000001' and status = 'active') <> 1 then
    raise exception 'Student must have exactly one active module after activation';
  end if;
  if has_function_privilege('anon', 'public.set_student_module_status(uuid,bigint,text)', 'EXECUTE')
     or has_function_privilege('authenticated', 'public.set_student_module_status(uuid,bigint,text)', 'EXECUTE')
     or not has_function_privilege('service_role', 'public.set_student_module_status(uuid,bigint,text)', 'EXECUTE') then
    raise exception 'Student module RPC grants are not restricted to service_role';
  end if;

  begin
    perform public.set_student_module_status('10000000-0000-4000-8000-000000000001', 99, 'active');
    raise exception 'Inactive module was unexpectedly activated';
  exception when foreign_key_violation then
    null;
  end;
end;
$$;

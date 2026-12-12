-- Enforce at most one active module per student and switch assignments atomically.
-- Existing production rows were reconciled before this migration; fail closed if duplicates reappear.

do $$
begin
  if exists (
    select 1
    from public.student_modules
    where status = 'active'
    group by student_id
    having count(*) > 1
  ) then
    raise exception 'Cannot enforce one active module: duplicate active student_modules rows exist';
  end if;
end;
$$;

create unique index if not exists student_modules_one_active_per_student_idx
  on public.student_modules (student_id)
  where status = 'active';

create or replace function public.set_student_module_status(
  p_student_id uuid,
  p_module_id bigint,
  p_status text
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_rows integer;
begin
  if p_student_id is null
     or p_status is null
     or p_status not in ('active', 'paused')
     or (p_status = 'active' and (p_module_id is null or p_module_id <= 0))
     or (p_module_id is not null and p_module_id <= 0) then
    raise exception 'Invalid student module assignment' using errcode = '22023';
  end if;

  -- Serialize every assignment change for this student. The partial unique index
  -- remains the final guard for writes that do not use this RPC.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('bits2bytes:student-module:' || p_student_id::text, 0)
  );

  if p_status = 'active' then
    if not exists (
      select 1
      from public.modules
      where id = p_module_id
        and is_active is true
    ) then
      raise exception 'Module is not available for enrollment' using errcode = '23503';
    end if;

    update public.student_modules
    set status = 'paused'
    where student_id = p_student_id
      and status = 'active'
      and module_id <> p_module_id;

    insert into public.student_modules (student_id, module_id, status)
    values (p_student_id, p_module_id, 'active')
    on conflict (student_id, module_id)
    do update set status = 'active';

    return true;
  end if;

  if p_module_id is null then
    update public.student_modules
    set status = 'paused'
    where student_id = p_student_id;
    return true;
  end if;

  update public.student_modules
  set status = 'paused'
  where student_id = p_student_id
    and module_id = p_module_id;

  get diagnostics v_rows = row_count;
  return v_rows > 0;
end;
$$;

revoke all on function public.set_student_module_status(uuid, bigint, text) from public, anon, authenticated;
grant execute on function public.set_student_module_status(uuid, bigint, text) to service_role;

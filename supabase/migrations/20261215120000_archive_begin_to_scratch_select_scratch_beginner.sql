-- Archive the duplicate Begin to Scratch curriculum and select Scratch Beginner.
-- Preserve all historical topic, lesson, meeting, report, progress, quiz and certificate rows.
do $$
declare
  v_old_module bigint;
  v_new_module bigint;
  v_assessment integer;
  v_topic_count integer;
begin
  select id into v_old_module from public.modules
    where id = 11 and title = 'Begin to Scratch' for update;
  select id into v_new_module from public.modules
    where id = 29 and title = 'Scratch Beginner — 16 Topik' for update;

  if v_old_module is null or v_new_module is null then
    raise exception 'Expected Scratch modules 11 and 29 were not found; no archive changes applied';
  end if;

  select count(*) into v_topic_count from public.topics
    where module_id = v_new_module and status = 'published' and published_at is not null;
  if v_topic_count <> 16 then
    raise exception 'Scratch Beginner must have exactly 16 published topics; found %', v_topic_count;
  end if;

  -- Carry currently active students to the selected module. Existing assignments
  -- are upgraded to active only when their archived module-11 assignment was active.
  insert into public.student_modules(student_id, module_id, status)
  select student_id, v_new_module, 'active'
  from public.student_modules
  where module_id = v_old_module and status = 'active'
  on conflict (student_id, module_id) do update
    set status = 'active';

  -- Retain old enrollment rows as historical records, but mark them paused.
  update public.student_modules
    set status = 'paused'
    where module_id = v_old_module and status = 'active';

  -- Keep the existing assessment/questions/attempt references intact while
  -- moving the assessment's owning module to the selected Scratch curriculum.
  select id into v_assessment from public.module_assessments
    where id = 2 and module_id = v_old_module for update;
  if v_assessment is not null then
    if exists (select 1 from public.module_assessments where module_id = v_new_module and id <> v_assessment) then
      raise exception 'Scratch Beginner already has a different module assessment; manual reconciliation required';
    end if;
    update public.module_assessments
      set module_id = v_new_module, title = 'Ujian Modul Scratch Beginner'
      where id = v_assessment;
  else
    raise exception 'Expected Final Boss assessment 2 on Begin to Scratch was not found';
  end if;

  update public.modules set is_active = false where id = v_old_module;
  update public.modules set is_active = true where id = v_new_module;
end $$;

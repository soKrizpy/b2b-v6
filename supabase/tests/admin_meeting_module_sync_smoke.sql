-- Verify meetings always derive the module from a valid selected topic.
insert into public.modules(id,title,is_active) values
  (901,'Module Sync Active',true),
  (902,'Module Sync Inactive',false),
  (903,'Module Sync Other',true)
on conflict (id) do update set is_active=excluded.is_active;

insert into public.topics(id,module_id,status,published_at) values
  (901,901,'published',now()),
  (902,902,'published',now()),
  (903,903,'published',now())
on conflict (id) do update set module_id=excluded.module_id,status=excluded.status,published_at=excluded.published_at;

do $$
declare
  v_meeting_id integer;
  v_module_id bigint;
  v_rejected boolean := false;
  v_series_id uuid := gen_random_uuid();
  v_first_meeting integer;
  v_second_meeting integer;
begin
  insert into public.meetings(title,meeting_date,teacher_id,topic_id)
  values('Module sync create',now()+interval '1 day','00000000-0000-4000-8000-000000000001',901)
  returning id into v_meeting_id;

  select module_id into v_module_id from public.meetings where id=v_meeting_id;
  if v_module_id is distinct from 901 then
    raise exception 'Meeting module_id was not derived on insert';
  end if;

  update public.meetings set topic_id=901,module_id=null where id=v_meeting_id;
  select module_id into v_module_id from public.meetings where id=v_meeting_id;
  if v_module_id is distinct from 901 then
    raise exception 'Meeting module_id was not restored on update';
  end if;

  begin
    update public.meetings set topic_id=902 where id=v_meeting_id;
  exception when sqlstate '22023' then
    v_rejected := true;
  end;
  if not v_rejected then
    raise exception 'Inactive module topic should be rejected';
  end if;

  insert into public.meetings(title,meeting_date,teacher_id,topic_id,series_id)
  values('Module sync series first',now()+interval '2 days','00000000-0000-4000-8000-000000000001',901,v_series_id)
  returning id into v_first_meeting;
  insert into public.meetings(title,meeting_date,teacher_id,topic_id,series_id)
  values('Module sync series second',now()+interval '9 days','00000000-0000-4000-8000-000000000001',901,v_series_id)
  returning id into v_second_meeting;

  v_rejected := false;
  begin
    update public.meetings set topic_id=903 where id=v_second_meeting;
  exception when check_violation then
    v_rejected := true;
  end;
  if not v_rejected then
    raise exception 'A topic update must not split modules within a weekly series';
  end if;
end;
$$;

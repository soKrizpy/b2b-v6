-- Source references are required so release events can be safely upserted idempotently.
drop index if exists public.stage3_test_topic_release_events_source_uq;
alter table public.stage3_test_topic_release_events
  alter column source_ref set not null;
alter table public.stage3_test_topic_release_events
  add constraint stage3_test_topic_release_events_source_key
  unique (student_id, topic_id, release_source, source_ref);

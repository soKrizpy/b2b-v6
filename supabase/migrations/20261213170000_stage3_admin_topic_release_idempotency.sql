-- Give Admin topic releases a stable idempotency key in the isolated Stage 3 test table.
-- Operational table already has the equivalent four-column unique constraint.
create unique index if not exists stage3_test_topic_release_events_source_unique
  on public.stage3_test_topic_release_events(student_id, topic_id, release_source, source_ref);

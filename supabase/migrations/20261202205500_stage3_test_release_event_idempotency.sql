-- Keep one durable release event per student/topic/source reference.
create unique index if not exists stage3_test_topic_release_events_source_uq
on public.stage3_test_topic_release_events(student_id, topic_id, release_source, source_ref)
where source_ref is not null;

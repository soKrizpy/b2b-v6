# Stage 3 — Migration Source Reconciliation (2026-12-02)

## Purpose and safety

This is a read-only provenance audit of the migration ledger for Supabase project `enfqoofluceqrlcjemfu`. It exists to prevent the Lesson Engine from adding new SQL against an unreproducible or guessed baseline.

- No DDL/DML, grants, RLS, functions, data, or migration-history rows were changed.
- No migration was applied to Supabase.
- No Vercel setting or deployment was changed.
- Repository changes are documentation-only on `bits2bytes-v5/preview`; no historical SQL file has been copied into the v5 migration directory.

## Verified repository refs

| Repository | Ref | Observed HEAD |
|---|---|---|
| `soKrizpy/bits2bytes-v5` | `preview` | `ed22fc25022795515a9c2a77743c6ca621bc6d50` |
| `soKrizpy/b2b-v3` | `preview` | `ac607cc04a6633a90de45a4e9f6bac11ab8c9fff` |
| `soKrizpy/b2b-v2` | `main` | `efd6f9b64ff0ea63053ef571bf345dc52cf35990` |
| `soKrizpy/b2b-v2` | `release/preview-audit-20261026` | `2d0b8745559707c1bbea837511877507168c6fc3` |
| `soKrizpy/my-lms` | `main` | `a0a5a16e1ae57664f6ce0bafeee061be57fcee7e` |

## Ledger result

A direct read-only query of `supabase_migrations.schema_migrations` returned **71 applied migration records** (not 69 as previously documented). The 69-count in `docs/LEGACY_AUDIT_2026-12-01.md` remains a valid point-in-time observation from its audit date; the Dec 2 follow-up now sees 71 after the two v5 MPIN migrations.

Across the five inspected repository refs, **68 of 71** live migration records have a candidate source file whose filename suffix matches the live migration name. **3 records have no matching source file in the inspected refs.** A filename/name match establishes provenance candidate only; it does not prove byte-for-byte equivalence with the SQL that was applied to the live database.

### Per-migration mapping

| Live version | Live migration name | Source status | Candidate source |
|---|---|---|---|
| `20250601` | `001_phase_a_authoring_foundation` | Candidate found; filename match, live columns/constraint/policy effects observed | `soKrizpy/my-lms@main:supabase/migrations/20250601_001_phase_a_authoring_foundation.sql` (blob `8db78835ab7ceaf004d449273a45c9998798c7fa`) |
| `20250602` | `001_topic_progress_columns` | Candidate found; columns and unique constraint observed | `soKrizpy/my-lms@main:supabase/migrations/20250602_001_topic_progress_columns.sql` (blob `b2a22fda76cc0b4100236e01737565ee7801f85c`) |
| `20250603` | `001_parent_links` | Candidate found; table, columns and token constraint observed | `soKrizpy/my-lms@main:supabase/migrations/20250603_001_parent_links.sql` (blob `7a66b259552c240cfe0e5d3bb8c8d51ad0bf2dc0`) |
| `20250604` | `001_add_student_modules_status` | Candidate found; status column/constraint and RPC exist; source includes UPDATE backfill | `soKrizpy/my-lms@main:supabase/migrations/20250604_001_add_student_modules_status.sql` (blob `9cb1b678d582a3dd97a3390d44f24140e2bd3624`) |
| `20250605` | `001_engine_progress` | Candidate found; live table has materially evolved from this source | `soKrizpy/my-lms@main:supabase/migrations/20250605_001_engine_progress.sql` (blob `0e3d8966ff55445ee68ed9bcd8f047f3f8ecb3a1`) |
| `20250606` | `001_student_avatars_and_titles` | Candidate found; both columns/defaults observed | `soKrizpy/my-lms@main:supabase/migrations/20250606_001_student_avatars_and_titles.sql` (blob `5c016c4863d06a2d5bc5a62ef12a06bcbefae629`) |
| `20250607` | `001_module_assessments` | Candidate found; tables/constraints observed; source header says PENDING | `soKrizpy/my-lms@main:supabase/migrations/20250607_001_module_assessments.sql` (blob `22dac4c321f89afa2291f584d07763d25b4a9d9c`) |
| `20250610` | `001_student_badges` | Candidate found; table and unique constraint observed; source header says PENDING | `soKrizpy/my-lms@main:supabase/migrations/20250610_001_student_badges.sql` (blob `6cb1868598e39d7baf0f81d76e139fccf9a79fc2`) |
| `20260923` | `001_quiz_engine_source` | Candidate found; source columns/check constraints observed; source header says PENDING and includes UPDATE backfill | `soKrizpy/my-lms@main:supabase/migrations/20260923_001_quiz_engine_source.sql` (blob `192ba5800ce884d9e942095d3ffb7ca1ace02c62`) |
| `20261025110018` | `0018_meeting_module_association` | Candidate found | `soKrizpy/b2b-v2@main:supabase/migrations/0018_meeting_module_association.sql` (blob `8fbb0d3ad6d08b08b6b027cd2aab688cda69a73b`) |
| `20261025112555` | `0019_allow_legacy_series_module_assignment` | Candidate found (manual version mapping; semantic comparison only) | `soKrizpy/b2b-v2@release/preview-audit-20261026:supabase/migrations/0019_allow_legacy_series_module_assignment.sql` (blob `5234bf81bbf98def2ffcb28b3fcec0d3116f52a4`) |
| `20261030095522` | `add_meeting_topic_association` | MISSING | — |
| `20261107091536` | `admin_assessment_overrides` | Candidate found | `soKrizpy/b2b-v2@main:supabase/migrations/0011_admin_assessment_overrides.sql` (blob `4e8e8190335c3af2538923491da19d6706a92339`) |
| `20261107114124` | `certificate_verification_tokens` | Candidate found | `soKrizpy/b2b-v2@main:supabase/migrations/20261107120000_certificate_verification_tokens.sql` (blob `ef7490584fa1ee9084c1d956a2e8bce7d10642e0`) |
| `20261107152916` | `certificate_learning_record` | Candidate found | `soKrizpy/b2b-v2@main:supabase/migrations/20261107223000_certificate_learning_record.sql` (blob `f7853be274d03906204a2b879e81f557a99f79fa`) |
| `20261122084756` | `student_mpin_auth` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122084756_student_mpin_auth.sql` (blob `26952c7f08575467782b396b0cebf724573b1e40`) |
| `20261122084901` | `fix_student_phone_normalization` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122084901_fix_student_phone_normalization.sql` (blob `f2155ad1bdfff7084ff75230d70f6d24256ef5d5`) |
| `20261122091741` | `expose_student_mpin_rpc_wrapper` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122091741_expose_student_mpin_rpc_wrapper.sql` (blob `f3b84071ed6a0577b9dbd1b536ed84dba5b51a1e`) |
| `20261122092645` | `normalize_indonesian_whatsapp_prefix` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122092645_normalize_indonesian_whatsapp_prefix.sql` (blob `1b162281ee5e2603d2488066281613a2edcfae4c`) |
| `20261122101248` | `harden_meeting_and_learning_path_access` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122101248_harden_meeting_and_learning_path_access.sql` (blob `faf02878fa53b756df62642ffa21e987fcb781af`) |
| `20261122101437` | `tighten_student_module_and_maintenance_access` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122101437_tighten_student_module_and_maintenance_access.sql` (blob `e1ab1adfee02f8d3662e32f524c1c923be63355d`) |
| `20261122102434` | `harden_remaining_student_and_catalog_access` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122102434_harden_remaining_student_and_catalog_access.sql` (blob `5449529e71f46fe21e37a2856446d1584255615f`) |
| `20261122104228` | `close_legacy_public_table_access` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122104228_close_legacy_public_table_access.sql` (blob `89f198ff1602b929823c2ba237bb007e62755743`) |
| `20261122104836` | `harden_postgres_default_privileges` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122104836_harden_postgres_default_privileges.sql` (blob `b12f6ef55c4bb70627ddafc4832a110fee73166d`) |
| `20261122104947` | `count_only_failed_student_mpin_attempts` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122104947_count_only_failed_student_mpin_attempts.sql` (blob `d50d45b8a3f6dbb7593da165f282c5ec17d35dcf`) |
| `20261122110003` | `allow_authenticated_curriculum_read` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122110003_allow_authenticated_curriculum_read.sql` (blob `9c3feacc868575018dce3ca6b62d57385f35d5b5`) |
| `20261122114455` | `add_student_lesson_progress_rpc` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261122114455_add_student_lesson_progress_rpc.sql` (blob `15fdaafac99eeaf3d27e48652faac3fcb3fdce70`) |
| `20261123120947` | `stage3_domain_records` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123120947_stage3_domain_records.sql` (blob `a583951171d9b12d13229dcd5dd951a7d28654f1`) |
| `20261123121050` | `harden_challenge_submission_column_grants` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121050_harden_challenge_submission_column_grants.sql` (blob `72bd7e67cf534f8caee84c8a1dc32ea187125db7`) |
| `20261123121132` | `validate_tutor_assignment_targets` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121132_validate_tutor_assignment_targets.sql` (blob `17d6381a615da831b227ae95490340695909e2fc`) |
| `20261123121251` | `add_atomic_invoice_workflows` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121251_add_atomic_invoice_workflows.sql` (blob `ded88c7e0d22dcda084fe5b2cffb4b72ff1ab79b`) |
| `20261123121419` | `audit_assignment_actor` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121419_audit_assignment_actor.sql` (blob `6bada89a20d39a4bcc5f07db1066cb877d1ba6b6`) |
| `20261123121519` | `enforce_invoice_period_and_totals` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121519_enforce_invoice_period_and_totals.sql` (blob `0db807e11163e56739b3e48d4e0f6b83bdd62193`) |
| `20261123121539` | `add_tutor_student_directory_rpc` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121539_add_tutor_student_directory_rpc.sql` (blob `95004c6be09450ba25766fe00be3acf6bc96b281`) |
| `20261123121944` | `set_student_mpin_admin_rpc` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121944_set_student_mpin_admin_rpc.sql` (blob `f10bbb45e5a4d40c3016cba711bde4a681b16a09`) |
| `20261123121955` | `expose_service_only_student_mpin_wrapper` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123121955_expose_service_only_student_mpin_wrapper.sql` (blob `bfd5625f3b6b029bd2df47b2c7f36d6f0085bdc2`) |
| `20261123122439` | `secure_student_challenge_submission_workflow` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123122439_secure_student_challenge_submission_workflow.sql` (blob `355bab4c32982e05a5d9dcad82a646e8fa15e692`) |
| `20261123122844` | `harden_tutor_attendance_records` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123122844_harden_tutor_attendance_records.sql` (blob `0645732796863e2790529adcd3ea88946dfdd3b1`) |
| `20261123122956` | `require_billable_sessions_before_invoice_issue` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123122956_require_billable_sessions_before_invoice_issue.sql` (blob `b647338dedc598c1ec475937279db7b979dcbc48`) |
| `20261123123115` | `support_audited_invoice_total_override` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123115_support_audited_invoice_total_override.sql` (blob `338bd8b5bb9313b805010514f87c187621d3f1d5`) |
| `20261123123436` | `complete_meeting_lifecycle_contract` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123436_complete_meeting_lifecycle_contract.sql` (blob `71396ad84b12a3b0ab1b0b1e71de76b2df342357`) |
| `20261123123630` | `require_replacement_for_archived_sessions` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123630_require_replacement_for_archived_sessions.sql` (blob `e82c76c824d435c8091045ecb880b3a13f6ca242`) |
| `20261123123648` | `bill_only_completed_attended_sessions` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123648_bill_only_completed_attended_sessions.sql` (blob `a1adb83c7cd5056035073d852a87028a986d7c1f`) |
| `20261123123821` | `prevent_hard_delete_and_require_cancel_reason` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123821_prevent_hard_delete_and_require_cancel_reason.sql` (blob `ec432a40a4737b48c2310e53857fc30f0139c521`) |
| `20261123123928` | `preserve_assignment_creator_audit` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123123928_preserve_assignment_creator_audit.sql` (blob `997d263f8edc78312ffe66c7cd6554f07fa5ea01`) |
| `20261123124048` | `optimize_production_rls_and_fk_indexes` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123124048_optimize_production_rls_and_fk_indexes.sql` (blob `922c8f26d50b46dab3f0d079263ce0306d520973`) |
| `20261123124118` | `move_progress_definer_to_private_schema` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123124118_move_progress_definer_to_private_schema.sql` (blob `27a0990b70d8b8499666cf623e65d22469cb5d02`) |
| `20261123124613` | `enforce_student_and_tutor_schedule_conflicts` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123124613_enforce_student_and_tutor_schedule_conflicts.sql` (blob `8be46babc192bbf97d6c6434ac59aeb651fa2339`) |
| `20261123125924` | `backfill_current_tutor_student_assignments` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123125924_backfill_current_tutor_student_assignments.sql` (blob `ea214e96ec196cdba1df050820587f01a7f4208a`) |
| `20261123130132` | `serialize_and_validate_schedule_creation` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123130132_serialize_and_validate_schedule_creation.sql` (blob `5c419924e2aa00ae5282b9694e0ec8ea69a46744`) |
| `20261123130152` | `protect_attendance_audit_fields` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123130152_protect_attendance_audit_fields.sql` (blob `9fc9d7757fa384ea71e1aabe0aaf808e8e46c463`) |
| `20261123130322` | `backfill_verified_legacy_invoice_items` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123130322_backfill_verified_legacy_invoice_items.sql` (blob `6b6f9cf68652eee282987456e53fe541f1eafb7f`) |
| `20261123130535` | `restrict_invoice_writes_to_admin_rpcs` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123130535_restrict_invoice_writes_to_admin_rpcs.sql` (blob `189273f010b3fa1c09f92f0cc7e51693993a1140`) |
| `20261123130639` | `stamp_learning_record_audits_and_versions` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123130639_stamp_learning_record_audits_and_versions.sql` (blob `4a75bf64484379a7c97efd0a5a52b6575b0ee96b`) |
| `20261123131241` | `finalize_stage3_production_write_guards` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123131241_finalize_stage3_production_write_guards.sql` (blob `61c969705a645e2e87cc8951e94c486e1a408bd8`) |
| `20261123131846` | `move_invoice_definers_to_private_schema` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123131846_move_invoice_definers_to_private_schema.sql` (blob `5c43556ad4aab4e3abb2b7c86f2cdfa36c415171`) |
| `20261123143650` | `serialize_admin_deactivation` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123143650_serialize_admin_deactivation.sql` (blob `f9709ba4c64dc670c9c475dba0d7454c76d5817f`) |
| `20261123154109` | `include_late_attendance_in_invoice_billing` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123154109_include_late_attendance_in_invoice_billing.sql` (blob `41de34e5a47a32d350a5da5ebdf50b551d221c01`) |
| `20261123154517` | `enforce_attendance_before_meeting_completion` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123154517_enforce_attendance_before_meeting_completion.sql` (blob `3ef357b14b7c0a82053026f8b620e64b77874837`) |
| `20261123154840` | `restrict_direct_meeting_writes` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123154840_restrict_direct_meeting_writes.sql` (blob `63541e71770f4e6299cba609b37de586ceec9314`) |
| `20261123155212` | `serialize_student_challenge_submissions` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123155212_serialize_student_challenge_submissions.sql` (blob `9db8ee3b6b0da8a0906dac6844cf01cf0b931623`) |
| `20261123155354` | `lock_attendance_after_session_finalization` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123155354_lock_attendance_after_session_finalization.sql` (blob `c0d4a560d2ef0818c026a2e42c6ca2514ef33914`) |
| `20261123155725` | `move_schedule_definers_to_private_schema` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261123155725_move_schedule_definers_to_private_schema.sql` (blob `98e1c34f2243ab8ca9101e01614bca9e0c7cf442`) |
| `20261124115245` | `add_topic_quiz_attempt_snapshots` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261124170000_add_topic_quiz_attempt_snapshots.sql` (blob `c027b78faa5e3da28bac6a57b8842e7c71dd4cb6`) |
| `20261124115802` | `isolate_private_topic_quiz_snapshots` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261124180000_isolate_private_topic_quiz_snapshots.sql` (blob `d9e6e733e684822de5d74594d0bd3c23f16f962c`) |
| `20261125155312` | `stage3_16_topic_schedule_progression` | Candidate found | `soKrizpy/b2b-v3@preview:supabase/migrations/20261125123825_stage3_16_topic_schedule_progression.sql` (blob `8da85439a998d464cc4aa70173562c8e7b8c735b`) |
| `20261127083530` | `fix_report_only_save_without_attendance_mutation` | MISSING | — |
| `20261127151757` | `align_announcement_schema_with_ui` | MISSING | — |
| `20261128080127` | `fix_save_meeting_report_attendance_audit` | Candidate found | `soKrizpy/b2b-v2@main:supabase/migrations/20261128073000_fix_save_meeting_report_attendance_audit.sql` (blob `ab710d402df16df836d952046116025dbf6fe2d4`) |
| `20261201154316` | `student_mpin_v5_envelope_and_audit` | Candidate found (manual filename mapping) | `soKrizpy/bits2bytes-v5@preview:supabase/migrations/20261201130000_student_mpin_v5.sql` (blob `dfb783de872eead719b6a836197c4f6615833688`) |
| `20261201165835` | `student_mpin_v5_rewrap` | Candidate found | `soKrizpy/bits2bytes-v5@preview:supabase/migrations/20261201170000_student_mpin_v5_rewrap.sql` (blob `350648b1e6045c2ff233f84ddf712bec02d54f39`) |

## Important interpretation

1. The `b2b-v3/preview` repository contains 51 migration files and `b2b-v2/main` contains 23; some names overlap across the live history. These files are historical references, not automatically safe to copy or replay.
2. The two v5 MPIN migration files in `bits2bytes-v5/preview` correspond to the final two live migration records; the first requires an explicit filename-to-ledger-name mapping, while the second suffix-matches.
3. Several source files use timestamps different from the live ledger version while their migration names match. Keep the live version as the canonical identity; do not rename/replay until exact source content and ordering have been reviewed.
4. Three migration sources remain missing: `20261030095522_add_meeting_topic_association`, `20261127083530_fix_report_only_save_without_attendance_mutation`, and `20261127151757_align_announcement_schema_with_ui`. The legacy series assignment migration was found on the b2b-v2 release/preview-audit-20261026 branch; its SQL semantics were compared with the current live trigger function and match, but the historical version number and byte-for-byte applied content are not proven.
5. `b2b-v3/preview/stage3-migration-ready.sql` is a consolidated Stage 3 SQL artifact, not a replacement for the full 71-entry migration history. It contains behavior that currently conflicts with the newly approved Stage 3 contract (including Quiz gating in the `check` stage and allowing `submission` to be skipped). Do not replay it as-is.
6. Do not import the `b2b-v2` numbered migration sequence as a baseline: its names/versions do not align with the live ledger and it includes additional files not present in the ledger.

## Exit criteria before Stage 3 schema implementation

- [ ] Resolve the 3 remaining source gaps (see the MISSING rows above), or create and review an authoritative schema-only snapshot from the live catalog. Do not reconstruct missing historical SQL by guessing.
- [ ] Verify each recovered source against the live ledger name/version and review data-changing statements separately.
- [ ] Produce a clean schema-only baseline (no production rows, no credentials, no secrets) that recreates the required pre-Lesson-Engine objects.
- [ ] Run all historical baseline migrations and new additive Stage 3 migrations on a disposable PostgreSQL 17 database.
- [ ] Add regression tests for stage semantics, required project evidence, submitted-report Quiz gate, server-derived score, two-attempt cap/concurrency, answer-key isolation, best-score aggregation, and durable historical review access.
- [ ] Only after successful disposable-database tests, propose the next additive migration for owner review. No live apply is included.

## Current conclusion

The migration-history investigation is now materially improved: the live ledger count is corrected to 71, and candidate source provenance is mapped for 68 of 71 records (95.8%); three original SQL sources remain missing. However, a fully reproducible baseline is **not yet established**. This blocks live schema work and prevents claiming the Lesson Engine implementation is complete.


## Additional source recovery and live catalog cross-check (2026-12-02)

Nine previously missing historical files were located in `soKrizpy/my-lms@main/supabase/migrations`. A read-only catalog query confirmed expected table/column/constraint effects for topic authoring, topic progress, parent links, student module status, student avatars/titles, module assessments, student badges, and quiz source columns. This establishes candidate provenance, not byte-for-byte proof of the SQL applied to Supabase.

Important divergences discovered during cross-check:
- `engine_progress` differs materially from the candidate migration: live schema has a composite primary key and evolved progress columns; the source's `id/state_json` shape is not the current live shape.
- `activate_learning_path` exists but is currently SECURITY INVOKER, whereas the candidate historical file defines SECURITY DEFINER. This is a security-significant difference requiring later migration/history explanation.
- The source headers for module assessments, student badges, and quiz engine source say `PENDING`, even though matching version/name records are present in the live migration ledger and expected objects/columns are visible. Preserve this contradiction in provenance notes; do not infer the applied bytes from the comment.
- Candidate SQL includes data-changing statements (student-module status backfill and quiz source backfills) and policy changes; these require explicit review before replay in any clean-room baseline.

No historical migration file was copied into the v5 migration directory and no SQL was executed beyond read-only catalog inspection.


## Remaining three source gaps — live effects cross-check (2026-12-02)

The original SQL files for the three remaining ledger entries were not located in the inspected repository histories. A read-only live catalog inspection did confirm the following current effects:

| Missing source | Current live evidence | Interpretation |
|---|---|---|
| `20261030095522_add_meeting_topic_association` | `public.meetings.topic_id` exists as nullable bigint with FK `meetings_topic_id_fkey` to `topics(id)` using `ON DELETE SET NULL`. | The schema effect exists, but the original migration body, index choices, and ordering are not recovered. |
| `20261127083530_fix_report_only_save_without_attendance_mutation` | Current `public.save_meeting_report(bigint,uuid,text,jsonb,boolean,text)` contains a report-only branch that updates only `meetings.progress_report` and returns before attendance writes. The later source `b2b-v2/main:supabase/migrations/20261128073000_fix_save_meeting_report_attendance_audit.sql` also includes this guard. | The behavior is present and likely superseded/refined by the later migration; this is not proof of the missing migration's original SQL. |
| `20261127151757_align_announcement_schema_with_ui` | `public.announcements` currently has `title`, `image_url`, `target`, `urgency`, and `is_active`, in addition to `content`, `duration_days`, `expires_at`, and `created_at`. | The UI-aligned columns exist, but the original migration body and constraints/defaults history are not recovered. |

This narrows the practical uncertainty but does not convert the three missing migration records into recovered source files. The next safe route is to create an authoritative schema-only snapshot from the live catalog using a reviewed Supabase CLI/pg_dump workflow, with no user rows, then test the snapshot plus additive Stage 3 SQL on disposable PostgreSQL 17. Do not reconstruct the three historical migration files by guessing.

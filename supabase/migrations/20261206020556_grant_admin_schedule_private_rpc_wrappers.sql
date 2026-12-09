-- SECURITY INVOKER public wrappers must be able to invoke these private functions.
-- The private implementations independently verify profiles.role = 'admin' before any write.
grant execute on function private.admin_create_scheduled_meeting_impl(text,timestamptz,integer,uuid,uuid[]) to authenticated;
grant execute on function private.admin_update_scheduled_meeting_impl(integer,integer,text,timestamptz,integer,uuid,uuid[]) to authenticated;
grant execute on function private.admin_delete_scheduled_meeting_impl(integer,integer) to authenticated;

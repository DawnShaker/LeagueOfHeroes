-- Безопасная проверка установки: этот файл только читает системный каталог.
-- Все значения в единственной строке результата должны быть true.

select
  to_regclass('public.team_workspaces') is not null as has_team_workspaces,
  to_regprocedure('public.team_is_master(uuid)') is not null as has_team_master_role_check,
  coalesce(has_function_privilege('service_role',to_regprocedure('public.team_is_master(uuid)'),'EXECUTE'),false) as team_service_can_check_role,
  to_regclass('public.team_cards') is not null as has_team_cards,
  to_regclass('public.team_notifications') is not null as has_team_notifications,
  to_regprocedure('public.team_create_workspace(text,text)') is not null as has_team_create_workspace,
  to_regprocedure('public.team_delete_list(uuid,uuid)') is not null as has_team_delete_list,
  coalesce(has_function_privilege('authenticated',to_regprocedure('public.team_delete_list(uuid,uuid)'),'EXECUTE'),false) as team_members_can_call_delete_list,
  to_regprocedure('public.team_claim_notifications()') is not null as has_team_claim_notifications,
  to_regprocedure('public.team_finish_notification(uuid,uuid,text)') is not null as has_team_finish_notification,
  coalesce(has_function_privilege('service_role',to_regprocedure('public.team_claim_notifications()'),'EXECUTE'),false) as team_service_can_claim,
  coalesce(has_function_privilege('service_role',to_regprocedure('public.team_finish_notification(uuid,uuid,text)'),'EXECUTE'),false) as team_service_can_finish,
  coalesce(not has_function_privilege('authenticated',to_regprocedure('public.team_claim_notifications()'),'EXECUTE'),false) as team_worker_is_private,
  to_regclass('public.user_profiles') is not null as has_user_profiles,
  exists (
    select 1 from pg_constraint
    where conrelid = to_regclass('public.user_profiles')
      and conname = 'user_profiles_role_check'
      and pg_get_constraintdef(oid) like '%test_master%'
  ) as supports_test_master_role,
  to_regclass('public.characters') is not null as has_characters,
  to_regclass('public.character_sync_tokens') is not null as has_sync_tokens,
  to_regclass('public.journal_entries') is not null as has_journal_entries,
  to_regprocedure('extensions.digest(text,text)') is not null as has_pgcrypto_digest,
  to_regprocedure('public.create_character_sync_token(text)') is not null
    as has_create_sync_token,
  to_regprocedure('public.extension_list_characters(text)') is not null
    as has_extension_list,
  to_regprocedure('public.extension_get_character(text,uuid)') is not null
    as has_extension_get,
  to_regprocedure('public.extension_update_character(text,uuid,integer,jsonb)') is not null
    as has_extension_update,
  to_regprocedure('public.extension_save_roll20_character(text,uuid,integer,jsonb)') is not null
    as has_full_roll20_save,
  to_regprocedure('public.extension_list_journal(text,uuid)') is not null
    as has_extension_list_journal,
  to_regprocedure('public.extension_save_journal(text,uuid,uuid,text,text,text,text,text)') is not null
    as has_extension_save_journal,
  to_regprocedure('public.extension_delete_journal(text,uuid)') is not null
    as has_extension_delete_journal,
  coalesce(has_function_privilege(
    'anon',
    to_regprocedure('public.extension_save_roll20_character(text,uuid,integer,jsonb)'),
    'EXECUTE'
  ), false) as anon_can_save_roll20,
  coalesce(has_function_privilege(
    'authenticated',
    to_regprocedure('public.create_character_sync_token(text)'),
    'EXECUTE'
  ), false) as user_can_create_sync_token,
  exists (
    select 1
    from pg_proc procedure
    join pg_namespace namespace on namespace.oid = procedure.pronamespace
    where namespace.nspname = 'public'
      and procedure.proname = 'extension_save_roll20_character'
      and coalesce(array_to_string(procedure.proconfig, ','), '') like '%extensions%'
  ) as roll20_save_can_find_pgcrypto;
-- Public rule notes and authenticated discussion: 2026-11-24.
select
 to_regclass('public.pudge_napkins') is not null as napkins_table,
 to_regclass('public.pudge_napkin_comments') is not null as napkins_comments,
 to_regclass('public.pudge_napkin_commands') is not null as napkins_idempotency,
 coalesce(has_function_privilege('anon',to_regprocedure('public.pudge_napkins_read(text,text,uuid,integer)'),'execute'),false) as napkins_guest_read,
 coalesce(not has_function_privilege('anon',to_regprocedure('public.pudge_napkins_write(text,uuid,jsonb)'),'execute'),false) as napkins_guest_write_denied,
 coalesce(has_function_privilege('authenticated',to_regprocedure('public.pudge_napkins_write(text,uuid,jsonb)'),'execute'),false) as napkins_authenticated_write;

-- Admin documents: RLS, read-only snapshots and authenticated RPCs.
select
  (select count(*) = 2 from pg_class where relrowsecurity and oid in (
    to_regclass('public.admin_documents'), to_regclass('public.admin_document_versions')
  )) as admin_documents_rls,
  coalesce(has_table_privilege('authenticated',to_regclass('public.admin_document_versions'),'select'),false)
    and not coalesce(has_table_privilege('authenticated',to_regclass('public.admin_document_versions'),'insert,update,delete'),true)
    and not coalesce(has_table_privilege('authenticated',to_regclass('public.admin_documents'),'insert,update,delete'),true) as admin_documents_rpc_writes_only,
  coalesce(has_function_privilege('authenticated',to_regprocedure('public.admin_document_save(uuid,uuid,integer,uuid,jsonb,integer)'),'execute'),false)
    and not coalesce(has_function_privilege('anon',to_regprocedure('public.admin_document_save(uuid,uuid,integer,uuid,jsonb,integer)'),'execute'),true) as admin_document_save_authenticated,
  coalesce(has_function_privilege('authenticated',to_regprocedure('public.admin_document_search(uuid,text)'),'execute'),false)
    and not coalesce(has_function_privilege('anon',to_regprocedure('public.admin_document_search(uuid,text)'),'execute'),true) as admin_document_search_authenticated;

-- Admin document attachments: private Storage and version-safe object access.
select
  exists(select from storage.buckets where id = 'admin-document-attachments' and not public and file_size_limit = 6291456
    and allowed_mime_types @> array['image/png','image/jpeg','image/webp','application/pdf']
    and cardinality(allowed_mime_types) = 4) as admin_document_attachments_private_bucket,
  (select relrowsecurity from pg_class where oid = 'storage.objects'::regclass) as admin_document_storage_rls,
  (select count(*) = 8 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname in (
    'admin_document_attachment_read','admin_document_attachment_upload','admin_document_attachment_keep',
    'admin_document_attachment_keep_delete','admin_document_attachment_read_guard','admin_document_attachment_upload_guard',
    'admin_document_attachment_guest_read','admin_document_attachment_guest_upload'
  )) as admin_document_attachment_policies;

-- Admin document canvases: transactional revisions and private RLS.
select
  (select count(*) = 2 from pg_class where relrowsecurity and oid in (
    to_regclass('public.admin_document_canvases'), to_regclass('public.admin_document_canvas_versions')
  )) as admin_document_canvases_rls,
  coalesce(has_table_privilege('authenticated',to_regclass('public.admin_document_canvas_versions'),'select'),false)
    and not coalesce(has_table_privilege('authenticated',to_regclass('public.admin_document_canvas_versions'),'insert,update,delete'),true)
    and not coalesce(has_table_privilege('authenticated',to_regclass('public.admin_document_canvases'),'insert,update,delete'),true) as admin_document_canvas_rpc_writes_only,
  coalesce(has_function_privilege('authenticated',to_regprocedure('public.admin_document_canvas_save(uuid,uuid,integer,uuid,text,jsonb,integer)'),'execute'),false)
    and not coalesce(has_function_privilege('anon',to_regprocedure('public.admin_document_canvas_save(uuid,uuid,integer,uuid,text,jsonb,integer)'),'execute'),true) as admin_document_canvas_save_authenticated;

-- Team documents: workspace membership controls reads and writes.
select
  (select count(*) = 2 from pg_policies where schemaname = 'public' and policyname in ('admin_documents_read', 'admin_document_canvas_read')
    and qual like '%team_access(workspace_id,%') as team_documents_read_by_workspace,
  (select count(*) = 2 from pg_policies where schemaname = 'public' and policyname in ('admin_document_versions_read', 'admin_document_canvas_history_read')
    and qual like '%EXISTS%') as team_documents_history_by_workspace,
  (select count(*) = 2 from pg_policies where schemaname = 'storage' and tablename = 'objects'
    and policyname in ('admin_document_attachment_upload', 'admin_document_attachment_upload_guard')
    and with_check like '%admin_document_attachment_allowed(name, ''write''%') as team_documents_upload_by_workspace,
  (select count(*) = 2 from pg_proc where oid in (
    to_regprocedure('public.admin_document_save(uuid,uuid,integer,uuid,jsonb,integer)'),
    to_regprocedure('public.admin_document_canvas_save(uuid,uuid,integer,uuid,text,jsonb,integer)')
  ) and prosrc like '%team_access(p_workspace, ''write'')%') as team_documents_save_by_workspace;

-- Team membership: access, assignment and notifications use workspace membership.
select (select count(*) = 4 from pg_proc where oid in (
  to_regprocedure('public.team_access(uuid,text)'),
  to_regprocedure('public.team_set_member(uuid,text,text)'),
  to_regprocedure('public.team_queue_message(uuid,text)'),
  to_regprocedure('public.team_claim_notifications()')
) and prosrc not like '%team_is_master%') as team_access_by_membership;

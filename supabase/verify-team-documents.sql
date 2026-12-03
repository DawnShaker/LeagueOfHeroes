-- Проверка установки «Документов» для SQL Editor рабочего проекта Supabase.
-- Каждый false указывает на отсутствующий этап. Запрос только читает каталог и конфигурацию Storage.
select
  to_regclass('public.team_workspaces') is not null
    and to_regprocedure('public.team_is_master(uuid)') is not null
    and to_regprocedure('public.team_access(uuid,text)') is not null as team_workspace_roles,
  to_regclass('public.admin_documents') is not null
    and to_regclass('public.admin_document_versions') is not null
    and to_regprocedure('public.admin_document_save(uuid,uuid,integer,uuid,jsonb,integer)') is not null
    and to_regprocedure('public.admin_document_search(uuid,text)') is not null as documents,
  exists (select 1 from storage.buckets where id = 'admin-document-attachments' and not public)
    and to_regprocedure('public.admin_document_attachment_allowed(text)') is not null as attachments,
  to_regclass('public.admin_document_canvases') is not null
    and to_regclass('public.admin_document_canvas_versions') is not null
    and to_regprocedure('public.admin_document_canvas_save(uuid,uuid,integer,uuid,text,jsonb,integer)') is not null as canvases,
  to_regprocedure('public.admin_document_attachment_allowed(text,text)') is not null
    and (select count(*) = 2 from pg_policies where schemaname = 'public'
      and (tablename, policyname) in (('admin_documents', 'admin_documents_read'), ('admin_document_canvases', 'admin_document_canvas_read'))
      and qual like '%team_access(workspace_id,%')
    and (select count(*) = 2 from pg_proc where oid in (
      to_regprocedure('public.admin_document_save(uuid,uuid,integer,uuid,jsonb,integer)'),
      to_regprocedure('public.admin_document_canvas_save(uuid,uuid,integer,uuid,text,jsonb,integer)')
    ) and prosrc like '%team_access(p_workspace, ''write'')%') as master_access,
  (select count(*) = 4 from pg_proc where oid in (
      to_regprocedure('public.team_access(uuid,text)'),
      to_regprocedure('public.team_set_member(uuid,text,text)'),
      to_regprocedure('public.team_queue_message(uuid,text)'),
      to_regprocedure('public.team_claim_notifications()')
    ) and prosrc not like '%team_is_master%') as membership_access;

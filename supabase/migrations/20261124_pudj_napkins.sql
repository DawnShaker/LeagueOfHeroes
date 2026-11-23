-- Public rule notes; authenticated discussion; administration checked on every write.
begin;
create table public.pudj_napkins (
 id uuid primary key default gen_random_uuid(),
 body text not null check (length(btrim(body)) between 1 and 12000),
 status text not null default 'napkin' check (status in ('napkin','in_progress','on_site','archived')),
 author_id uuid not null references public.user_profiles(id),
 author_name text not null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 revision integer not null default 1
);
create index pudj_napkins_feed_idx on public.pudj_napkins(created_at desc,id desc);
create table public.pudj_napkin_comments (
 id uuid primary key default gen_random_uuid(),
 post_id uuid not null references public.pudj_napkins(id),
 body text not null check (length(btrim(body)) between 1 and 5000),
 author_id uuid not null references public.user_profiles(id),
 author_name text not null,
 created_at timestamptz not null default now(),
 deleted_at timestamptz
);
create index pudj_napkin_comments_post_idx on public.pudj_napkin_comments(post_id,created_at desc,id desc) where deleted_at is null;
create table public.pudj_napkin_commands (
 actor_id uuid not null references public.user_profiles(id),
 request_id uuid not null,
 command jsonb not null,
 receipt jsonb not null,
 primary key(actor_id,request_id)
);
alter table public.pudj_napkins enable row level security;
alter table public.pudj_napkin_comments enable row level security;
alter table public.pudj_napkin_commands enable row level security;
revoke all on public.pudj_napkins,public.pudj_napkin_comments,public.pudj_napkin_commands from public,anon,authenticated;

create function public.pudj_napkins_read(
 p_kind text default 'feed', p_status text default 'active', p_post_id uuid default null,
 p_offset integer default 0
) returns jsonb language plpgsql stable security definer set search_path=public as $$
declare result jsonb; total integer; manager boolean:=coalesce(public.is_account_admin(),false);
begin
 if p_kind is null or p_kind not in ('feed','comments') or p_offset is null or p_offset<0 then
  raise exception 'Некорректная страница.';
 end if;
 if p_kind='feed' then
  if p_status is null or p_status not in ('active','all','napkin','in_progress','on_site','archived') then raise exception 'Неизвестный статус.';end if;
  select count(*) into total from public.pudj_napkins n where
   p_status='all' or (p_status='active' and n.status<>'archived') or n.status=p_status;
  select coalesce(jsonb_agg(v order by created_at desc,id desc),'[]') into result from (
   select n.id,n.created_at,jsonb_build_object('id',n.id,'body',n.body,'status',n.status,
    'author_name',n.author_name,'created_at',n.created_at,'updated_at',n.updated_at,'revision',n.revision,
    'comment_count',(select count(*) from public.pudj_napkin_comments c where c.post_id=n.id and c.deleted_at is null)) v
   from public.pudj_napkins n where p_status='all' or (p_status='active' and n.status<>'archived') or n.status=p_status
   order by n.created_at desc,n.id desc limit 20 offset p_offset
  ) page;
 else
  if not exists(select 1 from public.pudj_napkins where id=p_post_id) then raise exception 'Пост не найден.';end if;
  select count(*) into total from public.pudj_napkin_comments where post_id=p_post_id and deleted_at is null;
  select coalesce(jsonb_agg(v order by created_at desc,id desc),'[]') into result from (
   select c.id,c.created_at,jsonb_build_object('id',c.id,'body',c.body,'author_name',c.author_name,'created_at',c.created_at,
    'can_delete',auth.uid() is not null and (c.author_id=auth.uid() or manager)) v
   from public.pudj_napkin_comments c where c.post_id=p_post_id and c.deleted_at is null
   order by c.created_at desc,c.id desc limit 20 offset p_offset
  ) page;
 end if;
 return jsonb_build_object('schema','pudj-napkins-v1','items',result,'total',total,
  'more',p_offset+20<total,'signed_in',auth.uid() is not null,'can_manage',manager);
end;$$;

create function public.pudj_napkins_write(p_action text,p_request_id uuid,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
declare actor uuid:=auth.uid(); manager boolean:=coalesce(public.is_account_admin(),false);
 actor_name text; old_command public.pudj_napkin_commands; n public.pudj_napkins;
 c public.pudj_napkin_comments; receipt jsonb; command jsonb;
begin
 if actor is null then raise exception 'Войдите в аккаунт.' using errcode='42501';end if;
 if p_action is null or p_action not in ('create','edit','status','comment','delete_comment') or p_request_id is null
  or jsonb_typeof(p_payload) is distinct from 'object' then raise exception 'Некорректное действие.';end if;
 if p_action in ('create','edit','status') and not manager then raise exception 'Публиковать и изменять посты может только администратор.' using errcode='42501';end if;
 select coalesce(nullif(btrim(display_name),''),'Участник Лиги') into actor_name from public.user_profiles where id=actor;
 if actor_name is null then raise exception 'Профиль не найден.' using errcode='42501';end if;
 if (p_action='create' and p_payload-'body'<>'{}') or
    (p_action='edit' and p_payload-array['id','revision','body']<>'{}') or
    (p_action='status' and p_payload-array['id','revision','status']<>'{}') or
    (p_action='comment' and p_payload-array['post_id','body']<>'{}') or
    (p_action='delete_comment' and p_payload-'id'<>'{}') then raise exception 'Неизвестные поля.';end if;
 command:=jsonb_build_object('action',p_action,'payload',p_payload);
 perform pg_advisory_xact_lock(hashtextextended(actor::text||p_request_id::text,0));
 select * into old_command from public.pudj_napkin_commands where actor_id=actor and request_id=p_request_id;
 if found then
  if old_command.command<>command then raise exception 'Ключ операции уже использован для другого действия.';end if;
  -- Ownership is checked even on a replay, after permissions may have changed.
  if p_action='delete_comment' and not manager and not exists(select 1 from public.pudj_napkin_comments where id=(p_payload->>'id')::uuid and author_id=actor) then
   raise exception 'Нельзя удалить чужой комментарий.' using errcode='42501';end if;
  return old_command.receipt;
 end if;
 if p_action in ('create','edit','comment') then
  if jsonb_typeof(p_payload->'body') is distinct from 'string' or length(btrim(p_payload->>'body')) not between 1 and
   (case when p_action='comment' then 5000 else 12000 end) then raise exception 'Введите текст допустимой длины.';end if;
 end if;
 if p_action='create' then
  insert into public.pudj_napkins(body,author_id,author_name) values(btrim(p_payload->>'body'),actor,actor_name) returning * into n;
 elsif p_action in ('edit','status') then
  select * into n from public.pudj_napkins where id=(p_payload->>'id')::uuid for update;
  if not found then raise exception 'Пост не найден.';end if;
  if n.revision is distinct from (p_payload->>'revision')::integer then raise exception 'Пост уже изменён. Обновите ленту и откройте редактирование заново; ваш текст сохранён.';end if;
  if p_action='status' and (p_payload->>'status' is null or p_payload->>'status' not in ('napkin','in_progress','on_site','archived')) then raise exception 'Неизвестный статус.';end if;
  update public.pudj_napkins set body=case when p_action='edit' then btrim(p_payload->>'body') else body end,
   status=case when p_action='status' then p_payload->>'status' else status end,
   revision=revision+1,updated_at=now() where id=n.id returning * into n;
 elsif p_action='comment' then
  if not exists(select 1 from public.pudj_napkins where id=(p_payload->>'post_id')::uuid) then raise exception 'Пост не найден.';end if;
  insert into public.pudj_napkin_comments(post_id,body,author_id,author_name)
   values((p_payload->>'post_id')::uuid,btrim(p_payload->>'body'),actor,actor_name) returning * into c;
 else
  select * into c from public.pudj_napkin_comments where id=(p_payload->>'id')::uuid for update;
  if not found then raise exception 'Комментарий не найден.';end if;
  if not manager and c.author_id<>actor then raise exception 'Нельзя удалить чужой комментарий.' using errcode='42501';end if;
  update public.pudj_napkin_comments set deleted_at=coalesce(deleted_at,now()) where id=c.id;
 end if;
 receipt:=jsonb_build_object('schema','pudj-napkins-write-v1','id',coalesce(n.id,c.id),'revision',n.revision);
 insert into public.pudj_napkin_commands values(actor,p_request_id,command,receipt);
 return receipt;
end;$$;
revoke all on function public.pudj_napkins_read(text,text,uuid,integer),public.pudj_napkins_write(text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.pudj_napkins_read(text,text,uuid,integer) to anon,authenticated;
grant execute on function public.pudj_napkins_write(text,uuid,jsonb) to authenticated;
notify pgrst,'reload schema';
commit;

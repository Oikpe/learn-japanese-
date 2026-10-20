create table public.learning_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and state ? 'version' and state->'version' = '1'::jsonb and octet_length(state::text) <= 8388608),
  revision integer not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);

alter table public.learning_backups enable row level security;
revoke all on public.learning_backups from public, anon, authenticated;
grant select, insert, update on public.learning_backups to authenticated;

create policy "Read own learning backup" on public.learning_backups
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own learning backup" on public.learning_backups
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own learning backup" on public.learning_backups
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create function public.save_learning_backup(payload jsonb, expected_revision integer)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  saved_revision integer;
begin
  if auth.uid() is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if expected_revision = 0 then
    insert into public.learning_backups (user_id, state)
    values (auth.uid(), payload)
    on conflict (user_id) do nothing
    returning revision into saved_revision;
  else
    update public.learning_backups
    set state = payload, revision = revision + 1, updated_at = now()
    where user_id = auth.uid() and revision = expected_revision
    returning revision into saved_revision;
  end if;
  if saved_revision is null then
    raise exception 'Backup changed on another device. Reload before saving.' using errcode = '40001';
  end if;
  return saved_revision;
end;
$$;

revoke all on function public.save_learning_backup(jsonb, integer) from public, anon;
grant execute on function public.save_learning_backup(jsonb, integer) to authenticated;

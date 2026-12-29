-- Live schema of the Supabase project (ref ulapgpayemgknlldfcrp). Change it with a migration, then update this file.
create table public.saves (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 300000),
  rev bigint not null check (rev >= 0),
  updated_at timestamptz not null default now()
);
alter table public.saves enable row level security;
revoke all on public.saves from anon, authenticated;
grant select, insert, update on public.saves to authenticated;
create policy "read own save" on public.saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own save" on public.saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own save" on public.saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Returns the stored revision on success, -1 when the save changed elsewhere since p_base.
create or replace function public.save_game(p_data jsonb, p_rev bigint, p_base bigint, p_force boolean default false)
returns bigint language plpgsql security invoker set search_path = '' as $$
declare r bigint;
begin
  insert into public.saves as s (user_id, data, rev) values ((select auth.uid()), p_data, p_rev)
  on conflict (user_id) do update set data = excluded.data, rev = excluded.rev, updated_at = now()
    where p_force or (s.rev = p_base and excluded.rev > s.rev)
  returning s.rev into r;
  return coalesce(r, -1);
end $$;
revoke execute on function public.save_game(jsonb, bigint, bigint, boolean) from public, anon;
grant execute on function public.save_game(jsonb, bigint, bigint, boolean) to authenticated;

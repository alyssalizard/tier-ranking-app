alter table public.profiles enable row level security;
alter table public.lists enable row level security;
alter table public.tiers enable row level security;
alter table public.items enable row level security;

revoke all on public.profiles, public.lists, public.tiers, public.items from anon;

create policy profiles_select_own on public.profiles for select to authenticated
  using (id = auth.uid());
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

create policy lists_owner_all on public.lists for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy tiers_owner_select on public.tiers for select to authenticated
  using (exists (select 1 from public.lists l where l.id = tiers.list_id and l.owner_id = auth.uid()));
create policy tiers_owner_update on public.tiers for update to authenticated
  using (exists (select 1 from public.lists l where l.id = tiers.list_id and l.owner_id = auth.uid()))
  with check (exists (select 1 from public.lists l where l.id = tiers.list_id and l.owner_id = auth.uid()));

create policy items_owner_all on public.items for all to authenticated
  using (exists (select 1 from public.lists l where l.id = items.list_id and l.owner_id = auth.uid()))
  with check (
    exists (select 1 from public.lists l where l.id = items.list_id and l.owner_id = auth.uid())
    and (items.tier_id is null
         or exists (select 1 from public.tiers t where t.id = items.tier_id and t.list_id = items.list_id))
  );

revoke update on public.lists from authenticated;
grant update (title, is_shared) on public.lists to authenticated;

revoke insert, delete on public.tiers from authenticated;
revoke update on public.tiers from authenticated;
grant update (name, color) on public.tiers to authenticated;

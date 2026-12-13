create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture')
  );
  return new;
end; $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.create_default_tiers() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.tiers (list_id, name, color, position) values
    (new.id, 'S', '#ef4444', 0),
    (new.id, 'A', '#f97316', 1),
    (new.id, 'B', '#eab308', 2),
    (new.id, 'C', '#22c55e', 3),
    (new.id, 'D', '#3b82f6', 4);
  return new;
end; $$;

create trigger on_list_created after insert on public.lists
  for each row execute function public.create_default_tiers();

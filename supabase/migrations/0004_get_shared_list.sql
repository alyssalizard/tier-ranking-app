create function public.get_shared_list(p_share_id text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'title', l.title,
    'owner_name', p.display_name,
    'tiers', coalesce((
      select json_agg(json_build_object('id', t.id, 'name', t.name, 'color', t.color, 'position', t.position) order by t.position)
      from public.tiers t where t.list_id = l.id), '[]'::json),
    'items', coalesce((
      select json_agg(json_build_object('id', i.id, 'name', i.name, 'tier_id', i.tier_id, 'position', i.position) order by i.position)
      from public.items i where i.list_id = l.id and i.tier_id is not null), '[]'::json)
  )
  from public.lists l
  left join public.profiles p on p.id = l.owner_id
  where l.share_id = p_share_id and l.is_shared = true;
$$;

revoke execute on function public.get_shared_list(text) from public;
grant execute on function public.get_shared_list(text) to anon, authenticated;

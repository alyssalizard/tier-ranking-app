-- Mirrors auth.users so owner name/avatar can be shown safely.
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text
);

create table lists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 60),
  is_shared boolean not null default false,
  share_id text not null unique
    default substr(replace(gen_random_uuid()::text, '-', ''), 1, 12),
  created_at timestamptz not null default now()
);

create table tiers (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references lists(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  color text not null,
  position int not null check (position between 0 and 4),
  unique (list_id, position)
);

create table items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references lists(id) on delete cascade,
  tier_id uuid references tiers(id) on delete set null,
  name text not null check (char_length(btrim(name)) between 1 and 50),
  position int not null default 0
);

create index on lists (owner_id);
create index on tiers (list_id);
create index on items (list_id, tier_id, position);

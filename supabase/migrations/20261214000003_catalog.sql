-- Categories + products schema (matches admin/JSON catalog).
-- Run in Supabase → SQL Editor after customers SQL.
-- Then run 20261214000001_seed.sql to fill rows.
-- App JSON field → SQL column:
--   parentId → parent_id, hoverImage → hover_image, sortOrder → sort_order
--   categoryId → category_id, compareAt → compare_at, sizeDetail → size_detail

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Shop-by-product tiles = parent_id is null. Child rows hang off a parent.
create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  parent_id text references public.categories (id) on delete set null,
  description text not null default '',
  image text not null default '',
  hover_image text not null default '',
  eyebrow text not null default '',
  blurb text not null default '',
  lede text not null default '',
  sort_order integer not null default 1,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_not_self_parent check (parent_id is distinct from id)
);

create index if not exists categories_parent_idx
  on public.categories (parent_id, sort_order);

create index if not exists categories_sort_idx
  on public.categories (sort_order, name);

drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

-- PDP / shop products. colors jsonb: [{ id, name, hex, pattern }]
create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text not null unique,
  category_id text not null references public.categories (id) on delete restrict,
  fabric text not null default 'cotton',
  tag text not null default '',
  price numeric(12, 2) not null default 0,
  compare_at numeric(12, 2) not null default 0,
  image text not null default '',
  images text[] not null default '{}',
  summary text not null default '',
  description text not null default '',
  includes text not null default '',
  features text[] not null default '{}',
  colors jsonb not null default '[]'::jsonb,
  sizes text[] not null default '{}',
  size_detail text not null default '',
  care text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_price_ok check (price >= 0),
  constraint products_compare_ok check (compare_at >= 0)
);

create index if not exists products_category_idx
  on public.products (category_id, published);

create index if not exists products_slug_idx
  on public.products (slug);

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
before update on public.products
for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.products enable row level security;

drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  to anon, authenticated
  using (published = true);

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  to anon, authenticated
  using (published = true);

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;

-- No insert/update/delete for anon. Admin still uses JSON files until you ask to wire writes.

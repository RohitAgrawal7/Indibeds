-- Public IDs + catalog tables if missing.
-- Safe to re-run. Creates categories/products when they do not exist yet.
--
-- Admin-facing IDs:
--   User ID      10001          customers.user_code
--   Category ID  CAT-1001       categories.category_code
--   Product ID   PRD-10001      products.product_code
--
-- Run order if starting fresh:
--   1) 20261214000002_customers.sql
--   2) this file
--   3) 20261214000001_seed.sql

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Catalog tables (needed before category_code / product_code)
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

-- Public ID sequences
create sequence if not exists public.customer_user_code_seq as bigint start with 10001 increment by 1;
create sequence if not exists public.category_code_seq as bigint start with 1001 increment by 1;
create sequence if not exists public.product_code_seq as bigint start with 10001 increment by 1;

-- Users
alter table public.customers
  add column if not exists user_code bigint,
  add column if not exists mobile text,
  add column if not exists is_active boolean not null default true;

create or replace function public.assign_customer_user_code()
returns trigger
language plpgsql
as $$
begin
  if new.user_code is null then
    new.user_code := nextval('public.customer_user_code_seq');
  end if;
  if new.mobile is not null then
    new.mobile := nullif(regexp_replace(new.mobile, '\D', '', 'g'), '');
  end if;
  return new;
end;
$$;

drop trigger if exists customers_assign_user_code on public.customers;
create trigger customers_assign_user_code
before insert on public.customers
for each row execute function public.assign_customer_user_code();

do $$
declare
  row_id uuid;
begin
  for row_id in
    select id from public.customers where user_code is null order by created_at, email
  loop
    update public.customers
    set user_code = nextval('public.customer_user_code_seq')
    where id = row_id;
  end loop;
end $$;

create unique index if not exists customers_user_code_key on public.customers (user_code);
alter table public.customers alter column user_code set not null;

-- Categories public id
alter table public.categories
  add column if not exists category_code text;

create or replace function public.assign_category_code()
returns trigger
language plpgsql
as $$
begin
  if new.category_code is null or btrim(new.category_code) = '' then
    new.category_code := 'CAT-' || lpad(nextval('public.category_code_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists categories_assign_code on public.categories;
create trigger categories_assign_code
before insert on public.categories
for each row execute function public.assign_category_code();

do $$
declare
  row_id text;
begin
  for row_id in
    select id from public.categories where category_code is null order by sort_order, name
  loop
    update public.categories
    set category_code = 'CAT-' || lpad(nextval('public.category_code_seq')::text, 4, '0')
    where id = row_id;
  end loop;
end $$;

create unique index if not exists categories_code_key on public.categories (category_code);

do $$
begin
  if exists (
    select 1 from public.categories
  ) then
    alter table public.categories alter column category_code set not null;
  end if;
end $$;

-- Products public id
alter table public.products
  add column if not exists product_code text;

create or replace function public.assign_product_code()
returns trigger
language plpgsql
as $$
begin
  if new.product_code is null or btrim(new.product_code) = '' then
    new.product_code := 'PRD-' || lpad(nextval('public.product_code_seq')::text, 5, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists products_assign_code on public.products;
create trigger products_assign_code
before insert on public.products
for each row execute function public.assign_product_code();

do $$
declare
  row_id text;
begin
  for row_id in
    select id from public.products where product_code is null order by created_at, name
  loop
    update public.products
    set product_code = 'PRD-' || lpad(nextval('public.product_code_seq')::text, 5, '0')
    where id = row_id;
  end loop;
end $$;

create unique index if not exists products_code_key on public.products (product_code);

do $$
begin
  if exists (
    select 1 from public.products
  ) then
    alter table public.products alter column product_code set not null;
  end if;
end $$;

-- Register / login return the public user id
drop function if exists public.register_customer(text, text, text);
drop function if exists public.register_customer(text, text, text, text);

create function public.register_customer(
  p_name text,
  p_email text,
  p_password_hash text,
  p_mobile text default null
)
returns table (id uuid, user_code bigint, name text, email text)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  insert into public.customers (name, email, password_hash, mobile)
  values (trim(p_name), lower(trim(p_email)), p_password_hash, nullif(trim(p_mobile), ''))
  returning customers.id, customers.user_code, customers.name, customers.email;
exception
  when unique_violation then
    raise exception 'email_exists';
end;
$$;

drop function if exists public.lookup_customer(text);

create function public.lookup_customer(p_email text)
returns table (id uuid, user_code bigint, name text, email text, password_hash text)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select c.id, c.user_code, c.name, c.email, c.password_hash
  from public.customers c
  where c.email = lower(trim(p_email))
    and c.is_active = true
  limit 1;
end;
$$;

grant execute on function public.register_customer(text, text, text, text) to anon, authenticated;
grant execute on function public.lookup_customer(text) to anon, authenticated;

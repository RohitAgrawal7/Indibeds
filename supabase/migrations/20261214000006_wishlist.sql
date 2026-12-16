-- Wishlist items for registered shop customers.
-- Run in Supabase → SQL Editor after customers grants SQL.

create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers (id) on delete cascade,
  product_id text not null,
  created_at timestamptz not null default now(),
  unique (customer_id, product_id)
);

create index if not exists wishlist_customer_idx
  on public.wishlist_items (customer_id, created_at desc);

alter table public.wishlist_items enable row level security;

revoke all on table public.wishlist_items from public, anon, authenticated;
grant all on table public.wishlist_items to postgres, service_role;

create or replace function public.wishlist_list(p_customer_id uuid)
returns table (product_id text, created_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select w.product_id, w.created_at
  from public.wishlist_items w
  where w.customer_id = p_customer_id
  order by w.created_at desc;
end;
$$;

create or replace function public.wishlist_add(
  p_customer_id uuid,
  p_product_id text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.wishlist_items (customer_id, product_id)
  values (p_customer_id, trim(p_product_id))
  on conflict (customer_id, product_id) do nothing;
end;
$$;

create or replace function public.wishlist_remove(
  p_customer_id uuid,
  p_product_id text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.wishlist_items
  where customer_id = p_customer_id
    and product_id = trim(p_product_id);
end;
$$;

revoke all on function public.wishlist_list(uuid) from public, anon, authenticated;
revoke all on function public.wishlist_add(uuid, text) from public, anon, authenticated;
revoke all on function public.wishlist_remove(uuid, text) from public, anon, authenticated;

grant execute on function public.wishlist_list(uuid) to service_role;
grant execute on function public.wishlist_add(uuid, text) to service_role;
grant execute on function public.wishlist_remove(uuid, text) to service_role;

-- Orders + line items. Run after customers + catalog grants.
-- Public order id shown to customers: IND-10001

create sequence if not exists public.order_code_seq as bigint start with 10001 increment by 1;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_id uuid references public.customers (id) on delete set null,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled')),
  payment_method text not null default 'cod'
    check (payment_method in ('cod', 'online')),
  payment_channel text not null default 'upi',
  payment_label text not null default '',
  subtotal numeric(12, 2) not null default 0 check (subtotal >= 0),
  shipping numeric(12, 2) not null default 0 check (shipping >= 0),
  total numeric(12, 2) not null default 0 check (total >= 0),
  promo text not null default '',
  first_name text not null default '',
  last_name text not null default '',
  email text not null default '',
  phone text not null default '',
  address text not null default '',
  landmark text not null default '',
  country text not null default 'India',
  state text not null default '',
  city text not null default '',
  pincode text not null default '',
  billing_same boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_customer_idx on public.orders (customer_id, created_at desc);
create index if not exists orders_status_idx on public.orders (status, created_at desc);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id text not null default '',
  product_name text not null,
  size_label text not null default '',
  color_name text not null default '',
  qty integer not null default 1 check (qty > 0),
  unit_price numeric(12, 2) not null default 0 check (unit_price >= 0),
  line_total numeric(12, 2) not null default 0 check (line_total >= 0),
  image text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists order_items_order_idx on public.order_items (order_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

create or replace function public.assign_order_code()
returns trigger
language plpgsql
as $$
begin
  if new.order_code is null or btrim(new.order_code) = '' then
    new.order_code := 'IND-' || nextval('public.order_code_seq')::text;
  end if;
  return new;
end;
$$;

drop trigger if exists orders_assign_code on public.orders;
create trigger orders_assign_code
before insert on public.orders
for each row execute function public.assign_order_code();

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

revoke all on table public.orders from public, anon, authenticated;
revoke all on table public.order_items from public, anon, authenticated;
grant all on table public.orders to postgres, service_role;
grant all on table public.order_items to postgres, service_role;
grant usage, select on sequence public.order_code_seq to service_role;

-- Create order + items in one call (service_role)
create or replace function public.create_shop_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_item jsonb;
  v_items jsonb := '[]'::jsonb;
  v_row public.order_items%rowtype;
begin
  if payload is null or jsonb_typeof(payload -> 'items') <> 'array' or jsonb_array_length(payload -> 'items') = 0 then
    raise exception 'items_required';
  end if;

  insert into public.orders (
    customer_id,
    status,
    payment_method,
    payment_channel,
    payment_label,
    subtotal,
    shipping,
    total,
    promo,
    first_name,
    last_name,
    email,
    phone,
    address,
    landmark,
    country,
    state,
    city,
    pincode,
    billing_same
  )
  values (
    nullif(payload ->> 'customer_id', '')::uuid,
    coalesce(nullif(payload ->> 'status', ''), 'pending'),
    coalesce(nullif(payload ->> 'payment_method', ''), 'cod'),
    coalesce(nullif(payload ->> 'payment_channel', ''), 'upi'),
    coalesce(payload ->> 'payment_label', ''),
    coalesce((payload ->> 'subtotal')::numeric, 0),
    coalesce((payload ->> 'shipping')::numeric, 0),
    coalesce((payload ->> 'total')::numeric, 0),
    coalesce(payload ->> 'promo', ''),
    coalesce(payload ->> 'first_name', ''),
    coalesce(payload ->> 'last_name', ''),
    lower(trim(coalesce(payload ->> 'email', ''))),
    coalesce(payload ->> 'phone', ''),
    coalesce(payload ->> 'address', ''),
    coalesce(payload ->> 'landmark', ''),
    coalesce(nullif(payload ->> 'country', ''), 'India'),
    coalesce(payload ->> 'state', ''),
    coalesce(payload ->> 'city', ''),
    coalesce(payload ->> 'pincode', ''),
    coalesce((payload ->> 'billing_same')::boolean, true)
  )
  returning * into v_order;

  for v_item in select * from jsonb_array_elements(payload -> 'items')
  loop
    insert into public.order_items (
      order_id,
      product_id,
      product_name,
      size_label,
      color_name,
      qty,
      unit_price,
      line_total,
      image
    )
    values (
      v_order.id,
      coalesce(v_item ->> 'product_id', ''),
      coalesce(v_item ->> 'product_name', 'Item'),
      coalesce(v_item ->> 'size_label', ''),
      coalesce(v_item ->> 'color_name', ''),
      greatest(1, coalesce((v_item ->> 'qty')::integer, 1)),
      coalesce((v_item ->> 'unit_price')::numeric, 0),
      coalesce((v_item ->> 'line_total')::numeric, 0),
      coalesce(v_item ->> 'image', '')
    )
    returning * into v_row;

    v_items := v_items || jsonb_build_array(to_jsonb(v_row));
  end loop;

  return jsonb_build_object(
    'order', to_jsonb(v_order),
    'items', v_items
  );
end;
$$;

create or replace function public.update_order_status(
  p_order_id uuid,
  p_status text
)
returns public.orders
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders;
begin
  if p_status not in ('pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled') then
    raise exception 'invalid_status';
  end if;

  update public.orders
  set status = p_status
  where id = p_order_id
  returning * into v_order;

  if v_order.id is null then
    raise exception 'order_not_found';
  end if;

  return v_order;
end;
$$;

revoke all on function public.create_shop_order(jsonb) from public, anon, authenticated;
revoke all on function public.update_order_status(uuid, text) from public, anon, authenticated;
grant execute on function public.create_shop_order(jsonb) to service_role;
grant execute on function public.update_order_status(uuid, text) to service_role;

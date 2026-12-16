-- Fix admin Users: permission denied for table customers
-- Cause: REVOKE FROM PUBLIC also blocked service_role.
-- Run in Supabase → SQL Editor → Run, then refresh /admin/users.

grant all on table public.customers to postgres, service_role;

do $$
begin
  if exists (
    select 1 from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relname = 'customer_user_code_seq'
  ) then
    execute 'grant usage, select on sequence public.customer_user_code_seq to service_role';
  end if;
end $$;

revoke all on table public.customers from anon, authenticated;

-- Admin list / status toggle via security definer (owner can read the table)
create or replace function public.admin_list_customers()
returns table (
  id uuid,
  user_code bigint,
  name text,
  email text,
  mobile text,
  is_active boolean,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select
    c.id,
    c.user_code,
    c.name,
    c.email,
    c.mobile,
    c.is_active,
    c.created_at
  from public.customers c
  order by c.user_code desc nulls last, c.created_at desc;
end;
$$;

create or replace function public.admin_set_customer_active(
  p_id uuid,
  p_is_active boolean
)
returns table (
  id uuid,
  user_code bigint,
  name text,
  email text,
  mobile text,
  is_active boolean,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  update public.customers c
  set is_active = p_is_active
  where c.id = p_id
  returning
    c.id,
    c.user_code,
    c.name,
    c.email,
    c.mobile,
    c.is_active,
    c.created_at;
end;
$$;

revoke all on function public.admin_list_customers() from public, anon, authenticated;
revoke all on function public.admin_set_customer_active(uuid, boolean) from public, anon, authenticated;
grant execute on function public.admin_list_customers() to service_role;
grant execute on function public.admin_set_customer_active(uuid, boolean) to service_role;

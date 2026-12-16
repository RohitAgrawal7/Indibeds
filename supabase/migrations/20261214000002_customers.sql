-- Customer accounts in the public database only (no Auth emails, no service role).
-- Run in Supabase → SQL Editor → New query → Run.

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

alter table public.customers enable row level security;

revoke all on public.customers from public, anon, authenticated;
grant all on table public.customers to postgres, service_role;

create or replace function public.register_customer(
  p_name text,
  p_email text,
  p_password_hash text
)
returns table (id uuid, name text, email text)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  insert into public.customers (name, email, password_hash)
  values (trim(p_name), lower(trim(p_email)), p_password_hash)
  returning customers.id, customers.name, customers.email;
exception
  when unique_violation then
    raise exception 'email_exists';
end;
$$;

create or replace function public.lookup_customer(p_email text)
returns table (id uuid, name text, email text, password_hash text)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select c.id, c.name, c.email, c.password_hash
  from public.customers c
  where c.email = lower(trim(p_email))
  limit 1;
end;
$$;

grant execute on function public.register_customer(text, text, text) to anon, authenticated;
grant execute on function public.lookup_customer(text) to anon, authenticated;

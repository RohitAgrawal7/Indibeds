-- Customer profile get / update / delete (run after customers + grants SQL).

create or replace function public.profile_get(p_customer_id uuid)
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
  where c.id = p_customer_id
  limit 1;
end;
$$;

create or replace function public.profile_update(
  p_customer_id uuid,
  p_name text,
  p_email text,
  p_mobile text default null,
  p_password_hash text default null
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
declare
  v_email text := lower(trim(p_email));
  v_name text := trim(p_name);
  v_mobile text := nullif(regexp_replace(coalesce(p_mobile, ''), '\D', '', 'g'), '');
begin
  if length(v_name) < 2 then
    raise exception 'invalid_name';
  end if;
  if v_email is null or position('@' in v_email) = 0 then
    raise exception 'invalid_email';
  end if;

  if exists (
    select 1 from public.customers c
    where c.email = v_email and c.id <> p_customer_id
  ) then
    raise exception 'email_exists';
  end if;

  return query
  update public.customers c
  set
    name = v_name,
    email = v_email,
    mobile = v_mobile,
    password_hash = coalesce(nullif(p_password_hash, ''), c.password_hash)
  where c.id = p_customer_id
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

create or replace function public.profile_delete(p_customer_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.customers where id = p_customer_id;
end;
$$;

revoke all on function public.profile_get(uuid) from public, anon, authenticated;
revoke all on function public.profile_update(uuid, text, text, text, text) from public, anon, authenticated;
revoke all on function public.profile_delete(uuid) from public, anon, authenticated;

grant execute on function public.profile_get(uuid) to service_role;
grant execute on function public.profile_update(uuid, text, text, text, text) to service_role;
grant execute on function public.profile_delete(uuid) to service_role;

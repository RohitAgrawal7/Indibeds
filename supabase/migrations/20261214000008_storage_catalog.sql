-- Catalog image storage for free plan (1 GB total).
-- Max file size: 50 KB. Public read by URL. Uploads via service_role only.
-- Run in Supabase → SQL Editor → Run.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'catalog',
  'catalog',
  true,
  51200,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public bucket: downloads by URL need no SELECT policy.
-- Do not open insert/update/delete to anon — admin API uses service_role.
drop policy if exists "catalog_public_read" on storage.objects;
drop policy if exists "catalog_anon_upload" on storage.objects;

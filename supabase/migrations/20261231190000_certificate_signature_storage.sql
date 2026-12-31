-- Private, single-purpose storage for the Admin certificate signature.
-- No public access and no table/data/RPC/Auth changes.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'b2b-certificate-assets',
  'b2b-certificate-assets',
  false,
  1048576,
  array['image/png', 'image/webp']::text[]
)
on conflict (id) do update
set
  public = false,
  file_size_limit = 1048576,
  allowed_mime_types = array['image/png', 'image/webp']::text[];

drop policy if exists "certificate signature service role only" on storage.objects;
create policy "certificate signature service role only"
on storage.objects
for all
to service_role
using (bucket_id = 'b2b-certificate-assets')
with check (bucket_id = 'b2b-certificate-assets');

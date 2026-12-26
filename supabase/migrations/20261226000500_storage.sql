insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('wishlist-media', 'wishlist-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "El admin lista archivos" on storage.objects for select to authenticated
  using (bucket_id = 'wishlist-media' and (select private.is_admin()));
create policy "El admin sube archivos" on storage.objects for insert to authenticated
  with check (bucket_id = 'wishlist-media' and (select private.is_admin()));
create policy "El admin elimina archivos" on storage.objects for delete to authenticated
  using (bucket_id = 'wishlist-media' and (select private.is_admin()));

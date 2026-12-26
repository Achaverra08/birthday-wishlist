create function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from private.admins where user_id = (select auth.uid())) $$;

revoke execute on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

-- El panel la consulta para distinguir a un administrador de cualquier otra cuenta.
create function public.is_admin() returns boolean
language sql stable security invoker set search_path = ''
as $$ select private.is_admin() $$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

revoke all on all tables in schema public from anon, authenticated;
revoke all on private.admins from anon, authenticated;

-- Invitados: solo lectura, y del regalo solo si está disponible, nunca su estado interno.
grant select on public.wishlist_settings, public.categories, public.gift_photos, public.payment_methods to anon;
grant select (id, name, description, approx_price, specs, purchase_url, category_id, priority, is_published,
  position, savings_goal, savings_current, is_available) on public.gifts to anon;

create policy "Todos leen los textos" on public.wishlist_settings for select to anon, authenticated using (true);
create policy "Todos leen las categorías" on public.categories for select to anon, authenticated using (true);
create policy "Todos leen los regalos publicados" on public.gifts for select to anon, authenticated using (is_published);
create policy "Todos leen fotos de regalos publicados" on public.gift_photos for select to anon, authenticated
  using (exists (select 1 from public.gifts g where g.id = gift_id and g.is_published));
create policy "Todos leen las cuentas visibles" on public.payment_methods for select to anon, authenticated using (is_visible);

-- Administrador: `status` y las reservas cambian solo mediante funciones.
grant select, update on public.wishlist_settings to authenticated;
grant select, insert, update, delete on public.categories, public.gift_photos, public.payment_methods to authenticated;
grant select, delete on public.gifts to authenticated;
grant insert (id, name, description, approx_price, specs, purchase_url, category_id, priority, is_published, position, savings_goal, savings_current),
  update (name, description, approx_price, specs, purchase_url, category_id, priority, is_published, position, savings_goal, savings_current)
  on public.gifts to authenticated;
grant select on public.reservations to authenticated;

create policy "El admin edita los textos" on public.wishlist_settings for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "El admin gestiona categorías" on public.categories for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "El admin gestiona regalos" on public.gifts for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "El admin gestiona fotos" on public.gift_photos for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "El admin gestiona cuentas" on public.payment_methods for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "El admin lee reservas" on public.reservations for select to authenticated
  using ((select private.is_admin()));

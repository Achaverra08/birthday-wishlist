-- Avisa qué regalo cambió, sin nombres ni contactos. Los regalos ocultos no generan avisos.
create function private.announce_gift_change() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare v_gift public.gifts := case when tg_op = 'DELETE' then old else new end;
begin
  if v_gift.is_published or (tg_op = 'UPDATE' and old.is_published) then
    perform realtime.send(
      jsonb_build_object('gift_id', v_gift.id, 'is_available', tg_op <> 'DELETE' and v_gift.is_published and v_gift.status = 'available'),
      'gift_changed', 'wishlist', true);
  end if;
  return null;
end $$;
revoke execute on function private.announce_gift_change() from public, anon, authenticated;

create trigger announce_gift_change after insert or update or delete on public.gifts
  for each row execute function private.announce_gift_change();

-- Canal privado de solo escucha: al no existir política de inserción, nadie puede enviar avisos falsos.
create policy "Todos escuchan los cambios de la lista" on realtime.messages for select to anon, authenticated
  using ((select realtime.topic()) = 'wishlist' and extension = 'broadcast');

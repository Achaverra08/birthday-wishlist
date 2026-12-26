-- Identifica el mismo contacto aunque se escriba distinto: correo en minúsculas o últimos 10 dígitos del teléfono.
create function private.contact_key(p_contact text) returns text
language sql immutable set search_path = ''
as $$
  select case
    when p_contact ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then lower(p_contact)
    when p_contact ~ '^[+0-9() .-]+$' and char_length(regexp_replace(p_contact, '\D', '', 'g')) between 7 and 15
      then right(regexp_replace(p_contact, '\D', '', 'g'), 10)
  end
$$;

create function public.reserve_gift(p_gift_id uuid, p_request_id uuid, p_guest_name text, p_guest_contact text)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_name text := btrim(p_guest_name);
  v_contact text := btrim(p_guest_contact);
  v_key text := private.contact_key(btrim(p_guest_contact));
begin
  if p_gift_id is null or p_request_id is null or v_name is null or char_length(v_name) not between 2 and 80
     or v_key is null or char_length(v_contact) not between 7 and 120 then
    return 'invalid_data';
  end if;

  -- Ordena las peticiones del mismo contacto para que el límite y los reintentos sean exactos.
  perform pg_advisory_xact_lock(hashtextextended(v_key, 0));

  if exists (select 1 from public.reservations
             where request_id = p_request_id and gift_id = p_gift_id and contact_key = v_key and released_at is null) then
    return 'reserved';
  end if;

  if (select count(*) from public.reservations where contact_key = v_key and released_at is null) >= 3 then
    return 'limit_reached';
  end if;

  -- Operación atómica: si dos personas llegan a la vez, solo una encuentra el regalo disponible.
  update public.gifts set status = 'reserved'
   where id = p_gift_id and status = 'available' and is_published and savings_goal is null;
  if not found then
    return 'unavailable';
  end if;

  insert into public.reservations (gift_id, request_id, guest_name, guest_contact, contact_key)
  values (p_gift_id, p_request_id, v_name, v_contact, v_key);
  return 'reserved';
exception when unique_violation then
  return 'unavailable';
end $$;

create function private.require_admin() returns void
language plpgsql stable security definer set search_path = ''
as $$ begin
  if not private.is_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
end $$;

create function public.release_reservation(p_gift_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$ begin
  perform private.require_admin();
  update public.gifts set status = 'available' where id = p_gift_id and status = 'reserved';
  if not found then raise exception 'El regalo no está apartado' using errcode = 'P0001'; end if;
  update public.reservations set released_at = now() where gift_id = p_gift_id and released_at is null;
end $$;

create function public.mark_gift_received(p_gift_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$ begin
  perform private.require_admin();
  update public.gifts set status = 'received' where id = p_gift_id and status <> 'received';
end $$;

create function public.undo_gift_received(p_gift_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$ begin
  perform private.require_admin();
  update public.gifts set status = case
      when exists (select 1 from public.reservations r where r.gift_id = p_gift_id and r.released_at is null)
      then 'reserved'::public.gift_status else 'available'::public.gift_status end
   where id = p_gift_id and status = 'received';
end $$;

-- Guarda el regalo y sus fotos juntos: o cambia todo, o no cambia nada. Corre con los permisos de quien llama.
create function public.save_gift(p_id uuid, p_gift jsonb, p_photos jsonb) returns uuid
language plpgsql security invoker set search_path = ''
as $$
declare v_id uuid := coalesce(p_id, gen_random_uuid());
begin
  perform private.require_admin();
  if p_id is null then
    insert into public.gifts (id, name, position)
    values (v_id, p_gift ->> 'name', (select coalesce(max(position), 0) + 1 from public.gifts));
  end if;
  update public.gifts set
    name = p_gift ->> 'name',
    description = coalesce(p_gift ->> 'description', ''),
    approx_price = (p_gift ->> 'approx_price')::integer,
    specs = coalesce(p_gift -> 'specs', '[]'),
    purchase_url = p_gift ->> 'purchase_url',
    category_id = (p_gift ->> 'category_id')::uuid,
    priority = (p_gift ->> 'priority')::public.gift_priority,
    is_published = (p_gift ->> 'is_published')::boolean,
    savings_goal = (p_gift ->> 'savings_goal')::integer,
    savings_current = coalesce((p_gift ->> 'savings_current')::integer, 0)
  where id = v_id;
  if not found then raise exception 'El regalo ya no existe' using errcode = 'P0002'; end if;
  delete from public.gift_photos where gift_id = v_id;
  insert into public.gift_photos (gift_id, url, alt, position)
  select v_id, photo ->> 'url', coalesce(photo ->> 'alt', ''), ordinality
  from jsonb_array_elements(coalesce(p_photos, '[]')) with ordinality as t (photo, ordinality);
  return v_id;
end $$;

create function private.protect_reserved_gift() returns trigger
language plpgsql set search_path = ''
as $$ begin
  if old.status = 'reserved' then
    raise exception 'Libera la reserva antes de eliminar el regalo' using errcode = 'P0001';
  end if;
  return old;
end $$;
create trigger protect_reserved_gift before delete on public.gifts
  for each row execute function private.protect_reserved_gift();

revoke execute on all functions in schema public from public, anon, authenticated;
revoke execute on all functions in schema private from public, anon, authenticated;
grant execute on function private.is_admin(), private.require_admin() to authenticated;
grant execute on function public.reserve_gift(uuid, uuid, text, text) to anon, authenticated;
grant execute on function public.is_admin(), public.release_reservation(uuid), public.mark_gift_received(uuid),
  public.undo_gift_received(uuid), public.save_gift(uuid, jsonb, jsonb) to authenticated;

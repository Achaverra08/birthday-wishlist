-- Avisa al celular del administrador con ntfy cuando alguien aparta un regalo.
-- El tema es secreto: se guarda en la base y nunca en este repositorio.
do $$ begin
  if exists (select 1 from pg_available_extensions where name = 'pg_net') then create extension if not exists pg_net; end if;
end $$;

create table private.phone_alerts (topic text primary key check (topic ~ '^[A-Za-z0-9_-]{16,64}$'));
alter table private.phone_alerts enable row level security;
revoke all on private.phone_alerts from public, anon, authenticated;

create function private.send_phone_alert(p_title text, p_message text) returns void
language plpgsql security definer set search_path = ''
as $$ begin
  perform net.http_post(
    url := 'https://ntfy.sh/',
    body := jsonb_build_object('topic', topic, 'title', p_title, 'message', p_message, 'tags', jsonb_build_array('gift'),
      'click', 'https://achaverra08.github.io/birthday-wishlist/admin'))
  from private.phone_alerts;
end $$;
revoke execute on function private.send_phone_alert(text, text) from public, anon, authenticated;

-- Sin nombre ni contacto del invitado: esos datos solo se ven en el panel.
create function private.alert_reservation() returns trigger
language plpgsql security definer set search_path = ''
as $$ begin
  perform private.send_phone_alert('Apartaron un regalo', (select name from public.gifts where id = new.gift_id));
  return new;
exception when others then
  raise warning 'No se pudo enviar el aviso: %', sqlerrm;
  return new;
end $$;
revoke execute on function private.alert_reservation() from public, anon, authenticated;

create trigger alert_reservation after insert on public.reservations
for each row execute function private.alert_reservation();

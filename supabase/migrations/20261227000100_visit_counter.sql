-- Visitas por día. Solo un número: no se guarda quién entró, ni su dirección, ni su equipo.
create table private.daily_visits (day date primary key, visits integer not null default 0 check (visits >= 0));
alter table private.daily_visits enable row level security;
revoke all on private.daily_visits from public, anon, authenticated;

create function public.count_visit() returns void
language sql security definer set search_path = ''
as $$
  insert into private.daily_visits as counter (day, visits) values ((now() at time zone 'America/Bogota')::date, 1)
  on conflict (day) do update set visits = counter.visits + 1
$$;

create function public.visit_totals() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$ begin
  perform private.require_admin();
  return (select jsonb_build_object(
    'total', coalesce(sum(visits), 0),
    'today', coalesce(sum(visits) filter (where day = (now() at time zone 'America/Bogota')::date), 0))
  from private.daily_visits);
end $$;

revoke execute on function public.count_visit(), public.visit_totals() from public, anon, authenticated;
grant execute on function public.count_visit() to anon, authenticated;
grant execute on function public.visit_totals() to authenticated;

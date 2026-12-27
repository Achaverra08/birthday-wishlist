-- Un regalo puede tener varios lugares donde comprarlo: [{ "label", "url", "price" }].
-- purchase_url queda sin uso; sus enlaces se copian a purchase_options.
alter table public.gifts add column purchase_options jsonb not null default '[]'
  constraint purchase_options_are_safe check (
    jsonb_typeof(purchase_options) = 'array' and jsonb_array_length(purchase_options) <= 10 and length(purchase_options::text) <= 8000
    and not jsonb_path_exists(purchase_options, '$[*] ? (!(@.url like_regex "^https?://"))')
    and not jsonb_path_exists(purchase_options, '$[*] ? (!(@.label like_regex "[^ ]"))')
    and not jsonb_path_exists(purchase_options, '$[*].price ? (@.type() != "null" && @.type() != "number")')
  );
update public.gifts set purchase_options = jsonb_build_array(jsonb_build_object('label', 'Ver en la tienda', 'url', purchase_url, 'price', approx_price))
where purchase_url is not null;

grant select (purchase_options) on public.gifts to anon;
grant insert (purchase_options), update (purchase_options) on public.gifts to authenticated;

create or replace function public.save_gift(p_id uuid, p_gift jsonb, p_photos jsonb) returns uuid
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
    purchase_options = coalesce(p_gift -> 'purchase_options', '[]'),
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

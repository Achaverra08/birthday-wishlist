-- Nada queda expuesto por defecto: cada permiso se concede de forma explícita en la migración de seguridad.
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres revoke execute on functions from public;
alter default privileges for role postgres in schema public revoke execute on functions from anon, authenticated;

create schema if not exists private;
revoke all on schema private from public;

create table private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create type public.gift_priority as enum ('high', 'medium', 'low');
create type public.gift_status as enum ('available', 'reserved', 'received');

create table public.wishlist_settings (
  id boolean primary key default true check (id),
  title text not null check (char_length(title) between 1 and 60),
  intro text not null default '' check (char_length(intro) <= 120),
  message text not null default '' check (char_length(message) <= 600)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(btrim(name)) between 1 and 40),
  intro text not null default '' check (char_length(intro) <= 200),
  has_own_section boolean not null default false,
  position integer not null default 0
);

create table public.gifts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  approx_price integer check (approx_price >= 0),
  specs jsonb not null default '[]' check (jsonb_typeof(specs) = 'array' and jsonb_array_length(specs) <= 20),
  purchase_url text check (purchase_url ~ '^https?://' and char_length(purchase_url) <= 1000),
  category_id uuid references public.categories (id) on delete set null,
  priority public.gift_priority not null default 'medium',
  is_published boolean not null default true,
  position integer not null default 0,
  savings_goal integer check (savings_goal > 0),
  savings_current integer not null default 0 check (savings_current >= 0),
  status public.gift_status not null default 'available',
  is_available boolean generated always as (status = 'available') stored,
  created_at timestamptz not null default now(),
  -- Una meta de ahorro recibe aportes de varias personas, así que nadie puede apartarla.
  constraint savings_goal_is_not_reservable check (savings_goal is null or status <> 'reserved')
);
create index gifts_category_id_idx on public.gifts (category_id);
create index gifts_priority_idx on public.gifts (priority);

create table public.gift_photos (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references public.gifts (id) on delete cascade,
  url text not null check (url ~ '^https://' and char_length(url) <= 1000),
  alt text not null default '' check (char_length(alt) <= 200),
  position integer not null default 0
);
create index gift_photos_gift_id_position_idx on public.gift_photos (gift_id, position);

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references public.gifts (id) on delete cascade,
  request_id uuid not null unique,
  guest_name text not null check (char_length(btrim(guest_name)) between 2 and 80),
  guest_contact text not null check (char_length(guest_contact) between 7 and 120),
  contact_key text not null,
  reserved_at timestamptz not null default now(),
  released_at timestamptz
);
create unique index one_active_reservation_per_gift on public.reservations (gift_id) where released_at is null;
create index reservations_active_contact_idx on public.reservations (contact_key) where released_at is null;

create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  provider text not null check (char_length(btrim(provider)) between 1 and 60),
  account_type text not null default '' check (char_length(account_type) <= 40),
  account_number text not null check (char_length(btrim(account_number)) between 1 and 40),
  holder_name text not null check (char_length(btrim(holder_name)) between 1 and 80),
  qr_url text check (qr_url ~ '^https://'),
  is_visible boolean not null default true,
  position integer not null default 0
);

-- Cerradas desde el primer momento; las políticas llegan en la siguiente migración.
alter table private.admins enable row level security;
alter table public.wishlist_settings enable row level security;
alter table public.categories enable row level security;
alter table public.gifts enable row level security;
alter table public.gift_photos enable row level security;
alter table public.reservations enable row level security;
alter table public.payment_methods enable row level security;

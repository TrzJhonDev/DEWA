-- DEWA · Paso 3.2: esquema inicial con Row Level Security (RLS)
--
-- Cómo aplicarlo: Supabase → SQL Editor → New query → pega todo este archivo → Run.
-- Se puede correr una sola vez (crea tablas nuevas). Para cambios futuros, crea otro archivo
-- en supabase/migrations/ con fecha más nueva; no edites este.
--
-- Idea general:
-- · El anfitrión (rol "authenticated") solo ve y edita lo suyo, y solo ciertas columnas.
-- · Los invitados (rol "anon") no tocan la base: todo entra por rutas del servidor.
-- · plan, status y published_content solo los cambia el servidor (llave secreta) tras un pago verificado.

-- ─────────────────────────────────────────────────────────────
-- EVENTOS
-- ─────────────────────────────────────────────────────────────
create table public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users on delete cascade,
  -- Dirección pública: /i/<slug>. Solo minúsculas, números y guiones ("sofia-xv-2027").
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 60),
  event_type text not null default 'xv',
  theme_id text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  plan text check (plan in ('basico', 'premium', 'gala')),
  content jsonb not null default '{}'::jsonb,        -- borrador que edita el anfitrión
  published_content jsonb,                           -- copia congelada que ven los invitados
  timezone text not null default 'America/Mexico_City',
  event_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index events_owner_id_idx on public.events (owner_id);

-- ─────────────────────────────────────────────────────────────
-- INVITADOS (para invitaciones con nombre: /i/<slug>?t=<token>)
-- ─────────────────────────────────────────────────────────────
create table public.guests (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  max_companions int not null default 0 check (max_companions between 0 and 10),
  token text unique not null default encode(extensions.gen_random_bytes(12), 'hex'),
  phone text,
  created_at timestamptz not null default now()
);
create index guests_event_id_idx on public.guests (event_id);

-- ─────────────────────────────────────────────────────────────
-- CONFIRMACIONES (RSVP)
-- ─────────────────────────────────────────────────────────────
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  guest_id uuid references public.guests on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  attending boolean not null,
  companions int not null default 0 check (companions between 0 and 10),
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now()
);
create index rsvps_event_id_idx on public.rsvps (event_id);
create index rsvps_guest_id_idx on public.rsvps (guest_id);

-- ─────────────────────────────────────────────────────────────
-- PAGOS
-- ─────────────────────────────────────────────────────────────
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  provider text not null,
  provider_ref text unique,                -- evita procesar dos veces el mismo pago
  plan text not null check (plan in ('basico', 'premium', 'gala')),
  amount numeric not null check (amount >= 0),
  currency text not null,
  status text not null,
  created_at timestamptz not null default now()
);
create index payments_event_id_idx on public.payments (event_id);

-- ─────────────────────────────────────────────────────────────
-- updated_at se pone solo en cada cambio (el navegador no lo controla)
-- ─────────────────────────────────────────────────────────────
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger events_set_updated_at
  before update on public.events
  for each row execute function public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- PERMISOS POR TABLA Y COLUMNA
-- Se quitan todos y se dan solo los necesarios (no depender de los permisos por defecto).
-- ─────────────────────────────────────────────────────────────
revoke all on public.events, public.guests, public.rsvps, public.payments from anon, authenticated;
revoke execute on function public.set_updated_at() from public, anon, authenticated;

-- El servidor (llave secreta) puede todo.
grant all on public.events, public.guests, public.rsvps, public.payments to service_role;

-- Eventos: el anfitrión lee los suyos, los crea como borrador y edita solo estas columnas.
-- No puede escribir plan, status ni published_content (ni al crear ni al editar).
grant select on public.events to authenticated;
grant insert (owner_id, slug, event_type, theme_id, content, timezone, event_date) on public.events to authenticated;
grant update (content, theme_id, event_date, timezone) on public.events to authenticated;

-- Invitados: el anfitrión gestiona la lista completa de sus eventos.
grant select, insert, update, delete on public.guests to authenticated;

-- Confirmaciones y pagos: el anfitrión solo los lee.
grant select on public.rsvps, public.payments to authenticated;

-- ─────────────────────────────────────────────────────────────
-- SEGURIDAD POR FILA (RLS): cada quien solo ve sus filas
-- (select auth.uid()) se evalúa una vez por consulta en vez de una vez por fila.
-- ─────────────────────────────────────────────────────────────
alter table public.events   enable row level security;
alter table public.guests   enable row level security;
alter table public.rsvps    enable row level security;
alter table public.payments enable row level security;

create policy "dueño ve sus eventos" on public.events
  for select to authenticated
  using ((select auth.uid()) = owner_id);

create policy "dueño crea eventos" on public.events
  for insert to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "dueño edita sus eventos" on public.events
  for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "dueño gestiona invitados" on public.guests
  for all to authenticated
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.events e where e.id = event_id and e.owner_id = (select auth.uid())));

create policy "dueño ve confirmaciones" on public.rsvps
  for select to authenticated
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = (select auth.uid())));

create policy "dueño ve sus pagos" on public.payments
  for select to authenticated
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = (select auth.uid())));

-- Los invitados NO tocan la base directamente: las confirmaciones entran por una ruta del servidor (Paso 3.8).

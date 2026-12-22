-- Tabulador: lo que se le paga a cada operador por ruta, según el cliente y el tipo de unidad.
-- Lo que paga el cliente sale de su tarifa en Clientes (no se repite aquí).
-- Con esto la app calcula la nómina de la semana que aún no se paga.
-- Ejecutar una vez en Supabase → SQL Editor (después de bitacora.sql).

create table if not exists public.tabulador (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  cliente_id    text not null,           -- nombre del cliente (igual que rutas.cliente_id)
  operador      text not null,           -- nombre del operador (igual que rutas.operador)
  tipo_unidad   text not null,           -- Moto, Sedán, Small Van, Van, Large Van, Otro
  pago_operador numeric(12,2) not null check (pago_operador >= 0),  -- por cada ruta
  notas         text,
  unique (cliente_id, operador, tipo_unidad)
);

-- Solo usuarios con sesión pueden leer y escribir
alter table public.tabulador enable row level security;
drop policy if exists "solo_usuarios" on public.tabulador;
create policy "solo_usuarios" on public.tabulador
  for all to authenticated using (true) with check (true);

-- Cada alta, cambio o borrado queda en la Bitácora
drop trigger if exists bitacora_cambios on public.tabulador;
create trigger bitacora_cambios after insert or update or delete on public.tabulador
  for each row execute function public.registrar_cambio();

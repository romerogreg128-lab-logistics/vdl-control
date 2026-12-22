-- Movimientos de caja que no son facturas ni gastos: aportaciones y retiros del dueño,
-- y saldos reales del banco para cuadrar la caja calculada. Correr después de bitacora.sql.
create table if not exists public.movimientos_caja (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  fecha      date not null,
  tipo       text not null check (tipo in ('Aportación', 'Retiro', 'Saldo en banco')),
  monto      numeric(14,2) not null,
  notas      text
);
create index if not exists movimientos_caja_fecha_idx on public.movimientos_caja (fecha);

alter table public.movimientos_caja enable row level security;
drop policy if exists "movimientos_caja_app" on public.movimientos_caja;
create policy "movimientos_caja_app" on public.movimientos_caja
  for all to anon, authenticated using (true) with check (true);

drop trigger if exists bitacora_cambios on public.movimientos_caja;
create trigger bitacora_cambios after insert or update or delete on public.movimientos_caja
  for each row execute function public.registrar_cambio();

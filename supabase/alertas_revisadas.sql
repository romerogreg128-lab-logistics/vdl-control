-- Alertas que la persona de administración revisó y marcó como correctas ("No es error").
-- La clave incluye los registros involucrados: si cambian, la alerta vuelve a aparecer.
-- Ejecutar una vez en Supabase → SQL Editor (después de bitacora.sql).
create table if not exists public.alertas_revisadas (
  id         uuid primary key default gen_random_uuid(),
  clave      text not null unique,
  nota       text,
  usuario    text default (auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
alter table public.alertas_revisadas enable row level security;
drop policy if exists "solo_usuarios" on public.alertas_revisadas;
create policy "solo_usuarios" on public.alertas_revisadas
  for all to authenticated using (true) with check (true);
drop trigger if exists bitacora_cambios on public.alertas_revisadas;
create trigger bitacora_cambios after insert or update or delete on public.alertas_revisadas
  for each row execute function public.registrar_cambio();

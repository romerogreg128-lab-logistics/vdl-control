-- Bitácora: guarda cada alta, cambio y borrado en las tablas de la app, con quién lo hizo,
-- cuándo, y cómo estaba el registro antes y después. Ejecutar una vez en Supabase → SQL Editor.
-- El usuario sale de la sesión (correo) o, si no hay, del encabezado x-usuario que manda la app.

create table if not exists public.bitacora (
  id          bigint generated always as identity primary key,
  fecha       timestamptz not null default now(),
  tabla       text not null,
  accion      text not null,           -- INSERT | UPDATE | DELETE
  registro_id text,
  usuario     text,
  antes       jsonb,
  despues     jsonb
);
create index if not exists bitacora_fecha_idx    on public.bitacora (fecha desc);
create index if not exists bitacora_registro_idx on public.bitacora (tabla, registro_id);

-- La app puede leerla, pero nadie puede editarla ni borrarla desde la app:
-- solo la escribe el trigger de abajo
alter table public.bitacora enable row level security;
drop policy if exists "bitacora_leer" on public.bitacora;
create policy "bitacora_leer" on public.bitacora for select to anon, authenticated using (true);

create or replace function public.registrar_cambio() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  quien text;
  fila  jsonb := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
begin
  begin
    quien := coalesce(
      nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'email',
      nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-usuario');
  exception when others then
    quien := null;
  end;
  -- Si la bitácora fallara, el cambio del usuario se guarda de todos modos
  begin
    insert into public.bitacora (tabla, accion, registro_id, usuario, antes, despues)
    values (tg_table_name, tg_op, fila ->> 'id', coalesce(quien, 'sin usuario'),
            case when tg_op <> 'INSERT' then to_jsonb(old) end,
            case when tg_op <> 'DELETE' then to_jsonb(new) end);
  exception when others then
    raise warning 'bitacora: %', sqlerrm;
  end;
  return null;
end $$;

do $$
declare t text;
begin
  foreach t in array array['rutas', 'gastos', 'ingresos', 'prestamos', 'clientes', 'operadores', 'unidades', 'maniobras'] loop
    if to_regclass('public.' || t) is not null then
      execute format('drop trigger if exists bitacora_cambios on public.%I', t);
      execute format('create trigger bitacora_cambios after insert or update or delete on public.%I for each row execute function public.registrar_cambio()', t);
    end if;
  end loop;
end $$;

-- Candado en rutas.id: la BD rechaza cualquier ruta con un ID que ya existe,
-- aunque alguien vuelva a subir una versión vieja de la app.
-- La app reintenta con un ID nuevo cuando la BD lo rechaza (insertRutas en VDLFin.jsx).
-- Ejecutar una vez en Supabase → SQL Editor. Si ya existe, no hace nada.

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.rutas'::regclass
      and contype in ('p', 'u')
      and pg_get_constraintdef(oid) ilike '%(id)'
  ) then
    alter table public.rutas add constraint rutas_id_unico unique (id);
  end if;
end $$;

-- Debe mostrar una fila con PRIMARY KEY (id) o UNIQUE (id)
select conname, pg_get_constraintdef(oid) as definicion
from pg_constraint
where conrelid = 'public.rutas'::regclass
  and contype in ('p', 'u');

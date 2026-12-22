-- Cierra la base: solo usuarios con sesión (cuentas de Supabase Auth) pueden leer y escribir.
-- La llave pública que trae la página deja de servir para entrar a los datos.
-- Correr SOLO después de publicar el login con cuentas y comprobar que todos pueden entrar.

do $$
declare t text; p record;
begin
  foreach t in array array['rutas','gastos','ingresos','prestamos','clientes','operadores','unidades','maniobras','movimientos_caja','alertas_revisadas','tabulador','bitacora'] loop
    if to_regclass('public.' || t) is null then continue; end if;
    execute format('alter table public.%I enable row level security', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;
    if t = 'bitacora' then
      -- La bitácora solo se lee; la escribe el trigger
      execute 'create policy "solo_usuarios_leer" on public.bitacora for select to authenticated using (true)';
    else
      execute format('create policy "solo_usuarios" on public.%I for all to authenticated using (true) with check (true)', t);
    end if;
  end loop;
end $$;

-- Archivos de facturas (PDF/XML): solo usuarios con sesión pueden subirlos o cambiarlos
do $$
declare p record;
begin
  for p in select policyname from pg_policies
           where schemaname = 'storage' and tablename = 'objects'
             and (coalesce(qual, '') || coalesce(with_check, '')) like '%facturas-pdf%'
             and policyname <> 'facturas_usuarios' loop
    execute format('drop policy %I on storage.objects', p.policyname);
  end loop;
end $$;
drop policy if exists "facturas_usuarios" on storage.objects;
create policy "facturas_usuarios" on storage.objects for all to authenticated
  using (bucket_id = 'facturas-pdf') with check (bucket_id = 'facturas-pdf');

-- Verificación: cada tabla debe mostrar solo políticas para "authenticated"
select tablename, policyname, roles from pg_policies
where schemaname = 'public' and tablename in ('rutas','gastos','ingresos','prestamos','clientes','operadores','unidades','maniobras','movimientos_caja','alertas_revisadas','tabulador','bitacora')
order by tablename;

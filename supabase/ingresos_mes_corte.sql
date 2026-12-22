-- Mes de corte del cliente (26 del mes anterior → 25 del mes) al que pertenece cada factura.
-- 'YYYY-MM' = corte que termina el 25 de ese mes · 'nota' = no es ingreso de operación (solo nota).
-- El Estado de resultados agrupa por este campo; si está vacío, lo deduce de la descripción.
-- Ejecutar una vez en Supabase → SQL Editor.
alter table public.ingresos add column if not exists mes_corte text;

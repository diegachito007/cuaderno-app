-- Pruebas de seguridad del hito H1.
-- Ejecutar con: npx supabase test db
begin;
create extension if not exists pgtap with schema extensions;

select plan(14);

-- Usuarios de prueba ----------------------------------------------------------
insert into auth.users (id, email, raw_user_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'docente.a@prueba.ec', '{"nombres":"Ana","apellidos":"Pérez"}'),
  ('22222222-2222-2222-2222-222222222222', 'docente.b@prueba.ec', '{"full_name":"Bruno Díaz"}'),
  ('33333333-3333-3333-3333-333333333333', 'admin@prueba.ec', '{}'),
  ('44444444-4444-4444-4444-444444444444', 'tramposo@prueba.ec', '{"rol":"super_admin","es_super_admin":true}');

insert into public.administradores_plataforma (user_id)
values ('33333333-3333-3333-3333-333333333333');

-- Alta ------------------------------------------------------------------------
select is(
  (select count(*)::int from public.perfiles where correo like '%@prueba.ec'),
  4, 'el alta crea un perfil por cada usuario');

select is(
  (select nombres || ' ' || apellidos from public.perfiles where id = '11111111-1111-1111-1111-111111111111'),
  'Ana Pérez', 'toma nombres y apellidos del registro');

select is(
  (select nombres from public.perfiles where id = '22222222-2222-2222-2222-222222222222'),
  'Bruno Díaz', 'toma el nombre completo de Google');

-- Docente A -------------------------------------------------------------------
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', true);

select is((select count(*)::int from public.perfiles), 1, 'A solo ve su propio perfil');
select is(public.es_super_admin(), false, 'A no es super_admin');

select throws_ok(
  $$ select * from public.administradores_plataforma $$,
  '42501', null, 'A no puede leer la tabla de super_admins');

select throws_ok(
  $$ insert into public.administradores_plataforma (user_id) values ('11111111-1111-1111-1111-111111111111') $$,
  '42501', null, 'A no puede hacerse super_admin');

update public.perfiles set nombres = 'Ana María' where id = '11111111-1111-1111-1111-111111111111';
select is(
  (select nombres from public.perfiles where id = '11111111-1111-1111-1111-111111111111'),
  'Ana María', 'A edita sus nombres');

select throws_ok(
  $$ update public.perfiles set correo = 'otro@prueba.ec' where id = '11111111-1111-1111-1111-111111111111' $$,
  '42501', null, 'A no puede cambiar el correo del perfil');

select throws_ok(
  $$ delete from public.perfiles where id = '11111111-1111-1111-1111-111111111111' $$,
  '42501', null, 'A no puede borrar su perfil');

-- Intenta editar el perfil de B: la RLS lo ignora sin error.
update public.perfiles set nombres = 'Hackeado' where id = '22222222-2222-2222-2222-222222222222';

-- Usuario con metadata falsa --------------------------------------------------
select set_config('request.jwt.claims', '{"sub":"44444444-4444-4444-4444-444444444444","role":"authenticated"}', true);
select is(public.es_super_admin(), false, 'la metadata del usuario no da privilegios');

-- Super_admin -----------------------------------------------------------------
select set_config('request.jwt.claims', '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated"}', true);
select is(public.es_super_admin(), true, 'el super_admin se reconoce desde la tabla');
select is(
  (select count(*)::int from public.perfiles where correo like '%@prueba.ec'),
  4, 'el super_admin lee todos los perfiles');

-- Verificación final como dueño de la base -------------------------------------
reset role;
select is(
  (select nombres from public.perfiles where id = '22222222-2222-2222-2222-222222222222'),
  'Bruno Díaz', 'A no pudo editar el perfil de B');

select * from finish();
rollback;

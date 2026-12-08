-- =============================================================================
-- H1: cuentas, perfiles y super_admin
--
-- Principios (modelo, sección 13):
--   * El alta de usuario nunca falla.
--   * Nunca se autoriza con user_metadata: el super_admin vive en una tabla.
--   * Las columnas que el usuario no debe tocar se protegen con privilegios por columna.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Perfiles
-- -----------------------------------------------------------------------------
create table public.perfiles (
  id             uuid primary key references auth.users (id) on delete cascade,
  correo         text not null default '',
  nombres        text not null default '' check (char_length(nombres) <= 120),
  apellidos      text not null default '' check (char_length(apellidos) <= 120),
  creado_en      timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

comment on table public.perfiles is
  'Un perfil por cuenta. Lo crea el trigger de alta; el usuario solo edita nombres y apellidos.';

alter table public.perfiles enable row level security;

-- -----------------------------------------------------------------------------
-- Super_admin: tabla sin políticas, inaccesible desde la API.
-- Se administra solo desde el editor SQL del panel de Supabase.
-- -----------------------------------------------------------------------------
create table public.administradores_plataforma (
  user_id   uuid primary key references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now()
);

comment on table public.administradores_plataforma is
  'Super_admins de la plataforma. Sin políticas RLS: ni anon ni authenticated pueden leerla ni escribirla.';

alter table public.administradores_plataforma enable row level security;
revoke all on public.administradores_plataforma from anon, authenticated;

create or replace function public.es_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.administradores_plataforma
    where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.es_super_admin() from public, anon;
grant execute on function public.es_super_admin() to authenticated;

-- -----------------------------------------------------------------------------
-- Privilegios y políticas de perfiles
-- -----------------------------------------------------------------------------
revoke all on public.perfiles from anon, authenticated;
grant select on public.perfiles to authenticated;
grant update (nombres, apellidos) on public.perfiles to authenticated;
-- Sin insert ni delete para el cliente: el alta la hace el trigger
-- y el borrado ocurre en cascada al eliminar la cuenta.

create policy "perfiles: leer el propio"
  on public.perfiles for select to authenticated
  using (id = (select auth.uid()));

create policy "perfiles: el super_admin lee todos"
  on public.perfiles for select to authenticated
  using ((select public.es_super_admin()));

create policy "perfiles: editar el propio"
  on public.perfiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- -----------------------------------------------------------------------------
-- Fecha de última edición
-- -----------------------------------------------------------------------------
create or replace function public.tocar_actualizado_en()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.actualizado_en := now();
  return new;
end;
$$;

create trigger perfiles_actualizado_en
  before update on public.perfiles
  for each row execute function public.tocar_actualizado_en();

-- -----------------------------------------------------------------------------
-- Alta de usuario: crea el perfil y NUNCA lanza error.
-- Si algo falla, deja un aviso en el registro y la cuenta se crea igual.
-- -----------------------------------------------------------------------------
create or replace function public.alta_de_usuario()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  begin
    insert into public.perfiles (id, correo, nombres, apellidos)
    values (
      new.id,
      coalesce(new.email, ''),
      left(btrim(coalesce(meta ->> 'nombres', meta ->> 'given_name', meta ->> 'full_name', meta ->> 'name', '')), 120),
      left(btrim(coalesce(meta ->> 'apellidos', meta ->> 'family_name', '')), 120)
    )
    on conflict (id) do nothing;
  exception when others then
    raise warning 'alta_de_usuario: no se pudo crear el perfil de %: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;

create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.alta_de_usuario();

-- -----------------------------------------------------------------------------
-- Si el usuario cambia su correo en Auth, se refleja en el perfil.
-- -----------------------------------------------------------------------------
create or replace function public.sincronizar_correo()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    update public.perfiles set correo = coalesce(new.email, '') where id = new.id;
  exception when others then
    raise warning 'sincronizar_correo: %: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;

create trigger al_cambiar_correo
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function public.sincronizar_correo();

-- Las funciones de trigger no se exponen como RPC.
revoke execute on function public.alta_de_usuario() from public, anon, authenticated;
revoke execute on function public.sincronizar_correo() from public, anon, authenticated;
revoke execute on function public.tocar_actualizado_en() from public, anon, authenticated;

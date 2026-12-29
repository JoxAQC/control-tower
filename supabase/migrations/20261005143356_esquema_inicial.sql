-- Esquema inicial del Release 1 (ARQUITECTURA.md §6, §7 y ADR-007).
-- Las tablas de negocio solo se leen y escriben desde la API con la service role;
-- RLS queda habilitado sin políticas para anon/authenticated como segunda barrera.

-- ─── Tipos ────────────────────────────────────────────────────────────────────
create type public.rol as enum ('editor', 'cliente', 'consulta_interna');
create type public.plantilla as enum ('venta_comercial', 'gestion_comercial', 'produccion', 'sst');
create type public.estado_carga as enum ('validando', 'rechazada', 'publicada', 'reemplazada');

-- ─── Perfiles ─────────────────────────────────────────────────────────────────
create table public.profiles (
  id        uuid primary key references auth.users (id) on delete cascade,
  nombre    text not null,
  email     text not null,
  rol       public.rol not null default 'cliente',
  activo    boolean not null default true,
  creado_en timestamptz not null default now()
);

-- Crea el perfil al dar de alta un usuario. Nombre y rol vienen en user_metadata;
-- si no se indica rol, se asume el de menor privilegio.
create function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, nombre, email, rol)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nombre', split_part(new.email, '@', 1)),
    new.email,
    coalesce((new.raw_user_meta_data ->> 'rol')::public.rol, 'cliente')
  );
  return new;
end;
$$;

create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- ─── Cargas ───────────────────────────────────────────────────────────────────
create table public.cargas (
  id             uuid primary key default gen_random_uuid(),
  plantilla      public.plantilla not null,
  fecha_corte    date not null,
  archivo_path   text not null,
  nombre_archivo text not null,
  subido_por     uuid not null references public.profiles (id),
  estado         public.estado_carga not null default 'validando',
  errores        jsonb not null default '[]',
  advertencias   jsonb not null default '[]',
  -- Datos de cabecera de la plantilla (p. ej. tipo de cambio de "Proy. venta").
  metadatos      jsonb not null default '{}',
  creado_en      timestamptz not null default now(),
  publicado_en   timestamptz
);

-- A lo sumo una carga publicada por plantilla: es la que leen los paneles.
create unique index cargas_una_publicada_por_plantilla
  on public.cargas (plantilla) where estado = 'publicada';
create index cargas_plantilla_creado_en on public.cargas (plantilla, creado_en desc);

create view public.cargas_vigentes
with (security_invoker = true) as
  select * from public.cargas where estado = 'publicada';

-- Publica una carga (o vuelve a publicar una anterior) y reemplaza la vigente,
-- en una sola transacción para que los paneles nunca vean dos cortes mezclados.
create function public.publicar_carga(p_carga uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_plantilla public.plantilla;
begin
  select plantilla into v_plantilla
  from public.cargas
  where id = p_carga and estado in ('validando', 'reemplazada')
  for update;

  if not found then
    raise exception 'La carga % no existe o no se puede publicar', p_carga;
  end if;

  update public.cargas set estado = 'reemplazada'
  where plantilla = v_plantilla and estado = 'publicada';

  update public.cargas set estado = 'publicada', publicado_en = now()
  where id = p_carga;
end;
$$;

revoke execute on function public.publicar_carga(uuid) from public, anon, authenticated;
grant execute on function public.publicar_carga(uuid) to service_role;

-- ─── KPI Venta comercial ──────────────────────────────────────────────────────
create table public.venta_mensual (
  carga_id      uuid not null references public.cargas (id) on delete cascade,
  anio          smallint not null,
  mes           smallint not null check (mes between 1 and 12),
  meta_usd      numeric(14, 2),
  ejecutada_usd numeric(14, 2),
  ros_pct       numeric(8, 6),
  ros_usd       numeric(14, 2),
  primary key (carga_id, anio, mes)
);

create table public.ordenes_servicio (
  id                 bigint generated always as identity primary key,
  carga_id           uuid not null references public.cargas (id) on delete cascade,
  correlativo        integer,
  numero_os          text not null,
  descripcion        text,
  venta_usd          numeric(14, 2),
  costo_usd          numeric(14, 2),
  utilidad_usd       numeric(14, 2),
  roi                numeric(8, 6),
  ros                numeric(8, 6),
  fecha_adjudicacion date,
  estatus            text,
  proveedor          text
);
create index ordenes_servicio_carga on public.ordenes_servicio (carga_id);

-- ─── KPI Gestión comercial ────────────────────────────────────────────────────
create table public.cotizaciones (
  id                bigint generated always as identity primary key,
  carga_id          uuid not null references public.cargas (id) on delete cascade,
  codigo_ppto       text,
  especialidad      text,
  descripcion       text,
  numero_cotizacion text,
  solped            text,
  area              text,
  fecha_invitacion  date,
  fecha_entrega     date,
  probabilidad_cual text,
  probabilidad_num  numeric(4, 3),
  responsable       text,
  estado            text,
  resultado         text,
  proveedor         text
);
create index cotizaciones_carga on public.cotizaciones (carga_id);

create table public.requisiciones (
  id                   bigint generated always as identity primary key,
  carga_id             uuid not null references public.cargas (id) on delete cascade,
  especialidad         text,
  descripcion          text,
  area                 text,
  probabilidad_cual    text,
  probabilidad_num     numeric(4, 3),
  responsable          text,
  presupuesto_estimado numeric(14, 2),
  usuario              text,
  contacto             text,
  jefatura             text,
  fecha_requerimiento  date,
  fecha_inicio         date,
  fecha_fin            date,
  comentarios          text
);
create index requisiciones_carga on public.requisiciones (carga_id);

-- ─── Producción ───────────────────────────────────────────────────────────────
-- Una OS ocupa varias filas en "Estatus de OS" (una por etapa o HES): se normaliza
-- en OS → etapas y OS → HES (ARQUITECTURA.md §5.2).
create table public.os_ejecucion (
  id          bigint generated always as identity primary key,
  carga_id    uuid not null references public.cargas (id) on delete cascade,
  item        integer,
  numero_os   text not null,
  descripcion text,
  venta_usd   numeric(14, 2)
);
create index os_ejecucion_carga on public.os_ejecucion (carga_id);

create table public.os_etapas (
  id              bigint generated always as identity primary key,
  os_ejecucion_id bigint not null references public.os_ejecucion (id) on delete cascade,
  orden           smallint not null,
  estatus         text,
  fecha_texto     text,
  avance_pct      numeric(6, 4),
  valorizado_usd  numeric(14, 2)
);
create index os_etapas_os on public.os_etapas (os_ejecucion_id);

create table public.hes (
  id               bigint generated always as identity primary key,
  os_ejecucion_id  bigint not null references public.os_ejecucion (id) on delete cascade,
  correlativo      text,
  numero_hes       text,
  monto_usd        numeric(14, 2),
  fecha_liberacion date,
  generador        text,
  revisor_1        text,
  revisor_2        text,
  estatus          text,
  comentarios      text
);
create index hes_os on public.hes (os_ejecucion_id);

-- ─── Reporte SST ──────────────────────────────────────────────────────────────
create table public.sst_mensual (
  carga_id              uuid not null references public.cargas (id) on delete cascade,
  anio                  smallint not null,
  mes                   smallint not null check (mes between 1 and 12),
  trabajadores          numeric(10, 2),
  hht                   numeric(12, 2),
  acc_leves             integer,
  acc_incapacitantes    integer,
  acc_mortales          integer,
  dias_perdidos         integer,
  incidentes            integer,
  incidentes_peligrosos integer,
  primary key (carga_id, anio, mes)
);

-- ─── RLS ──────────────────────────────────────────────────────────────────────
alter table public.profiles         enable row level security;
alter table public.cargas           enable row level security;
alter table public.venta_mensual    enable row level security;
alter table public.ordenes_servicio enable row level security;
alter table public.cotizaciones     enable row level security;
alter table public.requisiciones    enable row level security;
alter table public.os_ejecucion     enable row level security;
alter table public.os_etapas        enable row level security;
alter table public.hes              enable row level security;
alter table public.sst_mensual      enable row level security;

-- Cada usuario puede leer solo su propio perfil (lo usa la sesión del navegador).
create policy "perfil propio: lectura"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

-- ─── Storage ──────────────────────────────────────────────────────────────────
-- Bucket privado para los Excel originales: sin políticas, solo la service role accede.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cargas', 'cargas', false, 10485760,
  array['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
);

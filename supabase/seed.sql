-- Usuarios de prueba SOLO para desarrollo local (`pnpm db:reset`).
-- No se aplica en la nube: `supabase db push` no ejecuta el seed.
--
--   editor@torre.test   / Torre-Local-2026   → rol editor  (Víctor)
--   cliente@torre.test  / Torre-Local-2026   → rol cliente (Antamina)
--
-- El perfil lo crea el trigger `al_crear_usuario` a partir de user_metadata.

with usuarios (id, email, nombre, rol) as (
  values
    ('7b0f3c1e-0000-4000-8000-000000000001'::uuid, 'editor@torre.test',  'Víctor (prueba)',   'editor'),
    ('7b0f3c1e-0000-4000-8000-000000000002'::uuid, 'cliente@torre.test', 'Antamina (prueba)', 'cliente')
),
nuevos as (
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, email_change, email_change_token_new, recovery_token
  )
  select
    '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', email,
    extensions.crypt('Torre-Local-2026', extensions.gen_salt('bf')), now(),
    '{"provider": "email", "providers": ["email"]}',
    jsonb_build_object('nombre', nombre, 'rol', rol),
    now(), now(), '', '', '', ''
  from usuarios
  returning id, email
)
insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select
  gen_random_uuid(), id, id::text,
  jsonb_build_object('sub', id::text, 'email', email, 'email_verified', true),
  'email', now(), now(), now()
from nuevos;

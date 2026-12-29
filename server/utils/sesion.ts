import type { H3Event } from 'h3'
import { serverSupabaseServiceRole, serverSupabaseUser } from '#supabase/server'
import type { Modulo, Perfil } from '#shared/types/perfiles'
import { PERMISOS, puedeVerModulo } from '#shared/utils/permisos'

interface Requisitos {
  modulo?: Modulo
  cargar?: boolean
}

// Punto de entrada de toda server route protegida: valida la sesión, carga el perfil
// desde la base de datos (el rol nunca se toma del cliente) y aplica los permisos.
export async function requerirPerfil(event: H3Event, requisitos: Requisitos = {}): Promise<Perfil> {
  const claims = await serverSupabaseUser(event).catch(() => null)
  if (!claims?.sub) {
    throw createError({ statusCode: 401, statusMessage: 'Sesión no válida' })
  }

  const { data, error } = await serverSupabaseServiceRole(event)
    .from('profiles')
    .select('id, nombre, email, rol, activo')
    .eq('id', claims.sub)
    .maybeSingle()

  if (error) throw createError({ statusCode: 500, statusMessage: 'No se pudo leer el perfil' })
  if (!data?.activo) throw createError({ statusCode: 403, statusMessage: 'Usuario sin acceso' })

  const perfil = data as Perfil
  if (requisitos.modulo && !puedeVerModulo(perfil.rol, requisitos.modulo)) {
    throw createError({ statusCode: 403, statusMessage: 'Sin acceso a este módulo' })
  }
  if (requisitos.cargar && !PERMISOS[perfil.rol].puedeCargar) {
    throw createError({ statusCode: 403, statusMessage: 'Sin permiso para cargar datos' })
  }
  return perfil
}

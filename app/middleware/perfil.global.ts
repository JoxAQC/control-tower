import { moduloDeRuta, puedeVerModulo } from '#shared/utils/permisos'

const RUTAS_PUBLICAS = ['/login', '/recuperar', '/restablecer']

// Solo experiencia de uso: evita mostrar páginas que el perfil no puede ver.
// La protección real de los datos está en las server routes (ADR-006).
export default defineNuxtRouteMiddleware(async (to) => {
  if (RUTAS_PUBLICAS.includes(to.path)) return
  if (!useSupabaseSession().value) return // la redirección a /login la hace el módulo

  const { cargarPerfil, cerrarSesion } = useSesion()
  const perfil = await cargarPerfil()
  if (!perfil) return cerrarSesion()

  const modulo = moduloDeRuta(to.path)
  if (!modulo || !puedeVerModulo(perfil.rol, modulo)) {
    return to.path === '/' ? cerrarSesion() : navigateTo('/')
  }
})

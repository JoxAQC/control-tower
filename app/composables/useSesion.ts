import type { Perfil } from '#shared/types/perfiles'

// Perfil de la sesión actual, leído desde la API (el rol no se toma del token del navegador).
export function useSesion() {
  const perfil = useState<Perfil | null>('sesion:perfil', () => null)
  const supabase = useSupabaseClient()

  async function cargarPerfil(): Promise<Perfil | null> {
    if (perfil.value) return perfil.value
    perfil.value = await useRequestFetch()('/api/auth/me').catch(() => null)
    return perfil.value
  }

  async function cerrarSesion() {
    await supabase.auth.signOut()
    perfil.value = null
    await navigateTo('/login')
  }

  return { perfil, cargarPerfil, cerrarSesion }
}

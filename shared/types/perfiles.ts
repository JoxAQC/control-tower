// Roles del sistema (ARQUITECTURA.md §6). `consulta_interna` queda definido para la
// siguiente etapa; agregarlo es configuración, no un cambio de arquitectura.
export type Rol = 'editor' | 'cliente' | 'consulta_interna'

export type Modulo = 'dashboard' | 'ventas' | 'produccion' | 'seguridad' | 'cargas'

export interface Perfil {
  id: string
  nombre: string
  email: string
  rol: Rol
  activo: boolean
}

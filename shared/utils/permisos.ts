import type { Modulo, Rol } from '../types/perfiles'

interface Permisos {
  puedeCargar: boolean
  verDatosInternos: boolean
  modulos: Modulo[]
}

// Fuente única de permisos por rol. La aplican las server routes (barrera principal)
// y el middleware de rutas del frontend (solo experiencia de uso). Ver ADR-006.
export const PERMISOS: Record<Rol, Permisos> = {
  editor: {
    puedeCargar: true,
    verDatosInternos: true,
    modulos: ['dashboard', 'ventas', 'produccion', 'seguridad', 'cargas']
  },
  cliente: {
    puedeCargar: false,
    verDatosInternos: false,
    modulos: ['dashboard', 'ventas', 'produccion', 'seguridad']
  },
  consulta_interna: {
    puedeCargar: false,
    verDatosInternos: true,
    modulos: ['dashboard', 'ventas', 'produccion', 'seguridad']
  }
}

export const RUTA_POR_MODULO: Record<Modulo, string> = {
  dashboard: '/',
  ventas: '/ventas',
  produccion: '/produccion',
  seguridad: '/seguridad',
  cargas: '/cargas'
}

export const NOMBRE_ROL: Record<Rol, string> = {
  editor: 'Edición',
  cliente: 'Visualización',
  consulta_interna: 'Consulta interna'
}

// Módulo al que pertenece una ruta; null si la ruta no es de ningún módulo habilitado
// (p. ej. /rrhh, que no tiene fuente de datos en el Release 1).
export function moduloDeRuta(path: string): Modulo | null {
  const entrada = Object.entries(RUTA_POR_MODULO).find(([, ruta]) =>
    ruta === '/' ? path === '/' : path === ruta || path.startsWith(`${ruta}/`)
  )
  return entrada ? (entrada[0] as Modulo) : null
}

export function puedeVerModulo(rol: Rol, modulo: Modulo): boolean {
  return PERMISOS[rol].modulos.includes(modulo)
}

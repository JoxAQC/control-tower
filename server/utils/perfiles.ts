import type { Rol } from '#shared/types/perfiles'
import { PERMISOS } from '#shared/utils/permisos'

// Campos que nunca salen de la API hacia un rol sin `verDatosInternos` (ADR-006).
export const CAMPOS_INTERNOS: ReadonlySet<string> = new Set([
  'costo', 'costoUsd', 'utilidad', 'utilidadUsd', 'roi', 'ros', 'rosUsd', 'rosPct',
  'contacto', 'telefono', 'usuario'
])

export function sinCamposInternos<T extends object>(rol: Rol, filas: T[]): Partial<T>[] {
  if (PERMISOS[rol].verDatosInternos) return filas
  return filas.map(fila =>
    Object.fromEntries(Object.entries(fila).filter(([campo]) => !CAMPOS_INTERNOS.has(campo))) as Partial<T>
  )
}

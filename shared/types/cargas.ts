// Cargas de plantillas Excel (ARQUITECTURA.md §5 y ADR-007).
export type Plantilla = 'venta_comercial' | 'gestion_comercial' | 'produccion' | 'sst'

export type EstadoCarga = 'validando' | 'rechazada' | 'publicada' | 'reemplazada'

// Hallazgo de validación ubicado en el Excel original, para mostrarle a Víctor qué corregir.
export interface Hallazgo {
  hoja: string
  fila?: number
  columna?: string
  mensaje: string
}

export interface Carga {
  id: string
  plantilla: Plantilla
  fechaCorte: string
  nombreArchivo: string
  subidoPor: string
  estado: EstadoCarga
  errores: Hallazgo[]
  advertencias: Hallazgo[]
  creadoEn: string
  publicadoEn: string | null
}

// Metadatos que acompañan a toda respuesta de /api/kpis/* (requisito A-06).
export interface OrigenDatos {
  corte: string
  cargaId: string
  actualizadoEn: string
}

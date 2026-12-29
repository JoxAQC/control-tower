import { reactive, computed } from 'vue'

export interface OrderService {
  id: string
  os: string
  correlativo: number
  client: string
  descripcion: string
  venta: number
  costo: number
  roi: number
  ros: number
  proveedor: string
  estatus: 'Asignado' | 'Evaluación' | 'Facturado'
  fecha: string
}

export interface HesItem {
  unitId: string
  hesNumber: string
  osNumber: string
  workOrder?: string
  taskDescription: string
  subtotalUsd: number
  status: 'APPROVED' | 'PENDING REVIEW' | 'IN PROGRESS' | 'REJECTED'
  inspector: string
  date: string
  startDate?: string
  endDate?: string
  comments?: string
}

export interface ProjectItem {
  id: string
  code: string
  name: string
  sector: string
  status: 'ON TRACK' | 'DELAYED' | 'CRITICAL'
  overallCompletion: number
  engineering: number
  procurement: number
  construction: number
}

export interface EmployeeItem {
  id: string
  empId: string
  name: string
  role: string
  partner: string
  status: 'VIGENTE' | 'VIGENTE (WARNING)' | 'VENCIDO'
  medicalStatus: string
  validUntil: string
  zones: string[]
  avatar: string
}

export interface AlertItem {
  id: string
  level: 'CRITICAL' | 'WARNING' | 'INFO'
  title: string
  description: string
  timeAgo: string
  module: string
  acknowledged: boolean
}

export interface MonthlyMetric {
  mes: string
  mesCorto: string
  comercialEsperado: number
  facturadoReal: number
  produccionProgramada: number
  produccionRealHES: number
}

export interface AnnualMetric {
  anio: string
  comercialMeta: number
  comercialReal: number
  facturadoReal: number
  produccionValorizada: number
}

const state = reactive({
  user: {
    name: 'Vick Dulanto (Vick)',
    role: 'Jefe de Operaciones & Comercial UEN Minería',
    facility: 'Facilidad 8842-PRO-01 • Antamina',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
  },
  lastSync: 'Hace 2 minutos',
  isSyncing: false,
  
  // Historical Comparison Series (Actualizado al corte 05-09-2026)
  monthlySeries2026: [
    { mes: 'Enero', mesCorto: 'ENE', comercialEsperado: 210000, facturadoReal: 185000, produccionProgramada: 200000, produccionRealHES: 190000 },
    { mes: 'Febrero', mesCorto: 'FEB', comercialEsperado: 340000, facturadoReal: 310000, produccionProgramada: 320000, produccionRealHES: 305000 },
    { mes: 'Marzo', mesCorto: 'MAR', comercialEsperado: 190000, facturadoReal: 175000, produccionProgramada: 185000, produccionRealHES: 170000 },
    { mes: 'Abril', mesCorto: 'ABR', comercialEsperado: 420000, facturadoReal: 395000, produccionProgramada: 400000, produccionRealHES: 390000 },
    { mes: 'Mayo', mesCorto: 'MAY', comercialEsperado: 510000, facturadoReal: 460000, produccionProgramada: 480000, produccionRealHES: 455000 },
    { mes: 'Junio', mesCorto: 'JUN', comercialEsperado: 580000, facturadoReal: 520000, produccionProgramada: 550000, produccionRealHES: 515000 },
    { mes: 'Julio', mesCorto: 'JUL', comercialEsperado: 490000, facturadoReal: 440000, produccionProgramada: 470000, produccionRealHES: 435000 },
    { mes: 'Agosto', mesCorto: 'AGO', comercialEsperado: 380000, facturadoReal: 345000, produccionProgramada: 360000, produccionRealHES: 340000 },
    { mes: 'Septiembre (Corte 05-Sep)', mesCorto: 'SEP', comercialEsperado: 170928, facturadoReal: 155000, produccionProgramada: 165000, produccionRealHES: 160000 }
  ] as MonthlyMetric[],

  annualComparisonSeries: [
    { anio: '2023', comercialMeta: 2800000, comercialReal: 2950000, facturadoReal: 2890000, produccionValorizada: 2870000 },
    { anio: '2024', comercialMeta: 3600000, comercialReal: 3820000, facturadoReal: 3750000, produccionValorizada: 3710000 },
    { anio: '2025', comercialMeta: 4500000, comercialReal: 4890000, facturadoReal: 4720000, produccionValorizada: 4680000 },
    { anio: '2026 (Proy)', comercialMeta: 5500000, comercialReal: 3290000, facturadoReal: 2830000, produccionValorizada: 2800000 }
  ] as AnnualMetric[],

  kpis: {
    ventaComercialAcumulada: 14780000,
    ventaComercialAnual2026: 3290000,
    metaComercialAnual2026: 5500000,
    ventaFacturadaAnual2026: 2830000,
    produccionValorizadaAnual2026: 2800000,
    eficienciaOperativaSPI: 82,
    spiDesviacion: -1.8,
    hesLiberadasMonto: 1204000,
    hesPendientesMonto: 485000,
    hesPorGenerarMonto: 1110000,
    totalProfitability: 32.4,
    rosQ3: 13.04,
    activePipeline: 2880000,
    conversionRate: 42.8,
    safetyIncidentsCount: 0
  },

  somaData: {
    periodo: 'Septiembre 2026 (Corte 05-09)',
    hhtTotal: 125400,
    accidentesIncapacitantes: 0,
    accidentesLeves: 2,
    diasPerdidos: 0,
    if: 0.00,
    is: 0.00,
    ig: 0.00,
    conteoSeguroDias: 412,
    responsableSoma: 'Ing. Manuel Ríos (CIP 184920)',
    gerenteOperaciones: 'Vick Dulanto (Jefe de Operaciones & Comercial)'
  },

  orders: [
    { id: '1', os: '2000001065', correlativo: 37, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE TRABAJOS CORRECTIVOS EN CELDAS COLUMNAS Cu, PPLA ENE 2026 G1', venta: 38839.34, costo: 33773.34, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-01-03' },
    { id: '2', os: '2000001066', correlativo: 38, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE TRABAJOS CORRECTIVOS Mo, PPLA ENE 2026', venta: 34999.26, costo: 30434.14, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-01-03' },
    { id: '3', os: '2000001067', correlativo: 39, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE TRABAJOS CORRECTIVOS VÁLVULAS & LÍNEAS Cu, PPLA ENE 2026 G2', venta: 47999.16, costo: 41738.40, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-01-03' },
    { id: '4', os: '4000010862', correlativo: 8841, client: 'Compañía Minera Antamina', descripcion: 'ADICIONAL: EN DESMONTAJE Y TRASLADO DE GRIZZLIES', venta: 7137.75, costo: 6488.86, roi: 10.0, ros: 9.09, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-03-15' },
    { id: '5', os: '4000012070', correlativo: 40, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE REPARACIÓN DE TANQUE ESPESADOR Mo. ADICIONAL DESMONTAJE & MONTAJE RASTRAS', venta: 189922.99, costo: 165150.43, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-04-20' },
    { id: '6', os: '4000012391', correlativo: 41, client: 'Compañía Minera Antamina', descripcion: 'PM CAJONES & EQUIPOS PPLA JUN 2026 EMERGENCIA Y ADICIONAL PPLA JULIO 2026', venta: 224547.54, costo: 195258.73, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-06-25' },
    { id: '7', os: '4000012802', correlativo: 42, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE CAMBIO DE CAJA REDUCTORA VERTIMILL MLT002 (NUEVA ADJUDICACIÓN)', venta: 49491.94, costo: 43441.49, roi: 13.93, ros: 12.23, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-08-28' },
    { id: '8', os: '4000012811', correlativo: 43, client: 'Compañía Minera Antamina', descripcion: 'SERVICIO DE CAMBIO DE LINERS 1RA Y 2DA FILA VERTIMILL MLT001 Y MLT002 (NUEVA ADJUDICACIÓN)', venta: 121436.30, costo: 105596.84, roi: 15.0, ros: 13.04, proveedor: 'SOLMEC INGENIERÍA S.A.C.', estatus: 'Asignado', fecha: '2026-08-30' }
  ] as OrderService[],

  hesList: [
    { unitId: '8842-PRO-01', hesNumber: '1000058092', osNumber: '4000012391', taskDescription: 'Mantenimiento preventivo celdas de flotación Cu - Parada Q3', subtotalUsd: 73000, status: 'APPROVED', inspector: 'M. Ríos (SOMA)', date: '2026-08-20' },
    { unitId: '8842-PRO-02', hesNumber: '1000058098', osNumber: '4000012402', taskDescription: 'Overhaul de bombas centrífugas de relaves en Sector Puerto', subtotalUsd: 45500, status: 'APPROVED', inspector: 'V. Dulanto (Ops)', date: '2026-08-22' },
    { unitId: '8842-PRO-03', hesNumber: '1000058105', osNumber: '4000012415', taskDescription: 'Inspección ultrasónica y soldadura estructural en Espesador 03', subtotalUsd: 28900, status: 'PENDING REVIEW', inspector: 'C. Mendoza (QA)', date: '2026-08-26' },
    { unitId: '8842-PRO-04', hesNumber: '1000058110', osNumber: '4000012420', taskDescription: 'Montaje de tubería HDPE 12 pulg en línea de concentrado', subtotalUsd: 112000, status: 'IN PROGRESS', inspector: 'A. Silva (Sup)', date: '2026-08-27' },
    { unitId: '8842-PRO-05', hesNumber: '1000058115', osNumber: '4000012428', taskDescription: 'Cambio de revestimientos de molino SAG - Parada Mayor', subtotalUsd: 215000, status: 'IN PROGRESS', inspector: 'J. Paredes (Plan)', date: '2026-08-28' }
  ] as HesItem[],

  projects: [
    { id: '1', code: 'PRJ-2026-088', name: 'Mantenimiento Mayor Celdas Flotación Cu', sector: 'Concentradora', status: 'ON TRACK', overallCompletion: 92, engineering: 100, procurement: 95, construction: 88 },
    { id: '2', code: 'PRJ-2026-089', name: 'Optimización Tuberías de Relaves Punta Lobitos', sector: 'Puerto Huarmey', status: 'ON TRACK', overallCompletion: 76, engineering: 100, procurement: 85, construction: 65 },
    { id: '3', code: 'PRJ-2026-091', name: 'Reforzamiento Estructural Tolva Chancado Primario', sector: 'Mina Tajo', status: 'DELAYED', overallCompletion: 48, engineering: 80, procurement: 60, construction: 35 }
  ] as ProjectItem[],

  personnel: [
    { id: '1', empId: 'EMP-4091', name: 'Carlos Mendoza Ramos', role: 'Supervisor de Soldadura 6G', partner: 'SOLMEC INGENIERÍA', status: 'VIGENTE', medicalStatus: 'Apto sin restricciones', validUntil: '2027-02-15', zones: ['A', 'B', 'ALL'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
    { id: '2', empId: 'EMP-4092', name: 'Marcos Aurelio Soto', role: 'Mecánico Montajista Senior', partner: 'PROYCON Directo', status: 'VIGENTE', medicalStatus: 'Apto', validUntil: '2027-01-20', zones: ['B'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
    { id: '3', empId: 'EMP-4093', name: 'Jorge Luis Peña', role: 'Técnico Rigger Certificado', partner: 'BuildRite Minería', status: 'VIGENTE (WARNING)', medicalStatus: 'Vence en 20 días', validUntil: '2026-09-15', zones: ['A', 'B'], avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' },
    { id: '4', empId: 'EMP-4094', name: 'Hernán Quispe Flores', role: 'Operador de Grúa Telescópica', partner: 'TechCorp Logística', status: 'VENCIDO', medicalStatus: 'Examen vencido', validUntil: '2026-08-10', zones: ['C'], avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80' }
  ] as EmployeeItem[],

  alerts: [
    { id: 'alt-1', level: 'CRITICAL', title: 'HES #1000058105 en validación > 48h', description: 'La valorización de $28,900 USD en Espesador 03 requiere firma del Administrador de Contrato de Antamina.', timeAgo: 'Hace 3h', module: 'Producción', acknowledged: false },
    { id: 'alt-2', level: 'WARNING', title: 'Examen Médico EMO próximo a expirar', description: 'Técnico Jorge Luis Peña requiere renovación de EMO antes del 15 de Septiembre.', timeAgo: 'Hace 5h', module: 'RRHH', acknowledged: false }
  ] as AlertItem[],

  logs: [
    { id: 'log-1', timestamp: '2026-08-28 10:30', user: 'Vick Dulanto (Vick)', action: 'HES_APPROVED', module: 'Producción', details: 'Aprobación HES #1000058092 por $73,000 USD habilitada para facturar' },
    { id: 'log-2', timestamp: '2026-08-28 09:15', user: 'Manuel Ríos', action: 'SOMA_DECLARATION_SIGNED', module: 'Seguridad', details: 'Declaración mensual DS-024 firmada con 125,400 HHT y 0 accidentes incapacitantes' }
  ]
})

export interface SemaforoInfo {
  status: 'ROJO' | 'AMBAR' | 'VERDE'
  label: string
  badgeClass: string
  barClass: string
  dotClass: string
  textClass: string
  runRateMonthly: number
  forecastAnnual: number
  targetAnnual: number
  progressPct: number
  forecastCompliancePct: number
  gapUsd: number
  currentMonthIndex: number
  expectedProgressPct: number
}

export const calculateSemaforo = (actual: number, target: number, currentMonthIndex = 8, totalMonths = 12): SemaforoInfo => {
  const runRateMonthly = currentMonthIndex > 0 ? actual / currentMonthIndex : 0
  const forecastAnnual = runRateMonthly * totalMonths
  const progressPct = target > 0 ? (actual / target) * 100 : 0
  const forecastCompliancePct = target > 0 ? (forecastAnnual / target) * 100 : 0
  const gapUsd = forecastAnnual - target
  const expectedProgressPct = (currentMonthIndex / totalMonths) * 100

  let status: 'ROJO' | 'AMBAR' | 'VERDE' = 'ROJO'
  let label = 'En Riesgo'
  let badgeClass = 'text-rose-700 bg-rose-50 border-rose-200/80'
  let barClass = 'bg-rose-500'
  let dotClass = 'bg-rose-500'
  let textClass = 'text-rose-600'

  if (forecastCompliancePct >= 100) {
    status = 'VERDE'
    label = 'En Meta'
    badgeClass = 'text-emerald-700 bg-emerald-50 border-emerald-200/80'
    barClass = 'bg-emerald-500'
    dotClass = 'bg-emerald-500'
    textClass = 'text-emerald-600'
  } else if (forecastCompliancePct >= 90) {
    status = 'AMBAR'
    label = 'Precaución'
    badgeClass = 'text-amber-700 bg-amber-50 border-amber-200/80'
    barClass = 'bg-amber-500'
    dotClass = 'bg-amber-500'
    textClass = 'text-amber-600'
  }

  return {
    status,
    label,
    badgeClass,
    barClass,
    dotClass,
    textClass,
    runRateMonthly,
    forecastAnnual,
    targetAnnual: target,
    progressPct,
    forecastCompliancePct,
    gapUsd,
    currentMonthIndex,
    expectedProgressPct
  }
}

export const useTorreControl = () => {
  const semaforoVentaComercial = computed<SemaforoInfo>(() => {
    return calculateSemaforo(state.kpis.ventaComercialAnual2026, state.kpis.metaComercialAnual2026, 8, 12)
  })

  const semaforoVentaFacturada = computed<SemaforoInfo>(() => {
    return calculateSemaforo(state.kpis.ventaFacturadaAnual2026, 4800000, 8, 12)
  })

  const approvedHesCount = computed<number>(() => {
    return state.hesList.filter(h => h.status === 'APPROVED').length + 1202
  })

  const activePersonnelCount = computed<number>(() => {
    return state.personnel.filter(p => p.status !== 'VENCIDO').length + 1245
  })

  const expiringCertsCount = computed<number>(() => {
    return state.personnel.filter(p => p.status === 'VIGENTE (WARNING)').length + 85
  })

  const nonCompliantCount = computed<number>(() => {
    return state.personnel.filter(p => p.status === 'VENCIDO').length + 13
  })

  const totalVentasValor = computed<number>(() => {
    return state.orders.reduce((sum, o) => sum + o.venta, 0)
  })

  const formatNumber = (val: any): string => {
    const num = typeof val === 'object' && val !== null && 'value' in val ? val.value : val
    return typeof num === 'number' ? num.toLocaleString() : String(num)
  }

  const approveHes = (hesNumber: string) => {
    const hes = state.hesList.find(h => h.hesNumber === hesNumber)
    if (hes) {
      hes.status = 'APPROVED'
      state.kpis.hesLiberadasMonto += hes.subtotalUsd
      state.kpis.hesPendientesMonto = Math.max(0, state.kpis.hesPendientesMonto - hes.subtotalUsd)
      state.logs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        user: state.user.name,
        action: 'HES_APPROVED',
        module: 'Producción',
        details: `HES #${hesNumber} por $${hes.subtotalUsd.toLocaleString()} USD aprobada y liberada para facturación`
      })
    }
  }

  const rejectHes = (hesNumber: string, reason: string) => {
    const hes = state.hesList.find(h => h.hesNumber === hesNumber)
    if (hes) {
      hes.status = 'REJECTED'
      state.logs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        user: state.user.name,
        action: 'HES_REJECTED',
        module: 'Producción',
        details: `HES #${hesNumber} observada. Motivo: ${reason}`
      })
    }
  }

  const addPersonnel = (person: Omit<EmployeeItem, 'id'>) => {
    const newPerson: EmployeeItem = {
      ...person,
      id: `emp-${Date.now()}`
    }
    state.personnel.unshift(newPerson)
    state.logs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: state.user.name,
      action: 'PERSONNEL_ADDED',
      module: 'RRHH',
      details: `Trabajador ${newPerson.name} (${newPerson.role}) registrado en el sistema`
    })
  }

  const createProject = (project: Omit<ProjectItem, 'id'>) => {
    state.projects.unshift({
      ...project,
      id: `p-${Date.now()}`
    })
    state.logs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: state.user.name,
      action: 'PROJECT_CREATED',
      module: 'Producción',
      details: `Nuevo proyecto creado: ${project.name} (${project.code})`
    })
  }

  const acknowledgeAlert = (id: string) => {
    const alert = state.alerts.find(a => a.id === id)
    if (alert) {
      alert.acknowledged = true
      state.logs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        user: state.user.name,
        action: 'ALERT_ACKNOWLEDGED',
        module: 'Seguridad',
        details: `Alerta atendida: ${alert.title}`
      })
    }
  }

  const triggerSync = () => {
    state.isSyncing = true
    setTimeout(() => {
      state.isSyncing = false
      state.lastSync = 'Justo ahora'
    }, 1200)
  }

  const exportToCsv = (filename: string, rows: Record<string, any>[]) => {
    if (!rows || rows.length === 0 || !rows[0]) return
    const firstRow = rows[0]
    const headers = Object.keys(firstRow).join(',')
    const csvContent = [
      headers,
      ...rows.map(row => Object.values(row).map(val => `"${val}"`).join(','))
    ].join('\r\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return reactive({
    state,
    approvedHesCount,
    activePersonnelCount,
    expiringCertsCount,
    nonCompliantCount,
    totalVentasValor,
    approveHes,
    rejectHes,
    addPersonnel,
    createProject,
    acknowledgeAlert,
    triggerSync,
    exportToCsv,
    formatNumber,
    semaforoVentaComercial,
    semaforoVentaFacturada,
    calculateSemaforo
  })
}

<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
      <div>
        <div class="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-1 flex items-center gap-1.5">
          <UIcon name="i-lucide-layout-dashboard" class="w-3.5 h-3.5"/> VISTA GERENCIAL • UEN MINERÍA
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Panel Ejecutivo</h1>
        <p class="text-slate-500 text-sm font-medium">Consolidado en tiempo real de Venta Comercial, Facturación, Producción HES y Seguridad SOMA en Antamina.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-full border border-slate-200 shadow-xs transition-colors">
          <UIcon name="i-lucide-calendar" class="w-4 h-4 text-slate-500" />
          {{ currentPeriodLabel }}
        </button>
        <button @click="handleExportExecutive" class="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-full shadow-sm shadow-blue-500/30 transition-colors cursor-pointer">
          <UIcon name="i-lucide-download" class="w-4 h-4 text-white" />
          Exportar Reporte
        </button>
      </div>
    </div>

    <!-- 4 Enhanced KPI Cards with (i) Explanation Popups -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      
      <!-- 1. Venta Comercial Acumulada vs Anual 2026 -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">VENTA COMERCIAL</span>
            <div class="flex items-center gap-1.5">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border" :class="store.semaforoVentaComercial.badgeClass">
                <span class="w-1.5 h-1.5 rounded-full" :class="store.semaforoVentaComercial.dotClass"></span>
                {{ store.semaforoVentaComercial.label }}
              </span>
              <button @click="showExplanation('ventaComercial')" class="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <UIcon name="i-lucide-badge-dollar-sign" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.ventaComercialAnual2026 / 1000000).toFixed(2) }}M</div>
          <div class="text-xs text-slate-500 font-medium mt-1">
            Proyección: <span class="font-bold text-slate-700">${{ (store.semaforoVentaComercial.forecastAnnual / 1000000).toFixed(2) }}M</span>
          </div>
        </div>

        <div>
          <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
            <div :class="store.semaforoVentaComercial.barClass" class="h-full rounded-full transition-all duration-500" :style="{ width: `${Math.min(100, store.semaforoVentaComercial.progressPct)}%` }"></div>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Meta: <strong class="text-slate-700 font-bold">${{ (store.state.kpis.metaComercialAnual2026 / 1000000).toFixed(1) }}M</strong></span>
            <span class="font-bold" :class="store.semaforoVentaComercial.textClass">{{ store.semaforoVentaComercial.progressPct.toFixed(1) }}% avance</span>
          </div>
        </div>
      </div>

      <!-- 2. Venta Facturada Real -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">VENTA FACTURADA</span>
            <div class="flex items-center gap-1.5">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border text-emerald-700 bg-emerald-50 border-emerald-200/80">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                90.7%
              </span>
              <button @click="showExplanation('ventaFacturada')" class="text-slate-400 hover:text-emerald-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <UIcon name="i-lucide-receipt" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.ventaFacturadaAnual2026 / 1000000).toFixed(2) }}M</div>
          <div class="text-xs text-slate-500 font-medium mt-1">
            Emitido en SAP Contable
          </div>
        </div>

        <div class="flex items-end justify-between pt-1">
          <!-- Sparkline -->
          <div class="w-24 h-5">
            <svg viewBox="0 0 100 30" class="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="factGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#10b981" stop-opacity="0.3"/>
                  <stop offset="100%" stop-color="#10b981" stop-opacity="0.0"/>
                </linearGradient>
              </defs>
              <path d="M0 25 Q 25 20 50 14 T 100 5 L 100 30 L 0 30 Z" fill="url(#factGrad)" />
              <path d="M0 25 Q 25 20 50 14 T 100 5" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          </div>
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
            90.7% del comercial
          </span>
        </div>
      </div>

      <!-- 3. Producción Valorizada (HES Liberadas) -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">HES LIBERADAS</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('hesLiberadas')" class="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <UIcon name="i-lucide-check-circle-2" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.hesLiberadasMonto / 1000000).toFixed(2) }}M</div>
          <div class="text-xs text-slate-500 font-medium mt-1">
            {{ store.formatNumber(store.approvedHesCount) }} HES aprobadas
          </div>
        </div>

        <div class="flex items-end justify-between pt-1">
          <div class="flex items-end gap-1.5 h-5">
            <div class="w-2 bg-blue-100 rounded-t-sm h-[30%]"></div>
            <div class="w-2 bg-blue-200 rounded-t-sm h-[45%]"></div>
            <div class="w-2 bg-blue-300 rounded-t-sm h-[60%]"></div>
            <div class="w-2 bg-blue-500 rounded-t-sm h-[80%]"></div>
            <div class="w-2 bg-blue-600 rounded-t-sm h-[100%]"></div>
          </div>
          <span class="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
            Habilitadas SAP
          </span>
        </div>
      </div>

      <!-- 4. Horas Hombre & Seguridad SOMA -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">SEGURIDAD SOMA</span>
            <div class="flex items-center gap-1.5">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border text-emerald-700 bg-emerald-50 border-emerald-200/80">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                0 Acc.
              </span>
              <button @click="showExplanation('seguridadHht')" class="text-slate-400 hover:text-emerald-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <UIcon name="i-lucide-shield-check" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">{{ store.state.somaData.hhtTotal.toLocaleString() }} <span class="text-sm text-slate-400 font-bold">HHT</span></div>
          <div class="text-xs text-emerald-600 font-bold mt-1">
            0 Accidentes Incapacitantes
          </div>
        </div>

        <div class="flex items-center justify-between pt-1">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
            IF: 0.00 • IS: 0.00
          </span>
          <span class="text-xs font-semibold text-slate-500">{{ store.state.somaData.conteoSeguroDias }} días sin acc.</span>
        </div>
      </div>

    </div>

    <!-- Main Comparative Section: Linear Functions Dual-Curve -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Comparative Line Chart (Venta Comercial vs Facturada) -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
        <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-bold text-slate-900">Venta Comercial (Esperado) vs Venta Facturada (Real)</h2>
              <button @click="showExplanation('graficoVersus')" class="text-slate-400 hover:text-blue-600 cursor-pointer">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
            </div>
            <p class="text-slate-500 text-xs font-medium mt-0.5">Comparativa continua de las dos curvas financieras para evaluar la velocidad de facturación respecto a las órdenes asignadas.</p>
          </div>

          <!-- View Selector Switch -->
          <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
              @click="activeView = 'MENSUAL'"
              :class="activeView === 'MENSUAL' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
              class="px-3 py-1 text-xs rounded-md transition-colors cursor-pointer">Mensual 2026</button>
            <button 
              @click="activeView = 'ANUAL'"
              :class="activeView === 'ANUAL' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
              class="px-3 py-1 text-xs rounded-md transition-colors cursor-pointer">Anual (2023-2026)</button>
            <button 
              @click="activeView = 'ACUMULADO'"
              :class="activeView === 'ACUMULADO' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
              class="px-3 py-1 text-xs rounded-md transition-colors cursor-pointer">Curva Acumulada</button>
          </div>
        </div>
        
        <!-- SVG Dual-Function Line Visualizer -->
        <div class="h-64 w-full relative pt-4 pb-2">
          <svg viewBox="0 0 800 200" class="w-full h-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="comercialLineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2563eb" stop-opacity="0.15" />
                <stop offset="100%" stop-color="#2563eb" stop-opacity="0.0" />
              </linearGradient>
              <linearGradient id="facturadaLineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981" stop-opacity="0.20" />
                <stop offset="100%" stop-color="#10b981" stop-opacity="0.0" />
              </linearGradient>
            </defs>

            <!-- Grid Lines -->
            <line x1="0" y1="40" x2="800" y2="40" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
            <line x1="0" y1="90" x2="800" y2="90" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
            <line x1="0" y1="140" x2="800" y2="140" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />

            <!-- Function 1: Venta Comercial (Blue Line & Area) -->
            <path :d="curvePaths.comercialArea" fill="url(#comercialLineGrad)" />
            <path :d="curvePaths.comercialLine" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Function 2: Venta Facturada (Emerald Line & Area) -->
            <path :d="curvePaths.facturadaArea" fill="url(#facturadaLineGrad)" />
            <path :d="curvePaths.facturadaLine" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Data Dots for Points -->
            <g v-for="(pt, idx) in chartPoints" :key="idx">
              <circle :cx="pt.x" :cy="pt.yComercial" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
              <circle :cx="pt.x" :cy="pt.yFacturada" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
            </g>
          </svg>

          <!-- Horizontal Labels -->
          <div class="w-full flex justify-between px-2 pt-3 text-xs font-bold text-slate-400 border-t border-slate-100 mt-2">
            <span v-for="lbl in chartLabels" :key="lbl">{{ lbl }}</span>
          </div>
        </div>

        <!-- Legend and Summary Stats -->
        <div class="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-slate-100 text-xs">
          <div class="flex items-center gap-6 font-bold">
            <div class="flex items-center gap-2">
              <div class="w-3.5 h-3.5 rounded-full bg-blue-600"></div>
              <span class="text-slate-800">Función 1: Venta Comercial (Esperado / Adjudicado)</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
              <span class="text-slate-800">Función 2: Venta Facturada (Real Emitida)</span>
            </div>
          </div>
          <div class="text-[11px] font-semibold text-slate-500">
            Diferencial en proceso de facturación: <span class="font-extrabold text-blue-600">$290,000 USD</span>
          </div>
        </div>
      </div>

      <!-- Critical Alerts Card in Spanish -->
      <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-lg font-bold text-slate-900">Alertas Operativas</h2>
            <span class="px-2.5 py-1 text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200/60 rounded-full">
              {{ unacknowledgedAlerts.length }} ACTIVAS
            </span>
          </div>
          
          <div class="space-y-4">
            <div 
              v-for="alert in store.state.alerts" 
              :key="alert.id"
              @click="selectedAlert = alert; isAlertModalOpen = true"
              class="border-l-4 border-red-500 bg-red-50/40 p-4 rounded-r-xl hover:bg-red-50 cursor-pointer transition-colors">
              <div class="flex justify-between items-start mb-1">
                <span class="text-[10px] font-extrabold text-red-600 uppercase tracking-wider">{{ alert.level }} • {{ alert.timeAgo }}</span>
                <span v-if="alert.acknowledged" class="text-[10px] font-bold text-emerald-600">✓ Atendida</span>
              </div>
              <div class="text-sm font-bold text-slate-900 mb-1">{{ alert.title }}</div>
              <div class="text-xs text-slate-500 leading-relaxed line-clamp-1">{{ alert.description }}</div>
            </div>
          </div>
        </div>

        <button 
          @click="isLogsModalOpen = true"
          class="w-full mt-6 py-2.5 text-center text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50/60 hover:bg-blue-50 rounded-xl transition-colors tracking-wider uppercase cursor-pointer">
          VER TODA LA BITÁCORA DE AUDITORÍA
        </button>
      </div>
    </div>

    <!-- Modals -->
    <ModalKpiExplanation v-model:isOpen="isExplanationModalOpen" :kpi="selectedKpiExplanation" />
    <ModalAlertDetails v-model:isOpen="isAlertModalOpen" :alert="selectedAlert" />
    <ModalSystemLogs v-model:isOpen="isLogsModalOpen" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTorreControl, type AlertItem } from '~/composables/useTorreControl'
import type { KpiExplanation } from '~/components/ModalKpiExplanation.vue'

const store = useTorreControl()
const activeView = ref<'MENSUAL' | 'ANUAL' | 'ACUMULADO'>('MENSUAL')
const isAlertModalOpen = ref(false)
const isLogsModalOpen = ref(false)
const isExplanationModalOpen = ref(false)
const selectedAlert = ref<AlertItem | null>(null)
const selectedKpiExplanation = ref<KpiExplanation | null>(null)

const currentPeriodLabel = computed(() => {
  return 'Corte Oficial: 05 de Septiembre 2026'
})

const unacknowledgedAlerts = computed(() => {
  return store.state.alerts.filter(a => !a.acknowledged)
})

// Dynamic Chart Calculations based on activeView
const chartLabels = computed(() => {
  if (activeView.value === 'MENSUAL') {
    return store.state.monthlySeries2026.map(m => m.mesCorto)
  } else if (activeView.value === 'ANUAL') {
    return store.state.annualComparisonSeries.map(a => a.anio)
  } else {
    return ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago']
  }
})

const chartPoints = computed(() => {
  const count = chartLabels.value.length
  const step = 800 / (count - 1 || 1)
  
  if (activeView.value === 'MENSUAL') {
    const maxVal = 650000
    return store.state.monthlySeries2026.map((m, idx) => {
      const x = idx * step
      const yComercial = 180 - (m.comercialEsperado / maxVal) * 150
      const yFacturada = 180 - (m.facturadoReal / maxVal) * 150
      return { x, yComercial, yFacturada }
    })
  } else if (activeView.value === 'ANUAL') {
    const maxVal = 6000000
    return store.state.annualComparisonSeries.map((a, idx) => {
      const x = idx * step
      const yComercial = 180 - (a.comercialReal / maxVal) * 150
      const yFacturada = 180 - (a.facturadoReal / maxVal) * 150
      return { x, yComercial, yFacturada }
    })
  } else {
    // Acumulado
    let acumCom = 0
    let acumFact = 0
    const maxVal = 3500000
    return store.state.monthlySeries2026.map((m, idx) => {
      acumCom += m.comercialEsperado
      acumFact += m.facturadoReal
      const x = idx * step
      const yComercial = 180 - (acumCom / maxVal) * 150
      const yFacturada = 180 - (acumFact / maxVal) * 150
      return { x, yComercial, yFacturada }
    })
  }
})

const curvePaths = computed(() => {
  const pts = chartPoints.value
  if (!pts || pts.length === 0 || !pts[0]) return { comercialLine: '', comercialArea: '', facturadaLine: '', facturadaArea: '' }

  const firstPt = pts[0]
  let cLine = `M ${firstPt.x} ${firstPt.yComercial}`
  let fLine = `M ${firstPt.x} ${firstPt.yFacturada}`

  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    if (prev && curr) {
      const cx = (prev.x + curr.x) / 2
      cLine += ` C ${cx} ${prev.yComercial}, ${cx} ${curr.yComercial}, ${curr.x} ${curr.yComercial}`
      fLine += ` C ${cx} ${prev.yFacturada}, ${cx} ${curr.yFacturada}, ${curr.x} ${curr.yFacturada}`
    }
  }

  const lastPt = pts[pts.length - 1] || firstPt
  const lastX = lastPt.x
  const firstX = firstPt.x

  const cArea = `${cLine} L ${lastX} 200 L ${firstX} 200 Z`
  const fArea = `${fLine} L ${lastX} 200 L ${firstX} 200 Z`

  return { comercialLine: cLine, comercialArea: cArea, facturadaLine: fLine, facturadaArea: fArea }
})

// Explanation Dictionary
const explanations: Record<string, KpiExplanation> = {
  ventaComercial: {
    title: 'Venta Comercial Anual & Semáforo de Cumplimiento',
    description: 'Representa el valor económico total de las Órdenes de Servicio (OS) adjudicadas por Antamina. Actualizado con las nuevas OS de Molinos Vertimill (MLT001 y MLT002) e incorpora el análisis de proyección anual (Forecast) frente a la meta de $5.5M.',
    formula: 'Run-Rate = $3.29M ÷ 8 meses = $0.41M/mes | Forecast Cierre = $0.41M × 12 = $4.94M (89.8% de la Meta $5.5M ➔ 🔴 Semáforo en Riesgo)',
    source: '2026_KPI_Venta comercial_UEN Minería_G PROYCON 2026_corte 05-09-2026.xlsx',
    currentValue: 'YTD $3.29M (59.8%) • Forecast: $4.94M • Meta: $5.5M (Brecha: -$0.56M)'
  },
  ventaFacturada: {
    title: 'Venta Facturada Real (Facturación Efectiva)',
    description: 'Corresponde al monto que el área contable y de facturación (Cristian) ha emitido oficialmente como factura tras la liberación y certificación de las Hojas de Entrada de Servicios (HES) por parte de Antamina.',
    formula: 'Venta Facturada = ∑ (Facturas Electrónicas Emitidas a Antamina con HES aprobada)',
    source: 'Registro Contable PROYCON / SAP Ariba Antamina',
    currentValue: '$2,830,000.00 USD (90.7% de la Venta Comercial)'
  },
  hesLiberadas: {
    title: 'HES Liberadas y Aprobadas (Listas para Facturar)',
    description: 'Son las Hojas de Entrada de Servicios (HES) cuyo servicio ya fue ejecutado en planta/mina y ha sido formalmente validado y firmado por el Gestor de Contratos de Antamina. Indica que el dinero está asegurado para cobro.',
    formula: 'Monto HES Liberadas = ∑ (Subtotal USD de HES en estatus APPROVED en SAP Ariba)',
    source: 'SAP Ariba Antamina / HES Nº 1000058092 - OS 4000012391.pdf',
    currentValue: '$1,204,000.00 USD (1,204 HES Aprobadas)'
  },
  seguridadHht: {
    title: 'Estadísticas de Seguridad SOMA (DS-024-2016-EM)',
    description: 'Registro de Horas Hombre Trabajadas (HHT) acumuladas por el personal de PROYCON y subcontratistas en las sedes de Antamina. Mide el desempeño de cero accidentes incapacitantes.',
    formula: 'Índice Frecuencia (IF) = (N° Acc. Incapacitantes × 10^6) / HHT Acumuladas = 0.00',
    source: 'Formato SG-SST-FR-02 (7. Reporte Estadisticos de SST-2026.xlsx)',
    currentValue: '125,400 HHT • 0 Accidentes Incapacitantes • IF: 0.00'
  },
  graficoVersus: {
    title: 'Comparativa Curva Comercial vs Facturación',
    description: 'Permite a la gerencia comparar dos funciones en el tiempo: la curva azul de ventas contratadas por Vick frente a la curva verde de facturación real emitida por contabilidad. Si la brecha se ensancha, indica cuellos de botella en la aprobación de HES.',
    formula: 'Brecha de Facturación = Venta Comercial Acumulada - Venta Facturada Acumulada',
    source: 'Cruce de Venta Comercial vs. SAP Ariba HES',
    currentValue: 'Diferencial en proceso de liquidación: $290,000 USD'
  }
}

const showExplanation = (key: string) => {
  if (explanations[key]) {
    selectedKpiExplanation.value = explanations[key]
    isExplanationModalOpen.value = true
  }
}

const handleExportExecutive = () => {
  const rows = store.state.orders.map(o => ({
    Correlativo: o.correlativo,
    OS: o.os,
    Cliente: o.client,
    Descripcion: o.descripcion,
    VentaSinIGV: o.venta,
    CostoSinIGV: o.costo,
    ROI_pct: o.roi,
    ROS_pct: o.ros,
    Proveedor: o.proveedor,
    Estatus: o.estatus
  }))
  store.exportToCsv('Reporte-Ejecutivo-PROYCON-2026.csv', rows)
}
</script>

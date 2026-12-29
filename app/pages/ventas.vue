<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
      <div>
        <div class="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-1 flex items-center gap-1.5">
          <UIcon name="i-lucide-badge-dollar-sign" class="w-3.5 h-3.5"/> GESTIÓN COMERCIAL & CONTRATOS
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Ventas & Gestión Comercial</h1>
        <p class="text-slate-500 text-sm font-medium max-w-2xl">Seguimiento de Órdenes de Servicio adjudicadas (Venta Comercial) vs. Facturación real emitida por contabilidad, análisis de rentabilidad y proyecciones.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="handleExportVentas" class="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-sm shadow-blue-500/30 transition-colors cursor-pointer">
          <UIcon name="i-lucide-download" class="w-4 h-4 text-white" /> Exportar Ventas CSV
        </button>
      </div>
    </div>

    <!-- 4 KPI Cards in Spanish with (i) Explanation Popups -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      
      <!-- 1. Venta Comercial Adjudicada -->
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
            <span>Meta: <strong class="text-slate-700 font-bold">$5.5M</strong></span>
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
            Control Contable (Cristian)
          </div>
        </div>

        <div class="flex items-end justify-between pt-1">
          <div class="flex items-end gap-1.5 h-5">
            <div class="w-2 bg-emerald-100 rounded-t-sm h-[30%]"></div>
            <div class="w-2 bg-emerald-200 rounded-t-sm h-[50%]"></div>
            <div class="w-2 bg-emerald-300 rounded-t-sm h-[70%]"></div>
            <div class="w-2 bg-emerald-500 rounded-t-sm h-[85%]"></div>
            <div class="w-2 bg-emerald-600 rounded-t-sm h-[100%]"></div>
          </div>
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">90.7% del comercial</span>
        </div>
      </div>

      <!-- 3. Rentabilidad Promedio -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">RENTABILIDAD</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('rentabilidad')" class="text-slate-400 hover:text-emerald-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <UIcon name="i-lucide-trending-up" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">32.4% <span class="text-sm text-slate-400 font-semibold">Bruto</span></div>
          <div class="text-xs text-emerald-600 font-bold mt-1">ROS Q3: 18.2% Neto</div>
        </div>

        <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Meta: 28.0%</span>
          <span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">+4.4% margen</span>
        </div>
      </div>

      <!-- 4. Pipeline y Tasa de Conversión -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[185px]">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold tracking-wider text-slate-400 uppercase">PIPELINE ACTIVO</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('pipeline')" class="text-slate-400 hover:text-orange-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer" title="Ver metodología y cálculo">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-6 h-6 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
                <UIcon name="i-lucide-briefcase" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.activePipeline / 1000000).toFixed(2) }}M</div>
          <div class="text-xs text-slate-500 font-medium mt-1">10 en requisición • 5 cotizaciones</div>
        </div>

        <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Éxito: 42.8%</span>
          <span class="text-orange-700 font-bold bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200/60">Alta prob.</span>
        </div>
      </div>
    </div>

    <!-- Comparative Line Chart: Mensual, Anual y Curva Acumulada -->
    <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
      <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-slate-900">Curva Financiera: Venta Comercial (Esperado) vs Venta Facturada (Real)</h2>
            <button @click="showExplanation('graficoVersus')" class="text-slate-400 hover:text-blue-600 cursor-pointer">
              <UIcon name="i-lucide-info" class="w-4 h-4" />
            </button>
          </div>
          <p class="text-slate-500 text-xs font-medium mt-0.5">Visualización dinámica de las órdenes adjudicadas por Vick vs. emisión contable en SAP por facturación.</p>
        </div>

        <!-- 3 View Tabs Switcher -->
        <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
          <button 
            @click="activeView = 'MENSUAL'"
            :class="activeView === 'MENSUAL' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
            class="px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer">Mensual 2026</button>
          <button 
            @click="activeView = 'ANUAL'"
            :class="activeView === 'ANUAL' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
            class="px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer">Anual (2023-2026)</button>
          <button 
            @click="activeView = 'ACUMULADO'"
            :class="activeView === 'ACUMULADO' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800 font-semibold'"
            class="px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer">Curva Acumulada</button>
        </div>
      </div>

      <!-- Linear Chart SVG -->
      <div class="h-64 w-full relative pt-4 pb-2">
        <svg viewBox="0 0 800 200" class="w-full h-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id="vComGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#2563eb" stop-opacity="0.0" />
            </linearGradient>
            <linearGradient id="vFactGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.0" />
            </linearGradient>
          </defs>

          <!-- Grid Lines -->
          <line x1="0" y1="40" x2="800" y2="40" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="90" x2="800" y2="90" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="140" x2="800" y2="140" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />

          <!-- Filled Areas -->
          <path :d="curvePaths.comercialArea" fill="url(#vComGrad)" />
          <path :d="curvePaths.facturadaArea" fill="url(#vFactGrad)" />

          <!-- Continuous Lines -->
          <path :d="curvePaths.comercialLine" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
          <path :d="curvePaths.facturadaLine" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Data Points -->
          <g v-for="(pt, idx) in chartPoints" :key="idx">
            <circle :cx="pt.x" :cy="pt.yComercial" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
            <circle :cx="pt.x" :cy="pt.yFacturada" r="5" fill="#10b981" stroke="#ffffff" stroke-width="2.5" />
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
          Diferencial en proceso de liquidación: <span class="font-extrabold text-blue-600">$290,000 USD</span>
        </div>
      </div>
    </div>

    <!-- Active Assignments Table Card in Spanish -->
    <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Registro de Órdenes de Servicio (OS)</h2>
          <p class="text-slate-500 text-xs font-medium mt-0.5">Control de órdenes adjudicadas por Antamina y estado de valorización.</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="relative">
            <UIcon name="i-lucide-search" class="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Buscar por OS, cliente o descripción..." 
              class="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-800 placeholder-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100" />
          </div>
          <button @click="toggleStatusFilter" class="p-2 text-slate-600 hover:bg-slate-100 rounded-full border border-slate-200 cursor-pointer" title="Filtrar por Asignados/Evaluación">
            <UIcon name="i-lucide-filter" class="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-[11px] text-slate-400 font-extrabold uppercase bg-slate-50/80 border-b border-slate-100">
            <tr>
              <th class="px-6 py-4">N° OS / CORRELATIVO</th>
              <th class="px-6 py-4">CLIENTE / ALCANCE DEL SERVICIO</th>
              <th class="px-6 py-4">VENTA NETA (USD)</th>
              <th class="px-6 py-4">PROVEEDOR / SOCIO</th>
              <th class="px-6 py-4">MÁRGENES (ROI/ROS)</th>
              <th class="px-6 py-4">ESTADO</th>
              <th class="px-6 py-4 text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
            <tr v-for="order in filteredOrders" :key="order.id" class="hover:bg-slate-50/60 transition-colors">
              <td class="px-6 py-4">
                <div class="font-mono font-bold text-slate-900 text-xs">{{ order.os }}</div>
                <div class="text-[10px] text-slate-400">Corr: #{{ order.correlativo }} • {{ order.fecha }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="font-bold text-slate-900">{{ order.client }}</div>
                <div class="text-xs text-slate-500 font-normal line-clamp-1 max-w-sm">{{ order.descripcion }}</div>
              </td>
              <td class="px-6 py-4 font-bold text-slate-900">${{ order.venta.toLocaleString() }}</td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">SO</div>
                  <span class="font-semibold text-slate-800 text-xs">{{ order.proveedor }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-xs font-bold text-slate-900">ROI: {{ order.roi }}%</div>
                <div class="text-[11px] text-emerald-600 font-semibold">ROS: {{ order.ros }}%</div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                  :class="order.estatus === 'Asignado' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' : 'bg-amber-50 text-amber-700 border-amber-200/60'">
                  <span class="w-1.5 h-1.5 rounded-full" :class="order.estatus === 'Asignado' ? 'bg-emerald-500' : 'bg-amber-500'"></span> 
                  {{ order.estatus }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button @click="showOrderDetails(order)" class="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-lg transition-colors cursor-pointer">
                  Ver Ficha
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="p-4 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
        <div>Mostrando 1 a {{ filteredOrders.length }} de {{ store.state.orders.length }} órdenes registradas</div>
        <div class="flex gap-1">
          <button class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">1</button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ModalOrderDetail v-model:isOpen="isOrderDetailModalOpen" :order="selectedOrder" />
    <ModalKpiExplanation v-model:isOpen="isExplanationModalOpen" :kpi="selectedKpiExplanation" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTorreControl, type OrderService } from '~/composables/useTorreControl'
import type { KpiExplanation } from '~/components/ModalKpiExplanation.vue'

const store = useTorreControl()
const activeView = ref<'MENSUAL' | 'ANUAL' | 'ACUMULADO'>('MENSUAL')
const searchQuery = ref('')
const selectedStatusFilter = ref<string | null>(null)
const isOrderDetailModalOpen = ref(false)
const isExplanationModalOpen = ref(false)
const selectedOrder = ref<OrderService | null>(null)
const selectedKpiExplanation = ref<KpiExplanation | null>(null)

const toggleStatusFilter = () => {
  if (selectedStatusFilter.value === null) selectedStatusFilter.value = 'Asignado'
  else if (selectedStatusFilter.value === 'Asignado') selectedStatusFilter.value = 'Evaluación'
  else selectedStatusFilter.value = null
}

const filteredOrders = computed(() => {
  let list = store.state.orders
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(o => o.os.toLowerCase().includes(q) || o.client.toLowerCase().includes(q) || o.descripcion.toLowerCase().includes(q))
  }
  if (selectedStatusFilter.value) {
    list = list.filter(o => o.estatus === selectedStatusFilter.value)
  }
  return list
})

const showOrderDetails = (order: OrderService) => {
  selectedOrder.value = order
  isOrderDetailModalOpen.value = true
}

const handleExportVentas = () => {
  store.exportToCsv('Ventas-Comercial-PROYCON.csv', store.state.orders)
}

// Chart Calculations based on activeView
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

const explanations: Record<string, KpiExplanation> = {
  ventaComercial: {
    title: 'Venta Comercial 2026 & Semáforo de Cumplimiento',
    description: 'Valor total contractual de las Órdenes de Servicio (OS) recibidas de Antamina. Actualizado al corte 05-09-2026 incorporando las adjudicaciones para Vertimills (MLT001 y MLT002) y análisis de Run-rate proyectado a fin de año.',
    formula: 'Run-Rate = $3.29M ÷ 8 meses = $0.41M/mes | Forecast Cierre = $0.41M × 12 = $4.94M (89.8% de la Meta $5.5M ➔ 🔴 Semáforo en Riesgo)',
    source: '2026_KPI_Venta comercial_UEN Minería_G PROYCON 2026_corte 05-09-2026.xlsx',
    currentValue: 'YTD $3.29M (59.8%) • Forecast: $4.94M • Meta: $5.5M (Brecha: -$0.56M)'
  },
  ventaFacturada: {
    title: 'Venta Facturada Real',
    description: 'Monto oficial facturado por el área contable tras la aprobación y liberación de HES por el cliente.',
    formula: 'Venta Facturada = ∑ (Facturas Emitidas con HES aprobada)',
    source: 'Registro Contable PROYCON / SAP Ariba Antamina',
    currentValue: '$2,830,000.00 USD'
  },
  rentabilidad: {
    title: 'Rentabilidad Promedio de Órdenes',
    description: 'Margen de resultado operativo contractual. En las órdenes adjudicadas bajo contrato marco se gestiona un R.O.I de 15.0% y un R.O.S contractual de 13.04%.',
    formula: 'R.O.S Contractual = 13.04% | R.O.I Contractual = 15.00% (Margen operativo ejecutado: 12.45%)',
    source: '2026_KPI_Venta comercial_UEN Minería_G PROYCON 2026_corte 05-09-2026.xlsx',
    currentValue: '32.4% Bruto • ROS: 13.04% Contractual (12.45% Ejecutado)'
  },
  pipeline: {
    title: 'Pipeline Comercial & Proyectos en Requisición',
    description: 'Monto acumulado de 10 proyectos CAPEX en proceso de requisición técnica (espesadores Cu, Zn y Bulk) y cotizaciones activas en revisión por Antamina.',
    formula: 'Pipeline = 10 Proyectos en Requisición ($2,555,000 USD) + Cotizaciones Activas ($328,590 USD) = $2,883,590 USD',
    source: '2026_KPI_Gestión comercial_UEN Minería_G PROYCON 2026_corte 05-09-2026.xlsx',
    currentValue: '$2.88M USD (10 Proyectos CAPEX en Requisición + Cotizaciones en curso)'
  },
  graficoVersus: {
    title: 'Comparativa Curva Comercial vs Facturación',
    description: 'Compara la venta proyectada/adjudicada frente a lo efectivamente facturado en el tiempo.',
    formula: 'Brecha = Venta Comercial - Venta Facturada',
    source: 'Cruce Comercial vs Facturación',
    currentValue: '$290,000 USD en liquidación'
  }
}

const showExplanation = (key: string) => {
  if (explanations[key]) {
    selectedKpiExplanation.value = explanations[key]
    isExplanationModalOpen.value = true
  }
}
</script>

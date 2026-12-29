<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
      <div>
        <div class="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-1 flex items-center gap-1.5">
          <UIcon name="i-lucide-factory" class="w-3.5 h-3.5"/> CONTROL DE PRODUCCIÓN & OPERACIONES
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Producción & Operaciones</h1>
        <p class="text-slate-500 text-sm font-medium max-w-2xl">Monitoreo de avance físico vs. valorizado, control de Hojas de Entrada de Servicios (HES) y seguimiento de paradas de planta.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="handleExportProduction" class="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer">
          <UIcon name="i-lucide-download" class="w-4 h-4 text-slate-500" /> Exportar Producción
        </button>
        <button @click="isNewProjectModalOpen = true" class="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-full shadow-sm shadow-blue-500/30 transition-colors cursor-pointer">
          <UIcon name="i-lucide-plus" class="w-4 h-4 text-white" /> Nuevo Proyecto
        </button>
      </div>
    </div>

    <!-- 3 KPI Cards in Spanish with (i) Explanation Popups -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 1. Avance Físico / SPI -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-3">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">AVANCE FÍSICO PONDERADO (SPI)</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('spi')" class="text-slate-400 hover:text-blue-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-trending-up" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight">84.2%</div>
        </div>

        <div>
          <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
            <div class="bg-blue-600 h-full w-[84.2%] rounded-full"></div>
          </div>
          <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Meta Cronograma: 80%</span>
            <span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">↑ +4.2% sobre plan</span>
          </div>
        </div>
      </div>
      
      <!-- 2. HES Aprobadas / Liberadas -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-3">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">HES LIBERADAS PARA FACTURAR</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('hesProd')" class="text-slate-400 hover:text-emerald-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-check-circle-2" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.hesLiberadasMonto / 1000000).toFixed(2) }}M</div>
        </div>

        <div class="flex items-end justify-between pt-1">
          <div class="flex items-end gap-1.5 h-6">
            <div class="w-3 bg-emerald-100 rounded-t-sm h-[25%]"></div>
            <div class="w-3 bg-emerald-200 rounded-t-sm h-[45%]"></div>
            <div class="w-3 bg-emerald-300 rounded-t-sm h-[65%]"></div>
            <div class="w-3 bg-emerald-500 rounded-t-sm h-[85%]"></div>
            <div class="w-3 bg-emerald-600 rounded-t-sm h-[100%]"></div>
          </div>
          <span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-xs border border-emerald-200/60">{{ store.formatNumber(store.approvedHesCount) }} HES Validadas</span>
        </div>
      </div>

      <!-- 3. Estado de HES en Proceso -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-3">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">HES EN REVISIÓN / EN CAMPO</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('hesProceso')" class="text-slate-400 hover:text-amber-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-clock" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight">${{ (store.state.kpis.hesPendientesMonto / 1000).toFixed(0) }}K</div>
        </div>

        <div class="flex items-center justify-between">
          <span class="text-amber-700 font-bold bg-amber-50 px-2.5 py-1 rounded text-xs border border-amber-200/60">
            Pendientes de firma Antamina
          </span>
          <span class="text-xs font-bold text-slate-500">Por generar: ${{ (store.state.kpis.hesPorGenerarMonto / 1000000).toFixed(1) }}M</span>
        </div>
      </div>
    </div>

    <!-- Comparative Line Chart: Producción Programada vs Real HES with View Switcher -->
    <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
      <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Curva de Producción Programada vs Producción Valorizada (HES)</h2>
          <p class="text-slate-500 text-xs font-medium mt-0.5">Comparación de la línea base de producción contractual vs. el avance real valorizado en HES aprobadas.</p>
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

      <!-- Linear Function Graphic with Real Data Points -->
      <div class="h-64 w-full relative pt-4 pb-2">
        <svg viewBox="0 0 800 200" class="w-full h-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pProgGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#2563eb" stop-opacity="0.0" />
            </linearGradient>
            <linearGradient id="pRealGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.0" />
            </linearGradient>
          </defs>

          <!-- Grid Lines -->
          <line x1="0" y1="40" x2="800" y2="40" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="90" x2="800" y2="90" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="140" x2="800" y2="140" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />

          <!-- Filled Areas -->
          <path :d="curvePaths.programadaArea" fill="url(#pProgGrad)" />
          <path :d="curvePaths.realArea" fill="url(#pRealGrad)" />

          <!-- Lines -->
          <path :d="curvePaths.programadaLine" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
          <path :d="curvePaths.realLine" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Data Points -->
          <g v-for="(pt, idx) in chartPoints" :key="idx">
            <circle :cx="pt.x" :cy="pt.yProgramada" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
            <circle :cx="pt.x" :cy="pt.yReal" r="5" fill="#10b981" stroke="#ffffff" stroke-width="2.5" />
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
            <span class="text-slate-800">Función 1: Producción Programada (Línea Base)</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
            <span class="text-slate-800">Función 2: Producción Real (HES Liberadas)</span>
          </div>
        </div>
        <div class="text-[11px] font-semibold text-slate-500">
          Eficiencia de Valorización HES: <span class="font-extrabold text-emerald-600">96.8% de cumplimiento</span>
        </div>
      </div>
    </div>

    <!-- Split Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Project Execution List -->
      <div class="lg:col-span-2 space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">Ejecución de Proyectos & Paradas</h2>
          <span class="text-xs font-bold text-slate-500">{{ store.state.projects.length }} Proyectos en Seguimiento</span>
        </div>
        
        <!-- Dynamic Projects Cards -->
        <div v-for="prj in store.state.projects" :key="prj.id" class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div class="flex justify-between items-start mb-1">
            <h3 class="text-base font-bold text-slate-900">{{ prj.name }}</h3>
            <span 
              class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border"
              :class="prj.status === 'ON TRACK' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' : 'bg-amber-50 text-amber-700 border-amber-200/60'">
              {{ prj.status === 'ON TRACK' ? 'EN TIEMPO' : 'OBSERVADO' }}
            </span>
          </div>
          <div class="text-xs font-medium text-slate-400 mb-6">Código: {{ prj.code }} • Sector: {{ prj.sector }}</div>
          
          <div class="mb-6">
            <div class="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Avance Global Ponderado</span>
              <span class="font-extrabold" :class="prj.status === 'ON TRACK' ? 'text-blue-600' : 'text-amber-600'">{{ prj.overallCompletion }}%</span>
            </div>
            <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-500" 
                :class="prj.status === 'ON TRACK' ? 'bg-blue-600' : 'bg-amber-500'" 
                :style="`width: ${prj.overallCompletion}%`"></div>
            </div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100 text-xs">
            <div>
              <div class="text-[10px] font-extrabold text-slate-400 tracking-wider mb-1 uppercase">INGENIERÍA</div>
              <div class="flex items-center gap-1.5 font-bold text-slate-800"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> {{ prj.engineering }}%</div>
            </div>
            <div>
              <div class="text-[10px] font-extrabold text-slate-400 tracking-wider mb-1 uppercase">PROCURA</div>
              <div class="flex items-center gap-1.5 font-bold text-slate-800"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> {{ prj.procurement }}%</div>
            </div>
            <div>
              <div class="text-[10px] font-extrabold text-slate-400 tracking-wider mb-1 uppercase">CONSTRUCCIÓN</div>
              <div class="flex items-center gap-1.5 font-bold text-slate-800"><span class="w-2 h-2 rounded-full bg-amber-500"></span> {{ prj.construction }}%</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="space-y-6">
        <!-- Live Feed Card in Spanish -->
        <div class="rounded-2xl bg-[#0d1527] text-white p-6 shadow-md relative overflow-hidden">
          <div class="flex items-center gap-2 text-[10px] font-extrabold tracking-widest text-emerald-400 uppercase mb-8">
            <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div> ESTADO DE GUARDIA
          </div>
          <div class="font-bold text-lg mb-1">Planta Concentradora (Celdas Cu)</div>
          <p class="text-xs text-slate-300 font-medium leading-relaxed">Operaciones al 98% de capacidad nominal. Turno Guardia B a cargo de Vick Dulanto.</p>
        </div>

        <!-- Quick Actions -->
        <div>
          <h2 class="text-base font-bold text-slate-900 mb-4">Acciones Rápidas</h2>
          <div class="space-y-3">
            <div 
              @click="handleQuickApproveHES"
              class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                  <UIcon name="i-lucide-clipboard-check" class="w-4 h-4" />
                </div>
                <span class="font-semibold text-slate-800 text-sm">Validar HES Pendientes</span>
              </div>
              <UIcon name="i-lucide-chevron-right" class="w-4 h-4 text-slate-400" />
            </div>

            <div 
              @click="isDispatchModalOpen = true"
              class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center">
                  <UIcon name="i-lucide-wrench" class="w-4 h-4" />
                </div>
                <span class="font-semibold text-slate-800 text-sm">Despachar Cuadrilla</span>
              </div>
              <UIcon name="i-lucide-chevron-right" class="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- HES Table Card in Spanish -->
    <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Bitácora de Hojas de Entrada de Servicios (HES)</h2>
          <p class="text-slate-500 text-xs font-medium mt-0.5">Control de estatus de HES: Liberadas (facturables), en revisión interna y en ejecución.</p>
        </div>
        <div class="flex gap-2">
          <button @click="handleExportHES" class="px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer">
            Exportar HES CSV
          </button>
        </div>
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-[11px] text-slate-400 font-extrabold uppercase bg-slate-50/80 border-b border-slate-100">
            <tr>
              <th class="px-6 py-4">UNIDAD / N° HES</th>
              <th class="px-6 py-4">ALCANCE DE LA TAREA</th>
              <th class="px-6 py-4">VALOR (USD)</th>
              <th class="px-6 py-4">ESTATUS HES</th>
              <th class="px-6 py-4">INSPECTOR / GESTOR</th>
              <th class="px-6 py-4 text-right">ACCIÓN</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
            <tr v-for="hes in store.state.hesList" :key="hes.hesNumber" class="hover:bg-slate-50/60 transition-colors">
              <td class="px-6 py-4">
                <div class="font-mono font-bold text-slate-900 text-xs">{{ hes.unitId }}</div>
                <div class="text-[10px] text-slate-400 font-mono">HES: {{ hes.hesNumber }} • OS: {{ hes.osNumber }}</div>
              </td>
              <td class="px-6 py-4 font-semibold text-slate-800 max-w-xs">{{ hes.taskDescription }}</td>
              <td class="px-6 py-4 font-bold text-slate-900">${{ hes.subtotalUsd.toLocaleString() }}</td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                  :class="{
                    'bg-emerald-50 text-emerald-700 border-emerald-200/60': hes.status === 'APPROVED',
                    'bg-amber-50 text-amber-700 border-amber-200/60': hes.status === 'PENDING REVIEW',
                    'bg-blue-50 text-blue-700 border-blue-200/60': hes.status === 'IN PROGRESS',
                    'bg-red-50 text-red-700 border-red-200/60': hes.status === 'REJECTED'
                  }">
                  <span class="w-1.5 h-1.5 rounded-full" :class="{
                    'bg-emerald-500': hes.status === 'APPROVED',
                    'bg-amber-500': hes.status === 'PENDING REVIEW',
                    'bg-blue-500': hes.status === 'IN PROGRESS',
                    'bg-red-500': hes.status === 'REJECTED'
                  }"></span> 
                  {{ hes.status === 'APPROVED' ? 'LIBERADA (APROBADA)' : hes.status === 'PENDING REVIEW' ? 'EN REVISIÓN' : hes.status === 'IN PROGRESS' ? 'EN EJECUCIÓN' : 'OBSERVADA' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">
                    {{ hes.inspector.substring(0, 2) }}
                  </div>
                  <span class="font-semibold text-slate-800 text-xs">{{ hes.inspector }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-right">
                <button 
                  v-if="hes.status === 'PENDING REVIEW'"
                  @click="openHesModal(hes)" 
                  class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-xs cursor-pointer">
                  Revisar
                </button>
                <button 
                  v-else
                  @click="openHesModal(hes)" 
                  class="text-blue-600 hover:text-blue-700 font-bold text-xs cursor-pointer">
                  Ver Detalle
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modals -->
    <ModalNewProject v-model:isOpen="isNewProjectModalOpen" />
    <ModalHesDetail v-model:isOpen="isHesModalOpen" :hes="selectedHes" />
    <ModalKpiExplanation v-model:isOpen="isExplanationModalOpen" :kpi="selectedKpiExplanation" />
    
    <!-- Dispatch Maintenance Modal -->
    <div v-if="isDispatchModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shadow-xs">
            <UIcon name="i-lucide-wrench" class="w-5 h-5" />
          </div>
          <div>
            <div class="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">ORDEN DE SERVICIO RÁPIDA</div>
            <h3 class="text-base font-bold text-slate-900">Despachar Cuadrilla de Mantenimiento</h3>
          </div>
        </div>

        <div class="space-y-4 mb-6">
          <div>
            <label class="block text-[11px] font-bold text-slate-700 uppercase mb-1">Descripción del trabajo</label>
            <input v-model="dispatchNote" type="text" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100" />
          </div>
          <div class="text-[11px] text-slate-500 font-medium bg-slate-50 p-3 rounded-xl border border-slate-200/60">
            Se notificará automáticamente al supervisor de guardia de la UEN Minería.
          </div>
        </div>

        <div class="flex justify-end gap-3">
          <button @click="isDispatchModalOpen = false" class="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer">
            Cancelar
          </button>
          <button @click="confirmDispatch" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer">
            Emitir Despacho
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTorreControl, type HesItem } from '~/composables/useTorreControl'
import type { KpiExplanation } from '~/components/ModalKpiExplanation.vue'

const store = useTorreControl()
const activeView = ref<'MENSUAL' | 'ANUAL' | 'ACUMULADO'>('MENSUAL')
const isNewProjectModalOpen = ref(false)
const isHesModalOpen = ref(false)
const isExplanationModalOpen = ref(false)
const isDispatchModalOpen = ref(false)
const selectedHes = ref<HesItem | null>(null)
const selectedKpiExplanation = ref<KpiExplanation | null>(null)
const dispatchNote = ref('Inspección preventiva de tubería en Sector Celdas')

const openHesModal = (hes: HesItem) => {
  selectedHes.value = hes
  isHesModalOpen.value = true
}

const handleQuickApproveHES = () => {
  const pending = store.state.hesList.find(h => h.status === 'PENDING REVIEW')
  if (pending) {
    openHesModal(pending)
  }
}

const confirmDispatch = () => {
  store.state.logs.unshift({
    id: `log-${Date.now()}`,
    timestamp: 'Justo ahora',
    user: store.state.user.name,
    action: 'DISPATCH_MAINTENANCE',
    module: 'Operaciones',
    details: `Orden de cuadrilla: ${dispatchNote.value}`
  })
  isDispatchModalOpen.value = false
}

const handleExportProduction = () => {
  store.exportToCsv('Produccion-Proyectos-PROYCON.csv', store.state.projects)
}

const handleExportHES = () => {
  store.exportToCsv('HES-Log-Antamina.csv', store.state.hesList)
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
      const yProgramada = 180 - (m.produccionProgramada / maxVal) * 150
      const yReal = 180 - (m.produccionRealHES / maxVal) * 150
      return { x, yProgramada, yReal }
    })
  } else if (activeView.value === 'ANUAL') {
    const maxVal = 6000000
    return store.state.annualComparisonSeries.map((a, idx) => {
      const x = idx * step
      const yProgramada = 180 - (a.comercialMeta / maxVal) * 150
      const yReal = 180 - (a.produccionValorizada / maxVal) * 150
      return { x, yProgramada, yReal }
    })
  } else {
    // Acumulado
    let acumProg = 0
    let acumReal = 0
    const maxVal = 3500000
    return store.state.monthlySeries2026.map((m, idx) => {
      acumProg += m.produccionProgramada
      acumReal += m.produccionRealHES
      const x = idx * step
      const yProgramada = 180 - (acumProg / maxVal) * 150
      const yReal = 180 - (acumReal / maxVal) * 150
      return { x, yProgramada, yReal }
    })
  }
})

const curvePaths = computed(() => {
  const pts = chartPoints.value
  if (!pts || pts.length === 0 || !pts[0]) return { programadaLine: '', programadaArea: '', realLine: '', realArea: '' }

  const firstPt = pts[0]
  let pLine = `M ${firstPt.x} ${firstPt.yProgramada}`
  let rLine = `M ${firstPt.x} ${firstPt.yReal}`

  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    if (prev && curr) {
      const cx = (prev.x + curr.x) / 2
      pLine += ` C ${cx} ${prev.yProgramada}, ${cx} ${curr.yProgramada}, ${curr.x} ${curr.yProgramada}`
      rLine += ` C ${cx} ${prev.yReal}, ${cx} ${curr.yReal}, ${curr.x} ${curr.yReal}`
    }
  }

  const lastPt = pts[pts.length - 1] || firstPt
  const lastX = lastPt.x
  const firstX = firstPt.x

  const pArea = `${pLine} L ${lastX} 200 L ${firstX} 200 Z`
  const rArea = `${rLine} L ${lastX} 200 L ${firstX} 200 Z`

  return { programadaLine: pLine, programadaArea: pArea, realLine: rLine, realArea: rArea }
})

const explanations: Record<string, KpiExplanation> = {
  spi: {
    title: 'Avance Físico Ponderado (SPI)',
    description: 'Índice de Desempeño del Cronograma según metodología de Valor Ganado (Earned Value). Mide el avance real ejecutado en faena frente al avance planificado contractualmente.',
    formula: 'SPI = Valor Ganado (EV) / Valor Planificado (PV) = 84.2% / 80.0% = 1.05',
    source: '2026_GPROYCON_UEN Minería_Producción_corte 20-08-2026.xlsx',
    currentValue: '84.2% de avance físico (+4.2% sobre la línea base)'
  },
  hesProd: {
    title: 'HES Liberadas y Aprobadas',
    description: 'Monto total en USD de entregables y valorizaciones certificadas por Antamina que ya se encuentran habilitadas para su facturación inmediata.',
    formula: 'Monto HES Liberadas = ∑ (Subtotal de HES con firma del cliente)',
    source: 'SAP Ariba Antamina / Bitácora de Producción',
    currentValue: '$1,204,000.00 USD liberados'
  },
  hesProceso: {
    title: 'HES en Proceso de Aprobación',
    description: 'Servicios de mantenimiento y montaje ya culminados físicamente por las cuadrillas de PROYCON que están en revisión interna o esperando liberación en SAP.',
    formula: 'HES en Proceso = ∑ (HES en estatus PENDING REVIEW)',
    source: 'Control de Producción UEN Minería',
    currentValue: '$485,000.00 USD en validación'
  }
}

const showExplanation = (key: string) => {
  if (explanations[key]) {
    selectedKpiExplanation.value = explanations[key]
    isExplanationModalOpen.value = true
  }
}
</script>

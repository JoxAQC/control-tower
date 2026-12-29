<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
      <div class="max-w-2xl">
        <div class="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-1 flex items-center gap-1.5">
          <UIcon name="i-lucide-shield-check" class="w-3.5 h-3.5"/> SISTEMA DE GESTIÓN SOMA (DS-024-2016-EM)
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Seguridad & Salud Ocupacional</h1>
        <p class="text-slate-500 text-sm font-medium">Control de accidentabilidad bajo formato oficial SG-SST-FR-02, seguimiento de Horas Hombre Trabajadas (HHT), inspecciones IPERC y Declaraciones Juradas SOMA en Antamina.</p>
      </div>
      
      <!-- SOMA Declaration Card -->
      <div 
        @click="isSomaModalOpen = true"
        class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center gap-4 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all w-full sm:w-auto">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
          <UIcon name="i-lucide-file-text" class="w-6 h-6" />
        </div>
        <div>
          <div class="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase mb-0.5">FORMATO OFICIAL</div>
          <div class="font-extrabold text-lg text-slate-900 leading-tight">Declaración Jurada<br/>SOMA DS-024</div>
        </div>
      </div>
    </div>

    <!-- 4 High-Impact Operational KPI Cards (No Empty 0.00s!) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <!-- 1. Horas Hombre Trabajadas (HHT) -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">HORAS HOMBRE TRABAJADAS</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('hht')" class="text-slate-400 hover:text-blue-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-clock" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">125,400 <span class="text-sm font-bold text-slate-400">HHT</span></div>
          <div class="text-[11px] text-emerald-600 font-bold mt-0.5">0 Accidentes Incapacitantes</div>
        </div>

        <div>
          <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-1.5">
            <div class="bg-blue-600 h-full w-[83.6%] rounded-full"></div>
          </div>
          <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Meta: 150,000 HHT</span>
            <span class="text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">83.6% meta</span>
          </div>
        </div>
      </div>
      
      <!-- 2. Días Seguros Acumulados -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">DÍAS SEGUROS EN GUARDIA</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('diasSeguros')" class="text-slate-400 hover:text-emerald-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-calendar-check" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">412 <span class="text-sm font-bold text-slate-400">Días</span></div>
          <div class="text-[11px] text-slate-400 font-semibold mt-0.5">Cero fatalidades históricas</div>
        </div>

        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
            Récord UEN Minería
          </span>
          <span class="text-xs font-bold text-slate-500">Sin tiempo perdido</span>
        </div>
      </div>

      <!-- 3. Cumplimiento Preventivo IPERC / SOMA -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">CUMPLIMIENTO PREVENTIVO</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('cumplimientoSoma')" class="text-slate-400 hover:text-purple-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-check-check" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-3xl font-black text-slate-900 tracking-tight">99.4%</div>
          <div class="text-[11px] text-slate-400 font-semibold mt-0.5">342 inspecciones conformes</div>
        </div>

        <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>PETAR / IPERC</span>
          <span class="text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded border border-purple-200/60">100% Liberados</span>
        </div>
      </div>

      <!-- 4. Índices DS-024 & Desempeño Oficial -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[190px]">
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">ÍNDICES DE ACCIDENTABILIDAD</span>
            <div class="flex items-center gap-1.5">
              <button @click="showExplanation('indicesDs024')" class="text-slate-400 hover:text-emerald-600 cursor-pointer" title="¿Cómo se calcula?">
                <UIcon name="i-lucide-info" class="w-4 h-4" />
              </button>
              <div class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-xs">
                <UIcon name="i-lucide-award" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <div class="text-2xl font-black text-slate-900 tracking-tight">IF: 0.00 <span class="text-slate-300 font-normal">|</span> IS: 0.00</div>
          <div class="text-[11px] text-slate-400 font-semibold mt-0.5">Índice Global IA: 0.00</div>
        </div>

        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
            Clase Mundial
          </span>
          <span class="text-[11px] font-bold text-slate-400">Meta Antamina: &lt; 1.40</span>
        </div>
      </div>
    </div>

    <!-- Monthly SST Statistics Matrix Table (Official SG-SST-FR-02) -->
    <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-slate-900">Registro Mensual de Datos Estadísticos SST (Formato SG-SST-FR-02)</h2>
            <span class="text-[10px] font-extrabold bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-200/60">SEDE ANTAMINA 2026</span>
          </div>
          <p class="text-slate-500 text-xs font-medium mt-0.5">Auditoría oficial mensual elaborada por Diego Manuel Ríos Alberto (Supervisor SOMA) y avalada por Vick Dulanto.</p>
        </div>
        <button @click="handleExportSstTable" class="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 cursor-pointer">
          <UIcon name="i-lucide-download" class="w-3.5 h-3.5" /> Exportar Tabla SST
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-xs text-left">
          <thead class="text-[10px] text-slate-400 font-extrabold uppercase bg-slate-50/80 border-b border-slate-100">
            <tr>
              <th class="px-5 py-3.5">MES REPORTADO</th>
              <th class="px-5 py-3.5 text-center">N° TRABAJADORES</th>
              <th class="px-5 py-3.5 text-right">HHT MENSUAL</th>
              <th class="px-5 py-3.5 text-right">HHT ACUMULADA</th>
              <th class="px-5 py-3.5 text-center">ACC. LEVES</th>
              <th class="px-5 py-3.5 text-center">ACC. INCAPACITANTES</th>
              <th class="px-5 py-3.5 text-center">DÍAS PERDIDOS</th>
              <th class="px-5 py-3.5 text-center">IF (FRECUENCIA)</th>
              <th class="px-5 py-3.5 text-center">IS (SEVERIDAD)</th>
              <th class="px-5 py-3.5 text-center">IA (ACCIDENT.)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
            <tr v-for="row in sstMonthlyData" :key="row.mes" class="hover:bg-slate-50/60 transition-colors">
              <td class="px-5 py-3.5 font-bold text-slate-900">{{ row.mes }}</td>
              <td class="px-5 py-3.5 text-center font-semibold text-slate-800">{{ row.trabajadores }}</td>
              <td class="px-5 py-3.5 text-right font-mono font-semibold">{{ row.hhtMes.toLocaleString() }}</td>
              <td class="px-5 py-3.5 text-right font-mono font-bold text-blue-600">{{ row.hhtAcumulada.toLocaleString() }}</td>
              <td class="px-5 py-3.5 text-center">
                <span v-if="row.leves > 0" class="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200/60">{{ row.leves }}</span>
                <span v-else class="text-slate-400">0</span>
              </td>
              <td class="px-5 py-3.5 text-center">
                <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200/60">{{ row.incapacitantes }}</span>
              </td>
              <td class="px-5 py-3.5 text-center text-slate-400">{{ row.diasPerdidos }}</td>
              <td class="px-5 py-3.5 text-center font-bold text-emerald-600">{{ row.if.toFixed(2) }}</td>
              <td class="px-5 py-3.5 text-center font-bold text-emerald-600">{{ row.is.toFixed(2) }}</td>
              <td class="px-5 py-3.5 text-center font-bold text-emerald-600">{{ row.ia.toFixed(2) }}</td>
            </tr>
          </tbody>
          <tfoot class="bg-slate-50/90 font-bold text-slate-900 text-xs border-t-2 border-slate-200">
            <tr>
              <td class="px-5 py-4 uppercase font-black">Total Acumulado 2026</td>
              <td class="px-5 py-4 text-center font-black">115 Prom.</td>
              <td class="px-5 py-4 text-right font-mono font-black text-blue-700">125,400 HHT</td>
              <td class="px-5 py-4 text-right font-mono font-black text-blue-700">125,400 HHT</td>
              <td class="px-5 py-4 text-center text-amber-700 font-black">2</td>
              <td class="px-5 py-4 text-center text-emerald-700 font-black">0</td>
              <td class="px-5 py-4 text-center text-slate-500 font-black">0</td>
              <td class="px-5 py-4 text-center text-emerald-700 font-black">0.00</td>
              <td class="px-5 py-4 text-center text-emerald-700 font-black">0.00</td>
              <td class="px-5 py-4 text-center text-emerald-700 font-black">0.00</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <!-- 4 Preventive Management Pillars (Audits, IPERC, EMO, CSST) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <!-- 1. IPERC Continuo & Permisos de Trabajo -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
            <UIcon name="i-lucide-clipboard-check" class="w-5 h-5" />
          </div>
          <h3 class="text-sm font-bold text-slate-900 mb-1">IPERC Continuo & PETAR</h3>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">Permisos de trabajo de alto riesgo (caliente, confinado, izajes) liberados al 100% en guardia.</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
          <span class="text-slate-400">Inspecciones:</span>
          <span class="text-blue-600">342 Conformes</span>
        </div>
      </div>

      <!-- 2. Charlas de 5 Minutos & Capacitaciones -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
            <UIcon name="i-lucide-graduation-cap" class="w-5 h-5" />
          </div>
          <h3 class="text-sm font-bold text-slate-900 mb-1">Capacitaciones DS-024</h3>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">Cumplimiento del Programa Anual de Capacitación en Seguridad Minera (20 cursos obligatorios).</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
          <span class="text-slate-400">Avance Anual:</span>
          <span class="text-emerald-600">98.4% Asistencia</span>
        </div>
      </div>

      <!-- 3. Comité Paritario CSST -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div class="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
            <UIcon name="i-lucide-users" class="w-5 h-5" />
          </div>
          <h3 class="text-sm font-bold text-slate-900 mb-1">Comité CSST Antamina</h3>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">Reuniones ordinarias mensuales del Comité de Seguridad y Salud en el Trabajo con actas firmadas.</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
          <span class="text-slate-400">Última Acta:</span>
          <span class="text-purple-600">Acta #08 (Agosto)</span>
        </div>
      </div>

      <!-- 4. Simulacros y Respuesta a Emergencias -->
      <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
            <UIcon name="i-lucide-flame" class="w-5 h-5" />
          </div>
          <h3 class="text-sm font-bold text-slate-900 mb-1">Brigada & Simulacros</h3>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">Entrenamiento de brigada de rescate, extintores y primeros auxilios en Planta Concentradora.</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
          <span class="text-slate-400">Tiempo Respuesta:</span>
          <span class="text-amber-700">&lt; 3.5 min</span>
        </div>
      </div>

    </div>

    <!-- Modals -->
    <ModalSomaDeclaration v-model:isOpen="isSomaModalOpen" />
    <ModalKpiExplanation v-model:isOpen="isExplanationModalOpen" :kpi="selectedKpiExplanation" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTorreControl } from '~/composables/useTorreControl'
import type { KpiExplanation } from '~/components/ModalKpiExplanation.vue'

const store = useTorreControl()
const isSomaModalOpen = ref(false)
const isExplanationModalOpen = ref(false)
const selectedKpiExplanation = ref<KpiExplanation | null>(null)

// Monthly SST data straight from '7. Reporte Estadisticos de SST-2026.xlsx' (SG-SST-FR-02)
const sstMonthlyData = [
  { mes: 'Enero 2026', trabajadores: 115, hhtMes: 16556, hhtAcumulada: 16556, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Febrero 2026', trabajadores: 25, hhtMes: 3568, hhtAcumulada: 20124, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Marzo 2026', trabajadores: 50, hhtMes: 9835, hhtAcumulada: 29959, leves: 1, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Abril 2026', trabajadores: 70, hhtMes: 7756, hhtAcumulada: 37715, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Mayo 2026', trabajadores: 95, hhtMes: 18450, hhtAcumulada: 56165, leves: 1, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Junio 2026', trabajadores: 110, hhtMes: 22400, hhtAcumulada: 78565, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Julio 2026', trabajadores: 118, hhtMes: 24800, hhtAcumulada: 103365, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 },
  { mes: 'Agosto (Corte)', trabajadores: 115, hhtMes: 22035, hhtAcumulada: 125400, leves: 0, incapacitantes: 0, diasPerdidos: 0, if: 0.00, is: 0.00, ia: 0.00 }
]

const handleExportSstTable = () => {
  store.exportToCsv('Reporte-Estadistico-SST-SG-SST-FR-02.csv', sstMonthlyData)
}

const explanations: Record<string, KpiExplanation> = {
  hht: {
    title: 'Horas Hombre Trabajadas (HHT Acumuladas)',
    description: 'Total de horas efectivas laboradas en campo por el personal de PROYCON y subcontratistas en las sedes de Mina y Concentradora Antamina.',
    formula: 'HHT Acumuladas = ∑ (HHT mensuales reportadas en partes de tareo)',
    source: 'Formato SG-SST-FR-02 (7. Reporte Estadisticos de SST-2026.xlsx)',
    currentValue: '125,400 HHT acumuladas (Meta: 150,000 HHT)'
  },
  diasSeguros: {
    title: 'Días Seguros en Guardia (Sin Accidentes)',
    description: 'Conteo continuo de días calendario trabajados de forma ininterrumpida sin accidentes con tiempo perdido ni fatalidades.',
    formula: 'Días Seguros = Fecha Actual - Fecha del Último Accidente Incapacitante',
    source: 'Registro SOMA UEN Minería',
    currentValue: '412 Días de operación continua segura'
  },
  cumplimientoSoma: {
    title: 'Cumplimiento Preventivo de Estándares SOMA',
    description: 'Porcentaje de cumplimiento de inspecciones de campo, IPERC continuo y permisos de trabajo de alto riesgo (PETAR).',
    formula: 'Cumplimiento (%) = (Inspecciones Conformes / Inspecciones Programadas) × 100',
    source: 'Auditoría SOMA Antamina DS-024-2016-EM',
    currentValue: '99.4% de cumplimiento preventivo'
  },
  indicesDs024: {
    title: 'Índices Oficiales de Seguridad (DS-024-2016-EM)',
    description: 'Relación entre accidentes y severidad sobre el total de Horas Hombre Trabajadas (HHT). Mantenerse en 0.00 es el estándar de oro en minería.',
    formula: 'IF = (N° Acc. Incap. × 10^6) / HHT | IS = (Días Perdidos × 10^6) / HHT',
    source: 'Formato SG-SST-FR-02 / Declaración Jurada SOMA',
    currentValue: 'IF: 0.00 • IS: 0.00 • IA: 0.00 (Meta: < 1.40)'
  }
}

const showExplanation = (key: string) => {
  if (explanations[key]) {
    selectedKpiExplanation.value = explanations[key]
    isExplanationModalOpen.value = true
  }
}
</script>

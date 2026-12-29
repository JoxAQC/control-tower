<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Modal Header -->
      <div class="p-6 bg-slate-900 text-white flex justify-between items-center shrink-0">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <UIcon name="i-lucide-file-text" class="w-6 h-6" />
          </div>
          <div>
            <h2 class="text-xl font-bold">Declaración Jurada Mensual SOMA</h2>
            <p class="text-xs text-slate-400 font-medium">Conformidad Reglamentaria D.S. N° 024-2016-EM • Unidad Minera Antamina</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button @click="printDeclaration" class="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-full transition-colors">
            <UIcon name="i-lucide-printer" class="w-4 h-4" /> Imprimir / PDF
          </button>
          <button @click="close" class="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800">
            <UIcon name="i-lucide-x" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Printable Document Body -->
      <div id="soma-printable-area" class="flex-1 overflow-y-auto p-8 bg-white text-slate-800 space-y-6 text-sm">
        
        <!-- Official Header Info -->
        <div class="border-b-2 border-slate-900 pb-4 flex justify-between items-end">
          <div>
            <div class="text-2xl font-black text-slate-900 tracking-tight">GRUPO PROYCON S.A.C.</div>
            <div class="text-xs text-slate-500 font-semibold">RUC: 20601234567 • UEN Minería Especializada</div>
            <div class="text-xs text-slate-500">Contrato Marco de Servicios y Mantenimiento Antamina</div>
          </div>
          <div class="text-right">
            <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-full border border-emerald-300">
              ESTADO: CONFORME
            </span>
            <div class="text-xs font-bold text-slate-600 mt-1">Periodo: {{ store.state.somaData.periodo }}</div>
          </div>
        </div>

        <!-- Section 1: HHT e Indicadores DS-024 -->
        <div>
          <h3 class="text-base font-extrabold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span class="w-2 h-4 bg-blue-600 rounded-xs"></span>
            1. Cuadro de Indicadores de Seguridad y Salud Ocupacional
          </h3>
          
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <div class="text-[11px] font-bold text-slate-500 uppercase">HHT Acumuladas</div>
              <div class="text-2xl font-black text-slate-900 mt-1">{{ store.state.somaData.hhtTotal.toLocaleString() }}</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Índice Frecuencia (IF)</div>
              <div class="text-2xl font-black text-emerald-600 mt-1">{{ store.state.somaData.if }}</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Índice Severidad (IS)</div>
              <div class="text-2xl font-black text-amber-600 mt-1">{{ store.state.somaData.is }}</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Accidentabilidad (IG)</div>
              <div class="text-2xl font-black text-blue-600 mt-1">{{ store.state.somaData.ig }}</div>
            </div>
          </div>

          <table class="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
            <thead class="bg-slate-100 font-bold text-slate-700">
              <tr>
                <th class="p-3 border-b">Concepto</th>
                <th class="p-3 border-b text-center">Fórmula DS-024</th>
                <th class="p-3 border-b text-center">Mes Actual</th>
                <th class="p-3 border-b text-center">Acumulado Anual</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr>
                <td class="p-3 font-semibold">Accidentes Incapacitantes (Total)</td>
                <td class="p-3 text-center font-mono">N° Eventos</td>
                <td class="p-3 text-center font-bold text-emerald-600">0</td>
                <td class="p-3 text-center font-bold">0</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">Días Perdidos por Accidentes</td>
                <td class="p-3 text-center font-mono">Días</td>
                <td class="p-3 text-center font-bold text-emerald-600">0</td>
                <td class="p-3 text-center font-bold">0</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">Índice de Frecuencia (IF)</td>
                <td class="p-3 text-center font-mono">(N° Acc × 1,000,000) / HHT</td>
                <td class="p-3 text-center font-bold text-slate-900">{{ store.state.somaData.if }}</td>
                <td class="p-3 text-center font-bold text-slate-900">1.2</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">Índice de Severidad (IS)</td>
                <td class="p-3 text-center font-mono">(Días Perdidos × 1,000,000) / HHT</td>
                <td class="p-3 text-center font-bold text-slate-900">{{ store.state.somaData.is }}</td>
                <td class="p-3 text-center font-bold text-slate-900">10.8</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">Índice de Accidentabilidad (IG)</td>
                <td class="p-3 text-center font-mono">(IF × IS) / 1,000</td>
                <td class="p-3 text-center font-bold text-blue-600">{{ store.state.somaData.ig }}</td>
                <td class="p-3 text-center font-bold text-blue-600">0.72</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Section 2: Declaración Jurada Formal -->
        <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs leading-relaxed text-slate-600">
          <p class="font-bold text-slate-900 mb-2">DECLARACIÓN DE VERACIDAD:</p>
          <p>
            Por la presente, <strong>GRUPO PROYCON S.A.C.</strong> declara bajo juramento que los datos contenidos en el presente reporte mensual corresponden estrictamente a las horas hombre trabajadas, registros de campo, inducciones, pases médicos y controles de seguridad ejecutados en las áreas de operación de Compañía Minera Antamina S.A., en estricto cumplimiento del Decreto Supremo N° 024-2016-EM y su modificatoria D.S. N° 023-2017-EM.
          </p>
        </div>

        <!-- Section 3: Firmas Digitales -->
        <div class="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200">
          <div class="text-center">
            <div class="h-16 flex items-center justify-center">
              <span class="font-serif italic text-lg text-slate-700 font-bold border-b border-slate-400 px-6">Manuel Ríos</span>
            </div>
            <div class="font-bold text-slate-900 text-xs mt-1">{{ store.state.somaData.responsableSoma }}</div>
            <div class="text-[11px] text-slate-500">Jefe de Seguridad, Salud y Medio Ambiente</div>
          </div>
          <div class="text-center">
            <div class="h-16 flex items-center justify-center">
              <span class="font-serif italic text-lg text-slate-700 font-bold border-b border-slate-400 px-6">Víctor Dulanto</span>
            </div>
            <div class="font-bold text-slate-900 text-xs mt-1">{{ store.state.somaData.gerenteOperaciones }}</div>
            <div class="text-[11px] text-slate-500">Jefatura de Operaciones & Comercial</div>
          </div>
        </div>

      </div>

      <!-- Modal Footer -->
      <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3 shrink-0">
        <button @click="close" class="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors">
          Cerrar Visor
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useTorreControl } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['update:isOpen'])
const store = useTorreControl()

const close = () => {
  emit('update:isOpen', false)
}

const printDeclaration = () => {
  window.print()
}
</script>

<template>
  <div v-if="isOpen && employee" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
    <div class="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Top Header with Employee Photo -->
      <div class="flex justify-between items-start mb-6 pb-6 border-b border-slate-100">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-slate-100 overflow-hidden border-2 border-blue-500 shadow-md shrink-0">
            <img :src="employee.avatar" :alt="employee.name" class="w-full h-full object-cover" />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-extrabold text-blue-600 tracking-wider uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">LEGAJO DIGITAL</span>
              <span class="text-xs font-mono font-bold text-slate-400">ID: {{ employee.empId }}</span>
            </div>
            <h2 class="text-xl font-black text-slate-900 tracking-tight mt-0.5">{{ employee.name }}</h2>
            <div class="text-xs font-bold text-slate-500">{{ employee.role }} • {{ employee.partner }}</div>
          </div>
        </div>

        <button @click="close" class="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Credentials & Compliance -->
      <div class="space-y-4">
        <!-- Medical Examination -->
        <div class="p-4 rounded-2xl border flex items-center justify-between"
          :class="employee.status === 'VIGENTE' ? 'bg-emerald-50/50 border-emerald-200/60' : 'bg-amber-50/50 border-amber-200/60'">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs"
              :class="employee.status === 'VIGENTE' ? 'text-emerald-600' : 'text-amber-600'">
              <UIcon name="i-lucide-heart-pulse" class="w-5 h-5" />
            </div>
            <div>
              <div class="text-xs font-extrabold text-slate-900">Examen Médico Ocupacional (EMO)</div>
              <div class="text-[11px] text-slate-500 font-medium">Estado: {{ employee.medicalStatus }} • Vence: {{ employee.validUntil }}</div>
            </div>
          </div>
          <span 
            class="px-2.5 py-1 rounded-full text-[10px] font-extrabold border"
            :class="employee.status === 'VIGENTE' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200'">
            {{ employee.status }}
          </span>
        </div>

        <!-- Authorized Zones -->
        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">ZONAS DE ACCESO AUTORIZADAS (FOTOCHECK)</div>
          <div class="flex flex-wrap gap-2">
            <span v-for="z in employee.zones" :key="z" class="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 shadow-xs flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span> Zona {{ z }}
            </span>
          </div>
        </div>

        <!-- SOMA Induction -->
        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex justify-between items-center text-xs">
          <div>
            <div class="font-bold text-slate-900">Inducción General SOMA (DS-024)</div>
            <div class="text-slate-500 text-[11px]">Acreditación mina y concentradora vigente</div>
          </div>
          <span class="text-emerald-600 font-extrabold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-4 h-4" /> 100% Aprobado
          </span>
        </div>
      </div>

      <!-- Footer -->
      <div class="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
        <button @click="printFotocheck" class="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-xs transition-colors cursor-pointer">
          <UIcon name="i-lucide-id-card" class="w-4 h-4 text-slate-500" />
          Fotocheck PDF
        </button>

        <button @click="close" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer">
          Cerrar
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { EmployeeItem } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
  employee: EmployeeItem | null
}>()

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
}>()

const close = () => {
  emit('update:isOpen', false)
}

const printFotocheck = () => {
  window.print()
}
</script>

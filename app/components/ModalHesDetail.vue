<template>
  <div v-if="isOpen && hes" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Header -->
      <div class="p-6 bg-slate-900 text-white flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
            HES
          </div>
          <div>
            <h2 class="text-xl font-bold">Hoja de Entrada de Servicios (HES)</h2>
            <p class="text-xs text-slate-400 font-mono">N° {{ hes.hesNumber }} • Pedido SAP Antamina: {{ hes.workOrder }}</p>
          </div>
        </div>
        <button @click="close" class="p-2 text-slate-400 hover:text-white rounded-full">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Body -->
      <div class="p-6 space-y-6 text-sm text-slate-700">
        
        <!-- Status Banner -->
        <div class="flex items-center justify-between p-4 rounded-2xl" :class="{
          'bg-emerald-50 border border-emerald-200 text-emerald-800': hes.status === 'APPROVED',
          'bg-amber-50 border border-amber-200 text-amber-800': hes.status === 'PENDING REVIEW',
          'bg-red-50 border border-red-200 text-red-800': hes.status === 'REJECTED'
        }">
          <div>
            <div class="text-xs font-extrabold uppercase">Estado Actual</div>
            <div class="text-lg font-black">{{ hes.status }}</div>
          </div>
          <div class="text-right">
            <div class="text-xs font-bold">Monto Certificado</div>
            <div class="text-xl font-black text-slate-900">${{ hes.subtotalUsd.toLocaleString() }} USD</div>
          </div>
        </div>

        <!-- Details Grid -->
        <div class="grid grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span class="text-slate-400 font-bold block mb-1 uppercase">Unidad / Área</span>
            <span class="font-extrabold text-slate-900">{{ hes.unitId }}</span>
          </div>
          <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span class="text-slate-400 font-bold block mb-1 uppercase">Inspector Asignado</span>
            <span class="font-extrabold text-slate-900">{{ hes.inspector }}</span>
          </div>
          <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span class="text-slate-400 font-bold block mb-1 uppercase">Fecha Inicio</span>
            <span class="font-extrabold text-slate-900">{{ hes.startDate }}</span>
          </div>
          <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span class="text-slate-400 font-bold block mb-1 uppercase">Fecha Fin</span>
            <span class="font-extrabold text-slate-900">{{ hes.endDate }}</span>
          </div>
        </div>

        <div>
          <span class="text-xs font-bold text-slate-400 uppercase block mb-1">Descripción del Servicio</span>
          <p class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-medium text-slate-800">{{ hes.taskDescription }}</p>
        </div>

        <div>
          <span class="text-xs font-bold text-slate-400 uppercase block mb-1">Comentarios / Observaciones</span>
          <p class="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">{{ hes.comments }}</p>
        </div>

      </div>

      <!-- Rejection input box if activated -->
      <div v-if="isRejecting" class="p-6 bg-red-50/70 border-t border-red-200">
        <label class="block text-[11px] font-extrabold text-red-800 uppercase mb-1">Motivo de observación / rechazo</label>
        <input v-model="rejectReason" type="text" placeholder="Ej. Falta sustento de informe técnico o firma de inspector" class="w-full px-3.5 py-2 bg-white border border-red-200 rounded-xl text-xs font-semibold text-slate-800 outline-none mb-3 focus:ring-2 focus:ring-red-200" />
        <div class="flex justify-end gap-2">
          <button @click="isRejecting = false" class="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
          <button @click="confirmReject" class="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg">Confirmar Rechazo</button>
        </div>
      </div>

      <!-- Footer Actions -->
      <div v-else class="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
        <button @click="close" class="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer">
          Cancelar
        </button>

        <div class="flex gap-2">
          <button 
            v-if="hes.status !== 'REJECTED'" 
            @click="isRejecting = true" 
            class="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs rounded-xl border border-red-200 transition-colors cursor-pointer">
            Rechazar con Observación
          </button>
          <button 
            v-if="hes.status !== 'APPROVED'" 
            @click="handleApprove" 
            class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer">
            Aprobar y Habilitar Facturación
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTorreControl, type HesItem } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
  hes: HesItem | null
}>()

const emit = defineEmits(['update:isOpen'])
const store = useTorreControl()
const isRejecting = ref(false)
const rejectReason = ref('Falta informe de cierre o sustento de tareo')

const close = () => {
  isRejecting.value = false
  emit('update:isOpen', false)
}

const handleApprove = () => {
  if (props.hes) {
    store.approveHes(props.hes.hesNumber)
    close()
  }
}

const confirmReject = () => {
  if (props.hes) {
    store.rejectHes(props.hes.hesNumber, rejectReason.value)
    close()
  }
}
</script>

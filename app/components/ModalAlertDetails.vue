<template>
  <div v-if="isOpen && alert" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-red-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Header -->
      <div class="p-6 bg-red-600 text-white flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
            <UIcon name="i-lucide-alert-triangle" class="w-6 h-6" />
          </div>
          <div>
            <h2 class="text-lg font-bold">Atención de Alerta Operativa</h2>
            <p class="text-xs text-red-100 font-medium">Prioridad Crítica • {{ alert.timeAgo }}</p>
          </div>
        </div>
        <button @click="close" class="p-2 text-white/80 hover:text-white rounded-full">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Body -->
      <div class="p-6 space-y-4 text-sm text-slate-700">
        <div>
          <span class="text-xs font-bold text-slate-400 uppercase block mb-1">Evento Reportado</span>
          <div class="text-base font-extrabold text-slate-900">{{ alert.title }}</div>
        </div>

        <div>
          <span class="text-xs font-bold text-slate-400 uppercase block mb-1">Descripción y Protocolo</span>
          <p class="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs leading-relaxed text-slate-600">
            {{ alert.description }} Se requiere confirmación de inspección en campo por parte del supervisor de guardia y emisión de reporte de conformidad.
          </p>
        </div>

        <div class="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-center gap-3">
          <UIcon name="i-lucide-shield-alert" class="w-5 h-5 text-amber-600 shrink-0" />
          <span>Acción requerida: Notificar a equipo de turno y registrar en bitácora SOMA.</span>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
        <button @click="close" class="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800">
          Cerrar
        </button>
        <button @click="handleAcknowledge" class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2">
          <UIcon name="i-lucide-check-circle" class="w-4 h-4" /> Marcar como Atendido
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useTorreControl, type AlertItem } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
  alert: AlertItem | null
}>()

const emit = defineEmits(['update:isOpen'])
const store = useTorreControl()

const close = () => {
  emit('update:isOpen', false)
}

const handleAcknowledge = () => {
  if (props.alert) {
    store.acknowledgeAlert(props.alert.id)
    close()
  }
}
</script>

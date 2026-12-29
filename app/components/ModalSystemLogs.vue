<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
      
      <!-- Header -->
      <div class="p-6 bg-slate-900 text-white flex justify-between items-center shrink-0">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <UIcon name="i-lucide-activity" class="w-6 h-6" />
          </div>
          <div>
            <h2 class="text-lg font-bold">Bitácora de Auditoría y Eventos del Sistema</h2>
            <p class="text-xs text-slate-400">Registro inmutable de actividades en tiempo real</p>
          </div>
        </div>
        <button @click="close" class="p-2 text-slate-400 hover:text-white rounded-full">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Body Table -->
      <div class="p-6 overflow-y-auto flex-1">
        <table class="w-full text-left text-xs">
          <thead class="text-slate-400 font-extrabold uppercase bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="p-3">Timestamp</th>
              <th class="p-3">Usuario</th>
              <th class="p-3">Módulo</th>
              <th class="p-3">Acción</th>
              <th class="p-3">Detalle</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 font-medium font-mono">
            <tr v-for="log in store.state.logs" :key="log.id" class="hover:bg-slate-50">
              <td class="p-3 text-slate-400 whitespace-nowrap">{{ log.timestamp }}</td>
              <td class="p-3 font-bold text-slate-900">{{ log.user }}</td>
              <td class="p-3"><span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-sans font-bold">{{ log.module }}</span></td>
              <td class="p-3 text-blue-600 font-bold">{{ log.action }}</td>
              <td class="p-3 font-sans text-slate-600">{{ log.details }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer -->
      <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center shrink-0">
        <span class="text-xs text-slate-500 font-semibold">{{ store.state.logs.length }} registros auditados</span>
        <button @click="close" class="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors">
          Cerrar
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
</script>

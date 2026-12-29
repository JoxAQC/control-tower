<template>
  <div v-if="isOpen && order" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
    <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Top Header -->
      <div class="flex justify-between items-start mb-6 pb-6 border-b border-slate-100">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-xs">
            <UIcon name="i-lucide-receipt" class="w-6 h-6" />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-extrabold text-blue-600 tracking-wider uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">FICHA COMERCIAL</span>
              <span class="text-xs font-mono font-bold text-slate-400">Corr: #{{ order.correlativo }}</span>
            </div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight mt-0.5">OS {{ order.os }}</h2>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <span 
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
            :class="order.estatus === 'Asignado' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' : 'bg-amber-50 text-amber-700 border-amber-200/60'">
            <span class="w-1.5 h-1.5 rounded-full" :class="order.estatus === 'Asignado' ? 'bg-emerald-500' : 'bg-amber-500'"></span> 
            {{ order.estatus }}
          </span>
          <button @click="close" class="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer">
            <UIcon name="i-lucide-x" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Content Body -->
      <div class="space-y-6">
        <!-- Client and Scope Info -->
        <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200/80">
          <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">CLIENTE / PROYECTO ASOCIADO</div>
          <div class="text-base font-bold text-slate-900 mb-2">{{ order.client }}</div>
          <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">ALCANCE DEL SERVICIO</div>
          <p class="text-xs text-slate-600 font-medium leading-relaxed mb-3">{{ order.descripcion }}</p>
          <div class="flex items-center gap-2 pt-3 border-t border-slate-200/60 text-xs">
            <span class="font-bold text-slate-400">Proveedor / Socio:</span>
            <span class="font-extrabold text-slate-800">{{ order.proveedor }}</span>
          </div>
        </div>

        <!-- Financial Breakdown (4 Metrics Grid) -->
        <div>
          <div class="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">DESGLOSE FINANCIERO & RENTABILIDAD</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
              <div class="text-[10px] font-extrabold text-slate-400 uppercase">VENTA (NETA)</div>
              <div class="text-base font-black text-slate-900 mt-1">${{ order.venta.toLocaleString() }}</div>
              <div class="text-[10px] text-slate-400 font-medium">Sin IGV</div>
            </div>

            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
              <div class="text-[10px] font-extrabold text-slate-400 uppercase">COSTO ESTIMADO</div>
              <div class="text-base font-black text-slate-900 mt-1">${{ order.costo.toLocaleString() }}</div>
              <div class="text-[10px] text-slate-400 font-medium">Sin IGV</div>
            </div>

            <div class="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/60">
              <div class="text-[10px] font-extrabold text-emerald-800 uppercase">UTILIDAD BRUTA</div>
              <div class="text-base font-black text-emerald-700 mt-1">+${{ (order.venta - order.costo).toLocaleString() }}</div>
              <div class="text-[10px] text-emerald-600 font-bold">Margen positivo</div>
            </div>

            <div class="bg-blue-50/60 p-4 rounded-xl border border-blue-200/60">
              <div class="text-[10px] font-extrabold text-blue-800 uppercase">ROI / ROS</div>
              <div class="text-base font-black text-blue-700 mt-1">{{ order.roi }}% / {{ order.ros }}%</div>
              <div class="text-[10px] text-blue-600 font-bold">Rendimiento Q3</div>
            </div>
          </div>
        </div>

        <!-- Total Billing Calculation -->
        <div class="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div>
            <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">TOTAL PROYECTADO A FACTURAR (CON IGV 18%)</div>
            <div class="text-xs text-slate-300">Incluye valorización completa de entregables</div>
          </div>
          <div class="text-xl font-black text-emerald-400">
            ${{ ((order.venta * 1.18)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }} USD
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
        <button @click="printOrder" class="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-xs transition-colors cursor-pointer">
          <UIcon name="i-lucide-printer" class="w-4 h-4 text-slate-500" />
          Imprimir Ficha PDF
        </button>

        <div class="flex items-center gap-3">
          <button @click="close" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer">
            Cerrar
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderService } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
  order: OrderService | null
}>()

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
}>()

const close = () => {
  emit('update:isOpen', false)
}

const printOrder = () => {
  window.print()
}
</script>

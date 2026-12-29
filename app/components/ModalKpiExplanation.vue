<template>
  <Teleport to="body">
    <div 
      v-if="isOpen && kpi" 
      @click="close"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        @click.stop
        class="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        
        <!-- Top Header (Fixed) -->
        <div class="p-6 pb-4 border-b border-slate-100 flex justify-between items-start shrink-0">
          <div class="flex items-center gap-3.5">
            <div class="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-xs">
              <UIcon name="i-lucide-calculator" class="w-5 h-5" />
            </div>
            <div>
              <div class="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60 inline-block">
                METODOLOGÍA & ORIGEN DEL DATO
              </div>
              <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight mt-0.5">{{ kpi.title }}</h3>
            </div>
          </div>

          <button @click="close" class="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0">
            <UIcon name="i-lucide-x" class="w-5 h-5" />
          </button>
        </div>

        <!-- Scrollable Body Content -->
        <div class="p-6 space-y-5 overflow-y-auto flex-1 text-slate-800">
          <!-- Definition -->
          <div>
            <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">¿QUÉ SIGNIFICA ESTE INDICADOR?</div>
            <p class="text-xs text-slate-700 font-medium leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
              {{ kpi.description }}
            </p>
          </div>

          <!-- Formula Box -->
          <div v-if="kpi.formula">
            <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">FÓRMULA & CÁLCULO DE PROYECCIÓN</div>
            <div class="bg-slate-900 text-emerald-400 p-3.5 rounded-xl font-mono text-xs font-bold leading-relaxed border border-slate-800 flex items-start gap-2.5">
              <UIcon name="i-lucide-function-square" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span class="break-words whitespace-pre-line">{{ kpi.formula }}</span>
            </div>
          </div>

          <!-- Data Source -->
          <div>
            <div class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">FUENTE DOCUMENTAL / SISTEMA ORIGEN</div>
            <div class="flex items-center gap-2.5 text-xs text-slate-800 font-bold bg-blue-50/60 p-3 rounded-xl border border-blue-200/60">
              <UIcon name="i-lucide-file-spreadsheet" class="w-4 h-4 text-blue-600 shrink-0" />
              <span class="break-words">{{ kpi.source }}</span>
            </div>
          </div>

          <!-- Current Value Reference -->
          <div v-if="kpi.currentValue" class="p-3.5 bg-emerald-50/50 rounded-xl border border-emerald-200/60 text-xs">
            <div class="font-extrabold text-emerald-900 mb-1">Estado al Corte Oficial:</div>
            <div class="font-black text-emerald-700 text-sm break-words">{{ kpi.currentValue }}</div>
          </div>
        </div>

        <!-- Footer (Fixed) -->
        <div class="p-4 px-6 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50 rounded-b-3xl">
          <button @click="close" class="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer">
            Entendido
          </button>
        </div>

      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

export interface KpiExplanation {
  title: string
  description: string
  formula?: string
  source: string
  currentValue?: string
}

const props = defineProps<{
  isOpen: boolean
  kpi: KpiExplanation | null
}>()

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
}>()

const close = () => {
  emit('update:isOpen', false)
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.isOpen) {
    close()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

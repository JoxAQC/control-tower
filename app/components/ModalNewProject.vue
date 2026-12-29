<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Header -->
      <div class="p-6 bg-slate-900 text-white flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <UIcon name="i-lucide-plus" class="w-6 h-6" />
          </div>
          <div>
            <h2 class="text-lg font-bold">Crear Nuevo Proyecto / OS</h2>
            <p class="text-xs text-slate-400">Asignar a UEN Minería Antamina</p>
          </div>
        </div>
        <button @click="close" class="p-2 text-slate-400 hover:text-white rounded-full">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-4 text-xs font-bold text-slate-700">
        <div>
          <label class="block mb-1.5 uppercase text-slate-400">Código de Proyecto / OS</label>
          <input v-model="form.code" required placeholder="Ej: PRJ-2026-095" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100" />
        </div>

        <div>
          <label class="block mb-1.5 uppercase text-slate-400">Nombre del Proyecto</label>
          <input v-model="form.name" required placeholder="Ej: Mantenimiento Mayor Molino SAG 1" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Sector / Área</label>
            <select v-model="form.sector" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none">
              <option>Concentradora</option>
              <option>Downstream</option>
              <option>Midstream</option>
              <option>Mina Tajo</option>
              <option>Puerto Huarmey</option>
            </select>
          </div>
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Estado Inicial</label>
            <select v-model="form.status" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none">
              <option value="ON TRACK">ON TRACK</option>
              <option value="DELAYED">DELAYED</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 pt-2">
          <div>
            <label class="block mb-1 text-[10px] uppercase text-slate-400">Ingeniería %</label>
            <input type="number" min="0" max="100" v-model.number="form.engineering" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
          </div>
          <div>
            <label class="block mb-1 text-[10px] uppercase text-slate-400">Procura %</label>
            <input type="number" min="0" max="100" v-model.number="form.procurement" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
          </div>
          <div>
            <label class="block mb-1 text-[10px] uppercase text-slate-400">Construcción %</label>
            <input type="number" min="0" max="100" v-model.number="form.construction" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
          </div>
        </div>

        <!-- Footer -->
        <div class="pt-6 border-t border-slate-100 flex justify-end gap-3">
          <button type="button" @click="close" class="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800">
            Cancelar
          </button>
          <button type="submit" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors">
            Guardar Proyecto
          </button>
        </div>
      </form>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTorreControl } from '~/composables/useTorreControl'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['update:isOpen'])
const store = useTorreControl()

const form = ref({
  code: '',
  name: '',
  sector: 'Concentradora',
  status: 'ON TRACK' as const,
  overallCompletion: 10,
  engineering: 30,
  procurement: 10,
  construction: 0
})

const close = () => {
  emit('update:isOpen', false)
}

const handleSubmit = () => {
  form.value.overallCompletion = Math.round((form.value.engineering + form.value.procurement + form.value.construction) / 3)
  store.createProject({ ...form.value })
  form.value = {
    code: '',
    name: '',
    sector: 'Concentradora',
    status: 'ON TRACK',
    overallCompletion: 10,
    engineering: 30,
    procurement: 10,
    construction: 0
  }
  close()
}
</script>

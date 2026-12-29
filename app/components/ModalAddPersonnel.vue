<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      
      <!-- Header -->
      <div class="p-6 bg-slate-900 text-white flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <UIcon name="i-lucide-user-plus" class="w-6 h-6" />
          </div>
          <div>
            <h2 class="text-lg font-bold">Registrar Personal / Habilitación</h2>
            <p class="text-xs text-slate-400">Control de acceso a mina Antamina</p>
          </div>
        </div>
        <button @click="close" class="p-2 text-slate-400 hover:text-white rounded-full">
          <UIcon name="i-lucide-x" class="w-5 h-5" />
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-4 text-xs font-bold text-slate-700">
        <div>
          <label class="block mb-1.5 uppercase text-slate-400">Nombres y Apellidos</label>
          <input v-model="form.name" required placeholder="Ej: Roberto Alarcón" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Cargo / Especialidad</label>
            <input v-model="form.role" required placeholder="Ej: Rigger / Mecánico" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none" />
          </div>
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Socio Estratégico</label>
            <select v-model="form.partner" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none">
              <option>TechCorp</option>
              <option>BuildRite</option>
              <option>LogiSys</option>
              <option>SOLMEC INGENIERÍA</option>
              <option>PROYCON Direct</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Estado de Examen Médico</label>
            <select v-model="form.status" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none">
              <option value="VIGENTE">VIGENTE</option>
              <option value="VIGENTE (WARNING)">POR VENCER (30D)</option>
              <option value="VENCIDO">VENCIDO</option>
            </select>
          </div>
          <div>
            <label class="block mb-1.5 uppercase text-slate-400">Vigencia hasta</label>
            <input v-model="form.validUntil" required placeholder="Ej: Noviembre 2026" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 outline-none" />
          </div>
        </div>

        <!-- Footer -->
        <div class="pt-6 border-t border-slate-100 flex justify-end gap-3">
          <button type="button" @click="close" class="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800">
            Cancelar
          </button>
          <button type="submit" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors">
            Habilitar y Guardar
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
  empId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
  name: '',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
  role: '',
  partner: 'TechCorp',
  zones: ['A', 'B'],
  status: 'VIGENTE' as const,
  validUntil: 'Diciembre 2026',
  medicalStatus: 'Vigente' as const,
  hazmatCert: true
})

const close = () => {
  emit('update:isOpen', false)
}

const handleSubmit = () => {
  store.addPersonnel({ ...form.value })
  form.value = {
    empId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
    name: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    role: '',
    partner: 'TechCorp',
    zones: ['A', 'B'],
    status: 'VIGENTE',
    validUntil: 'Diciembre 2026',
    medicalStatus: 'Vigente',
    hazmatCert: true
  }
  close()
}
</script>

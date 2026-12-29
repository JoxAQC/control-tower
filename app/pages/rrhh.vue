<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
      <div class="max-w-2xl">
        <div class="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-1 flex items-center gap-1.5">
          <UIcon name="i-lucide-users" class="w-3.5 h-3.5"/> GESTIÓN DEL TALENTO & RECURSOS HUMANOS
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Registro de Personal</h1>
        <p class="text-slate-500 text-sm font-medium">Control de acreditación en mina, vigencia de Exámenes Médicos Ocupacionales (EMO) e inducciones SOMA para contratistas y personal directo.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="isAddPersonnelModalOpen = true" class="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full shadow-sm shadow-blue-500/30 transition-colors cursor-pointer">
          <UIcon name="i-lucide-user-plus" class="w-4 h-4 text-white" /> Registrar Personal
        </button>
        <button @click="handleExportPersonnel" class="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer">
          <UIcon name="i-lucide-download" class="w-4 h-4 text-slate-500" /> Exportar Directorio
        </button>
      </div>
    </div>

    <!-- 3 KPI Cards with (i) Explanation Popups -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 1. Personal Activo -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs border-l-4 border-l-emerald-500 hover:shadow-md transition-all relative overflow-hidden group h-[175px] flex flex-col justify-between">
        <div class="absolute -right-2 -bottom-2 w-32 h-32 text-emerald-500/15 group-hover:text-emerald-500/25 transition-colors pointer-events-none">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-full h-full">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="9" cy="7" r="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="relative z-10">
          <div class="flex justify-between items-center mb-1">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">PERSONAL ACTIVO EN FAENA</span>
            <button @click="showExplanation('personalActivo')" class="text-slate-400 hover:text-emerald-600 cursor-pointer" title="¿Cómo se calcula?">
              <UIcon name="i-lucide-info" class="w-4 h-4" />
            </button>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight mt-1">{{ store.formatNumber(store.activePersonnelCount) }}</div>
        </div>

        <div class="relative z-10">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">+12 incorporados esta semana</span>
        </div>
      </div>
      
      <!-- 2. Certificados por Vencer -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs border-l-4 border-l-amber-500 hover:shadow-md transition-all relative overflow-hidden group h-[175px] flex flex-col justify-between">
        <div class="absolute -right-2 -bottom-2 w-32 h-32 text-amber-500/15 group-hover:text-amber-500/25 transition-colors pointer-events-none">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-full h-full">
            <circle cx="12" cy="12" r="10" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="12 6 12 12 16 14" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="relative z-10">
          <div class="flex justify-between items-center mb-1">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">EXÁMENES POR VENCER (30D)</span>
            <button @click="showExplanation('examenesVencer')" class="text-slate-400 hover:text-amber-600 cursor-pointer" title="¿Cómo se calcula?">
              <UIcon name="i-lucide-info" class="w-4 h-4" />
            </button>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight mt-1">{{ store.formatNumber(store.expiringCertsCount) }}</div>
        </div>

        <div class="relative z-10">
          <span class="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200/60">Requiere programación EMO</span>
        </div>
      </div>

      <!-- 3. No Conformidades -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs border-l-4 border-l-red-500 hover:shadow-md transition-all relative overflow-hidden group h-[175px] flex flex-col justify-between">
        <div class="absolute -right-2 -bottom-2 w-32 h-32 text-red-500/15 group-hover:text-red-500/25 transition-colors pointer-events-none">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-full h-full">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="15" y1="9" x2="9" y2="15" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="9" y1="9" x2="15" y2="15" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="relative z-10">
          <div class="flex justify-between items-center mb-1">
            <span class="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">NO CONFORMES (BLOQUEADOS)</span>
            <button @click="showExplanation('noConformes')" class="text-slate-400 hover:text-red-600 cursor-pointer" title="¿Cómo se calcula?">
              <UIcon name="i-lucide-info" class="w-4 h-4" />
            </button>
          </div>
          <div class="text-4xl font-black text-slate-900 tracking-tight mt-1">{{ store.formatNumber(store.nonCompliantCount) }}</div>
        </div>

        <div class="relative z-10">
          <span class="text-xs font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-md border border-red-200/60">Acceso a garita restringido</span>
        </div>
      </div>
    </div>

    <!-- Main Content Split in Spanish -->
    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Filters Sidebar -->
      <div class="w-full lg:w-72 shrink-0">
        <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-slate-900">Filtros de Búsqueda</h3>
            <button @click="resetFilters" class="text-xs font-bold text-blue-600 hover:text-blue-700">Limpiar</button>
          </div>
          
          <div>
            <div class="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">ESTADO DE ACREDITACIÓN</div>
            <div class="space-y-2.5 text-xs font-bold text-slate-700">
              <label class="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" v-model="filterActive" class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                <span>Vigente (Apto en Mina)</span>
              </label>
              <label class="flex items-center gap-2.5 cursor-pointer text-slate-500">
                <input type="checkbox" v-model="filterExpired" class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                <span>Vencido (Bloqueado)</span>
              </label>
            </div>
          </div>
          
          <div>
            <div class="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">SOCIOS & CONTRATISTAS</div>
            <div class="flex flex-wrap gap-2 text-xs font-bold">
              <button 
                @click="selectedPartner = null"
                :class="selectedPartner === null ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                class="px-3 py-1 rounded-full transition-colors cursor-pointer">
                Todos
              </button>
              <button 
                v-for="p in ['SOLMEC INGENIERÍA', 'PROYCON Directo', 'BuildRite Minería', 'TechCorp Logística']" 
                :key="p"
                @click="selectedPartner = p"
                :class="selectedPartner === p ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                class="px-3 py-1 rounded-full transition-colors cursor-pointer">
                {{ p }}
              </button>
            </div>
          </div>

          <div>
            <div class="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">ZONA DE ACCESO AUTORIZADA</div>
            <select v-model="selectedZone" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none">
              <option value="">Todas las Zonas</option>
              <option value="A">Zona A - Mina Tajo</option>
              <option value="B">Zona B - Planta Concentradora</option>
              <option value="C">Zona C - Puerto Punta Lobitos</option>
              <option value="ALL">Acceso Total</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Personnel Table Card in Spanish -->
      <div class="flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Directorio Oficial de Colaboradores</h2>
            <p class="text-slate-500 text-xs font-medium mt-0.5">Haz clic en cualquier colaborador para ver su legajo digital y fotocheck.</p>
          </div>
          <button @click="toggleSort" class="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 cursor-pointer">
            <UIcon name="i-lucide-arrow-down-a-z" class="w-3.5 h-3.5" /> Ordenar: {{ sortAsc ? 'A-Z' : 'Z-A' }}
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="text-[11px] text-slate-400 font-extrabold uppercase bg-slate-50/80 border-b border-slate-100">
              <tr>
                <th class="px-6 py-4">COLABORADOR</th>
                <th class="px-6 py-4">CARGO & EMPRESA SOCIA</th>
                <th class="px-6 py-4">ZONAS DE ACCESO</th>
                <th class="px-6 py-4">ESTADO DE ACREDITACIÓN</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
              <tr v-for="emp in filteredEmployees" :key="emp.id" @click="handleEmployeeClick(emp)" class="hover:bg-slate-50/60 transition-colors cursor-pointer">
                <td class="px-6 py-4 flex items-center gap-3.5">
                  <div class="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img :src="emp.avatar" :alt="emp.name" class="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div class="font-bold text-slate-900 text-sm">{{ emp.name }}</div>
                    <div class="text-[11px] font-mono text-slate-400">ID: {{ emp.empId }}</div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="font-bold text-slate-800 text-xs">{{ emp.role }}</div>
                  <div class="text-[11px] font-semibold text-blue-600">{{ emp.partner }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="flex gap-1">
                    <span v-for="z in emp.zones" :key="z" class="px-2 py-0.5 rounded text-[10px] font-extrabold border" :class="z === 'ALL' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 border-slate-200'">
                      {{ z === 'ALL' ? 'ACCESO TOTAL' : `ZONA ${z}` }}
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span 
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                    :class="{
                      'bg-emerald-50 text-emerald-700 border-emerald-200/60': emp.status === 'VIGENTE',
                      'bg-amber-50 text-amber-700 border-amber-200/60': emp.status === 'VIGENTE (WARNING)',
                      'bg-red-50 text-red-700 border-red-200/60': emp.status === 'VENCIDO'
                    }">
                    <span class="w-1.5 h-1.5 rounded-full" :class="{
                      'bg-emerald-500': emp.status === 'VIGENTE',
                      'bg-amber-500': emp.status === 'VIGENTE (WARNING)',
                      'bg-red-500': emp.status === 'VENCIDO'
                    }"></span> 
                    {{ emp.status === 'VIGENTE' ? 'VIGENTE (HABILITADO)' : emp.status === 'VIGENTE (WARNING)' ? 'POR VENCER' : 'VENCIDO' }}
                  </span>
                  <div class="text-[10px] text-slate-400 font-medium mt-0.5">Vence: {{ emp.validUntil }}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="p-4 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
          <div>Mostrando 1 a {{ filteredEmployees.length }} de {{ store.state.personnel.length }} colaboradores</div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ModalAddPersonnel v-model:isOpen="isAddPersonnelModalOpen" />
    <ModalEmployeeLegajo v-model:isOpen="isLegajoModalOpen" :employee="selectedEmployee" />
    <ModalKpiExplanation v-model:isOpen="isExplanationModalOpen" :kpi="selectedKpiExplanation" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTorreControl, type EmployeeItem } from '~/composables/useTorreControl'
import type { KpiExplanation } from '~/components/ModalKpiExplanation.vue'

const store = useTorreControl()
const isAddPersonnelModalOpen = ref(false)
const isLegajoModalOpen = ref(false)
const isExplanationModalOpen = ref(false)
const selectedEmployee = ref<EmployeeItem | null>(null)
const selectedKpiExplanation = ref<KpiExplanation | null>(null)

const filterActive = ref(true)
const filterExpired = ref(true)
const selectedPartner = ref<string | null>(null)
const selectedZone = ref('')
const sortAsc = ref(true)

const resetFilters = () => {
  filterActive.value = true
  filterExpired.value = true
  selectedPartner.value = null
  selectedZone.value = ''
}

const toggleSort = () => {
  sortAsc.value = !sortAsc.value
}

const filteredEmployees = computed(() => {
  let list = [...store.state.personnel]

  if (!filterActive.value) list = list.filter(e => e.status === 'VENCIDO')
  if (!filterExpired.value) list = list.filter(e => e.status !== 'VENCIDO')

  if (selectedPartner.value) {
    list = list.filter(e => e.partner.toLowerCase().includes(selectedPartner.value!.toLowerCase()))
  }

  if (selectedZone.value) {
    list = list.filter(e => e.zones.includes(selectedZone.value) || e.zones.includes('ALL'))
  }

  list.sort((a, b) => {
    return sortAsc.value ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  })

  return list
})

const handleEmployeeClick = (emp: EmployeeItem) => {
  selectedEmployee.value = emp
  isLegajoModalOpen.value = true
}

const handleExportPersonnel = () => {
  store.exportToCsv('Directorio-Personal-PROYCON.csv', store.state.personnel)
}

const explanations: Record<string, KpiExplanation> = {
  personalActivo: {
    title: 'Personal Acreditado y Activo en Faena',
    description: 'Total de ingenieros, supervisores, soldadores, mecánicos y técnicos de PROYCON y empresas contratistas con fotocheck activo y EMO vigente.',
    formula: 'Personal Activo = ∑ (Trabajadores con estatus VIGENTE en garitas Antamina)',
    source: 'Directorio de Personal & Garita de Control Antamina',
    currentValue: '1,248 trabajadores activos'
  },
  examenesVencer: {
    title: 'Exámenes Médicos por Vencer (< 30 Días)',
    description: 'Colaboradores cuya vigencia del Examen Médico Ocupacional (EMO) vencerá en los próximos 30 días calendario.',
    formula: 'Por Vencer = Count(Colaboradores donde Fecha Vencimiento EMO <= Hoy + 30 días)',
    source: 'Área de Salud Ocupacional PROYCON',
    currentValue: '86 colaboradores en alerta'
  },
  noConformes: {
    title: 'Personal No Conforme / Acceso Restringido',
    description: 'Colaboradores con EMO vencido, fotocheck inhabilitado o inducción SOMA pendiente. Su ingreso a mina y planta se encuentra bloqueado preventivamente.',
    formula: 'No Conformes = Count(Colaboradores con estatus VENCIDO)',
    source: 'Sistema de Acreditaciones Antamina',
    currentValue: '14 personas restringidas'
  }
}

const showExplanation = (key: string) => {
  if (explanations[key]) {
    selectedKpiExplanation.value = explanations[key]
    isExplanationModalOpen.value = true
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f8fafc] flex antialiased font-sans text-slate-800">
    <!-- Sidebar Left Navigation (Dark Luxury Blue) -->
    <aside class="w-64 bg-[#0a1128] text-white flex flex-col justify-between shrink-0 fixed inset-y-0 left-0 z-30 shadow-xl">
      <div>
        <!-- Brand Header with New Corporate Logo -->
        <div class="p-6 border-b border-slate-800/80">
          <AppLogo />
        </div>

        <!-- Navigation Links in Spanish -->
        <nav class="p-4 space-y-1.5">
          <NuxtLink
            v-for="item in navegacion"
            :key="item.to"
            :to="item.to"
            active-class="bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800/60 hover:text-white transition-all">
            <UIcon :name="item.icon" class="w-5 h-5" />
            <span>{{ item.label }}</span>
          </NuxtLink>
        </nav>
      </div>

      <!-- Facility & Footer Info -->
      <div class="p-4 border-t border-slate-800/80">
        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
          <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">UNIDAD OPERATIVA</div>
          <div class="text-xs font-extrabold text-white mt-0.5">UEN Minería • Antamina</div>
          <div class="text-[10px] text-emerald-400 flex items-center gap-1.5 mt-1 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Sincronizado en vivo
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col pl-64 min-h-screen">
      <!-- Topbar Header -->
      <header class="h-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-8 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
        <!-- Global Search Input -->
        <div class="relative w-80 sm:w-96">
          <UIcon name="i-lucide-search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input 
            v-model="globalSearch"
            type="text" 
            placeholder="Buscar órdenes de servicio, HES, personal..." 
            class="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-800 placeholder-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all" />
        </div>

        <!-- Top Right Actions & User Profile -->
        <div class="flex items-center gap-6">
          <!-- Sync Button -->
          <button 
            @click="store.triggerSync"
            class="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold border border-emerald-200/80 transition-colors cursor-pointer"
            :title="`Última sincronización: ${store.state.lastSync}`">
            <UIcon name="i-lucide-refresh-cw" class="w-3.5 h-3.5 text-emerald-600" :class="{ 'animate-spin': store.state.isSyncing }" />
            <span>SINCRONIZACIÓN: {{ store.state.isSyncing ? 'ACTUALIZANDO...' : 'ACTIVA' }}</span>
          </button>

          <!-- Usuario de la sesión -->
          <div v-if="perfil" class="flex items-center gap-3.5 pl-4 border-l border-slate-200">
            <div class="text-right hidden sm:block">
              <div class="text-xs font-extrabold text-slate-900 leading-tight">{{ perfil.nombre }}</div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{{ NOMBRE_ROL[perfil.rol] }}</div>
            </div>
            <div class="w-10 h-10 rounded-full bg-blue-50 border-2 border-blue-500 flex items-center justify-center text-xs font-extrabold text-blue-700 shadow-xs">
              {{ iniciales }}
            </div>
            <button
              class="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Cerrar sesión"
              @click="cerrarSesion">
              <UIcon name="i-lucide-log-out" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <!-- Main Router Outlet -->
      <main class="flex-1 p-8 bg-[#f8fafc]">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTorreControl } from '~/composables/useTorreControl'
import type { Modulo } from '#shared/types/perfiles'
import { NOMBRE_ROL, RUTA_POR_MODULO, puedeVerModulo } from '#shared/utils/permisos'

const store = useTorreControl()
const globalSearch = ref('')
const { perfil, cerrarSesion } = useSesion()

const MENU: { modulo: Modulo, label: string, icon: string }[] = [
  { modulo: 'dashboard', label: 'Panel Ejecutivo', icon: 'i-lucide-layout-dashboard' },
  { modulo: 'ventas', label: 'Ventas & Comercial', icon: 'i-lucide-badge-dollar-sign' },
  { modulo: 'produccion', label: 'Producción & Operaciones', icon: 'i-lucide-factory' },
  { modulo: 'seguridad', label: 'Seguridad SOMA', icon: 'i-lucide-shield-check' }
]

const navegacion = computed(() => MENU
  .filter(item => perfil.value && puedeVerModulo(perfil.value.rol, item.modulo))
  .map(item => ({ ...item, to: RUTA_POR_MODULO[item.modulo] })))

const iniciales = computed(() => (perfil.value?.nombre ?? '')
  .split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]?.toUpperCase()).join(''))
</script>

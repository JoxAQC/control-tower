<template>
  <div class="min-h-screen bg-[#0a1128] flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-sm">
      <div class="flex justify-center mb-8">
        <AppLogo />
      </div>
      <div class="bg-white rounded-2xl shadow-xl p-7">
        <h1 class="text-lg font-extrabold text-slate-900">{{ titulo }}</h1>
        <p v-if="subtitulo" class="text-xs text-slate-500 mt-1 mb-5">{{ subtitulo }}</p>
        <div :class="{ 'mt-5': !subtitulo }">
          <slot />
        </div>
      </div>
      <p class="text-center text-[11px] text-slate-400 mt-6">Torre de Control · UEN Minería Antamina</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ titulo: string, subtitulo?: string }>()
</script>

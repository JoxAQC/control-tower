<template>
  <div class="flex items-center gap-3">
    <!-- Geometric High-Tech Logo Emblem -->
    <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 p-0.5 shadow-md shadow-blue-500/25 shrink-0 flex items-center justify-center overflow-hidden group">
      <div class="absolute inset-0 bg-radial from-blue-400/30 to-transparent opacity-75 animate-pulse"></div>
      <svg viewBox="0 0 40 40" class="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor">
        <path d="M20 5 L33 13 L33 27 L20 35 L7 27 L7 13 Z" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" />
        <path d="M20 5 L20 35" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-dasharray="2 2" />
        <path d="M7 13 L33 27" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" />
        <path d="M7 27 L33 13" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" />
        <path d="M14 11 H23 C26.3 11 28.5 13.2 28.5 16.5 C28.5 19.8 26.3 22 23 22 H14 V29" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="20" cy="5" r="2" fill="#38bdf8" />
        <circle cx="33" cy="27" r="2" fill="#10b981" />
      </svg>
    </div>

    <!-- Typography -->
    <div class="flex flex-col">
      <div class="flex items-center gap-1.5">
        <span class="font-black text-lg text-white tracking-wider leading-none">PROYCON</span>
        <span class="text-[9px] font-extrabold bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded border border-blue-400/30 leading-none">MINERÍA</span>
      </div>
      <span class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Torre de Control</span>
    </div>
  </div>
</template>

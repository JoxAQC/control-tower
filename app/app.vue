<script setup>
const colorMode = useColorMode()
colorMode.preference = 'light'
</script>

<template>
  <div class="light bg-slate-50 min-h-screen text-slate-900 antialiased font-sans">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

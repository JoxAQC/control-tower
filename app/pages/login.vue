<template>
  <AuthCard titulo="Iniciar sesión" subtitulo="Ingresa con el usuario que te asignó PROYCON.">
    <form class="space-y-4" @submit.prevent="ingresar">
      <label class="block">
        <span class="text-xs font-bold text-slate-600">Correo</span>
        <input
          v-model="email"
          type="email"
          autocomplete="username"
          required
          class="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-100"
        >
      </label>
      <label class="block">
        <span class="text-xs font-bold text-slate-600">Contraseña</span>
        <input
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
          class="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-100"
        >
      </label>

      <p v-if="error" class="text-xs font-semibold text-red-600">{{ error }}</p>

      <button
        type="submit"
        :disabled="enviando"
        class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-600/30 transition-colors cursor-pointer"
      >
        {{ enviando ? 'Ingresando…' : 'Ingresar' }}
      </button>

      <NuxtLink to="/recuperar" class="block text-center text-xs font-semibold text-blue-600 hover:underline">
        ¿Olvidaste tu contraseña?
      </NuxtLink>
    </form>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const supabase = useSupabaseClient()
const { perfil } = useSesion()

const email = ref('')
const password = ref('')
const error = ref('')
const enviando = ref(false)

async function ingresar() {
  error.value = ''
  enviando.value = true
  const { error: fallo } = await supabase.auth.signInWithPassword({ email: email.value.trim(), password: password.value })
  enviando.value = false

  if (fallo) {
    error.value = fallo.code === 'invalid_credentials'
      ? 'Correo o contraseña incorrectos.'
      : 'No se pudo iniciar sesión. Inténtalo nuevamente.'
    return
  }
  perfil.value = null
  await navigateTo('/')
}
</script>

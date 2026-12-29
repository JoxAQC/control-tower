<template>
  <AuthCard titulo="Nueva contraseña">
    <p v-if="!session" class="text-sm text-slate-700">
      El enlace no es válido o ya venció.
      <NuxtLink to="/recuperar" class="font-semibold text-blue-600 hover:underline">Solicita uno nuevo</NuxtLink>.
    </p>
    <form v-else class="space-y-4" @submit.prevent="guardar">
      <label class="block">
        <span class="text-xs font-bold text-slate-600">Nueva contraseña (mínimo 8 caracteres)</span>
        <input
          v-model="password"
          type="password"
          autocomplete="new-password"
          minlength="8"
          required
          class="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-100"
        >
      </label>
      <p v-if="error" class="text-xs font-semibold text-red-600">{{ error }}</p>
      <button
        type="submit"
        :disabled="enviando"
        class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
      >
        {{ enviando ? 'Guardando…' : 'Guardar y entrar' }}
      </button>
    </form>
  </AuthCard>
</template>

<script setup lang="ts">
// El enlace del correo abre esta página con un código que el cliente de Supabase
// intercambia por una sesión de recuperación; por eso se renderiza solo en el navegador.
definePageMeta({ layout: false })

const supabase = useSupabaseClient()
const session = useSupabaseSession()
const { perfil } = useSesion()

const password = ref('')
const error = ref('')
const enviando = ref(false)

async function guardar() {
  error.value = ''
  enviando.value = true
  const { error: fallo } = await supabase.auth.updateUser({ password: password.value })
  enviando.value = false
  if (fallo) {
    error.value = fallo.code === 'same_password'
      ? 'La nueva contraseña debe ser distinta de la anterior.'
      : 'No se pudo guardar la contraseña. Solicita un nuevo enlace.'
    return
  }
  perfil.value = null
  await navigateTo('/')
}
</script>

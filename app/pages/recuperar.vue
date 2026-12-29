<template>
  <AuthCard titulo="Recuperar contraseña" subtitulo="Te enviaremos un enlace para crear una nueva contraseña.">
    <p v-if="enviado" class="text-sm text-slate-700">
      Si el correo está registrado, recibirás el enlace en unos minutos.
    </p>
    <form v-else class="space-y-4" @submit.prevent="enviar">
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
      <button
        type="submit"
        :disabled="enviando"
        class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
      >
        {{ enviando ? 'Enviando…' : 'Enviar enlace' }}
      </button>
    </form>
    <NuxtLink to="/login" class="block mt-4 text-center text-xs font-semibold text-blue-600 hover:underline">
      Volver a iniciar sesión
    </NuxtLink>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const supabase = useSupabaseClient()
const email = ref('')
const enviando = ref(false)
const enviado = ref(false)

async function enviar() {
  enviando.value = true
  // La respuesta es la misma exista o no el correo, para no revelar qué usuarios hay.
  await supabase.auth.resetPasswordForEmail(email.value.trim(), {
    redirectTo: `${window.location.origin}/restablecer`
  })
  enviando.value = false
  enviado.value = true
}
</script>

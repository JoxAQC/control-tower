// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  colorMode: {
    preference: 'light',
    fallback: 'light'
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/supabase'
  ],
  devtools: {
    enabled: true
  },
  css: ['~/assets/css/main.css'],
  devServer: {
    port: 5173
  },
  // El enlace de recuperación trae un código que solo el navegador puede canjear.
  routeRules: {
    '/restablecer': { ssr: false }
  },
  compatibilityDate: '2026-06-30',
  // Credenciales desde SUPABASE_URL, SUPABASE_KEY y SUPABASE_SECRET_KEY (.env.example).
  supabase: {
    types: '~~/shared/types/database.types.ts',
    redirectOptions: {
      login: '/login',
      callback: '/login',
      // Flujo de recuperación de contraseña: accesible sin sesión.
      exclude: ['/recuperar', '/restablecer']
    }
  }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
import theme from "./theme"

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@primevue/nuxt-module'],
  css: ['~/assets/css/main.css'],
  primevue:{
    options:{
      theme:{
        preset:theme,
        options: {
          darkModeSelector: '.dark',
          cssLayer: false
      }
      }
    }
  }
})
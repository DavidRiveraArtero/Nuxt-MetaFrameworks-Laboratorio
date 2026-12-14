// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/fonts', '@nuxt/image'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  imports:{
    autoImport:true
  },
  css:['~/assets/main.css'],
  fonts: {
    families: [
      { name: 'Inter', provider: 'google', weights: [300, 400, 500, 600, 700] }
    ]
  }
})

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Cena Navideña en Familia',
      meta: [
        {
          name: 'description',
          content: 'Te esperamos en casa para compartir una rica cena navideña en familia.'
        }
      ]
    }
  }
})

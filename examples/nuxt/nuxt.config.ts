export default defineNuxtConfig({
  app: {
    head: {
      title: 'vue-lottie-player Nuxt 4 demo',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Nuxt 4 demo for vue-lottie-player',
        },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
  vite: {
    plugins: [
      {
        name: 'nuxt-css-sourcemap',
        config(config) {
          // Nuxt 4 still sets the old Vite option for each build.
          if (config.css?.devSourcemap === undefined) return

          const css = config.css.devSourcemap
          delete config.css.devSourcemap

          config.dev ??= {}
          if (typeof config.dev.sourcemap !== 'boolean') {
            config.dev.sourcemap = { css, ...config.dev.sourcemap }
          }
        },
      },
    ],
  },
  devtools: {
    enabled: false,
  },
  experimental: {
    appManifest: false,
  },
})

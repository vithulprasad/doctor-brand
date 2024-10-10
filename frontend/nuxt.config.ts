import { resolve } from 'path';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  app: {
    head: {
      link: [
        // { rel: 'stylesheet', href: 'bootstrap/dist/css/bootstrap.min.css' },
      ],
      // script: [{ src: 'https://unpkg.com/v-calendar' }],
      script: [{ src: 'https://code.jquery.com/jquery-3.6.0.min.js' }]
    },
  },
  css: [
    '@/assets/styles/main.scss', 
    'vue-toast-notification/dist/theme-default.css',
    '@fortawesome/fontawesome-svg-core/styles.css',
  ],
  // modules: ['nuxt-icon'],
  modules: ['nuxt-icon', '@pinia/nuxt', '@pinia-plugin-persistedstate/nuxt', 'nuxt-primevue'],
  primevue: {
    /* Options */
  },
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => ['media-player', 'media-video-layout', 'media-provider'].includes(tag),
    },
  },
  hooks: {
    'pages:extend' (pages) {
      pages.push({
        name: 'home',
        path: '/home',
        file: resolve(__dirname, 'pages/statichome.vue')
      });
      pages.push({
        name: 'dynamichome',
        path: '/',
        file: resolve(__dirname, 'pages/[id].vue')
      })
    }
  }
})

import { resolve } from 'path';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  app: {
    head: {
      title: 'Doctor Brand',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/logo.PNG' },
        // For PNG or other formats
     
      ]
  ,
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

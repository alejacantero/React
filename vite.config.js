import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },

      includeAssets: ['favicon.svg', 'icons.svg'],

      manifest: {
        name: 'Mi primera PWA',
        short_name: 'MyAppPWA',
        description: 'La más superfantástica PWA del mundo',
        scope: '/React/',
        start_url: '/React/',
        display: 'standalone',
        theme_color: '#000000',

        screenshots: [
          {
            src: '/React/screenshots.png',
            sizes: '720x444',
            type: 'image/png',
            form_factor: 'narrow'
          },
          {
            src: '/React/otrascreenshot.png',
            sizes: '720x440',
            type: 'image/png',
            form_factor: 'wide'
          }
        ],

        icons: [
          {
            src: '/React/favicon.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/React/otra.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],

  base: '/React/'
})

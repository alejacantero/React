import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const base = '/React/'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },

      includeAssets: ['favicon.svg'],

      manifest: {
        name: 'Mi primera PWA',
        short_name: 'MyAppPWA',
        description: 'La más superfantástica PWA del mundo',
        scope: base,
        start_url: base,
        display: 'standalone',
        theme_color: '#000000',
        icons: [
          {
            src: `${base}favicon.svg`,
            sizes: 'any',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],

  base
})

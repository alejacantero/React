import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
       registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      includeAssets: ['favicon.svg', 'icons.svg'],
      manifest: {
        name: 'Mi primera PWA',
        short_name: 'MyAppPWA',
        description: 'la mas super fantastica PWA del mundo',
        scope: '/',
        start_url: '/',
        display: 'standalone',
        theme_color: '#000000',

        screenshots: [
          {
            src: '/screenshots.png',
            sizes: '720x444',
            type: 'image/png',
            form_factor: 'narrow'
          },
          {
            src: '/otrascreenshot.png',
            sizes: '720x440',
            type: 'image/png',
            form_factor: 'wide'

          }

        ],
        icons: [
          {
            src: '/favicon.png',
            sizes: '192x192',
            type: 'image/png',
            
          },
          {
            src: '/otra.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })], 
})

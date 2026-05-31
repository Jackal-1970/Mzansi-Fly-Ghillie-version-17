import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Mzansi Fly Ghillie',
        short_name: 'Mzansi',
        description: 'Mzansi Fly Ghillie - Fly Fishing Strategy & Guide',
        theme_color: '#3c4e3d',
        background_color: '#3c4e3d',
        display: 'standalone',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/3063/3063822.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
});

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        manualChunks(id: string) {
          const normalized = id.replace(/\\/g, '/')
          if (normalized.includes('node_modules/@react-three')) return 'vendor-r3f'
          if (normalized.includes('node_modules/three')) return 'vendor-three'
          if (
            normalized.includes('node_modules/framer-motion') ||
            normalized.includes('node_modules/gsap') ||
            normalized.includes('node_modules/lenis')
          ) {
            return 'vendor-motion'
          }
          if (
            normalized.includes('node_modules/react-router') ||
            normalized.includes('node_modules/react-dom') ||
            normalized.includes('node_modules/react/')
          ) {
            return 'vendor-react'
          }
          return undefined
        }
      }
    }
  }
})

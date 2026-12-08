import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative so the build works on any host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!/[\\/]node_modules[\\/]/.test(id)) return
          if (/[\\/](three|@react-three)[\\/]/.test(id)) return 'three'
          if (/[\\/](framer-motion|gsap)[\\/]/.test(id)) return 'motion'
        },
      },
    },
  },
})
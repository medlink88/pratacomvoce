import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../demo-island',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'PrataDemo',
        entryFileNames: 'demo-island.js',
        assetFileNames: 'demo-island[extname]',
        inlineDynamicImports: true,
      }
    }
  }
})

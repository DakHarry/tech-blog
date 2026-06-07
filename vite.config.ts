import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { blogContentPlugin } from './src/plugins/vite-plugin-blog-content'

export default defineConfig({
  plugins: [react(), blogContentPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@mui') || id.includes('node_modules/@emotion')) {
            return 'mui'
          }
        },
      },
    },
  },
})

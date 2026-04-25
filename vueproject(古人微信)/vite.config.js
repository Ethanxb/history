import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },

  // vite.config.js
  server: {
    port: 3008,
    proxy: {
      '/api': {
        target: 'http://localhost:7000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '') // 移除 /api 前缀
      },
      '/uploads': {  // 匹配所有以`/uploads`开头的请求
        target: 'http://localhost:7000', // 后端地址
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/uploads/, '')
      },
    }
  },
  logLevel:'info'
})
/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // proxy: {
    //   '/api': {
    //     target: 'http://localhost:3003',
    //     changeOrigin: true
    //   }
    // }
    allowedHosts: ['client', 'localhost'],
    watch: {
      usePolling: true,
    },
    ...(process.env.DOCKER_ENV
      ? {}
      : {
        proxy: {
          '/api': {
            target: 'http://localhost:3003',
            changeOrigin: true
          },
        }
      }
    ),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './testSetup.js',
    testTimeout: 10000
  }
})

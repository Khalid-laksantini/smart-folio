import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // ... existing code ...
  server: {
    host: true,
    allowedHosts: true,
    proxy: {
      '/api/chat': {
        target: 'https://khalidlaksantini.app.n8n.cloud',
        changeOrigin: true,
        rewrite: () => '/webhook-test/smart-folio',
      },
    },
  }
// ... existing code ...
});

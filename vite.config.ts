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
    allowedHosts: 'all',
    proxy: {
      '/api/chat': {
        target: 'https://n8n-o3im.onrender.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chat/, '/webhook/chat-khalid'),
      },
    },
  }
// ... existing code ...
});

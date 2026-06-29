import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project sites are served from /<repo-name>/, not the domain root.
  // The deploy workflow sets VITE_BASE_PATH to "/<repo-name>/" automatically.
  // Local dev and `npm run build` without that var fall back to "/".
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})

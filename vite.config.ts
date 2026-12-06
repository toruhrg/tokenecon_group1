import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /tokenecon_group1/.
// SITE_BASE=./ is used only for the single-file Claude artifact build.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/tokenecon_group1/',
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 1200 },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
})

import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const here = dirname(fileURLToPath(import.meta.url))

// The playground of the package: every component, the theme and the motion, each with what it is for.
export default defineConfig({
  root: here,
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5174,
    strictPort: true,
    fs: { allow: [resolve(here, '..')] },
  },
  build: { outDir: resolve(here, 'dist'), emptyOutDir: true },
})

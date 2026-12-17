import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { searchFiles } from './scripts/search'
import { SITE } from './src/constants/app'

const base = process.env.SITE_BASE || '/'
if (!/^\/(?:[a-z0-9_-][a-z0-9_.-]*\/)*$/i.test(base)) {
  throw new Error('SITE_BASE must be an absolute directory path such as / or /portal/.')
}

const origin = process.env.SITE_ORIGIN || ''
if (origin && (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin) || !URL.canParse(origin))) {
  throw new Error('SITE_ORIGIN must be an HTTPS origin without a path.')
}

export default defineConfig({
  base,
  define: {
    'import.meta.env.VITE_SITE_LANG': JSON.stringify(SITE.lang),
    'import.meta.env.VITE_SITE_ORIGIN': JSON.stringify(origin),
  },
  plugins: [react(), tailwindcss(), searchFiles(base, origin)],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

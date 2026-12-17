import type { Plugin } from 'vite'

import { paths } from '../src/router/pages'

export function searchFiles(base: string, origin: string): Plugin {
  return {
    apply: 'build',
    generateBundle() {
      const rules = origin ? `Allow: ${base}\nSitemap: ${origin}${base}sitemap.xml` : `Disallow: ${base}`
      this.emitFile({ fileName: 'robots.txt', source: `User-agent: *\n${rules}\n`, type: 'asset' })
      if (!origin) return

      const entries = paths.filter(path => path !== '/404')
        .map(path => `  <url><loc>${origin}${base}${path.slice(1)}</loc></url>`)
      this.emitFile({
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`,
        type: 'asset',
      })
    },
    name: 'search-files',
  }
}

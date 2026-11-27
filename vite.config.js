import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site } from './site.config.js'

const escapeHtml = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// Writes brand details into index.html at build time, so search engines and
// link previews see them without running JavaScript.
function siteMeta() {
  const heroExists = () => existsSync(`public${site.heroImage}`)
  return {
    name: 'site-meta',
    buildStart() {
      if (!heroExists()) this.warn(`Hero image missing: add it at public${site.heroImage}`)
    },
    transformIndexHtml(html) {
      const tags = []
      if (heroExists()) {
        tags.push({ tag: 'link', attrs: { rel: 'preload', as: 'image', href: site.heroImage, fetchpriority: 'high' } })
      }
      if (!site.domain.startsWith('[')) {
        const origin = `https://${site.domain}`
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${origin}/` } },
          { tag: 'meta', attrs: { property: 'og:url', content: `${origin}/` } },
        )
        if (heroExists()) {
          tags.push({ tag: 'meta', attrs: { property: 'og:image', content: origin + site.heroImage } })
        }
      }
      return {
        html: html
          .replaceAll('%BRAND%', escapeHtml(site.brandName))
          .replaceAll('%DESCRIPTOR%', escapeHtml(site.descriptor)),
        tags: tags.map((t) => ({ ...t, injectTo: 'head' })),
      }
    },
  }
}

export default defineConfig({ plugins: [react(), siteMeta()] })

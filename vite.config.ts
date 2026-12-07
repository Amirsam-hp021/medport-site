import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { DEFAULT_LOCALE, dictionaries, LOCALES, localePath, site, SUBPAGES } from './src/content'

const root = __dirname
const LOGO = resolve(root, 'public/textures/esteline-logo-mask.png')
const OG_IMAGE = resolve(root, 'public/og-image.jpg')
const OG_FALLBACK = resolve(root, 'public/textures/500_front.jpg')

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Favicon: the "e" mark from the logo mask, white on a navy rounded square. */
function favicon(): string {
  const png = readFileSync(LOGO).toString('base64')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><filter id="w"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter></defs><rect width="64" height="64" rx="14" fill="#243151"/><svg x="11" y="11" width="42" height="42" viewBox="-4 0 180 181"><image width="926" height="181" filter="url(#w)" href="data:image/png;base64,${png}"/></svg></svg>`
}

/**
 * Fills {{tokens}} in index.html from src/content.ts and emits favicon + Open Graph image.
 * After the build, writes <lang>/index.html for every other language with translated meta tags.
 */
function siteMeta(base: string): Plugin {
  const t = dictionaries[DEFAULT_LOCALE]
  let outDir = resolve(root, 'dist')
  const abs = (path: string) => (site.url ? new URL(path, site.url).href : base + path)
  const vars: Record<string, string> = {
    lang: DEFAULT_LOCALE,
    title: t.meta.title,
    description: t.meta.description,
    favicon: base + 'favicon.svg',
    ogImage: abs('og-image.jpg'),
    ogImageAlt: t.meta.ogImageAlt,
    url: abs(''),
  }
  const hreflang = [
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${escape(abs(localePath(l)))}" />`),
    `<link rel="alternate" hreflang="x-default" href="${escape(abs(''))}" />`,
  ].join('\n    ')
  return {
    name: 'medport-site-meta',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replace('<!--hreflang-->', hreflang)
          .replace(/\{\{(\w+)\}\}/g, (m, key: string) => (key in vars ? escape(vars[key]) : m)),
    },
    closeBundle() {
      const file = resolve(outDir, 'index.html')
      if (!existsSync(file)) return
      const html = readFileSync(file, 'utf8')
      const home = abs('')
      for (const l of LOCALES) {
        const d = dictionaries[l]
        const lp = localePath(l)
        // Home page per language (the default language's home is index.html itself).
        const swapHome: [string, string][] = [
          [`<html lang="${DEFAULT_LOCALE}"`, `<html lang="${l}"`],
          [escape(t.meta.title), escape(d.meta.title)],
          [escape(t.meta.description), escape(d.meta.description)],
          [escape(t.meta.ogImageAlt), escape(d.meta.ogImageAlt)],
          [`property="og:url" content="${escape(home)}"`, `property="og:url" content="${escape(abs(lp))}"`],
          [`rel="canonical" href="${escape(home)}"`, `rel="canonical" href="${escape(abs(lp))}"`],
        ]
        const localized = swapHome.reduce((h, [from, to]) => h.split(from).join(to), html)
        if (l !== DEFAULT_LOCALE) write(lp, localized)

        // Sub-pages: same shell, the page's own title/description, and every URL pointing at its variant.
        const metas = { about: d.about.meta, medical: d.info.meta, contact: d.contact.meta }
        for (const p of SUBPAGES) {
          const m = metas[p]
          let sub = localized
            .split(escape(d.meta.title)).join(escape(m.title))
            .split(escape(d.meta.description)).join(escape(m.description))
          for (const x of [...LOCALES].sort((a, b) => localePath(b).length - localePath(a).length)) {
            sub = sub.split(`href="${escape(abs(localePath(x)))}"`).join(`href="${escape(abs(`${localePath(x)}${p}/`))}"`)
          }
          sub = sub.split(`content="${escape(abs(lp))}"`).join(`content="${escape(abs(`${lp}${p}/`))}"`)
          write(`${lp}${p}/`, sub)
        }
      }
      function write(dir: string, content: string) {
        mkdirSync(resolve(outDir, dir), { recursive: true })
        writeFileSync(resolve(outDir, dir, 'index.html'), content)
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === base + 'favicon.svg') {
          res.setHeader('Content-Type', 'image/svg+xml')
          res.end(favicon())
          return
        }
        if (req.url === base + 'og-image.jpg' && !existsSync(OG_IMAGE)) {
          res.setHeader('Content-Type', 'image/jpeg')
          res.end(readFileSync(OG_FALLBACK))
          return
        }
        next()
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'favicon.svg', source: favicon() })
      // `npm run og` renders a real hero screenshot into public/og-image.jpg; until then use the box front.
      if (!existsSync(OG_IMAGE)) {
        this.emitFile({ type: 'asset', fileName: 'og-image.jpg', source: readFileSync(OG_FALLBACK) })
      }
    },
  }
}

// Sub-path hosting (e.g. GitHub Pages at /medport-site/) sets BASE_PATH; default is the domain root.
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [react(), siteMeta(base)],
  // three.js and GSAP are loaded with dynamic import() after first paint, so they get their own chunks.
  build: { target: 'es2020' },
})

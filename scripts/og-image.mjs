// Renders the hero at 1200×630 into public/og-image.jpg (Open Graph / social preview).
// Usage: npm run build && npm run og && npm run build
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { port: 4322, strictPort: true } })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
await page.goto('http://localhost:4322/', { waitUntil: 'networkidle' })
await page.waitForSelector('.gl-layer.is-ready', { timeout: 30000 })
await page.waitForTimeout(1500)
await page.addStyleTag({ content: '.cue{display:none}' })
await page.screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 86 })
await browser.close()
server.httpServer.close()
console.log('Wrote public/og-image.jpg – run `npm run build` again to include it.')

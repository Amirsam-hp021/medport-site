// Screenshots of every section at the target screen sizes, plus layout checks.
// Usage: npm run build && npm run shots   → ./screenshots/<size>/<nn-section>.png
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { preview } from 'vite'

const SIZES = [
  { name: '360x740', width: 360, height: 740, mobile: true },
  { name: '390x844', width: 390, height: 844, mobile: true },
  { name: '430x932', width: 430, height: 932, mobile: true },
  { name: '768x1024', width: 768, height: 1024, mobile: true },
  { name: '844x390', width: 844, height: 390, mobile: true },
  { name: '1440x900', width: 1440, height: 900, mobile: false },
]
const SECTIONS = ['top', 'inside', 'vial', 'products', 'handling', 'company', 'contact']
/** Extra pass per language at two sizes: gate + a few sections. */
const LOCALE_PASS = { locales: ['hy', 'ru'], sizes: ['390x844', '1440x900'], sections: ['top', 'products', 'contact'] }

const server = await preview({ preview: { port: 4321, strictPort: true } })
const base = 'http://localhost:4321/'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
const problems = []

for (const size of SIZES) {
  const dir = `screenshots/${size.name}`
  await mkdir(dir, { recursive: true })
  const page = await browser.newPage({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: size.mobile ? 2 : 1,
    isMobile: size.mobile,
    hasTouch: size.mobile,
  })
  // First screen: the healthcare-professional gate. Screenshot it once, then skip it via storage.
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.gate')
  await page.screenshot({ path: `${dir}/00-gate.png` })
  await page.evaluate(() => localStorage.setItem('medport-hcp-confirmed', '1'))
  page.on('console', (m) => m.type() === 'error' && problems.push(`${size.name} console: ${m.text()}`))
  page.on('pageerror', (e) => problems.push(`${size.name} error: ${e.message}`))
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForSelector('.gl-layer.is-ready, .static-box', { timeout: 20000 }).catch(() => {
    problems.push(`${size.name}: 3D never became ready`)
  })

  for (const [i, id] of SECTIONS.entries()) {
    // Scroll so the section's keyframe has fully played (its top at 20% of the screen).
    await page.evaluate((id) => {
      const el = document.getElementById(id)
      const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.2
      window.scrollTo({ top: y, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(1600)
    await page.screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}-${id}.png` })

    if (id === 'products') {
      await page.getByRole('button', { name: /open the box/i }).click()
      await page.waitForTimeout(1800)
      await page.screenshot({ path: `${dir}/04b-products-open.png` })
      await page.getByRole('button', { name: /medport® 150/i }).click()
      await page.waitForTimeout(3500)
      await page.screenshot({ path: `${dir}/04c-products-150-open.png` })
      await page.getByRole('button', { name: /close the box/i }).click()
      await page.waitForTimeout(1600)
    }
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  if (overflow > 0) problems.push(`${size.name}: horizontal overflow of ${overflow}px`)
  const smallTargets = await page.evaluate(() =>
    [...document.querySelectorAll('a[href], button')]
      .filter((el) => el.offsetParent !== null)
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && (r.width < 44 || r.height < 44))
      .map(({ el, r }) => `${el.textContent.trim() || el.getAttribute('aria-label')} (${Math.round(r.width)}×${Math.round(r.height)})`),
  )
  if (smallTargets.length) problems.push(`${size.name}: small tap targets: ${smallTargets.join(', ')}`)
  await page.close()
}

for (const loc of LOCALE_PASS.locales) {
  for (const sizeName of LOCALE_PASS.sizes) {
    const size = SIZES.find((x) => x.name === sizeName)
    const dir = `screenshots/${loc}/${size.name}`
    await mkdir(dir, { recursive: true })
    const page = await browser.newPage({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.mobile ? 2 : 1,
      isMobile: size.mobile,
      hasTouch: size.mobile,
    })
    page.on('pageerror', (e) => problems.push(`${loc} ${size.name} error: ${e.message}`))
    await page.goto(`${base}${loc}/`, { waitUntil: 'networkidle' })
    await page.screenshot({ path: `${dir}/00-gate.png` })
    await page.evaluate(() => localStorage.setItem('medport-hcp-confirmed', '1'))
    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForSelector('.gl-layer.is-ready, .static-box', { timeout: 20000 }).catch(() => {})
    for (const [i, id] of LOCALE_PASS.sections.entries()) {
      await page.evaluate((id) => {
        const el = document.getElementById(id)
        const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.2
        window.scrollTo({ top: y, behavior: 'instant' })
      }, id)
      await page.waitForTimeout(1400)
      await page.screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}-${id}.png` })
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 0) problems.push(`${loc} ${size.name}: horizontal overflow of ${overflow}px`)
    await page.close()
  }
}

// Sub-pages in every language at a phone and a desktop size: top and bottom.
// The medical page is shot once per tab (the hash picks the tab).
const SUBPAGES = [
  ['about', ['']],
  ['medical', ['#overview', '#prepare', '#area-01', '#area-14', '#area-16', '#dosing', '#safety']],
  ['contact', ['']],
]
for (const [name, hashes] of SUBPAGES) {
  for (const loc of ['', 'hy/', 'ru/']) {
    for (const sizeName of ['360x740', '390x844', '1440x900']) {
      const size = SIZES.find((x) => x.name === sizeName)
      const dir = `screenshots/${name}/${loc || 'en/'}${size.name}`
      await mkdir(dir, { recursive: true })
      const page = await browser.newPage({
        viewport: { width: size.width, height: size.height },
        deviceScaleFactor: size.mobile ? 2 : 1,
        isMobile: size.mobile,
        hasTouch: size.mobile,
      })
      page.on('pageerror', (e) => problems.push(`${name} ${loc} ${size.name} error: ${e.message}`))
      await page.addInitScript(() => localStorage.setItem('medport-hcp-confirmed', '1'))
      for (const [i, hash] of hashes.entries()) {
        const tag = `${String(i + 1).padStart(2, '0')}${hash ? `-${hash.slice(1)}` : ''}`
        await page.goto(`${base}${loc}${name}/${hash}`, { waitUntil: 'networkidle' })
        await page.waitForTimeout(i === 0 ? 2500 : 900)
        // Same-page hash changes keep the scroll position: start each tab at the tab bar.
        if (hash) await page.evaluate(() => document.querySelector('#medical')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
        await page.waitForTimeout(300)
        await page.screenshot({ path: `${dir}/${tag}-top.png` })
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
        await page.waitForTimeout(700)
        await page.screenshot({ path: `${dir}/${tag}-bottom.png` })
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        if (overflow > 0) problems.push(`${name}${hash} ${loc} ${size.name}: horizontal overflow of ${overflow}px`)
      }
      await page.close()
    }
  }
}

await browser.close()
server.httpServer.close()
console.log(problems.length ? `Problems:\n- ${problems.join('\n- ')}` : 'No problems found.')
console.log('Screenshots in ./screenshots')

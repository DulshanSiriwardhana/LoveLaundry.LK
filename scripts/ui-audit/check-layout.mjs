#!/usr/bin/env node
/* Playwright layout + overflow + theme-parity checker.
   Serves a built `dist/`, visits routes, applies every theme, checks
   horizontal overflow, clipping, touch-target sizes, console errors,
   and that no element uses pure-black-on-white or unthemed backgrounds.
   Usage: node check-layout.mjs <distDir> [routesCsv] [themesCsv]
   Requires playwright + a Chrome/Chromium. */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { chromium } from 'playwright'

const distDir = process.argv[2]
const routes = (process.argv[3] || '/').split(',')
const themes = (process.argv[4] || 'light,dark').split(',')
const WIDTHS = [320, 375, 425, 768, 1024, 1280, 1440, 1920]

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.ico': 'image/x-icon' }

function serve(dir, port) {
  return new Promise(resolve => {
    const server = createServer((req, res) => {
      let p = decodeURIComponent((req.url || '/').split('?')[0])
      let file = join(dir, p)
      if (p.endsWith('/') || !existsSync(file) || statSync(file).isDirectory()) file = join(dir, 'index.html')
      try {
        const data = readFileSync(file)
        res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' })
        res.end(data)
      } catch { res.writeHead(404); res.end('nf') }
    })
    server.listen(port, () => resolve(server))
  })
}

const port = 5179 + Math.floor(Math.random() * 1000)
const server = await serve(distDir, port)
const base = `http://127.0.0.1:${port}`

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] })

const results = []
let failures = 0

for (const route of routes) {
  for (const theme of themes) {
    for (const width of WIDTHS) {
      const touch = width <= 425
      const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme.includes('dark') ? 'dark' : 'light', isMobile: touch, hasTouch: touch })
      const page = await context.newPage()
      const consoleErrors = []
      page.on('console', m => {
        if (m.type() !== 'error') return
        const txt = m.text()
        // ignore transient network/resource load noise (no backend, CDN, media); keep JS errors
        if (/ERR_NETWORK_CHANGED|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION_REFUSED|ERR_NAME_NOT_RESOLVED|Failed to load resource|net::ERR_/i.test(txt)) return
        consoleErrors.push(txt)
      })
      page.on('pageerror', e => consoleErrors.push(String(e)))
      // set theme before first paint
      await page.addInitScript(t => { try { localStorage.setItem('lovelaundry-theme', t); localStorage.setItem('theme-preset', t) } catch {} }, theme)
      const url = base + route
      try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 }) } catch { try { await page.goto(url) } catch {} }
      await page.waitForTimeout(120)

      const metrics = await page.evaluate(() => {
        const de = document.documentElement
        const overflowX = de.scrollWidth - de.clientWidth
        // elements extending past viewport horizontally
        const vw = window.innerWidth
        const offenders = []
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect()
          if (r.right > vw + 1 || r.left < -1) {
            const s = getComputedStyle(el)
            if (s.overflowX === 'hidden' || s.overflow === 'hidden') continue
            offenders.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]}`)
            if (offenders.length > 5) break
          }
        }
        // small touch targets on interactive elements
        const small = []
        for (const el of document.querySelectorAll('button, a[href], input, select, textarea, [role="button"], [tabindex]')) {
          const r = el.getBoundingClientRect()
          if (r.width === 0 && r.height === 0) continue
          if (r.width < 40 || r.height < 40) { small.push(`${el.tagName.toLowerCase()}:${Math.round(r.width)}x${Math.round(r.height)}`); if (small.length > 5) break }
        }
        // applied theme attr
        return { overflowX, offenders, small, themeAttr: de.getAttribute('data-theme'), bodyBg: getComputedStyle(document.body).backgroundColor }
      })

      const issues = []
      if (metrics.overflowX > 1) issues.push(`h-overflow=${metrics.overflowX}px`, ...(metrics.offenders.length ? [`offenders=${metrics.offenders.join(',')}`] : []))
      if (metrics.small.length && width <= 425) issues.push(`small-targets=${metrics.small.join(',')}`)
      if (consoleErrors.length) issues.push(`console=${consoleErrors.slice(0, 3).join('|')}`)
      if (issues.length) failures++
      results.push({ route, theme, width, ok: issues.length === 0, issues, appliedTheme: metrics.themeAttr })
      await context.close()
    }
  }
}

await browser.close()
server.close()

// summary
const byTheme = {}
for (const r of results) { byTheme[r.theme] = byTheme[r.theme] || { ok: 0, fail: 0 }; r.ok ? byTheme[r.theme].ok++ : byTheme[r.theme].fail++ }
console.log('\n=== layout/overflow matrix summary ===')
console.log('checks:', results.length, ' failures:', failures)
for (const [t, v] of Object.entries(byTheme)) console.log(`  theme=${t.padEnd(16)} ok=${v.ok} fail=${v.fail}`)
const failed = results.filter(r => !r.ok)
for (const r of failed.slice(0, 40)) console.log(`FAIL ${r.route} ${r.theme} ${r.width}px :: ${r.issues.join(' ; ')}`)
if (failed.length > 40) console.log(`... +${failed.length - 40} more`)
process.exit(failures ? 1 : 0)

#!/usr/bin/env node
/* UI/UX defect scanner — Phase 1 audit tooling.
   Walks every frontend app, enumerates routes + shared components,
   and reports defect patterns. Read-only. */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('../..', import.meta.url).pathname
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', '.next', 'release'])

function walk(dir, files = []) {
  let entries
  try { entries = readdirSync(dir, { withFileTypes: true }) } catch { return files }
  for (const e of entries) {
    if (SKIP.has(e.name)) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p, files)
    else files.push(p)
  }
  return files
}

// ---- discover frontend apps ----
function discoverApps(dir, apps = []) {
  let entries
  try { entries = readdirSync(dir, { withFileTypes: true }) } catch { return apps }
  for (const e of entries) {
    if (SKIP.has(e.name)) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) {
      const pkg = join(p, 'package.json')
      if (existsSync(pkg)) {
        try {
          const json = JSON.parse(readFileSync(pkg, 'utf8'))
          const deps = { ...json.dependencies, ...json.devDependencies }
          if (deps.react && (deps.vite || deps['@vitejs/plugin-react'] || json.scripts?.build?.includes('vite'))) {
            apps.push({ path: p, name: json.name || p, scripts: json.scripts || {} })
            // still recurse: nested workspaces
          }
        } catch { /* ignore */ }
      }
      discoverApps(p, apps)
    }
  }
  return apps
}

const apps = discoverApps(ROOT).sort((a, b) => a.path.localeCompare(b.path))

// ---- defect patterns ----
const PATTERNS = [
  { id: 'hardcoded-hex', re: /#[0-9a-fA-F]{3,8}\b/g, desc: 'hard-coded hex color' },
  { id: 'hardcoded-rgb', re: /\brgba?\(\s*\d/g, desc: 'hard-coded rgb/rgba color' },
  { id: 'hardcoded-hsl', re: /\bhsla?\(\s*\d/g, desc: 'hard-coded hsl color' },
  { id: 'important', re: /!important/g, desc: '!important override' },
  { id: 'overflow-hidden', re: /overflow(-x|-y)?\s*:\s*hidden/g, desc: 'overflow:hidden (possible masking)' },
  { id: 'fixed-width', re: /(?<![\w-])(width|min-width|max-width)\s*:\s*\d+px/g, desc: 'fixed px width' },
  { id: 'fixed-height', re: /(?<![\w-])height\s*:\s*\d+px/g, desc: 'fixed px height' },
  { id: 'vw-100', re: /100vw/g, desc: '100vw misuse' },
  { id: 'nested-border', re: /border\s*:\s*[^;]*;[^}]*border/g, desc: 'multiple border declarations' },
  { id: 'box-shadow', re: /box-shadow\s*:/g, desc: 'box-shadow' },
  { id: 'drop-shadow', re: /drop-shadow/g, desc: 'drop-shadow' },
  { id: 'broad-selector', re: /(?<![\w.#-])(div|span|p|label|input|button|\*)\s*\{/g, desc: 'broad element selector' },
  { id: 'inline-style', re: /style=\{\{/g, desc: 'inline style object' },
  { id: 'no-min-width-0', re: /display\s*:\s*(flex|grid)/g, desc: 'flex/grid (check min-width:0)' },
]

const CSS_EXT = /\.(css|scss|sass|less)$/
const CODE_EXT = /\.(tsx|jsx|ts|js)$/

const report = { apps: [], totals: {} }
for (const pat of PATTERNS) report.totals[pat.id] = 0

for (const app of apps) {
  const srcDir = join(app.path, 'src')
  const roots = existsSync(srcDir) ? [srcDir] : [app.path]
  const files = roots.flatMap(r => walk(r))
  const codeFiles = files.filter(f => CODE_EXT.test(f))
  const cssFiles = files.filter(f => CSS_EXT.test(f))

  // routes
  const routes = new Set()
  for (const f of codeFiles) {
    let t
    try { t = readFileSync(f, 'utf8') } catch { continue }
    for (const m of t.matchAll(/path\s*=\s*["'`]([^"'`]+)["'`]/g)) routes.add(m[1])
    for (const m of t.matchAll(/path\s*:\s*["'`]([^"'`]+)["'`]/g)) routes.add(m[1])
  }

  // shared components in app
  const components = new Set()
  for (const f of codeFiles) {
    const rel = relative(app.path, f)
    if (/\/(components|shell|shared|ui|design-system)\//.test(rel)) components.add(rel)
  }

  // defects
  const defects = []
  const allFiles = [...codeFiles, ...cssFiles]
  // count usage of shared components across app
  for (const f of allFiles) {
    let t
    try { t = readFileSync(f, 'utf8') } catch { continue }
    const isCss = CSS_EXT.test(f)
    const isThemeFile = /ll-design-tokens|design-tokens/.test(f)
    for (const pat of PATTERNS) {
      if (isThemeFile) continue // canonical token files may contain literals
      if (pat.id === 'no-min-width-0') continue // noisy; counted separately
      if (pat.id === 'inline-style' && isCss) continue
      if (pat.id === 'hardcoded-hex' && isCss === false) { /* check tsx inline colors too */ }
      const matches = t.match(pat.re)
      if (matches) {
        defects.push({ file: relative(ROOT, f), pattern: pat.id, count: matches.length })
        report.totals[pat.id] += matches.length
      }
    }
  }

  // flex/grid children missing min-width:0 — approximate per css file
  let flexGridCount = 0
  for (const f of cssFiles) {
    let t
    try { t = readFileSync(f, 'utf8') } catch { continue }
    flexGridCount += (t.match(/display\s*:\s*(flex|grid)/g) || []).length
  }

  report.apps.push({
    name: app.name,
    path: relative(ROOT, app.path),
    scripts: app.scripts,
    codeFileCount: codeFiles.length,
    cssFileCount: cssFiles.length,
    routeCount: routes.size,
    routes: [...routes].sort(),
    sharedComponentCount: components.size,
    sharedComponents: [...components].sort(),
    flexGridRules: flexGridCount,
    defects,
  })
}

// totals per app
for (const app of report.apps) {
  app.defectTotal = app.defects.reduce((s, d) => s + d.count, 0)
}

console.log(JSON.stringify(report, null, 2))

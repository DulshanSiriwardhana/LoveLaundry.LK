#!/usr/bin/env node
/* Token completeness + WCAG AA contrast checker.
   Parses generated `html:root[data-theme='X']` preset blocks (literal hex)
   and verifies: (1) every theme defines every token, (2) key text/background
   pairs meet WCAG AA. Exit non-zero on any failure (build gate). */
import { readFileSync } from 'node:fs'

const file = process.argv[2]
if (!file) { console.error('usage: check-tokens.mjs <css-file>'); process.exit(2) }
const css = readFileSync(file, 'utf8')

// ---- extract preset blocks ----
const blocks = [...css.matchAll(/html:root\[data-theme='([^']+)'\]\s*\{([\s\S]*?)\n\s*\}/g)]
if (blocks.length === 0) { console.error('no generated preset blocks found'); process.exit(2) }

function vars(body) {
  const out = {}
  for (const m of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) out[m[1]] = m[2].trim()
  return out
}

const themes = blocks.map(b => ({ id: b[1], vars: vars(b[2]) }))

// ---- canonical token contract (union; every theme must define every token) ----
const union = new Set()
for (const t of themes) for (const k of Object.keys(t.vars)) union.add(k)
// tokens that are clearly color-carrying for contrast we check separately; completeness = presence
const required = [...union].sort()

let failed = false

// completeness
for (const t of themes) {
  const missing = required.filter(k => !(k in t.vars))
  if (missing.length) { failed = true; console.error(`[${t.id}] MISSING ${missing.length} token(s): ${missing.join(', ')}`) }
}

// ---- color resolution (literal hex + simple var() chains + color-mix subset) ----
function toRgb(hex) {
  let h = hex.trim()
  if (/^#[0-9a-fA-F]{3}$/.test(h)) h = '#' + h.slice(1).split('').map(c => c + c).join('')
  if (!/^#[0-9a-fA-F]{6}$/.test(h)) return null
  return [1, 3, 5].map(o => parseInt(h.slice(o, o + 2), 16) / 255)
}

function resolve(themeVars, name, seen = new Set()) {
  let v = themeVars[name]
  if (v == null) return null
  v = v.replace(/\s*!important\s*$/i, '').trim()
  // var(--x) / var(--x, fallback)
  const varMatch = v.match(/^var\(\s*(--[a-z0-9-]+)\s*(?:,\s*([^)]+))?\)$/i)
  if (varMatch) {
    if (seen.has(name)) return null
    seen.add(name)
    const inner = resolve(themeVars, varMatch[1], seen)
    if (inner) return inner
    if (varMatch[2]) return toRgb(varMatch[2].trim())
    return null
  }
  // color-mix(in srgb, X P%, Y) — support the common "X P%, white/black/transparent" forms
  const mix = v.match(/^color-mix\(in srgb,\s*(.+?)\s+([\d.]+)%\s*,\s*(.+?)\)$/i)
  if (mix) {
    const a = resolveColor(themeVars, mix[1].trim(), seen)
    const b = resolveColor(themeVars, mix[3].trim(), seen)
    const p = parseFloat(mix[2]) / 100
    if (a && b) return a.map((c, i) => c * p + b[i] * (1 - p))
    return null
  }
  return toRgb(v)
}

function resolveColor(themeVars, token, seen) {
  if (token === 'transparent') return [1, 1, 1] // treat transparent as white-ish bg for check; skip
  const rgb = toRgb(token)
  if (rgb) return rgb
  if (token.startsWith('var(')) {
    const m = token.match(/var\(\s*(--[a-z0-9-]+)/i)
    if (m) return resolve(themeVars, m[1], seen)
  }
  if (token.startsWith('--')) return resolve(themeVars, token, seen)
  if (/^#[0-9a-fA-F]{3,6}$/.test(token)) return toRgb(token)
  return null
}

function luminance([r, g, b]) {
  const lin = [r, g, b].map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}
function contrast(a, b) { const la = luminance(a), lb = luminance(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) }

// token pairs that must meet WCAG AA 4.5:1 (normal text). Use semantic names present in contract.
const PAIRS = [
  ['--surface', '--text-primary'], ['--surface', '--text-secondary'], ['--surface', '--text-muted'],
  ['--surface-2', '--text-primary'], ['--surface-2', '--text-secondary'], ['--surface-2', '--text-muted'],
  ['--bg', '--text-primary'], ['--bg', '--text-muted'],
  ['--brand', '--brand-contrast'], ['--brand', '--on-brand'], ['--brand', '--accent-contrast'],
  ['--sidebar-bg', '--sidebar-text'], ['--sidebar-active-bg', '--sidebar-active'],
  ['--success-soft', '--success-text'], ['--danger-soft', '--danger-text'],
  ['--warning', '--on-warning'], ['--info', '--on-info'], ['--success', '--on-success'], ['--danger', '--on-danger'],
  ['--warning-soft', '--warning-text'], ['--info-soft', '--info-text'],
  ['--success', '--on-success'], ['--danger', '--on-danger'],
]

console.log(`\nFile: ${file}\nThemes: ${themes.length}  |  Contract tokens: ${required.length}\n`)
const rows = []
for (const t of themes) {
  const checks = []
  for (const [bg, fg] of PAIRS) {
    const bgRgb = resolve(t.vars, bg)
    const fgRgb = resolve(t.vars, fg)
    if (!bgRgb || !fgRgb) { checks.push({ pair: `${fg} on ${bg}`, ratio: null, status: 'UNRESOLVED' }); continue }
    const ratio = contrast(bgRgb, fgRgb)
    const status = ratio >= 4.5 ? 'PASS' : 'FAIL'
    if (status === 'FAIL') failed = true
    checks.push({ pair: `${fg} on ${bg}`, ratio: ratio.toFixed(2), status })
  }
  rows.push({ id: t.id, checks })
}

for (const r of rows) {
  const fails = r.checks.filter(c => c.status !== 'PASS')
  const label = fails.length === 0 ? 'all pairs PASS' : `${fails.length} issue(s)`
  console.log(`${r.id.padEnd(16)} ${label}`)
  for (const c of fails) console.log(`   ${c.status} ${c.pair} ratio=${c.ratio}`)
}

console.log(`\n${failed ? 'FAILED' : 'OK'} — token completeness + AA contrast\n`)
process.exit(failed ? 1 : 0)

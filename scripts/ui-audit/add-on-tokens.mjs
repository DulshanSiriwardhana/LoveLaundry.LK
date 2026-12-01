#!/usr/bin/env node
/* Inject per-theme on-* + canonical alias tokens into a token CSS file.
   Computes on-X = black/white choice with best contrast vs solid X.
   Non-destructive: skips tokens already present. */
import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]
if (!file) { console.error('usage: add-on-tokens.mjs <css-file>'); process.exit(2) }
let css = readFileSync(file, 'utf8')

function toRgb(hex) {
  let h = hex.trim(); if (/^#[0-9a-fA-F]{3}$/.test(h)) h = '#' + h.slice(1).split('').map(c => c + c).join('')
  if (!/^#[0-9a-fA-F]{6}$/.test(h)) return null
  return [1, 3, 5].map(o => parseInt(h.slice(o, o + 2), 16) / 255)
}
function lum([r, g, b]) { const l = [r, g, b].map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] }
function contrast(a, b) { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) }

const NEUTRAL_LIGHT = '#FFFFFF', NEUTRAL_DARK = '#0B0B0C'
function onColor(bgHex) { const rgb = toRgb(bgHex); if (!rgb) return NEUTRAL_LIGHT; return contrast(rgb, toRgb(NEUTRAL_LIGHT)) >= contrast(rgb, toRgb(NEUTRAL_DARK)) ? NEUTRAL_LIGHT : NEUTRAL_DARK }

// canonical alias tokens (non-breaking): name -> existing token
const ALIASES = {
  '--on-surface': '--text-primary',
  '--on-surface-muted': '--text-secondary',
  '--surface-muted': '--surface-2',
  '--primary': '--brand',
  '--on-primary': '--on-brand',
  '--secondary': '--brand-soft',
  '--on-secondary': '--brand-text',
  '--success-subtle': '--success-soft',
  '--danger-subtle': '--danger-soft',
  '--warning-subtle': '--warning-soft',
  '--info-subtle': '--info-soft',
  '--on-success-subtle': '--success-text',
  '--on-danger-subtle': '--danger-text',
  '--on-warning-subtle': '--warning-text',
  '--on-info-subtle': '--info-text',
}

const STATUS_SOLIDS = { '--on-success': '--success', '--on-danger': '--danger', '--on-warning': '--warning', '--on-info': '--info' }

// operate on generated preset blocks
const blockRe = /((?:html:root)?\[data-theme='([^']+)'\][^{]*\{)([\s\S]*?)(\n\s*\})/g
css = css.replace(blockRe, (whole, open, id, body, close) => {
  const has = name => new RegExp(`${name}\\s*:`).test(body)
  const additions = []
  // status on-* computed from solid
  for (const [add, from] of Object.entries(STATUS_SOLIDS)) {
    if (has(add)) continue
    const m = body.match(new RegExp(`${from}\\s*:\\s*([^;]+);`))
    const val = m ? m[1].trim().replace(/\s*!important\s*$/i, '') : null
    additions.push(`${add}: ${onColor(val)};`)
  }
  // canonical aliases
  for (const [add, from] of Object.entries(ALIASES)) {
    if (has(add)) continue
    additions.push(`${add}: var(${from});`)
  }
  if (!additions.length) return whole
  const injected = '\n    /* canonical token contract + per-theme on-* (added by ui-audit) */\n    ' + additions.join('\n    ')
  return open + body + injected + close
})

writeFileSync(file, css)
console.log(`updated ${file}`)

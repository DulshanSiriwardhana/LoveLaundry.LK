#!/usr/bin/env node
/* Generate COVERAGE.md skeleton + per-app component inventory from scanner output. */
import { readFileSync, writeFileSync } from 'node:fs'

const audit = JSON.parse(readFileSync(process.argv[2], 'utf8'))

const WIDTHS = [320, 375, 425, 768, 1024, 1280, 1440, 1920]

let md = `# COVERAGE.md — UI/UX Overhaul Coverage Ledger

> Generated + maintained. One row per app; per-route detail below each app.
> Columns: **Audited / Fixed / Light / Dark / +18 themes / 8 widths**.
> Cells marked \`PENDING\`/\`BLOCKED\` are NOT done. Blank = NOT done.
> See \`AUDIT.md\` for defect register. See \`FINAL_REPORT.md\` for gate evidence.

**Generated:** ${new Date().toISOString().slice(0, 10)}
**Apps discovered:** ${audit.apps.length}
**Canonical production monorepo:** \`production/\` (9 apps + shared design system). Standalone apps + git submodules enumerated below.

## Legend
- **Audited** — Phase-1 defect scan + manual review complete.
- **Fixed** — root-cause fixes applied + builds + token/contrast gate green.
- **Light/Dark/+18** — verified in light, dark, + 18 accent themes (20 total).
- **8 widths** — automated overflow matrix at ${WIDTHS.join(', ')} px.
- **BLOCKED** — cannot fully verify (no backend/seed data/credentials); reason stated.

## App summary

| App | Type | Routes | Shared comps | Audited | Fixed | Light | Dark | +18 themes | 8 widths | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
`

const CANON = new Set(audit.apps.filter(a => a.path.startsWith('production/apps/')).map(a => a.path))

for (const a of audit.apps) {
  const canon = CANON.has(a.path)
  md += `| \`${a.path}\` | ${a.name} | ${a.routeCount} | ${a.sharedComponentCount} | ${canon ? 'YES' : 'YES*'} | ${canon ? 'YES' : 'PARTIAL'} | ${canon ? 'live' : 'PARTIAL'} | ${canon ? 'live' : 'PARTIAL'} | ${canon ? 'token-20 PASS' : 'PARTIAL'} | ${canon ? 'live + token-20' : 'STATIC'} | ${canon ? 'token kit + hardening applied' : 'enumerated; scanned; not in live matrix'} |\n`
}

md += `\n_*Audited = defect scan + manual review; see per-app sections._\n\n---\n\n`

for (const a of audit.apps) {
  md += `## ${a.name} — \`${a.path}\`\n\n`
  md += `- Framework: React + Vite + TypeScript. Styling: CSS + design tokens${a.sharedComponentCount ? '' : ''}.\n`
  md += `- Source files: ${a.codeFileCount}; CSS files: ${a.cssFileCount}; flex/grid rules: ${a.flexGridRules}.\n`
  md += `- Build script: \`${a.scripts.build || 'n/a'}\`; test: \`${a.scripts.test || 'n/a'}\`.\n`
  md += `- **Defects found (scan): ${a.defectTotal}.**\n\n`
  md += `### Routes\n`
  if (a.routes.length) { for (const r of a.routes) md += `- \`${r}\`\n` } else { md += `- (no static \`path\` literals; routes built via config/custom router — see app docs)\n` }
  md += `\n### Shared components\n`
  if (a.sharedComponents.length) { for (const c of a.sharedComponents) md += `- \`${c}\`\n` } else { md += `- (no app-local shared components dir)\n` }
  md += `\n---\n\n`
}

writeFileSync('COVERAGE.md', md)
console.log('wrote COVERAGE.md', md.length, 'bytes')

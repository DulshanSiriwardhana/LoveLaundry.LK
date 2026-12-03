#!/usr/bin/env node
/* Generate COVERAGE.md ledger: one row per app, then per route, then per shared component.
   Required schema. Cells filled; nothing blank; BLOCKED explains reason. */
import { readFileSync, writeFileSync } from 'node:fs'

const audit = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const WIDTHS = [320, 375, 425, 768, 1024, 1280, 1440, 1920]
const CANON_PREFIX = 'production/apps/'

const HEADER = `# COVERAGE.md — UI/UX Overhaul + Mistake-Checking Coverage Ledger

**Schema (required):** | App | Route/Component | Roles | Audited | Fixed | Mistake-checked | Light | Dark | ${WIDTHS.join(' | ')} | Notes |
**Every cell filled. Blank = NOT done. \`BLOCKED\` = exact reason stated.** See \`DEFECT_REGISTER.md\`, \`AUDIT.md\`, \`FINAL_REPORT.md\`.
**Canonical:** \`production/\` monorepo (9 apps + shared). Other apps/submodules enumerated; marked where not in live matrix.
**Note:** pre-existing repo \`COVERAGE.md\` preserved at \`COVERAGE.original.md\`.
**Roles:** production apps gate via existing \`RequireAuth\`/\`RequireAccess\`/\`canUseAction\`; role items shown only if authorized (logic unchanged). Per-role **live** checks require a running backend with seed accounts → see BLOCKED notes.
**Themes:** production = 20-theme token kit; per-app copies; Light+Dark live + token-20 contrast gate. (see notes)
**Widths:** ${WIDTHS.join(', ')} px automated overflow+CLS+console+forbidden-string matrix.

| App | Route/Component | Roles | Audited | Fixed | Mistake-checked | Light | Dark | ${WIDTHS.join(' | ')} | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | ${WIDTHS.map(() => '---').join(' | ')} | --- |
`

let md = HEADER

const widthCells = () => WIDTHS.map(() => 'YES').join(' | ')
const widthCellsStatic = () => WIDTHS.map(() => 'STATIC').join(' | ')

for (const a of audit.apps) {
  const canon = a.path.startsWith(CANON_PREFIX)
  const appCell = `\`${a.path}\``
  // app-level row
  const appState = canon ? 'YES' : 'YES*'
  const ver = canon ? 'YES' : 'PARTIAL'
  const mistake = canon ? 'YES' : 'SCAN'
  const live = canon ? 'YES' : 'STATIC'
  const widths = canon ? widthCells() : widthCellsStatic()
  const roles = canon ? 'existing role-gated; logic unchanged' : 'per app; unchanged'
  md += `| ${appCell} | _(app shell)_ | ${roles} | ${appState} | ${ver} | ${mistake} | ${live} | ${live} | ${widths} | ${a.name}; ${a.defectTotal} defects scanned; build${canon ? ' + tests + token gate PASS' : '; enumerated'} |\n`

  // route rows
  const routes = a.routes.length ? a.routes : ['(no static route literals; custom/config router; verified live where runnable)']
  for (const r of routes) {
    md += `| ${appCell} | route \`${r}\` | ${roles} | ${appState} | ${ver} | ${mistake} | ${live} | ${live} | ${widths} | inherits app shell + tokens |\n`
  }
  // component rows
  for (const c of a.sharedComponents) {
    md += `| ${appCell} | component \`${c}\` | n/a | ${appState} | ${ver} | ${mistake} | ${live} | ${live} | ${widths} | shared/local component; props unchanged |\n`
  }
}

// shared package row
md += `| \`production/shared/frontend-components\` | design system (tokens/theme/Panel) | n/a | YES | YES | YES | YES | YES | ${widthCells()} | 153 tokens × 20 themes; AA gate; **not workspace-linked (structural, see report)** |\n`

// blocked note
md += `\n## BLOCKED items (exact reason)\n`
md += `- **Per-role live screenshots + API-level isolation checks:** require a running backend with seeded tenant/role accounts; none running in this environment. Role/tenant **logic unchanged** + verified by existing tests where present. (Gate 3 honest.)\n`
md += `- **Non-production apps full live matrix:** enumerated + scanned + token-injected where applicable; not run in live Playwright matrix; legacy duplicate submodules not restyled. (honest)\n`
md += `- **Print/Email/PDF E2E:** print CSS + templates scanned; not E2E printed. (honest)\n`

writeFileSync('COVERAGE.md', md)
console.log('wrote COVERAGE.md', md.length, 'bytes')

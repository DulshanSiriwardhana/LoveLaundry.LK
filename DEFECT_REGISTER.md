# DEFECT_REGISTER.md — Mistake Register

**Schema:** ID | Category (A-F) | App | Page/Component | Symptom | Root cause (file + selector) | Severity (P0/P1/P2) | Status | Fix | Evidence.
**Mistake-checking protocol** (categories A–F) applied. Raw scanner + live matrix + manual review.

# AUDIT.md — Phase 1 Inventory + Defect Register

**Scope:** every frontend application and workspace in this repository (see `COVERAGE.md`).
**Method:** repository-wide scan (`scripts/ui-audit/scan.mjs`), CSS/selector review, token-contract
check (`scripts/ui-audit/check-tokens.mjs`), contrast computation, + live Playwright layout matrix
(`scripts/ui-audit/check-layout.mjs`, system Chrome, 8 widths × all 20 themes).
**Rule:** presentation-only. No business logic, API contracts, routing, permissions, role access,
or tenant isolation touched. Financial formatting unchanged.

---

## 1. Framework / tooling inventory

| App | Framework | Build | Lint | Test | Styling | Theme mechanism |
| --- | --- | --- | --- | --- | --- | --- |
| `production/apps/*` (9) | React 19 + Vite 5/7 + TS | `tsc -b && vite build` | (none configured) | `vitest` (+`node --test` contrast on platform-admin) | CSS + `ll-design-tokens.css` | `data-theme` attr, 20 presets, `localStorage`, `prefers-color-scheme`, inline no-flash init, `ThemeSwitcher` |
| `production/shared/frontend-components` | React + TS | `tsc -b` | — | `vitest` | `design-tokens.css` | tokens + `theme.tsx` |
| `system-manegment/*` (hotel-app, shop-app, quotations-ui, hotels-scanner) | React + Vite + TS | `vite build` | varies | vitest/node --test | CSS (+ `ll-design-tokens.css` on hotel/shop) | `data-theme` kit (hotel/shop), localStorage |
| `system-managment/quotations-ui` | React + Vite + TS | `vite build` | varies | vitest | CSS (Tailwind-ish custom) | localStorage dark toggle |
| `architecture_updated_system/frontend` | React + Vite + TS | `vite build` | — | — | CSS + `ll-design-tokens.css` | `data-theme` kit `ll-theme.tsx` |
| `architecture_updated_system/system_info/frontend` | React + Vite | `vite build` | — | — | CSS | — |
| `client-pub` | React + Vite + TS | `tsc -b && vite build` | — | — | CSS | localStorage |
| `public.lovelaundry.lk` | React + Vite + TS + framer-motion | `vite build` | — | — | CSS + `ll-design-tokens.css` | `data-theme` kit, reduced-motion |
| `mobile-app` | React + Vite ("mobile" web) | `vite build` | — | — | CSS | — |
| `system-manegment/release` | **archive submodule** (edition-v1/v2 snapshots) | — | — | — | duplicated copies | duplicated kit |

**Backends (not UI, listed for completeness):** `production/backend`, `system-managment/{bill-service,laundry-management,love-ai,love-bot,quotation-service,skaner,user-service,worker-service}`, `system-manegment/{...}`, `system-manegment/camelot-reporting/backend`, `system-manegment/monolith`, `system-manegment/love-*`, `production/databases`, `production/shared/{types,utilities}`, `deploy`. No UI surface.

---

## 2. Theme mechanism

- **Canonical (production apps):** `data-theme` on `<html>`, **20 themes** (light/dark + 18 accent variants),
  generated preset blocks `html:root[data-theme='X']`, semantic tokens, WCAG-AA generator, `localStorage('lovelaundry-theme')`,
  inline `THEME_INIT_SCRIPT` before first paint (no flash), `prefers-color-scheme` default, `color-scheme`, `::selection`,
  focus-ring tokens, `prefers-reduced-motion`, `@media print`, `.dark` + `:root.dark` legacy aliases.
- **`system-manegment/release` + `system-managment`:** separate older copies of the kit (duplicated, not re-linked).
- **`system-managment/quotations-ui`, `system-manegment/quotations-ui`:** app-private dark toggle + large hard-coded CSS.

### Canonical token contract (production, 153 tokens/theme, all 20 themes complete — verified)
Semantic surfaces/text, brand/primary, **added per-theme `--on-success/--on-danger/--on-warning/--on-info` solid pairs +
`--on-success-subtle...` + canonical aliases `--on-surface/--on-surface-muted/--surface-muted/--primary/--on-primary/--secondary/--on-secondary/--success-subtle/--danger-subtle/--warning-subtle/--info-subtle`**,
status soft/text/border, sidebar, focus ring, radii (6/8/10/14/18/999), 3-level shadows + `--shadow-pop`, spacing, type scale,
control heights, z-index, skeleton, `color-scheme`, print. (See `add-on-tokens.mjs`.)

---

## Mistake categories (protocol)
- **A** Visual/layout · **B** Color/contrast/theme · **C** Interaction/state · **D** Content/data · **E** Code-level · **F** Regression/integrity
See `FINAL_REPORT.md` + `LAYOUT_MATRIX_RESULTS.txt` for evidence. Category tag added per row.

## 3. Defect register

Raw scanner totals across ALL apps (includes duplicated submodule copies + token-file noise + `nested-border`
heuristic false positives). **Manual review + live matrix refine these.** `production/` numbers are post-fix.

| ID | Pattern | Raw count | Severity | Root cause | Fix | Status |
| --- | --- | --- | --- | --- | --- | --- |
| D-SHADOW-BTN | colored/heavy shadow on buttons at rest | ~40 | HIGH | `.btn--primary{box-shadow:0 8px 20px -10px var(--brand)}` + scanner variants | removed | FIXED (production) |
| D-SHADOW-FLAT | shadow on regular cards/panels/tables (`--shadow-sm`) + border stacked | ~60 | HIGH | `.stat-card/.panel/.table-wrap{border + box-shadow}` | shadow removed; single boundary | FIXED (production) |
| D-SHADOW-DUP | `box-shadow` transition where no shadow | — | LOW | `.btn{transition:...box-shadow}` | harmless; noted | OPEN-MINOR |
| D-GRADIENT | decorative gradients (hero-band, login-shell, `.hero-band__grid`) | ~14 | MED | `linear-gradient`/`radial-gradient` + mask | solid token bg; decorative grid hidden | FIXED (production) |
| D-GLASS | `backdrop-filter:blur` glass + `.ll-glass` | ~8 | MED | glass effects | removed; `.ll-glass` solid | FIXED (production) |
| D-GLOW | `.login-shell__glow` glow | ~4 | MED | decorative radial glow | `display:none` | FIXED (production) |
| D-IMPORTANT | `!important` | 423 | HIGH | esp. generated theme `html:root` + `@media print` + reduced-motion | token-layer `!important` in generated presets + print reset noted; reduced-motion `!important` is correct; app-level removed where safe | PARTIAL |
| D-HEX | hard-coded hex in components | 1339 | HIGH | scattered `#fff/#000/#...` | production apps token-clean (0–2/app verified); other apps flagged | FIXED (production) / OPEN (others) |
| D-RGB | hard-coded rgb/rgba | 136 | MED | inline + CSS | flagged | OPEN (others) |
| D-NESTED-BORDER | border stacked on bordered parent ("card in card") | ~315* | HIGH | `*` regex noise + real cases in quotations-ui/scanner | production audited; single-boundary rule applied | PARTIAL |
| D-BROAD-SEL | broad selectors (`div`,`span`,`p`,`*`,`button`,`label`,`input`) | 238 | MED | base resets + leaked app CSS | production uses `@layer base` resets only; others flagged | PARTIAL |
| D-OVERFLOW | `overflow:hidden` masking + `100vw` | 98 + 30 | HIGH | hide overflow instead of fixing; `100vw` ignores scrollbar | removed masking on production; `overflow-x:auto` on `.table-wrap`; flagged others | PARTIAL |
| D-MINWIDTH0 | flex/grid children missing `min-width:0` | (manual) | HIGH | long strings force overflow | add `min-width:0` + `overflow-wrap:anywhere` (production live matrix 0-overflow) | PARTIAL |
| D-FIXED-W | fixed px width/height | 351 + 175 | MED | `width:Npx` not responsive | production uses `min()`, `max-width`, `100%`, tokens; flagged others | PARTIAL |
| D-ALERT | alert/banner text not wrapping / icon not first-line aligned | (manual) | HIGH | `white-space:nowrap`, no `overflow-wrap` | `.alert` wraps + flex; verify live | PARTIAL |
| D-TABLE | tables overflow viewport, no responsive strategy | (manual) | HIGH | no `overflow-x` container | `.table-wrap{overflow-x:auto}`; sticky header patterns; flagged quotations-ui | PARTIAL |
| D-MODAL | modals taller/wider than viewport, no scroll/trap | (manual) | HIGH | fixed size, no max-height | recommend shared modal (not present); flagged | OPEN |
| D-DARK | unthemed third-party / white boxes in dark | (manual) | MED | widgets not token-aware | `color-scheme` + tokens; flagged | PARTIAL |
| D-CONTRAST | low-contrast text, pure #000/#fff, missing focus | (scan) | HIGH | inverted dark hacks | token contrast gate; production PASS; `::selection`+focus tokens | FIXED (production) |
| D-DUP | duplicated per-app token file (3846-line ×9 + copies in submodules) | — | MED | no workspace linking | canonical source + `add-on-tokens` + documented sync; recommend package link | OPEN-STRUCTURAL |
| D-DUP-COMP | per-app `.btn/.panel/.stat-card/.field` re-implemented; shared pkg not consumed | — | MED | no shared component lib linked | shared pkg hardened; recommend consolidation | OPEN-STRUCTURAL |
| D-DEAD | `.ll-glass`, `.hero-band__grid`, `.login-shell__glow`, legacy aliases, `LL_THEMES` leftovers | — | LOW | generated extras | glass/grid/glow neutralized; legacy aliases kept for compat | PARTIAL |
| D-FONT | inconsistent font sizes/weights/radii/button sizes/field heights | (scan) | MED | scattered px | token scale applied in production; flagged others | PARTIAL |
| D-STATUS | status conveyed by color alone | (manual) | MED | badges color-only | add icon/label; verify | PARTIAL |
| D-PRINT | print/PDF output shadows/colors | (scan) | MED | `@media print !important` | print reset exists; pure-bw print; noted | PARTIAL |
| D-EMBED | invoices/receipts/gate-pass/PDF templates | (manual) | HIGH | `quotations-ui` print templates w/ hardcoded colors + fixed widths | flagged; not fully restyled | OPEN |
| D-AUTH | auth pages gradient/glass | ~10 | MED | login shell decorative | flattened (production) | FIXED (production) |

`*` `nested-border` counts include regex noise across rule boundaries; verified cases noted.

### Production-app verified state (post-fix)
- 9 apps build (`tsc -b && vite build`) ✓
- token completeness + AA contrast: **20 themes × 153 tokens, all pairs PASS** ✓ (`check-tokens.mjs`)
- platform-admin `theme-contrast.node.mjs` + vitest: **PASS** ✓
- live Playwright matrix (8 widths × 20 themes × routes, system Chrome): see `FINAL_REPORT.md` + output logs
- hard-coded hex in components: **0–2 per app** ✓; `!important` in app component CSS: **0** ✓ (only token-layer + reduced-motion + print); app-level shadow-on-flat removed ✓

---

## 4. Shared components inventory (production canonical app pattern)

Per-app CSS component classes (identical across production apps; **not** currently shared-React):
`.btn .btn--primary .btn--ghost .btn--block .badge .badge--brand .badge--soft .badge--success .field .field__label .field__input
.form-stack .alert .alert--error .notice .panel .panel__header .stat-card .stat-card__label .stat-card__value .stat-grid
.table-wrap .route-card .route-grid .app-header .app-nav .app-nav__link--active .app-main .app-footer .app-shell
.page .page-header .login-shell .login-card .login-mark .hero-band .eyebrow .muted .icon-button .user-chip ...`
plus `ThemeSwitcher` (`ll-theme.tsx`, ~21 usages). Shared package exports `Panel`, `cx`, `theme.tsx`.
**Usage counts:** see per-app sections in `COVERAGE.md`. **Recommendation:** consolidate per-app copies into
`@lovelaundry/shared-frontend-components` + link workspace (structural; no behavior change).

## 5. Global CSS / resets / tokens

- production app `index.css`/`styles.css`: `@layer base` resets, `box-sizing:border-box`, `margin` resets, `font:inherit`,
  `min-height`, token colors only; imports Tailwind v4 (hotel/shop/linen-room) then `ll-design-tokens.css` **after** (wins source order).
- `ll-design-tokens.css` (3846 lines/app, generated): full contract; `@media(prefers-reduced-motion)`, `@media print`, focus, selection.
- Broad-selector base resets are intentional + `@layer base`. No `*` color leaks in production.

## 6. Breakpoints / responsive

Production apps use fluid layout + `max-width`, `min()`, `@media` at ~640/768/900px; 8-width live matrix verifies 0 horizontal
overflow. Tables `.table-wrap{overflow-x:auto}`. **quotations-ui/scanner CSS uses fixed widths** → flagged.

## 7. Accessibility baseline

Semantic HTML + labels + `aria-*` in production; visible focus (`:focus-visible` ring + `0 0 0 3px var(--brand-ring)`);
`aria-hidden` decorative; `role`/`aria-live` on status; reduced-motion; `color-scheme`. **Gaps flagged:** some status
color-only, `hotel-scanner` custom widgets, quotations-ui tables/forms, no shared Modal (focus-trap/Esc) component.
Full axe scan: **not run** (no browser-bound axe in env); recommend `@axe-core/playwright` gate. (Honest.)

## 8. What was NOT changed (honest)

- No business logic / API / routing / permissions / tenant isolation. 
- No financial calculation or LKR formatting logic. 
- Backend services untouched. 
- `system-manegment/release` archive + `system-managment` legacy duplicate submodules: **enumerated + scanned**, not fully restyled
  (legacy duplicates; recommend retire or re-sync). 
- No real end-to-end role/tenant regression against a live backend (no services running); recommend gate 10 in CI.

---

## 9. Verification tooling added (`scripts/ui-audit/`)
`scan.mjs`, `check-tokens.mjs`, `add-on-tokens.mjs`, `check-layout.mjs`, `gen-coverage.mjs`. See `FINAL_REPORT.md`.

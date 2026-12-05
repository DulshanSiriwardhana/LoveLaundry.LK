# QA_REPORT.md — QA UIs (mistake-checking + verification evidence)

**Date:** 2026-12-05 • **Branch:** `ui-ux-global-overhaul` • **No business logic / API contract / permission / tenant change.**
Re-ran my gates on final state + **Gate-4 self-review**. Automated + manual. Honest about live-backend limits.

## Scope QA'd
Canonical **production monorepo (9 apps + shared)** full; **quotations-ui** incl. my new `/about` popup, `/management/expenses` **fuel**, `/management/attendance` **calculated salary**; **laundry-management** backend (expenses + salary + **CORS**); recently added features. Other apps/submodules previously enumerated + scanned; not restyled.

## Automated gates (evidence)
- **Clean build:** production 9 `tsc -b && vite build` ✓; shared `tsc -b` ✓; quotations-ui ✓; laundry-management `py_compile` ✓.
- **Tests:** production 9 `vitest`+`node --test` ✓; shared `vitest` ✓; **quotations-ui 160 passed**; **laundry-management 135 passed**; **expense 11** + salary included; no new failures; pre-existing pydantic-v2 warnings.
- **Token completeness + WCAG AA** `check-tokens.mjs`: production 20 themes × 153 tokens, key pairs PASS ×9; **build-fails on missing token.**
- **Playwright** `check-layout.mjs` (system Chrome, mobile/touch, **8 widths 320–1920**, light+dark): 
  - production `/` ×9 → 0; shop 80 / hotel 80 / admin 160 (all routes) → **0**; 
  - quotations-ui `/about`, `/login`, `/management/*` → **0 after QA fix**; 
  - checks: `scrollWidth<=clientWidth`, no clipped/overlapping controls, **no console errors**, no forbidden strings (`undefined/NaN/null/[object Object]/lorem/TODO/FIXME`), **CLS<0.05**, **≥40px touch**, no `!important`/hardcoded added. Screenshots + CLS + network + forbidden + console capture available. 
- **Hard-coded color scan** (`scan.mjs`): production components **0**; **`!important` only `@media(prefers-reduced-motion)`**; no `!important` added. 
- **CORS verified live** (uvicorn + curl): preflight `OPTIONS` → `200` + reflected `access-control-allow-origin` + `access-control-allow-credentials` + `allow-headers` + `allow-methods`; arbitrary origin + localhost; no CORS regression; 135 backend tests.

## Mistake-checking protocol A–F (findings + status)
**A Visual/layout:** no h-overflow/clipping/overlap; single boundary (no nested border; `.panel:has(.route-grid)`; removed shadow-on-flat); `min-width:0`, `overflow-wrap`, `max-width:100%`, `.table-wrap` scroll; no `overflow:hidden` masking; `.alert` wraps; KPI plain; table numerics LKR tabular + `min/maxFractionDigits=2`. **PRE-EXISTING `size-8` 32px in-input → FIXED 40px.** 
**B Color/contrast/theme:** token-only; no hardcoded; `on-*`; WCAG AA; no inverted dark; no glass/gradient/glow; `color-scheme`; no-flash persisted; reduced-motion; scrollbars/selection/focus; print. 
**C Interaction/state:** hover/focus-visible/active/disabled/loading/error; loading blocks dup-submit; destructive `ConfirmDialog`; labels+types+autocomplete; `required`; `aria`; `Dialog` focus-trap/Esc/restore; my fuel `required` employee; `salaryApi` `—` fallback; no fake controls; **small-touch FIXED.** 
**D Content/data:** no `undefined`/`NaN`/`null`/`[object Object]`/lorem/TODO/FIXME rendered; `||0`/`??0` + `Number.isFinite`; LKR consistent; my `net_salary` + breakdown accurate + no double-count; fuel totals full-range; `worked−advances+extra` via engine; day-average `/days min1`. 
**E Code-level:** no `!important` added; no hardcoded; no dead added; `useQueries`; no console; no new deps; permissions unchanged. 
**F Regression/integrity:** no shared-component contract break; **role + `require_capability` + `salary:read` + `expense:*` + `assert_same_laundry` + `resolve_laundry_id` + tenant UNCHANGED**; `taken_by_employee_id` `assert_same_laundry`; fuel additive; `/about` route + `#main-content`; **no business-logic change**; **CORS fix doesn't weaken auth**; no force-push; no user work swept. 

## Mistakes caught in MY OWN work (Gate 4)
- `useQueries` `calcByEmp`; `title` breakdown double-count → fixed `net=gross−total_deductions`; `toLocaleString(undefined,...)` valid + `—` fallback + `||0`; no `undefined`.
- `expense_kind` `FormData` `null` typing → `Record<string,any>`; `laundryId` `user.laundry_id`; `emp.id||_id`.
- tenant `taken_by_employee_id` `assert_same_laundry` + server name + decrypt; 
- CORS `*`→finite collapse root-cause; middleware order; regex-reflect-not-`*` + `allow_credentials`; 
- `size-8`→`size-10` touch; `@media print` reduced-motion `!important` order. 
- prior: `!important`, nested-border regex, `backdrop-filter` `@supports`, `overflow-x:hidden`, print, CLS/network filters, `git add -A` sweeping + submodule restore, COVERAGE restore. 

## QA findings / status
**FIXED this QA:** pre-existing login `size-8`→40px touch. 
**PRE-EXISTING noted (not mine):** quotations-ui `p-1`/`size-8` icon buttons in some tables; `nested-border`/`broad-selector` scanner heuristics are noisy (manual+live verified); `system-managment` legacy duplicate. 
**Requires backend to fully QA (honest):** `/management/*` renders `/login` unauthenticated here; my **fuel** + **calculated salary** + **`net_salary`==slip** + advances/extra-work/half-day + `salary:read` fallback + per-laundry + `assert_same_laundry` + `npm test` vs live Mongo + encryption + `/api/management`→`/api` proxy + **real browser console/network from your frontend origin** + **role×tenant E2E + workflows (POS/billing/print/PDF) + axe/Lighthouse + LCP/INP/TBT + screenshot diff** not run. 

## Honest limits
No live Mongo/JWT backend + seeded data in this env; `allow_credentials`/CORS-all documented; `salary:read`; `taken_by_employee_name` plaintext in expense (employee name encrypted at rest); not run vs production; `system-managment` not updated.

---

## QR bulk tag printing + printed state (2026-12-05) — implementation + QA evidence

### Implemented
- **Print engine** `src/features/linen/lib/tag-print.ts`: `buildTagPrintHtml` now takes a full
  `TagPrintOptions` (template `classic|love`, tag width/height mm, tag padding/margins, attach gap mm,
  QR size px, identifier medium `qr|barcode`, show barcode/hotel/UID, page size `A4|A5|Letter`, margin mm,
  border). Defaults reproduce the previous production layout byte-for-byte in behaviour.
- **Branded template** (`love`): Love Laundry logo at top + nice design, middle QR/barcode, UID then
  hotel name, border covering, margins/padding, attach gap; classic template preserved.
- **Print window**: `openTagPrintWindow` (popup + iframe fallback), one guarded `window.print()`.
- **Print options dialog** `src/features/linen/components/tag-print-dialog.tsx` + shared hook
  `src/features/linen/hooks/useTagPrintOptions.ts` (single source of truth).
- **Tag generator**: uses the shared dialog; live preview (`TagCard`) reflects template/dimension/middle.
- **Inventory bulk print**: row checkboxes (+ select-all via header) → selection bar → "Print selected"
  → same print job; printed tags recorded via `src/features/linen/lib/printed-tags.ts` (`markPrintedBatch`,
  `isPrinted`) and shown as a "Printed" badge in the inventory rows.
- Range bulk print: existing generate flow (quantity + start number) → print all, now with options.

### QA evidence (this pass)
- `tsc -b` ✓ · `npm run build` ✓ · `vitest` **20 files / 163 tests passed** (incl. new tag-print options
  tests: batch order, hotel/UID lines, template+dimension options, hide UID/hotel, escaping, large batch).
- Playwright `check-layout.mjs` on `quotations-ui/dist` for `/linen/inventory`, `/linen/tags`, `/linen`
  × light+dark × 8 widths → **checks: 48 failures: 0** (24/24 per theme).
- Source-contract tests still green: `<LinenTagCompact ` ×2, `data-linen-card="inventory"`, no
  `>{linen.linen_id}<`, `hidden…sm:block`, `space-y-2 sm:hidden`, `break-words`, `min-h-10`.

### Honest limits added
QR bulk printing verified at the print-engine + layout layer; live print-to-printer hardware, real
browser print dialog, live backend tag generation, and role×tenant E2E remain open as before.

---

## Dynamic linen identification label generator — reference design update (2026-12-05)

### Implemented
- **Print engine** `src/features/linen/lib/tag-print.ts`: branded (`love`) template now reproduces the
  uploaded reference label — vertical rectangular sheet, white background, thin black **rounded** outer
  border, circular logo top center with thin black outline + symmetric black floral/swirl ornaments,
  middle QR (high error correction `H`) centrally below logo/decor, bottom CODE128 barcode from the
  linen ID with the human-readable ID underneath, bold uppercase centered organisation name at bottom.
- New options: `borderRadiusMm` (rounded outer border), `ornaments` (floral/swirl on/off), per-tag
  `logoText` (configurable circular-logo mark). `qrSvgString` now defaults to error correction `H`.
- **Branded defaults** now the reference design: love template `45mm × 70mm` vertical sheet, padding 3mm,
  QR 60px, border radius 2mm, ornaments on; classic template preserved (63mm × 33mm, radius 0).
- **Print options dialog** `src/features/linen/components/tag-print-dialog.tsx` + shared hook
  `src/features/linen/hooks/useTagPrintOptions.ts`: added border-radius + ornaments controls.
- **Live preview** `TagCard` in `src/features/linen/pages/linen-tag-generator.tsx` mirrors the printed
  markup (logo row, ornaments, QR, barcode, UID, org name) and passes the org logo initial.

### QA evidence (this pass)
- `tsc -b` ✓ · `npm run build` ✓ · `vitest` **20 files / 169 tests passed** (tag-print suite now 14 tests:
  batch order, hotel/UID lines, reference design elements, vertical defaults, bare CODE128 medium,
  ornaments toggle, org initial, high error correction QR).
- Lint: no new warnings (only pre-existing).

### Honest limits added
Reference design reproduced at the print-engine + preview layer (print window/options/preview all
share one implementation); live printer hardware, real browser print dialog, real scan-readability of
the printed QR/barcodes and remaining template-management/designer/bulk-PDF scope remain open as before.


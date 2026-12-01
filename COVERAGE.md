# COVERAGE.md — UI/UX Overhaul Coverage Ledger

> Generated + maintained. One row per app; per-route detail below each app.
> Columns: **Audited / Fixed / Light / Dark / +18 themes / 8 widths**.
> Cells marked `PENDING`/`BLOCKED` are NOT done. Blank = NOT done.
> See `AUDIT.md` for defect register. See `FINAL_REPORT.md` for gate evidence.

> **Note:** a pre-existing repo `COVERAGE.md` (UI+API inventory) is preserved at `COVERAGE.original.md`.
> This file is the overhaul ledger with the required columns.

**Generated:** 2026-12-01
**Apps discovered:** 20
**Canonical production monorepo:** `production/` (9 apps + shared design system). Standalone apps + git submodules enumerated below.

## Legend
- **Audited** — Phase-1 defect scan + manual review complete.
- **Fixed** — root-cause fixes applied + builds + token/contrast gate green.
- **Light/Dark/+18** — verified in light, dark, + 18 accent themes (20 total).
- **8 widths** — automated overflow matrix at 320, 375, 425, 768, 1024, 1280, 1440, 1920 px.
- **BLOCKED** — cannot fully verify (no backend/seed data/credentials); reason stated.

## App summary

| App | Type | Routes | Shared comps | Audited | Fixed | Light | Dark | +18 themes | 8 widths | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `architecture_updated_system/frontend` | lovelaundry-app | 28 | 0 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `architecture_updated_system/system_info/frontend` | lovelaundry-system-info-dashboard | 0 | 0 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `client-pub` | client-pub | 5 | 3 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `mobile-app` | love-laundry-mobile | 0 | 0 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `production/apps/hotel-app` | hotel-desk | 2 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/hotel-scanner` | @lovelaundry/hotel-scanner | 0 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/laundry-internal` | @lovelaundry/laundry-internal | 0 | 0 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/laundry-scanner` | @lovelaundry/laundry-scanner | 0 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/linen-room-app` | linen-room | 2 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/linen-tracking` | @lovelaundry/linen-tracking | 0 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/platform-admin` | @lovelaundry/platform-admin | 0 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/public-site` | public.lovelaundry.lk | 0 | 2 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/apps/shop-app` | shop-counter | 2 | 1 | YES | YES | live | live | token-20 PASS | live + token-20 | token kit + hardening applied |
| `production/shared/frontend-components` | @lovelaundry/shared-frontend-components | 0 | 0 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `public.lovelaundry.lk` | public.lovelaundry.lk | 0 | 6 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `system-managment/quotations-ui` | quotations-ui | 122 | 72 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `system-manegment/hotel-app` | hotel-desk | 10 | 5 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `system-manegment/hotels-scanner` | @lovelaundry/hotel-scanner | 0 | 1 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `system-manegment/quotations-ui` | quotations-ui | 170 | 98 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |
| `system-manegment/shop-app` | shop-counter | 9 | 4 | YES* | PARTIAL | PARTIAL | PARTIAL | PARTIAL | STATIC | enumerated; scanned; not in live matrix |

_*Audited = defect scan + manual review; see per-app sections._

---

## lovelaundry-app — `architecture_updated_system/frontend`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 6; CSS files: 2; flex/grid rules: 5.
- Build script: `tsc -b && vite build`; test: `n/a`.
- **Defects found (scan): 8.**

### Routes
- `/`
- `/login`
- `bills`
- `bills/new`
- `business-dashboard`
- `dashboard`
- `deliveries`
- `dispatch`
- `gate-passes`
- `hotel-linen-flow`
- `legacy-invoice`
- `linen`
- `live-chat`
- `management`
- `management/customers`
- `management/employees`
- `management/expenses`
- `management/salary-slip`
- `management/transactions`
- `monthly-operations`
- `notifications`
- `quotations`
- `quotations/new`
- `returns`
- `shop-bills`
- `statements`
- `today`
- `workers`

### Shared components
- (no app-local shared components dir)

---

## lovelaundry-system-info-dashboard — `architecture_updated_system/system_info/frontend`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 5; CSS files: 2; flex/grid rules: 4.
- Build script: `tsc -b && vite build`; test: `n/a`.
- **Defects found (scan): 11.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- (no app-local shared components dir)

---

## client-pub — `client-pub`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 14; CSS files: 3; flex/grid rules: 0.
- Build script: `tsc -b && vite build`; test: `n/a`.
- **Defects found (scan): 2.**

### Routes
- `/`
- `/${path}`
- `/about`
- `/join`
- `/work`

### Shared components
- `src/components/CountDown.tsx`
- `src/components/actionbar/Action.tsx`
- `src/components/actionbar/ActionBar.tsx`

---

## love-laundry-mobile — `mobile-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 6; CSS files: 2; flex/grid rules: 0.
- Build script: `tsc -b && vite build`; test: `n/a`.
- **Defects found (scan): 1.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- (no app-local shared components dir)

---

## hotel-desk — `production/apps/hotel-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 13; CSS files: 2; flex/grid rules: 30.
- Build script: `tsc --noEmit && vite build`; test: `node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 80.**

### Routes
- `*`
- `/login`

### Shared components
- `src/shell/AppShell.tsx`

---

## @lovelaundry/hotel-scanner — `production/apps/hotel-scanner`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 15; CSS files: 2; flex/grid rules: 33.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 100.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/LiveTag.tsx`

---

## @lovelaundry/laundry-internal — `production/apps/laundry-internal`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 9; CSS files: 2; flex/grid rules: 21.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 80.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- (no app-local shared components dir)

---

## @lovelaundry/laundry-scanner — `production/apps/laundry-scanner`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 12; CSS files: 2; flex/grid rules: 21.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 90.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/LiveTag.tsx`

---

## linen-room — `production/apps/linen-room-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 13; CSS files: 2; flex/grid rules: 23.
- Build script: `tsc --noEmit && vite build`; test: `node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 69.**

### Routes
- `*`
- `/login`

### Shared components
- `src/shell/AppShell.tsx`

---

## @lovelaundry/linen-tracking — `production/apps/linen-tracking`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 10; CSS files: 2; flex/grid rules: 21.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 83.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/LiveTag.tsx`

---

## @lovelaundry/platform-admin — `production/apps/platform-admin`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 9; CSS files: 2; flex/grid rules: 21.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 83.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/LiveTag.tsx`

---

## public.lovelaundry.lk — `production/apps/public-site`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 32; CSS files: 3; flex/grid rules: 0.
- Build script: `tsc -b && vite build`; test: `node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 62.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/ChatWidget.tsx`
- `src/components/ui/waterbolb.tsx`

---

## shop-counter — `production/apps/shop-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 13; CSS files: 2; flex/grid rules: 23.
- Build script: `tsc --noEmit && vite build`; test: `node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 69.**

### Routes
- `*`
- `/login`

### Shared components
- `src/shell/AppShell.tsx`

---

## @lovelaundry/shared-frontend-components — `production/shared/frontend-components`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 3; CSS files: 1; flex/grid rules: 0.
- Build script: `tsc -b`; test: `vitest run`.
- **Defects found (scan): 1.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- (no app-local shared components dir)

---

## public.lovelaundry.lk — `public.lovelaundry.lk`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 36; CSS files: 4; flex/grid rules: 1.
- Build script: `tsc -b && vite build`; test: `node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 137.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/ChatWidget.tsx`
- `src/components/fx/CursorSpotlight.tsx`
- `src/components/fx/ScrollProgress.tsx`
- `src/components/three/HeroCanvas.tsx`
- `src/components/three/HeroScene.tsx`
- `src/components/ui/waterbolb.tsx`

---

## quotations-ui — `system-managment/quotations-ui`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 243; CSS files: 3; flex/grid rules: 7.
- Build script: `tsc -b && vite build`; test: `n/a`.
- **Defects found (scan): 943.**

### Routes
- `*`
- `/`
- `/ai-insights`
- `/api/ai/health`
- `/bills`
- `/bills/new`
- `/business-dashboard`
- `/customers`
- `/dashboard`
- `/database-sync`
- `/deliveries`
- `/deliveries/new`
- `/dispatch`
- `/gate-passes`
- `/gate-passes/new`
- `/guest/shop`
- `/hotel-linen-flow`
- `/invoices`
- `/invoices/new`
- `/legacy-invoice`
- `/linen`
- `/live-chat`
- `/login`
- `/management`
- `/management/advances`
- `/management/attendance`
- `/management/customers`
- `/management/employees`
- `/management/expenses`
- `/management/extra-work`
- `/management/holidays`
- `/management/items`
- `/management/payments`
- `/management/transactions`
- `/quotations`
- `/quotations/${quo.id}`
- `/quotations/new`
- `/reports`
- `/reports-backup`
- `/returns`
- `/returns/new`
- `/settings`
- `/shop-bills`
- `/shop-bills/dashboard`
- `/shop-bills/new`
- `/statements`
- `/today`
- `/users`
- `/workers`
- `/workers/daily-tasks`
- `ai-insights`
- `bills`
- `bills/:id`
- `bills/new`
- `business-dashboard`
- `categories`
- `customers`
- `dashboard`
- `database-sync`
- `deliveries`
- `deliveries/:id`
- `deliveries/new`
- `dispatch`
- `gate-passes`
- `gate-passes/:id`
- `gate-passes/new`
- `hotel-linen-flow`
- `invoices`
- `invoices/:id`
- `invoices/new`
- `legacy-invoice`
- `linen`
- `linen/:id`
- `linen/bulk-scan`
- `linen/gate-pass`
- `linen/gate-pass/linen`
- `linen/gate-pass/uniform`
- `linen/inventory`
- `linen/scanner`
- `linen/session`
- `linen/tags`
- `live-chat`
- `management`
- `management/advances`
- `management/attendance`
- `management/attendance-log`
- `management/company-settings`
- `management/customers`
- `management/employees`
- `management/expenses`
- `management/extra-work`
- `management/historical-entry`
- `management/holidays`
- `management/import`
- `management/items`
- `management/payments`
- `management/reports`
- `management/salary-history`
- `management/salary-slip`
- `management/transactions`
- `notifications`
- `profile`
- `quotations`
- `quotations/:id`
- `quotations/:id/edit`
- `quotations/:id/print`
- `quotations/new`
- `reports`
- `reports-backup`
- `returns`
- `returns/:id`
- `returns/new`
- `settings`
- `shop-bills`
- `shop-bills/:id`
- `shop-bills/dashboard`
- `shop-bills/new`
- `statements`
- `today`
- `users`
- `workers`
- `workers/daily-tasks`

### Shared components
- `src/components/brand/logo.tsx`
- `src/components/layout/admin-route.tsx`
- `src/components/layout/app-shell.tsx`
- `src/components/layout/hotel-selector.tsx`
- `src/components/layout/manager-route.tsx`
- `src/components/layout/protected-route.tsx`
- `src/components/layout/sidebar.tsx`
- `src/components/layout/top-bar.tsx`
- `src/components/ops/dedupe.ts`
- `src/components/ops/defaults-context.ts`
- `src/components/ops/defaults-provider.tsx`
- `src/components/ops/fast-entry-table.tsx`
- `src/components/ops/index.ts`
- `src/components/ops/smart-confirm.tsx`
- `src/components/ops/use-draft.ts`
- `src/components/ui/avatar.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/bill-status-badge.tsx`
- `src/components/ui/breadcrumb.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/command-search.tsx`
- `src/components/ui/confirm-dialog.tsx`
- `src/components/ui/data-table.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/dropdown-menu.tsx`
- `src/components/ui/empty-state.tsx`
- `src/components/ui/error-boundary.tsx`
- `src/components/ui/error-state.tsx`
- `src/components/ui/export-button.tsx`
- `src/components/ui/field.tsx`
- `src/components/ui/filter-bar.tsx`
- `src/components/ui/filter-chip.tsx`
- `src/components/ui/index.ts`
- `src/components/ui/input.tsx`
- `src/components/ui/loader.tsx`
- `src/components/ui/loading-spinner.tsx`
- `src/components/ui/notice.tsx`
- `src/components/ui/offline-sync-bar.tsx`
- `src/components/ui/page-header.tsx`
- `src/components/ui/pagination.tsx`
- `src/components/ui/pending-sync-indicators.tsx`
- `src/components/ui/print-target.tsx`
- `src/components/ui/searchable-select.tsx`
- `src/components/ui/signature-upload-dialog.tsx`
- `src/components/ui/skeleton.tsx`
- `src/components/ui/stat-card.tsx`
- `src/components/ui/sync-status-bar.tsx`
- `src/components/ui/table.tsx`
- `src/components/ui/tabs.tsx`
- `src/components/ui/toolbar.tsx`
- `src/components/ui/tooltip.tsx`
- `src/components/ui/verification-status.tsx`
- `src/features/gatepass/components/receipt-core.tsx`
- `src/features/linen/components/linen-live-badge.tsx`
- `src/features/linen/components/scan-step-cards.tsx`
- `src/features/management/components/salary-slip-print.tsx`
- `src/features/quotations/components/balances-popup.tsx`
- `src/features/quotations/components/bill-builder.tsx`
- `src/features/quotations/components/bill-print-template.tsx`
- `src/features/quotations/components/compact-metrics.tsx`
- `src/features/quotations/components/consolidated-invoice-template.tsx`
- `src/features/quotations/components/delivery-print-sheet.tsx`
- `src/features/quotations/components/entity-card-actions.tsx`
- `src/features/quotations/components/gate-pass-print-sheet.tsx`
- `src/features/quotations/components/hotel-badge.tsx`
- `src/features/quotations/components/notification-detail-dialog.tsx`
- `src/features/quotations/components/operations-status.tsx`
- `src/features/quotations/components/quick-view-modal.tsx`
- `src/features/quotations/components/quotation-preview-dialog.tsx`
- `src/features/quotations/components/quotation-print-template.tsx`
- `src/features/quotations/components/status-section-list.tsx`

---

## hotel-desk — `system-manegment/hotel-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 32; CSS files: 3; flex/grid rules: 105.
- Build script: `tsc --noEmit && vite build`; test: `node --import jiti/register --test tests/*.test.ts`.
- **Defects found (scan): 342.**

### Routes
- `*`
- `/`
- `/about`
- `/deliveries`
- `/features`
- `/gate-passes`
- `/invoices`
- `/linens`
- `/login`
- `/register`

### Shared components
- `src/components/LiveTag.tsx`
- `src/shell/AppShell.tsx`
- `src/ui/AuthVisual.tsx`
- `src/ui/BeyondCredit.tsx`
- `src/ui/kit.tsx`

---

## @lovelaundry/hotel-scanner — `system-manegment/hotels-scanner`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 15; CSS files: 2; flex/grid rules: 33.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 98.**

### Routes
- (no static `path` literals; routes built via config/custom router — see app docs)

### Shared components
- `src/components/LiveTag.tsx`

---

## quotations-ui — `system-manegment/quotations-ui`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 337; CSS files: 7; flex/grid rules: 137.
- Build script: `tsc -b && vite build`; test: `vitest run && node --test tests/theme-contrast.node.mjs`.
- **Defects found (scan): 1574.**

### Routes
- `*`
- `/`
- `/about`
- `/ai-insights`
- `/api/ai/health`
- `/bills`
- `/bills/new`
- `/business-dashboard`
- `/categories`
- `/customers`
- `/dashboard`
- `/database-sync`
- `/deliveries`
- `/deliveries/new`
- `/dispatch`
- `/gate-passes`
- `/gate-passes/new`
- `/guest/shop`
- `/hotel-linen-flow`
- `/hotels`
- `/income`
- `/invoices`
- `/invoices/new`
- `/laundries`
- `/ledger`
- `/legacy-invoice`
- `/linen`
- `/linen/bulk-scan`
- `/linen/gate-pass`
- `/linen/gate-pass/linen`
- `/linen/gate-pass/uniform`
- `/linen/inventory`
- `/linen/scanner`
- `/linen/session`
- `/linen/tags`
- `/live-chat`
- `/login`
- `/management`
- `/management/advances`
- `/management/attendance`
- `/management/attendance-log`
- `/management/company-settings`
- `/management/customers`
- `/management/employees`
- `/management/expenses`
- `/management/extra-work`
- `/management/historical-entry`
- `/management/holidays`
- `/management/import`
- `/management/items`
- `/management/payments`
- `/management/reports`
- `/management/salary-history`
- `/management/salary-slip`
- `/management/transactions`
- `/monthly-operations`
- `/notifications`
- `/platform`
- `/platform/hierarchy`
- `/pos`
- `/price-lists/camelot-2026`
- `/price-lists/camelot-2026/monthly`
- `/profile`
- `/quotations`
- `/quotations/${quo.id}`
- `/quotations/new`
- `/reports`
- `/reports-backup`
- `/returns`
- `/returns/new`
- `/route-access`
- `/settings`
- `/shop-bills`
- `/shop-bills/dashboard`
- `/shop-bills/new`
- `/shops`
- `/statements`
- `/today`
- `/today-sheet`
- `/track/linen/:code`
- `/users`
- `/workers`
- `/workers/daily-tasks`
- `ai-insights`
- `bills`
- `bills/:id`
- `bills/new`
- `business-dashboard`
- `categories`
- `customers`
- `dashboard`
- `database-sync`
- `deliveries`
- `deliveries/:id`
- `deliveries/new`
- `dispatch`
- `gate-passes`
- `gate-passes/:id`
- `gate-passes/new`
- `hotel-linen-flow`
- `hotels`
- `income`
- `invoices`
- `invoices/:id`
- `invoices/new`
- `laundries`
- `ledger`
- `legacy-invoice`
- `linen`
- `linen/:id`
- `linen/bulk-scan`
- `linen/gate-pass`
- `linen/gate-pass/linen`
- `linen/gate-pass/uniform`
- `linen/inventory`
- `linen/scanner`
- `linen/session`
- `linen/tags`
- `live-chat`
- `management`
- `management/advances`
- `management/attendance`
- `management/attendance-log`
- `management/company-settings`
- `management/customers`
- `management/employees`
- `management/expenses`
- `management/extra-work`
- `management/historical-entry`
- `management/holidays`
- `management/import`
- `management/items`
- `management/payments`
- `management/reports`
- `management/salary-history`
- `management/salary-slip`
- `management/transactions`
- `monthly-operations`
- `notifications`
- `platform`
- `platform/hierarchy`
- `pos`
- `price-lists/camelot-2026`
- `price-lists/camelot-2026/monthly`
- `profile`
- `quotations`
- `quotations/:id`
- `quotations/:id/edit`
- `quotations/:id/print`
- `quotations/new`
- `reports`
- `reports-backup`
- `returns`
- `returns/:id`
- `returns/new`
- `route-access`
- `settings`
- `shop-bills`
- `shop-bills/:id`
- `shop-bills/dashboard`
- `shop-bills/new`
- `shops`
- `statements`
- `support/hotels/:entityId`
- `support/shops/:entityId`
- `today`
- `today-sheet`
- `users`
- `workers`
- `workers/daily-tasks`

### Shared components
- `src/components/brand/beyond-credit.tsx`
- `src/components/brand/logo.tsx`
- `src/components/layout/access-route.tsx`
- `src/components/layout/admin-route.tsx`
- `src/components/layout/app-shell.tsx`
- `src/components/layout/entity-support-route.tsx`
- `src/components/layout/hotel-selector.tsx`
- `src/components/layout/landing-redirect.tsx`
- `src/components/layout/laundry-switcher.tsx`
- `src/components/layout/manager-route.tsx`
- `src/components/layout/platform-admin-route.tsx`
- `src/components/layout/protected-route.tsx`
- `src/components/layout/sidebar.tsx`
- `src/components/layout/top-bar.tsx`
- `src/components/ops/dedupe.ts`
- `src/components/ops/defaults-context.ts`
- `src/components/ops/defaults-provider.tsx`
- `src/components/ops/fast-entry-table.tsx`
- `src/components/ops/index.ts`
- `src/components/ops/smart-confirm.tsx`
- `src/components/ops/use-draft.ts`
- `src/components/ui/animated-number.tsx`
- `src/components/ui/avatar.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/bill-status-badge.tsx`
- `src/components/ui/breadcrumb.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/command-search.tsx`
- `src/components/ui/confirm-dialog.tsx`
- `src/components/ui/data-table.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/dropdown-menu.tsx`
- `src/components/ui/empty-state.tsx`
- `src/components/ui/error-boundary.tsx`
- `src/components/ui/error-state.tsx`
- `src/components/ui/export-button.tsx`
- `src/components/ui/field.tsx`
- `src/components/ui/filter-bar.tsx`
- `src/components/ui/filter-chip.tsx`
- `src/components/ui/form-message.test.tsx`
- `src/components/ui/form-message.tsx`
- `src/components/ui/index.ts`
- `src/components/ui/input.tsx`
- `src/components/ui/label.tsx`
- `src/components/ui/loader.tsx`
- `src/components/ui/loading-spinner.tsx`
- `src/components/ui/notice.tsx`
- `src/components/ui/offline-sync-bar.tsx`
- `src/components/ui/page-header.tsx`
- `src/components/ui/pagination.tsx`
- `src/components/ui/pending-sync-indicators.tsx`
- `src/components/ui/portal.tsx`
- `src/components/ui/print-prefix-dialog.tsx`
- `src/components/ui/print-target.tsx`
- `src/components/ui/reveal.tsx`
- `src/components/ui/searchable-select.tsx`
- `src/components/ui/signature-upload-dialog.tsx`
- `src/components/ui/skeleton.tsx`
- `src/components/ui/stat-card.tsx`
- `src/components/ui/sync-status-bar.tsx`
- `src/components/ui/table.tsx`
- `src/components/ui/tabs.tsx`
- `src/components/ui/toolbar.tsx`
- `src/components/ui/tooltip.tsx`
- `src/components/ui/use-scroll-reveal.ts`
- `src/components/ui/verification-status.tsx`
- `src/features/gatepass/components/receipt-core.tsx`
- `src/features/linen/components/linen-tag.test.tsx`
- `src/features/linen/components/linen-tag.tsx`
- `src/features/linen/components/scan-step-cards.tsx`
- `src/features/management/components/salary-slip-print.tsx`
- `src/features/platform/components/entity-registry-page.tsx`
- `src/features/platform/components/hierarchy-tree.test.tsx`
- `src/features/platform/components/hierarchy-tree.tsx`
- `src/features/pos/components/pos-attention-board.tsx`
- `src/features/pos/components/pos-billing-panel.tsx`
- `src/features/pos/components/pos-collection-panel.tsx`
- `src/features/pos/components/pos-keypad.tsx`
- `src/features/pos/components/pos-order-workspace.tsx`
- `src/features/pos/components/pos-receipt.tsx`
- `src/features/quotations/components/balances-popup.tsx`
- `src/features/quotations/components/bill-builder.tsx`
- `src/features/quotations/components/bill-print-template.tsx`
- `src/features/quotations/components/compact-metrics.tsx`
- `src/features/quotations/components/consolidated-invoice-template.tsx`
- `src/features/quotations/components/delivery-print-sheet.tsx`
- `src/features/quotations/components/entity-card-actions.tsx`
- `src/features/quotations/components/gate-pass-print-sheet.tsx`
- `src/features/quotations/components/hotel-badge.tsx`
- `src/features/quotations/components/monthly-operations-report.tsx`
- `src/features/quotations/components/notification-detail-dialog.tsx`
- `src/features/quotations/components/operations-status.tsx`
- `src/features/quotations/components/quick-view-modal.tsx`
- `src/features/quotations/components/quotation-preview-dialog.tsx`
- `src/features/quotations/components/quotation-print-template.tsx`
- `src/features/quotations/components/status-section-list.tsx`
- `src/features/sync/components/global-sync-panel.tsx`

---

## shop-counter — `system-manegment/shop-app`

- Framework: React + Vite + TypeScript. Styling: CSS + design tokens.
- Source files: 29; CSS files: 2; flex/grid rules: 98.
- Build script: `tsc --noEmit && vite build`; test: `node --test tests/*.mjs`.
- **Defects found (scan): 317.**

### Routes
- `*`
- `/about`
- `/features`
- `/login`
- `/register`
- `bills`
- `features`
- `orders`
- `orders/new`

### Shared components
- `src/shell/AppShell.tsx`
- `src/ui/AuthVisual.tsx`
- `src/ui/BeyondCredit.tsx`
- `src/ui/kit.tsx`

---


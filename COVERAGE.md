# UI and API coverage ledger

## Status semantics

- `INVENTORIED`: a manifest/source workspace was found; this is not a route or
  quality pass.
- `PENDING`: the check has not been run in this audit.
- `ARCHIVED` / `STALE`: retained for history or reference; not treated as an
  active deployment target.
- `PREVIOUSLY REPORTED`: evidence exists from an earlier task but was not
  rerun here.

No theme, viewport, accessibility, print, role, or route check is marked passed
unless its exact evidence is available. The earlier `YES` statuses in this
ledger were not supported by this audit and have been removed.

## Frontend/package inventory

Manifest scan excludes `.git`, dependency folders, build output, and caches.
It found 33 frontend/package workspaces, including shared packages and
duplicate/archive copies; this must not be interpreted as 33 deployed apps.

| Workspace | Classification | Route/UI inventory | Build, test, responsive, accessibility |
|---|---|---|---|
| `architecture_updated_system/frontend` | Parallel architecture frontend | PENDING | PENDING |
| `architecture_updated_system/system_info/frontend` | Parallel system-info frontend | PENDING | PENDING |
| `client-pub` | Root client-publication site | PENDING | PENDING |
| `mobile-app` | Root mobile web surface | PENDING | PENDING |
| `production/apps/hotel-app` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/hotel-scanner` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/laundry-internal` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/laundry-scanner` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/linen-room-app` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/linen-tracking` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/platform-admin` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/public-site` | Parallel Edition v2 | PENDING | PENDING |
| `production/apps/shop-app` | Parallel Edition v2 | PENDING | PENDING |
| `production/shared/frontend-components` | Parallel shared package | PENDING | PENDING |
| `public.lovelaundry.lk` | Root public website | PENDING | PENDING |
| `system-managment/quotations-ui` | Stale/duplicate checkout | PENDING | STALE |
| `system-managment/skaner` | Stale/duplicate Flutter app | PENDING | STALE |
| `system-manegment/hotel-app` | Service-based Hotel portal source | PENDING | PREVIOUSLY REPORTED: build/tests passed; sampled login/About screens had no horizontal overflow at 320–1920px. Not rerun. |
| `system-manegment/hotels-scanner` | Service-based scanner source | PENDING | PENDING |
| `system-manegment/quotations-ui` | Service-based management UI; root Compose frontend | PENDING | PREVIOUSLY REPORTED: build and 18 test files / 156 tests plus two Node theme tests passed. Not rerun. |
| `system-manegment/release/edition-v1/LoveMobi` | Archived Edition v1 Flutter app | PENDING | ARCHIVED |
| `system-manegment/release/edition-v1/guest-billing` | Archived Edition v1 | PENDING | ARCHIVED |
| `system-manegment/release/edition-v1/public.lovelaundry.lk` | Archived Edition v1 | PENDING | ARCHIVED |
| `system-manegment/release/edition-v1/quotations-ui` | Archived Edition v1 | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/hotel-scanner` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/laundry-internal` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/laundry-scanner` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/linen-tracking` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/platform-admin` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/apps/public-site` | Archived Edition v2 copy | PENDING | ARCHIVED |
| `system-manegment/release/edition-v2/shared/frontend-components` | Archived shared package copy | PENDING | ARCHIVED |
| `system-manegment/shop-app` | Service-based Shop portal source | PENDING | PREVIOUSLY REPORTED: build/tests passed; sampled login/About screens had no horizontal overflow at 320–1920px. Not rerun. |
| `system-manegment/skaner` | Service-based Flutter scanner | PENDING | PENDING |

## Service API inventory

These are OpenAPI path counts extracted in read-only processes using placeholder
secrets and a local-only DB URI. They verify that the application schemas load;
they do not verify route authorization, tenant isolation, mutation correctness,
or API integration.

| Service | OpenAPI paths | HTTP operations | Route/role regression | Mutation audit coverage |
|---|---:|---:|---|---|
| `system-manegment/bill-service` | 228 | 257 | PENDING | PENDING |
| `system-manegment/user-service` | 59 | 80 | PENDING | PENDING |
| `system-manegment/laundry-management` | 82 | 126 | PENDING | PENDING |
| `system-manegment/quotation-service` | 21 | 26 | PENDING | PENDING |
| `system-manegment/worker-service` | 9 | 15 | PENDING | PENDING |
| `system-manegment/love-ai` | 9 | 9 | PENDING | PENDING |

The per-method path index is in [`API_ROUTE_INDEX.md`](./API_ROUTE_INDEX.md).
The route-domain map and trust boundaries are in
[`SYSTEM_MAP.md`](./SYSTEM_MAP.md). A complete per-role execution matrix has
not yet been run.

## Design and verification gates

| Gate | Status | Evidence |
|---|---|---|
| 4px spacing / boundary / radius contract | PENDING | Target contract documented in [`UI_PROTOCOL.md`](./UI_PROTOCOL.md); tokens are not yet unified or enforced. |
| Per-route loading, error, empty, and success states | PENDING | No complete route-by-route pass in this audit. |
| Light/dark and all theme presets | PENDING | No repository-wide theme matrix run in this audit. |
| 320, 375, 425, 768, 1024, 1280, 1440, 1920px widths | PENDING | Only the earlier Hotel/Shop/Quotations login/About samples were previously reported. |
| Keyboard, screen reader, contrast, reduced motion | PENDING | No repository-wide accessibility scan in this audit. |
| Print, PDF, CSV/XLSX, and email surfaces | PENDING | Routes/templates were inventoried partially; no complete visual/data pass. |
| Dynamic import and route recovery | PENDING | The earlier preview import error was caused by stopped preview servers; no source failure was established. |
| Full build/test suite | PENDING | No full suite was run for this discovery phase. |

## Audit and workflow coverage

See [`GAP_REGISTER.md`](./GAP_REGISTER.md) and
[`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md). Confirmed discovery
includes a missing client-scoped Hotel linen API and incomplete operation audit
coverage. Neither is represented as fixed.

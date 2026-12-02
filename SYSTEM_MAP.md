# LoveLaundry system map

## Scope and evidence

This map distinguishes the deployed service composition from parallel and
archived implementations. It is an evidence-backed discovery snapshot, not a
claim that every screen, role guard, job, or data relationship has completed
manual verification. FastAPI route counts below were read from each active
service's `app.openapi()` with placeholder secrets and a local-only database
URI; no service startup, database writes, or external requests were run.

## Which implementation is active

The root [`deploy/docker-compose.yml`](./deploy/docker-compose.yml) builds the
microservices and web UI from `system-manegment/`. That is the active
service-based deployment composition in this checkout.

`production/` is a parallel Edition v2 stack: one FastAPI backend, dedicated
web apps, and a shared component package. Its README describes it as a separate
architecture, and the root Compose file does not build it. Do not mix its
database schema with the service-based edition.

`system-manegment/release/` contains edition snapshots. `system-managment/`
contains a stale/duplicate checkout, including a quotations UI and scanner;
the root also tracks selected submodules under both spellings. Treat these as
separate copies, not as the active source for deployed service changes.

## Deployed service composition

| Service | API path prefix in deployment | OpenAPI paths | Domain and evidence |
|---|---|---:|---|
| bill-service | `/api/bills` | 228 | Gate passes, deliveries, dispatch, bills, payments, shop bills, returns, linen, reports, and client portals. See `bill-service/src/bill_service/routers/`. |
| user-service | `/api/user` | 60 | Authentication, tenant/user registry, memberships, hotel/shop accounts, and support-entry. See `user-service/src/user_service/`. |
| laundry-management | `/api/mgmt` | 82 | Customers, items, transactions, finance, expenses, payroll, attendance, settings, and reports. See `laundry-management/src/routers/`. |
| quotation-service | `/api/quotation` | 21 | Quotations, garment tags, tracking, chat, and database synchronization. See `quotation-service/src/quotation_service/`. |
| worker-service | `/api/workers` | 9 | Worker registry and daily work logs. See `worker-service/src/worker_service/`. |
| love-ai | `/api/ai` | 9 | AI insight endpoints. See `love-ai/src/`. |

These are OpenAPI *path* counts, not counts of role cases or UI routes. The
exact per-method paths and OpenAPI auth markers are listed in
[`API_ROUTE_INDEX.md`](./API_ROUTE_INDEX.md). Route-level capability/role
verification remains part of the audit work. Root Compose also builds the
quotations UI; the Hotel and Shop portals are separate frontends and call the
bill/user APIs.

The service responsibilities and tenancy model are described in
[`ARCHITECTURE_AND_USER_HIERARCHY.md`](./ARCHITECTURE_AND_USER_HIERARCHY.md).
The active implementation resolves laundry scope from signed claims. Hotel and
Shop client sessions are a distinct token kind and use `client_scope`; they do
not carry the staff `laundry_id` membership claims.

## Frontend and shared-package inventory

The repository scan found 33 frontend/package manifests when archived editions,
the stale duplicate, Flutter apps, and shared packages are included. This is a
manifest count, not a count of deployed products.

| Classification | Workspaces |
|---|---|
| Service-based portal/scanner sources | `system-manegment/hotel-app`, `system-manegment/shop-app`, `system-manegment/quotations-ui`, `system-manegment/hotels-scanner`, `system-manegment/skaner` |
| Root web surfaces | `client-pub`, `public.lovelaundry.lk`, `mobile-app`, `architecture_updated_system/frontend`, `architecture_updated_system/system_info/frontend` |
| Parallel Edition v2 | `production/apps/{hotel-app,hotel-scanner,laundry-internal,laundry-scanner,linen-room-app,linen-tracking,platform-admin,public-site,shop-app}` and `production/shared/frontend-components` |
| Archived Edition v1 | `system-manegment/release/edition-v1/{LoveMobi,guest-billing,public.lovelaundry.lk,quotations-ui}` |
| Archived Edition v2 copies | `system-manegment/release/edition-v2/apps/{hotel-scanner,laundry-internal,laundry-scanner,linen-tracking,platform-admin,public-site}` and `shared/frontend-components` |
| Stale/duplicate | `system-managment/quotations-ui`, `system-managment/skaner` |

Route enumeration and build/test evidence are not complete for every workspace;
see [`COVERAGE.md`](./COVERAGE.md).

## Roles and trust boundaries

- `PLATFORM_ADMIN` provisions tenants and may support-enter a tenant.
- Tenant roles are `ADMIN`, `MANAGER`, and `STAFF`, scoped to the signed
  `laundry_id` membership.
- Hotel and Shop roles are client-side roles scoped to their respective
  registered entity. The two sides are distinct.
- A hotel client token is intentionally excluded from staff/resource routes.
  Client-portal routes use a separate dependency that validates the token and
  rechecks the live account, laundry, and hotel scope. Route-level tests cover
  client-token access and cross-hotel isolation; do not add staff `laundry_id`
  claims to client tokens.
- The server is authoritative for tenant and entity ownership. UI route guards
  and client-side filtering are not security controls.

## Core business relationships and flows

### Hotel linen custody

1. A laundry staff member creates a linen record for a registry hotel. The
   request requires `hotel_id` and `hotel_code`.
2. The tag is structured as `{ITEM}{HOTEL}-{SERIES}{NUMBER}{CHECK}`. The
   item code is derived from the linen type; the hotel code comes from the
   selected registry record; a checksum detects mistyped identifiers.
3. Current bill-service hotel-side actions are `collect` / `linen_out`
   (canonicalized to `collect`) and shared `mark_missing` / `mark_damaged`
   exceptions. Laundry-only actions include `receive`, wash/press/ready,
   `deliver`, and `retire`.
4. Linen status changes are stored on the linen record and a timestamped
   `linen_events` journal is appended. The staff scan handler writes an audit
   entry as well.
5. The Hotel portal provides entity-scoped linen list, detail, event history,
   and QR/manual tag lookup. Hotel scans record outbound custody and shared
   missing/damaged exceptions; laundry processing remains unavailable to hotel
   users. Central audit failures are surfaced explicitly after the scan event
   is saved; clients are warned not to retry that scan.

The current policy assigns delivery/return processing to the laundry side.
No hotel-side delivery-acceptance action is defined by the active backend.
Do not silently add one as part of the scanner UI.

### Laundry operations and billing

The principal flow is quotation/client association → gate pass → delivery and
corrections/returns → bill and payment. Bill-service validates linked record
ownership and computes financial balances server-side. Shop counter bills and
Shop client orders are separate workflows from hotel gate passes.

### Persistence, events, and background work

- Service-based edition: each service owns its routers, schemas/repositories,
  database helpers, and tenant enforcement. User and quotation services contain
  synchronization workers; worker-service records operational task logs.
- Edition v2: `production/backend/app/events/` contains an outbox and
  idempotent consumer; runtime registers audit and notification handlers.
  Linen, billing, identity, scanning, and reconciliation modules publish
  domain events. The completeness of event publication for every mutation has
  not been established.

## Audit surfaces found

- Service-based edition: bill-service stores audit rows in `audit_logs` and
  exposes `/audit-logs`; the quotations UI has an Audit tab in Reports.
  Laundry-management has its own tenant-scoped `/audit-logs` endpoint. Hotel
  linen history is hotel-scoped, and hotel custody scans also attempt a
  central audit write.
- Edition v2: outbox events are projected into `audit_events`; `GET
  /platform/audit` and the platform-admin app expose that projection to platform
  administrators.
- These are not one shared cross-service audit stream. Mutation coverage,
  tenant stamps, actor identity, failure handling, and read permissions have
  verified gaps; see [`GAP_REGISTER.md`](./GAP_REGISTER.md).

## Print and export surfaces

Bill-service exposes print-data routes for bills, gate passes, monthly
operations, and Shop bills, plus CSV/XLSX exports. Quotations UI also contains
print/report views. Their visual, accessibility, and data-integrity behavior
has not been exhaustively checked in this audit.

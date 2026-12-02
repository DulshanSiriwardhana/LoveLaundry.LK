# Prioritized implementation plan

## Guardrails

- Use `system-manegment/` for the root Compose service-based deployment.
- Keep `production/` Edition v2 and release snapshots separate unless a
  deployment decision explicitly selects them.
- Preserve tenant/entity isolation, staff-vs-client token boundaries, and the
  current laundry-side ownership of laundry processing and delivery actions.
- Do not claim a route, role, theme, viewport, or accessibility gate passed
  unless that exact check ran and its evidence is recorded.

## P0 — safe operational completion

### 1. Hotel-only linen QR workflow

1. Add client-portal endpoints for hotel-scoped linen lookup, event history,
   and allowed hotel-side scans. Resolve the client session through the
   existing client-account verifier and require `client_type == HOTEL`.
2. Scope every lookup and mutation by signed `client_scope.laundry_id` and the
   hotel registry ID. Support legacy name-based records only through an
   explicit, tested fallback; never accept tenant/hotel IDs from the request as
   authority.
3. Permit only currently defined hotel actions: `linen_out`/`collect`,
   `mark_missing`, and `mark_damaged`. Keep laundry processing and delivery
   actions unavailable to hotel tokens.
4. Derive actor identity from the authenticated account, validate the
   structured tag/checksum, make repeated scans idempotent, append the linen
   event and audit record, and return the updated custody state.
5. Replace the Hotels `LinensPage` dependency notice with scan, status, and
   history flows. Provide camera scanning plus a keyboard-wedge/manual fallback
   only after browser compatibility and permission handling are verified.
6. Add tests for own-hotel success, another-hotel denial, another-laundry
   denial, shop-token denial, disabled-account denial, forbidden laundry
   actions, invalid tag, invalid transition, duplicate request, and audit/event
   persistence.

### 2. Complete operation audit coverage

1. Define one audit envelope: event ID, action, entity type/ID, actor ID and
   role, tenant/entity scope, occurred/recorded timestamps, outcome,
   correlation/idempotency key, and redacted details.
2. Make audit publication durable and recoverable. Prefer an outbox tied to the
   business write; do not turn an audit-storage failure into a silent success.
3. Close the verified gaps in user-service, quotation-service, worker-service,
   and bill-service. Recheck all mutation methods, including status changes,
   payments/refunds, imports, settings, access grants/revocations, and
   background operations.
4. Verify laundry-management helper coverage and audit failures; review all
   actor and tenant values for server-derived provenance.
5. Add mutation-level tests proving an event is written once after a successful
   mutation, no event is claimed for a rejected mutation, retries are
   idempotent, and audit reads are tenant-safe.

### 3. Reliable audit views

1. Keep platform-wide access platform-admin-only.
2. Provide tenant administrators an audit view scoped to their signed tenant.
3. Provide hotel users only their own hotel custody history; do not expose
   laundry-wide finance, personnel, or tenant audit records to client accounts.
4. Add filters, pagination, actor/action/entity/time columns, clear empty/error
   states, and a retention/export policy.

## P1 — shared UI contract and honest coverage

1. Adopt the spacing/boundary/radius contract in `UI_PROTOCOL.md` in one
   canonical token source.
2. Migrate active apps in small slices; keep LoveLaundry product identity and
   BEYOND Software Creation attribution distinct.
3. Replace heuristic/hardcoded audit statuses with generated route inventories
   and test evidence. Classify active, parallel, archived, shared, and stale
   workspaces before changing them.
4. Add route-by-role coverage for public, staff, hotel, shop, and platform
   surfaces. Include loading/error/empty states, direct navigation, and
   dynamic-import recovery.
5. Validate responsive widths, themes, contrast, keyboard interaction, reduced
   motion, screen reader semantics, and print/export surfaces for each active
   route.

## P2 — broad polish and architecture cleanup

- Consolidate repeated app-private UI primitives onto the shared component
  package where compatible.
- Remove stale duplicate/archive copies only after deployment and release
  ownership is confirmed.
- Improve performance budgets and automated visual regression coverage.

## Dependencies and unresolved policy

- Hotel QR now uses a client-authenticated, hotel-entity-scoped API and Hotel
  portal UI. Keep it separate from staff `get_current_user`; deployed-account
  end-to-end verification remains outstanding.
- Audit view implementation depends on an agreed retention policy and
  role-scoped read policy.
- No hotel-side return/delivery-acceptance scan is currently defined. Keep that
  action out of the first QR slice unless product operations explicitly define
  it.
- The root Compose deployment selects the service-based edition. Edition v2
  changes remain separate until explicitly selected.

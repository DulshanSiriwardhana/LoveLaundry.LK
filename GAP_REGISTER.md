# Verified gap register

This register records evidence found during discovery. “Not verified” is kept
separate from “missing”; scanner heuristics and prior coverage assertions are
not treated as proof.

| ID | Priority | Gap | Evidence / impact | Required closure |
|---|---|---|---|---|
| G-001 | P0 | Hotel QR tracking is not available in the Hotel portal. | `hotel-app/src/pages/LinensPage.tsx` explicitly says client-scoped linen reads/history are unavailable. `bill-service/routers/client_portal.py` has no linen routes. | Add hotel-only, entity-scoped list/profile/history/scan contracts and portal UI; test real client-token behavior and cross-hotel denial. |
| G-002 | P0 | Real client tokens are rejected by the existing Hotel/Shop portal routes and cannot use linen scanning. | `client_portal.resolve_client_scope` (and its Hotel/Shop scope helpers) depends on bill-service `get_current_user`, which rejects `token_kind == "client"`. The client-account token intentionally has `client_scope` and no staff `laundry_id`. The scan policy also uses the staff dependency, and linen handlers call `resolve_laundry_id`. Existing direct-function tests do not exercise this dependency chain. | Keep staff auth unchanged. Add a verified client-session dependency and dedicated client-portal handlers. Derive laundry and entity scope from the live client account; filter every read/write by both. Test real bearer tokens at the route boundary. |
| G-003 | P0 | Audit coverage is incomplete across service-based mutations. | Static route-body inventory: user-service 51 write routes, quotation-service 12, and worker-service 6 have no direct audit call. Bill-service has 20 of 114 write routes with no direct audit call; many of those require manual review because some make event-like calls. Laundry-management has direct audit calls on most writes; its three unmatched POSTs are preview/calculation operations. | Trace every mutation and indirect helper; record actor, tenant/entity, action, target, time, outcome, and correlation; add negative tenant tests. |
| G-004 | P0 | Audit writes are not a guaranteed part of successful mutations. | Both service-based `log_audit` helpers catch storage failures, log a warning, and return `False`; callers generally ignore the result. The business write and audit insert are separate operations. | Use a durable outbox/transaction strategy or otherwise make audit failure observable and recoverable; test failure/retry behavior. |
| G-005 | P1 | Audit actor and tenant attribution is inconsistent. | bill-service `log_audit` accepts an optional `laundry_id`; some callers pass a raw actor ID and omit the tenant. Bulk entries with non-record entity IDs cannot always be resolved by the audit reader. Edition-v2 `AuditEventHandler` derives `actor_id` only from `payload.operator_id`. | Standardize a typed audit/event envelope; never trust client-supplied actor IDs; require tenant/entity scope and preserve actor identity through projection. |
| G-006 | P1 | Audit views do not provide one consistent cross-service view. | Service-based bill and laundry-management use separate audit collections/endpoints; the quotations UI reads bill-service audit rows. Edition-v2 has a separate platform-only projection. Hotel portal has no audit screen or hotel-scoped linen history. | Define role-scoped access and a consistent view; tenant admins see only their tenant, hotel users only their hotel custody history, and platform access remains separately authorized. |
| G-007 | P1 | Spacing, gaps, boundaries, and radii have tokens but no single enforced contract. | Existing token files define a 4px-based spacing scale. Radius scales differ: active app tokens include 4/6/8/10/12/14px plus pill; the production shared package has 4/6/10/14/18px plus pill. App CSS also contains direct values. | Publish a canonical token contract, migrate active surfaces, and add a fixed-contract lint/audit gate. |
| G-008 | P1 | Coverage artifacts overstate completion and undercount surfaces. | Current `COVERAGE.md` labels many routes/themes/widths as passed without current evidence. The scanner omits release copies and non-React UIs; route counting is heuristic; `gen-coverage.mjs` hardcodes some pass values. | Replace unsupported statuses with evidence or `PENDING`/`BLOCKED`; make route/theme/width results come from executed checks. |
| G-009 | P1 | Architecture documentation disagrees about the canonical implementation. | `ARCHITECTURE_AND_USER_HIERARCHY.md` identifies `system-manegment/`; old audit text calls `production/` canonical. Root `deploy/docker-compose.yml` points at the service-based `system-manegment/` edition; `production/README.md` describes a separate Edition v2. | Keep the distinction explicit in deployment and audit docs; do not migrate or mix schemas without an approved edition decision. |
| G-010 | P2 | UI/workspace inventory is larger than the current 20-app ledger. | Manifest scan found 33 frontend/package manifests including two Flutter apps, shared packages, two edition snapshots, and the stale duplicate. Not all are independently deployable products. | Classify every manifest as active, parallel, archived, shared package, or stale; enumerate actual routes and release owners before changing it. |
| G-011 | P2 | Full UX and non-functional coverage remains unverified. | No full route-by-role browser matrix, accessibility scan, print pass, or full responsive/theme matrix was run in this discovery phase. The earlier preview import error was caused by stopped preview servers, not confirmed source failure. | Run targeted app builds/tests first, then route/role, viewport, accessibility, performance, and print gates; report blocked items explicitly. |

## Hotel custody contract currently evidenced

The active bill-service distinguishes hotel and laundry duties server-side.
Hotel-side scan actions are outbound `linen_out`/`collect` and shared
missing/damaged exceptions. Laundry processing and delivery actions remain
laundry-side. Existing hotel tokens are entity-scoped and must not be converted
into staff tokens or granted a laundry-wide `laundry_id` claim to make scanning
work.

The existing policy does **not** define a hotel scan confirming returned
delivery. If that operation is added later, it needs an explicit state/action
contract, authorization rule, duplicate-scan behavior, and corresponding
handover evidence before implementation.

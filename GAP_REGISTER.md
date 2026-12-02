# Verified gap register

This register records evidence found during discovery. “Not verified” is kept
separate from “missing”; scanner heuristics and prior coverage assertions are
not treated as proof.

| ID | Priority | Gap | Evidence / impact | Required closure |
|---|---|---|---|---|
| G-001 | Resolved | Hotel QR tracking was unavailable in the Hotel portal. | Hotel portal now supports camera/manual tag lookup, hotel-scoped detail and event history, plus permitted custody/exception actions. Bill-service exposes client-scoped list/profile/history/scan routes. | Closed by the Hotel linen portal and route-boundary tests in `system-manegment/hotel-app` and `system-manegment/bill-service`. |
| G-002 | Resolved | Real client tokens were rejected by portal routes and could not use linen scanning; malformed client roles could otherwise inherit platform scan access. | A separate client-session dependency validates the client token, live account, entity scope, and client-type role allowlist. Client scope takes precedence over platform claims; unknown staff scan roles fail closed. Staff single, bulk, and Hotel scans compare the state read before applying a transition. Regression tests cover role escalation, unknown roles, scan conflicts, account status, and hotel isolation. | Keep staff auth separate; retain the role and race regression tests and live tenant/entity filters. |
| G-003 | P0 | Audit coverage is incomplete across service-based mutations. | Static route-body inventory: user-service 51 write routes, quotation-service 12, and worker-service 6 have no direct audit call. Bill-service has 20 of 114 write routes with no direct audit call; many of those require manual review because some make event-like calls. Laundry-management has direct audit calls on most writes; its three unmatched POSTs are preview/calculation operations. | Trace every mutation and indirect helper; record actor, tenant/entity, action, target, time, outcome, and correlation; add negative tenant tests. |
| G-004 | P0 | Audit writes are not a guaranteed part of successful mutations. | Both service-based `log_audit` helpers catch storage failures, log a warning, and return `False`; business writes and audit inserts are separate. Bill-service linen single, bulk, and Hotel scan paths now surface a failed audit insert as 503 with explicit no-retry guidance, but other mutation callers still need failure handling and no service has a durable atomic outbox guarantee. | Use a durable outbox/transaction strategy or otherwise make audit failure observable and recoverable; extend failure tests to every mutation path. |
| G-005 | P1 | Audit actor and tenant attribution is inconsistent. | bill-service `log_audit` accepts an optional `laundry_id`; some callers pass a raw actor ID and omit the tenant. Bulk entries with non-record entity IDs cannot always be resolved by the audit reader. Edition-v2 `AuditEventHandler` derives `actor_id` only from `payload.operator_id`. | Standardize a typed audit/event envelope; never trust client-supplied actor IDs; require tenant/entity scope and preserve actor identity through projection. |
| G-006 | P1 | Audit views do not provide one consistent cross-service view. | Service-based bill and laundry-management use separate audit collections/endpoints; the quotations UI reads bill-service audit rows. Edition-v2 has a separate platform-only projection. Hotel portal has no audit screen or hotel-scoped linen history. | Define role-scoped access and a consistent view; tenant admins see only their tenant, hotel users only their hotel custody history, and platform access remains separately authorized. |
| G-007 | P1 | Spacing, gaps, boundaries, and radii have no single enforced contract across active surfaces. | `UI_PROTOCOL.md` defines the 4px spacing scale and 4/8/12px radius contract. Hotel, Shop, and Quotations app radius tokens now align; direct CSS values and older editions still need a scoped audit. | Keep app tokens aligned with the published contract, migrate remaining active surfaces, and add a fixed-contract lint/audit gate. |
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

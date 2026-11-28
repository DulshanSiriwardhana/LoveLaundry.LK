/** Single source of truth for who may use the hotel scanner and which scan
 * actions they may submit.
 *
 * Side detection is deliberately conservative: only explicit hotel/shop client
 * claims (or their role prefixes) open the scanner. Laundry staff and unknown
 * sessions are denied, while platform admins can override either side.
 */
import type { SessionUser } from "./auth";

export type ScannerSide = "hotel" | "laundry" | "platform" | "unknown";

/** SHOTP is accepted as a typo-tolerant alias for SHOP client_type claims. */
const HOTEL_CLIENT_TYPES = new Set(["HOTEL", "SHOP", "SHOTP"]);
const PLATFORM_ROLES = new Set([
  "PLATFORM_ADMIN",
  "PLATFORM_ADMIN_ACCESS",
  "SUPER_ADMIN",
]);

/** All client-side (hotel/shop) scan actions. `linen_out` is the preferred
 * outbound action; `dispatch_from_client` stays available for older sessions. */
export const HOTEL_SCAN_ACTIONS = [
  "assign",
  "make_available",
  "collect",
  "linen_out",
  "dispatch_from_client",
  "receive_at_client",
  "return_to_circulation",
  "report_missing",
  "report_damaged",
  "flag_overdue",
  "investigate",
] as const;

export type HotelScanAction = (typeof HOTEL_SCAN_ACTIONS)[number];

export const EXCEPTION_ACTIONS = [
  "report_missing",
  "report_damaged",
  "flag_overdue",
  "investigate",
] as const;

/** Actions owned by the laundry workflow; never offered to hotel clients. */
export const LAUNDRY_SCAN_ACTIONS = [
  "register",
  "receive_at_laundry",
  "sort",
  "start_washing",
  "complete_washing",
  "start_drying",
  "iron_fold",
  "inspect",
  "mark_ready",
  "dispatch_from_laundry",
  "reject",
  "quarantine",
  "retire",
  "transfer",
  "mark_unknown",
] as const;

/** Platform admins can override the side lock and use either workflow. */
export const ALL_SCAN_ACTIONS: readonly string[] = [
  ...HOTEL_SCAN_ACTIONS,
  ...LAUNDRY_SCAN_ACTIONS,
];

export const DEFAULT_SCAN_ACTION: HotelScanAction = "linen_out";

export const ACTION_LABELS: Record<string, string> = {
  assign: "Assign to client",
  make_available: "Make available",
  collect: "Collect for laundry",
  linen_out: "Linen out / dispatch",
  dispatch_from_client: "Dispatch from client (legacy)",
  receive_at_client: "Receive at client",
  return_to_circulation: "Return to circulation",
  report_missing: "Report missing",
  report_damaged: "Report damaged",
  flag_overdue: "Flag overdue",
  investigate: "Investigate",
};

/** The backend state machine names the client dispatch stage
 * `dispatch_from_client`; `linen_out` is the UI-facing alias with the same
 * lifecycle semantics. */
export const WIRE_ACTION_ALIASES: Record<string, string> = {
  "linen-out": "linen_out",
  linenout: "linen_out",
};

export interface AccessDecision {
  side: ScannerSide;
  allowed: boolean;
  /** Empty when access is granted; otherwise the locked-screen explanation. */
  reason: string;
  actions: readonly string[];
}

function text(value: unknown): string {
  if (value == null) return "";
  return String(value).trim();
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(text).filter(Boolean) : [];
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : null;
}

function roleNames(session: Record<string, unknown>): string[] {
  const scope = asRecord(session.client_scope);
  return [
    text(session.role),
    text(session.role_id),
    ...stringList(session.role_ids),
    ...stringList(session.permissions),
    ...stringList(scope?.role),
    ...stringList(scope?.roles),
  ]
    .map((value) => value.toUpperCase())
    .filter(Boolean);
}

function clientTypeValues(session: Record<string, unknown>): string[] {
  const scope = asRecord(session.client_scope);
  return [
    text(session.client_type),
    text(session.clientType),
    text(scope?.client_type),
    text(scope?.clientType),
  ]
    .map((value) => value.toUpperCase())
    .filter(Boolean);
}

function hasLaundrySignal(session: Record<string, unknown>, roles: string[]): boolean {
  const laundryRoles = new Set([
    "ADMIN",
    "MANAGER",
    "STAFF",
    "SUPERVISOR",
    "OPERATOR",
    "WASHER",
    "IRONER",
    "DRIVER",
    "RIDER",
    "PACKER",
    "SORTER",
    "INSPECTOR",
    "COLLECTOR",
    "DELIVERY",
  ]);
  const laundryId = text(session.laundry_id);
  const scopeLaundryId = text(asRecord(session.client_scope)?.laundry_id);
  return (
    Boolean(laundryId || scopeLaundryId) ||
    roles.some(
      (role) =>
        role.startsWith("LAUNDRY") ||
        role.startsWith("WASH") ||
        role.startsWith("IRON") ||
        role.startsWith("DELIVERY") ||
        role.startsWith("COLLECTION") ||
        laundryRoles.has(role),
    )
  );
}

/** Resolve the side of the signed-in account from its session claims. */
export function detectSide(session: SessionUser | null | undefined): ScannerSide {
  const source = asRecord(session);
  if (!source) return "unknown";

  const roles = roleNames(source);
  const clientTypes = clientTypeValues(source);

  // Override first: an admin must never be trapped by a stale client claim.
  if (
    source.platform_admin === true ||
    roles.some((role) => PLATFORM_ROLES.has(role)) ||
    clientTypes.some((value) => PLATFORM_ROLES.has(value))
  ) {
    return "platform";
  }

  if (clientTypes.some((value) => HOTEL_CLIENT_TYPES.has(value))) {
    return "hotel";
  }
  if (roles.some((role) => role.startsWith("HOTEL_") || role.startsWith("SHOP_") || role.startsWith("SHOTP_"))) {
    return "hotel";
  }
  if (hasLaundrySignal(source, roles)) {
    return "laundry";
  }
  return "unknown";
}

export function isScannerAllowed(side: ScannerSide): boolean {
  return side === "hotel" || side === "platform";
}

export function lockReason(side: ScannerSide): string {
  if (side === "laundry") {
    return "Laundry staff accounts are locked out of the hotel scanner. Sign in with a hotel or shop client account.";
  }
  if (side === "unknown") {
    return "This session has no recognised hotel or shop client scope. Access is locked until a valid client account signs in.";
  }
  return "";
}

export function allowedScanActions(side: ScannerSide): readonly string[] {
  if (side === "hotel") return HOTEL_SCAN_ACTIONS;
  if (side === "platform") return ALL_SCAN_ACTIONS;
  return [];
}

export function isScanActionAllowed(side: ScannerSide, action: string): boolean {
  const normalised = text(action).toLowerCase();
  return Boolean(normalised) && allowedScanActions(side).includes(normalised);
}

export function filterAllowedActions(
  side: ScannerSide,
  actions: readonly string[],
): string[] {
  return actions.filter((action) => isScanActionAllowed(side, action));
}

export function accessDecisionFor(
  session: SessionUser | null | undefined,
): AccessDecision {
  const side = detectSide(session);
  const allowed = isScannerAllowed(side);
  return {
    side,
    allowed,
    reason: allowed ? "" : lockReason(side),
    actions: allowedScanActions(side),
  };
}

/** Human label for a lifecycle action, with a readable default for custom actions. */
export function labelForAction(action: string): string {
  return ACTION_LABELS[action] ?? text(action).replace(/_/g, " ");
}

/** Action name the backend state machine expects (linen_out is a UI alias). */
export function wireAction(action: string): string {
  const normalised = text(action).toLowerCase();
  return WIRE_ACTION_ALIASES[normalised] ?? normalised;
}

/** Reason a stale action must be rejected, or null when it is safe to submit. */
export function actionDenial(
  side: ScannerSide,
  action: string,
  sideReason = "",
): string | null {
  if (!isScannerAllowed(side)) return sideReason || "Access locked.";
  if (!isScanActionAllowed(side, action)) {
    return `Action "${labelForAction(action)}" is not available for this account.`;
  }
  return null;
}

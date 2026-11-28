import type { SessionUser } from "./auth";

/** Mirrors backend/app/core/scan_policy.py for client-side UX gating. */
export type Side = "hotel" | "laundry" | "platform" | "unknown";

export const EXPECTED_SIDE: Side = "hotel";

export const HOTEL_SCAN_ACTIONS = [
  "assign",
  "make_available",
  "collect",
  "dispatch_from_client",
  "linen_out",
  "receive_at_client",
  "return_to_circulation",
] as const;

export const LAUNDRY_SCAN_ACTIONS = [
  "receive_at_laundry",
  "sort",
  "start_washing",
  "complete_washing",
  "iron_fold",
  "inspect",
  "mark_ready",
  "dispatch_from_laundry",
] as const;

/** Exception scans are intentionally available on both sides of the cycle. */
export const SHARED_EXCEPTION_ACTIONS = [
  "report_missing",
  "report_damaged",
  "flag_overdue",
  "investigate",
] as const;

export const SCAN_ACTIONS: readonly string[] = [
  ...HOTEL_SCAN_ACTIONS,
  ...SHARED_EXCEPTION_ACTIONS,
];
export const EXCEPTION_ACTIONS: readonly string[] = SHARED_EXCEPTION_ACTIONS;

/** `linen_out` is the explicit hotel outbound action and is the default. */
export const DEFAULT_SCAN_ACTION = "linen_out";

const PLATFORM_ROLES = new Set(["PLATFORM_ADMIN", "SUPER_ADMIN"]);
const HOTEL_ROLES = new Set([
  "HOTEL_ADMIN",
  "HOTEL_MANAGER",
  "HOTEL_STAFF",
  "SHOP_ADMIN",
  "SHOP_MANAGER",
  "SHOP_STAFF",
]);
const LAUNDRY_ROLES = new Set([
  "ADMIN",
  "MANAGER",
  "STAFF",
  "LAUNDRY_ADMIN",
  "LAUNDRY_MANAGER",
  "LAUNDRY_STAFF",
]);

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function roleNames(session: SessionUser | null | undefined): Set<string> {
  const result = new Set<string>();
  const add = (value: unknown) => {
    if (typeof value === "string" && value.trim()) {
      result.add(value.trim().toUpperCase());
    } else if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === "string" && item.trim()) {
          result.add(item.trim().toUpperCase());
        } else if (item && typeof item === "object") {
          const named = item as Record<string, unknown>;
          add(named.role ?? named.role_id ?? named.name);
        }
      }
    }
  };
  add(session?.role_ids);
  add(session?.role);
  add(session?.roles);
  add(session?.role_names);
  return result;
}

function scopeOf(session: SessionUser | null | undefined): Record<string, unknown> | null {
  const scope = session?.client_scope;
  return scope && typeof scope === "object" ? (scope as Record<string, unknown>) : null;
}

function clientTypeOf(session: SessionUser | null | undefined, scope: Record<string, unknown> | null): string {
  return (text(session?.client_type) || text(scope?.client_type)).toUpperCase();
}

function hasPrefix(roles: Set<string>, prefixes: string[]): boolean {
  return [...roles].some((role) => prefixes.some((prefix) => role.startsWith(prefix)));
}

/**
 * Resolve the caller's side from token/public-user fields. Anything that
 * cannot be attributed to a platform, hotel/shop client or laundry session
 * fails closed to `unknown`.
 */
export function detectSide(session: SessionUser | null | undefined): Side {
  if (!session) return "unknown";

  const roles = roleNames(session);
  if (
    session.platform_admin === true ||
    [...roles].some((role) => PLATFORM_ROLES.has(role))
  ) {
    return "platform";
  }

  const scope = scopeOf(session);
  const clientType = clientTypeOf(session, scope);
  if (clientType === "HOTEL" || clientType === "SHOP" || clientType === "SHOTP") {
    return "hotel";
  }
  if (clientType === "LAUNDRY") return "laundry";
  // An explicit but unrecognised client type is never enough to grant access.
  if (clientType) return "unknown";

  if (hasPrefix(roles, ["HOTEL_", "SHOP_"]) || [...roles].some((role) => HOTEL_ROLES.has(role))) {
    return "hotel";
  }
  if (
    hasPrefix(roles, ["LAUNDRY_"]) ||
    [...roles].some((role) => LAUNDRY_ROLES.has(role))
  ) {
    return "laundry";
  }

  const scopeLaundryId = text(scope?.laundry_id);
  const clientContext =
    text(session.token_kind).toLowerCase() === "client" ||
    scope !== null ||
    Boolean(text(session.client_name)) ||
    Boolean(text(session.hotel_name)) ||
    Boolean(text(session.shop_name));

  const hotelOrShopId = Boolean(
    text(session.hotel_id) ||
      text(session.shop_id) ||
      text(scope?.hotel_id) ||
      text(scope?.shop_id),
  );

  if (clientContext) {
    return hotelOrShopId ? "hotel" : "unknown";
  }
  if (text(session.laundry_id) || scopeLaundryId) {
    return "laundry";
  }
  return "unknown";
}

export function allowedActions(side: Side): readonly string[] {
  switch (side) {
    case "platform":
      return [...HOTEL_SCAN_ACTIONS, ...LAUNDRY_SCAN_ACTIONS, ...SHARED_EXCEPTION_ACTIONS];
    case "hotel":
      return [...HOTEL_SCAN_ACTIONS, ...SHARED_EXCEPTION_ACTIONS];
    case "laundry":
      return [...LAUNDRY_SCAN_ACTIONS, ...SHARED_EXCEPTION_ACTIONS];
    default:
      return [];
  }
}

export function isActionAllowed(side: Side, action: string): boolean {
  return allowedActions(side).includes(action);
}

/** Return a usable action for the side, falling back to the side default. */
export function resolveAction(side: Side, action: string): string {
  if (isActionAllowed(side, action)) return action;
  return isActionAllowed(side, DEFAULT_SCAN_ACTION) ? DEFAULT_SCAN_ACTION : "";
}

const ACTION_ALIASES: Record<string, string> = {
  "linen-out": "linen_out",
  linenout: "linen_out",
};

/** Convert the UI action into the lifecycle name the backend expects. */
export function normaliseScanAction(action: string): string {
  const key = action.trim().toLowerCase().replace(/-/g, "_");
  return ACTION_ALIASES[key] ?? key;
}

export function actionLabel(action: string): string {
  if (action === "linen_out") return "Linen out / dispatch";
  if (action === "dispatch_from_client") return "Dispatch from client / linen out";
  return action.replace(/_/g, " ");
}

export function canUseApp(side: Side): boolean {
  return side === EXPECTED_SIDE || side === "platform";
}

export function lockReason(side: Side): string {
  if (side === "unknown") {
    return "Your session has no recognised hotel, laundry or platform role. Scanning is locked.";
  }
  if (side === "laundry") {
    return "This scanner is for hotel and shop clients only. Laundry staff accounts cannot use it.";
  }
  return `This scanner is for hotel-side accounts only. Your session is ${side}.`;
}

import type { SessionUser } from "./auth";

/** Mirrors backend/app/core/scan_policy.py for client-side UX gating. */
export type Side = "hotel" | "laundry" | "platform" | "unknown";

export const EXPECTED_SIDE: Side = "laundry";

export const LAUNDRY_SCAN_ACTIONS = [
  "receive_at_laundry",
  "sort",
  "start_washing",
  "complete_washing",
  "iron_fold",
  "inspect",
  "mark_ready",
  "dispatch_from_laundry",
  "reject",
  "quarantine",
  "retire",
] as const;

/** Exception scans are intentionally available on both sides of the cycle. */
export const SHARED_EXCEPTION_ACTIONS = [
  "report_missing",
  "report_damaged",
  "flag_overdue",
  "investigate",
] as const;

export const SCAN_ACTIONS: readonly string[] = [
  ...LAUNDRY_SCAN_ACTIONS,
  "report_damaged",
];
export const EXCEPTION_ACTIONS: readonly string[] = SHARED_EXCEPTION_ACTIONS;

export const DEFAULT_SCAN_ACTION = "receive_at_laundry";

const PLATFORM_ROLES = new Set(["PLATFORM_ADMIN", "SUPER_ADMIN"]);
const HOTEL_ROLES = new Set(["HOTEL_ADMIN", "HOTEL_MANAGER", "HOTEL_STAFF"]);
const SHOP_ROLES = new Set(["SHOP_ADMIN", "SHOP_MANAGER", "SHOP_STAFF"]);
const LAUNDRY_ROLES = new Set([
  "ADMIN",
  "MANAGER",
  "STAFF",
  "LAUNDRY_ADMIN",
  "LAUNDRY_MANAGER",
  "LAUNDRY_STAFF",
]);

type Bag = Record<string, unknown>;

function isBag(value: unknown): value is Bag {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function names(value: unknown): string[] {
  const add = (item: unknown, result: Set<string>): void => {
    if (typeof item === "string" && item.trim()) {
      result.add(item.trim().toUpperCase());
    } else if (Array.isArray(item)) {
      item.forEach((entry) => add(entry, result));
    } else if (isBag(item)) {
      add(item.role ?? item.role_id ?? item.name, result);
    }
  };
  const result = new Set<string>();
  add(value, result);
  return [...result];
}

function roleNames(session: SessionUser | null | undefined): string[] {
  return names([session?.role_ids, session?.role, session?.roles, session?.role_names]);
}

function scopeOf(session: SessionUser | null | undefined): Bag | null {
  return isBag(session?.client_scope) ? session.client_scope : null;
}

export function detectSide(session: SessionUser | null | undefined): Side {
  if (!session) return "unknown";
  const roles = roleNames(session);
  if (
    session.platform_admin === true ||
    roles.some((role) => PLATFORM_ROLES.has(role))
  ) {
    return "platform";
  }

  const scope = scopeOf(session);
  const scopeLaundryId = text(scope?.laundry_id);
  const clientType = (text(session.client_type) || text(scope?.client_type)).toUpperCase();
  if (clientType === "HOTEL" || clientType === "SHOP" || clientType === "SHOTP") {
    return "hotel";
  }
  if (clientType === "LAUNDRY") return "laundry";
  if (clientType) return "unknown";

  if (roles.some((role) => HOTEL_ROLES.has(role) || role.startsWith("HOTEL_"))) {
    return "hotel";
  }
  if (roles.some((role) => SHOP_ROLES.has(role) || role.startsWith("SHOP_"))) {
    return "hotel";
  }
  if (
    roles.some(
      (role) => LAUNDRY_ROLES.has(role) || role.startsWith("LAUNDRY_"),
    )
  ) {
    return "laundry";
  }
  if (text(session.token_kind).toLowerCase() === "client" || scope !== null) {
    return "unknown";
  }
  if (text(session.laundry_id) || scopeLaundryId) return "laundry";
  return "unknown";
}

export function allowedActions(side: Side): readonly string[] {
  if (side === "platform") {
    return [...LAUNDRY_SCAN_ACTIONS, ...SHARED_EXCEPTION_ACTIONS];
  }
  if (side === "laundry") {
    return [...LAUNDRY_SCAN_ACTIONS, ...SHARED_EXCEPTION_ACTIONS];
  }
  return [];
}

export function isActionAllowed(side: Side, action: string): boolean {
  return allowedActions(side).includes(action);
}

export function resolveAction(side: Side, action: string): string {
  if (isActionAllowed(side, action)) return action;
  return isActionAllowed(side, DEFAULT_SCAN_ACTION) ? DEFAULT_SCAN_ACTION : "";
}

export function canUseApp(side: Side): boolean {
  return side === "laundry" || side === "platform";
}

export function lockReason(side: Side): string {
  if (side === "unknown") {
    return "Your session has no recognised laundry or platform role. Scanning is locked.";
  }
  if (side === "hotel") {
    return "This scanner is for laundry staff only. Hotel and shop client accounts cannot use it.";
  }
  return "";
}

export function actionLabel(action: string): string {
  return action.replace(/_/g, " ");
}

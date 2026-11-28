"""Role/side authorization for linen scan actions.

The scanners expose different workflows to hotel/shop clients and laundry
staff. Client-side checks are useful UX, but this module is the authoritative
gate: every mutation endpoint resolves the action against the authenticated
principal before it reaches a lifecycle service.

The action vocabulary deliberately keeps exception scans available on both
sides: damage or missing items can be noticed during any custody handover.
"""

from __future__ import annotations

from fastapi import HTTPException, status

# Actions that only a hotel/shop client (or a platform support session) may
# record. ``linen_out`` is the explicit hotel outbound scan; it is an alias of
# ``dispatch_from_client`` in the lifecycle state machine.
HOTEL_SCAN_ACTIONS = frozenset(
    {
        "assign",
        "make_available",
        "collect",
        "dispatch_from_client",
        "linen_out",
        "receive_at_client",
        "return_to_circulation",
    }
)

# Actions that belong to laundry processing. Hotel clients must never be able
# to move an item through these stages, even by calling the API directly.
LAUNDRY_SCAN_ACTIONS = frozenset(
    {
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
    }
)

SHARED_EXCEPTION_ACTIONS = frozenset(
    {
        "report_missing",
        "report_damaged",
        "flag_overdue",
        "investigate",
    }
)

SCAN_ACTION_ALIASES = {
    "linen_out": "dispatch_from_client",
    "linen-out": "dispatch_from_client",
    "linenout": "dispatch_from_client",
}

_PLATFORM_ROLES = frozenset({"PLATFORM_ADMIN", "SUPER_ADMIN"})
_LAUNDRY_ROLES = frozenset(
    {
        "ADMIN",
        "MANAGER",
        "STAFF",
        "LAUNDRY_ADMIN",
        "LAUNDRY_MANAGER",
        "LAUNDRY_STAFF",
    }
)
_HOTEL_ROLES = frozenset({"HOTEL_ADMIN", "HOTEL_MANAGER", "HOTEL_STAFF"})
_SHOP_ROLES = frozenset({"SHOP_ADMIN", "SHOP_MANAGER", "SHOP_STAFF"})


def _values(value) -> set[str]:
    if isinstance(value, str):
        return {value.strip().upper()} if value.strip() else set()
    if isinstance(value, (list, tuple, set)):
        result: set[str] = set()
        for item in value:
            if isinstance(item, str) and item.strip():
                result.add(item.strip().upper())
            elif isinstance(item, dict):
                name = item.get("role") or item.get("role_id") or item.get("name")
                if isinstance(name, str) and name.strip():
                    result.add(name.strip().upper())
        return result
    return set()


def normalise_scan_action(action: str) -> str:
    """Return the lifecycle action name, resolving compatibility aliases."""

    key = str(action or "").strip().lower().replace("-", "_")
    return SCAN_ACTION_ALIASES.get(key, key)


def scan_side(principal: dict) -> str:
    """Return ``platform``, ``hotel``, ``shop``, ``laundry`` or ``unknown``."""

    roles = _values(principal.get("role_names")) | _values(
        principal.get("role_ids")
    ) | _values(principal.get("role")) | _values(principal.get("roles"))
    if roles & _PLATFORM_ROLES or bool(principal.get("platform_admin")):
        return "platform"

    client_type = str(principal.get("client_type") or "").strip().upper()
    scope = principal.get("client_scope")
    if not isinstance(scope, dict):
        scope = {}
    if not client_type:
        client_type = str(scope.get("client_type") or "").strip().upper()
    if not client_type and roles & (_HOTEL_ROLES | _SHOP_ROLES):
        client_type = "SHOP" if roles & _SHOP_ROLES else "HOTEL"
    if client_type in {"HOTEL", "SHOP"}:
        return client_type.lower()
    if roles & _HOTEL_ROLES:
        return "hotel"
    if roles & _SHOP_ROLES:
        return "shop"

    # A staff token with no explicit side is only a laundry principal when it
    # carries a confirmed laundry scope. Hotel/shop ids without a client token
    # are deliberately not treated as hotel access.
    if roles & _LAUNDRY_ROLES or principal.get("laundry_id") or scope.get("laundry_id"):
        return "laundry"
    return "unknown"


def allowed_scan_actions(principal: dict) -> frozenset[str]:
    side = scan_side(principal)
    if side == "platform":
        return (
            HOTEL_SCAN_ACTIONS
            | LAUNDRY_SCAN_ACTIONS
            | SHARED_EXCEPTION_ACTIONS
        )
    if side in {"hotel", "shop"}:
        return HOTEL_SCAN_ACTIONS | SHARED_EXCEPTION_ACTIONS
    if side == "laundry":
        return LAUNDRY_SCAN_ACTIONS | SHARED_EXCEPTION_ACTIONS
    return frozenset()


def assert_scan_action_allowed(principal: dict, action: str) -> str:
    """Validate an action and return its canonical lifecycle name.

    Raises 400 for an action outside the known vocabulary and 403 when the
    authenticated principal is on the wrong side of the linen cycle.
    """

    key = str(action or "").strip().lower().replace("-", "_")
    canonical = normalise_scan_action(action)
    known = (
        HOTEL_SCAN_ACTIONS
        | LAUNDRY_SCAN_ACTIONS
        | SHARED_EXCEPTION_ACTIONS
    )
    if canonical not in known:
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST, f"Unknown linen action: {action}"
        )
    if canonical not in allowed_scan_actions(principal):
        raise HTTPException(
            status.HTTP_403_FORBIDDEN,
            f"Role '{scan_side(principal)}' cannot perform scan action '{canonical}'",
        )
    # Keep the explicit action name in audit events. ``linen_out`` is a real
    # lifecycle action in its own right; compatibility spellings still resolve
    # to the legacy action name.
    return key if key == "linen_out" else canonical

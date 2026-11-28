from fastapi import HTTPException

from app.core.principal import normalize_principal
from app.core.scan_policy import (
    assert_scan_action_allowed,
    normalise_scan_action,
    scan_side,
)
from app.core.security import get_current_user
from app.linen.lifecycle import DISPATCHED_FROM_CLIENT, resolve_stage


def _principal(**overrides):
    document = {
        "auth_id": "user-1",
        "user_name": "user-1",
        "status": "active",
        "role_ids": ["ADMIN"],
        "laundry_id": "laundry-1",
        "organization_id": "laundry-1",
    }
    document.update(overrides)
    return normalize_principal(document)


def _hotel_principal():
    return _principal(
        auth_id="hotel-user",
        user_name="hotel-user",
        role_ids=["HOTEL_ADMIN"],
        organization_id="hotel-1",
        laundry_id="laundry-1",
        hotel_id="hotel-1",
        client_type="HOTEL",
        client_name="Hotel One",
        token_kind="client",
    )


def test_scan_side_detection():
    assert scan_side(_hotel_principal()) == "hotel"
    assert scan_side(_principal()) == "laundry"
    assert scan_side(_principal(role_ids=["PLATFORM_ADMIN"])) == "platform"
    assert scan_side(_principal(role_ids=[], laundry_id="")) == "unknown"


def test_linen_out_is_hotel_outbound_alias():
    assert normalise_scan_action("linen_out") == "dispatch_from_client"
    assert normalise_scan_action("LINEN-OUT") == "dispatch_from_client"
    assert resolve_stage("linen_out") == DISPATCHED_FROM_CLIENT
    assert assert_scan_action_allowed(_hotel_principal(), "linen_out") == "linen_out"


def test_cross_side_actions_are_rejected():
    try:
        assert_scan_action_allowed(_hotel_principal(), "start_washing")
    except HTTPException as exc:
        assert exc.status_code == 403
    else:
        raise AssertionError("hotel user was allowed to start a wash")

    try:
        assert_scan_action_allowed(_principal(), "linen_out")
    except HTTPException as exc:
        assert exc.status_code == 403
    else:
        raise AssertionError("laundry user was allowed to record a hotel outbound scan")


def test_shared_exceptions_and_platform_override():
    assert assert_scan_action_allowed(_hotel_principal(), "report_damaged")
    assert assert_scan_action_allowed(_principal(), "report_missing")
    admin = _principal(role_ids=["PLATFORM_ADMIN"])
    assert assert_scan_action_allowed(admin, "linen_out")
    assert assert_scan_action_allowed(admin, "start_washing")


def test_scan_transaction_endpoint_enforces_side(app, client):
    app.dependency_overrides[get_current_user] = lambda: _principal()
    try:
        response = client.post(
            "/scan/transactions",
            json={
                "scan_id": "scan-1",
                "identifier": "LINEN-1",
                "method": "qr",
                "action": "linen_out",
                "organization_id": "laundry-1",
            },
        )
        assert response.status_code == 403
    finally:
        app.dependency_overrides.clear()


def test_scan_transaction_endpoint_accepts_hotel_linen_out(app, client):
    app.dependency_overrides[get_current_user] = _hotel_principal
    try:
        response = client.post(
            "/scan/transactions",
            json={
                "scan_id": "scan-2",
                "identifier": "LINEN-2",
                "method": "qr",
                "action": "linen_out",
                "organization_id": "hotel-1",
            },
        )
        assert response.status_code == 200
        assert response.json()["scan_id"] == "scan-2"
    finally:
        app.dependency_overrides.clear()


def test_transition_catalogue_is_role_scoped(app, client):
    app.dependency_overrides[get_current_user] = _hotel_principal
    try:
        response = client.get("/linens/transitions")
        assert response.status_code == 200
        actions = {
            action
            for rule in response.json()["transition_rules"]
            for action in rule["to_statuses"]
        }
        assert "linen_out" in actions
        assert "start_washing" not in actions
    finally:
        app.dependency_overrides.clear()

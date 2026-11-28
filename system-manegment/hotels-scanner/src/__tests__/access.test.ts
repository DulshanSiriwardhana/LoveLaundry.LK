import { describe, expect, it } from "vitest";
import type { SessionUser } from "../auth";
import {
  DEFAULT_SCAN_ACTION,
  accessDecisionFor,
  actionDenial,
  allowedScanActions,
  detectSide,
  isScanActionAllowed,
  wireAction,
} from "../access";

const hotelSession: SessionUser = {
  user_name: "hotel-user",
  client_type: "HOTEL",
  hotel_id: "hotel-1",
  laundry_id: "provider-laundry",
  token_kind: "client",
} as SessionUser;

const shopSession: SessionUser = {
  user_name: "shop-user",
  role: "SHOP_MANAGER",
  shop_id: "shop-1",
} as SessionUser;

const laundrySession: SessionUser = {
  user_name: "laundry-staff",
  role: "STAFF",
  laundry_id: "laundry-1",
};

describe("authoritative hotel scanner access policy", () => {
  it("detects hotel, shop, laundry, platform and unknown sessions", () => {
    expect(detectSide(hotelSession)).toBe("hotel");
    expect(detectSide(shopSession)).toBe("hotel");
    expect(detectSide(laundrySession)).toBe("laundry");
    expect(detectSide({ ...laundrySession, role: "PLATFORM_ADMIN" })).toBe(
      "platform",
    );
    expect(detectSide({ user_name: "nobody" })).toBe("unknown");
  });

  it("defaults to linen_out and never offers laundry stages to clients", () => {
    const decision = accessDecisionFor(hotelSession);
    expect(decision.allowed).toBe(true);
    expect(DEFAULT_SCAN_ACTION).toBe("linen_out");
    expect(decision.actions).toContain("linen_out");
    expect(decision.actions).toContain("receive_at_client");
    expect(decision.actions).not.toContain("start_washing");
  });

  it("locks laundry staff and unknown sessions", () => {
    const laundry = accessDecisionFor(laundrySession);
    expect(laundry.allowed).toBe(false);
    expect(laundry.actions).toHaveLength(0);
    expect(laundry.reason).toContain("Laundry staff");

    const unknown = accessDecisionFor({ user_name: "nobody" });
    expect(unknown.allowed).toBe(false);
    expect(unknown.actions).toHaveLength(0);
  });

  it("lets platform admins use either side", () => {
    const platform = detectSide({ ...laundrySession, role: "PLATFORM_ADMIN" });
    expect(allowedScanActions(platform)).toContain("linen_out");
    expect(allowedScanActions(platform)).toContain("start_washing");
  });

  it("rejects cross-side actions and keeps linen_out explicit on the wire", () => {
    expect(isScanActionAllowed("hotel", "linen_out")).toBe(true);
    expect(isScanActionAllowed("hotel", "start_washing")).toBe(false);
    expect(actionDenial("hotel", "start_washing")).toContain("not available");
    expect(wireAction("linen_out")).toBe("linen_out");
    expect(wireAction("linen-out")).toBe("linen_out");
  });
});

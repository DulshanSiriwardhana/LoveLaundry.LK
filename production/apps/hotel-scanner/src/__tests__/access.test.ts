import { describe, expect, it } from "vitest";
import type { SessionUser } from "../auth";
import {
  DEFAULT_SCAN_ACTION,
  allowedActions,
  canUseApp,
  detectSide,
  isActionAllowed,
  normaliseScanAction,
} from "../access";

const hotelSession: SessionUser = {
  user_name: "hotel-user",
  client_type: "HOTEL",
  hotel_id: "hotel-1",
  laundry_id: "laundry-1",
  token_kind: "client",
};

const laundrySession: SessionUser = {
  user_name: "staff",
  role_ids: ["STAFF"],
  laundry_id: "laundry-1",
};

describe("hotel scanner access policy", () => {
  it("detects hotel clients, laundry staff and platform admins", () => {
    expect(detectSide(hotelSession)).toBe("hotel");
    expect(detectSide(laundrySession)).toBe("laundry");
    expect(detectSide({ ...laundrySession, role_ids: ["PLATFORM_ADMIN"] })).toBe(
      "platform",
    );
    expect(detectSide({ user_name: "nobody" })).toBe("unknown");
  });

  it("offers linen_out and only hotel-side actions", () => {
    const actions = allowedActions(detectSide(hotelSession));
    expect(DEFAULT_SCAN_ACTION).toBe("linen_out");
    expect(actions).toContain("linen_out");
    expect(actions).toContain("receive_at_client");
    expect(actions).not.toContain("start_washing");
    expect(canUseApp(detectSide(hotelSession))).toBe(true);
  });

  it("locks laundry staff out of hotel scanning", () => {
    const side = detectSide(laundrySession);
    expect(canUseApp(side)).toBe(false);
    expect(isActionAllowed(side, "linen_out")).toBe(false);
    expect(allowedActions(side)).not.toContain("linen_out");
  });

  it("keeps linen_out explicit on the wire", () => {
    expect(normaliseScanAction("linen_out")).toBe("linen_out");
    expect(normaliseScanAction("linen-out")).toBe("linen_out");
  });
});

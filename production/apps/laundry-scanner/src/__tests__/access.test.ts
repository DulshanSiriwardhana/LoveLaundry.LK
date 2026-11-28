import { describe, expect, it } from "vitest";
import type { SessionUser } from "../auth";
import {
  DEFAULT_SCAN_ACTION,
  allowedActions,
  canUseApp,
  detectSide,
  isActionAllowed,
} from "../access";

const laundrySession: SessionUser = {
  user_name: "staff",
  role_ids: ["STAFF"],
  laundry_id: "laundry-1",
};

const hotelSession: SessionUser = {
  user_name: "hotel-user",
  client_type: "HOTEL",
  hotel_id: "hotel-1",
  token_kind: "client",
};

describe("laundry scanner access policy", () => {
  it("detects laundry staff, hotel clients and platform admins", () => {
    expect(detectSide(laundrySession)).toBe("laundry");
    expect(detectSide(hotelSession)).toBe("hotel");
    expect(detectSide({ ...laundrySession, role_ids: ["PLATFORM_ADMIN"] })).toBe(
      "platform",
    );
    expect(detectSide({ user_name: "nobody" })).toBe("unknown");
  });

  it("offers only laundry-side actions", () => {
    const actions = allowedActions(detectSide(laundrySession));
    expect(DEFAULT_SCAN_ACTION).toBe("receive_at_laundry");
    expect(actions).toContain("start_washing");
    expect(actions).toContain("report_damaged");
    expect(actions).not.toContain("linen_out");
    expect(actions).not.toContain("dispatch_from_client");
  });

  it("locks hotel clients out of laundry scanning", () => {
    const side = detectSide(hotelSession);
    expect(canUseApp(side)).toBe(false);
    expect(allowedActions(side)).toHaveLength(0);
    expect(isActionAllowed(side, "start_washing")).toBe(false);
  });
});

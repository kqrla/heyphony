import { describe, expect, it } from "vitest";
import { setupDelivery } from "@/lib/heyphony-offerings";

describe("Heyphony setup delivery", () => {
  it("records Anveo purchasing setup as implemented without enabling automatic spending", () => {
    expect(setupDelivery.anveo.status).toBe("implemented");
    expect(setupDelivery.anveo.automaticPurchase).toBe(false);
  });

  it("records automatic forwarding configuration as implemented and provider-dependent", () => {
    expect(setupDelivery.forwarding.status).toBe("implemented");
    expect(setupDelivery.forwarding.providerDependent).toBe(true);
  });
});
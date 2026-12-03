import { describe, expect, it } from "vitest";

import { MAPS_DIRECTIONS_URL, WORKSHOP_EVENT } from "@/lib/workshop-config";

describe("AI Business Workshop event details", () => {
  it("keeps the registration fee at ₹799", () => {
    expect(WORKSHOP_EVENT.fee).toBe(799);
  });

  it("keeps the event on Monday, 21 December 2026 from 4 PM to 6 PM", () => {
    expect(WORKSHOP_EVENT.date).toBe("Monday, 21 December 2026");
    expect(WORKSHOP_EVENT.dateShort).toBe("21 December 2026");
    expect(WORKSHOP_EVENT.dateDay).toBe("Monday");
    expect(WORKSHOP_EVENT.time).toBe("4:00 PM – 6:00 PM");
  });

  it("includes the quiet coffee note in the shared event details", () => {
    expect(WORKSHOP_EVENT.coffeeNote).toBe("Coffee will be provided during the workshop.");
  });

  it("points directions to Okiro in Shankar Nagar, Raipur without an invented address", () => {
    expect(WORKSHOP_EVENT.venue).toBe("Okiro, Shankar Nagar, Raipur, Chhattisgarh, India");
    expect(MAPS_DIRECTIONS_URL).toContain("Okiro%2C%20Shankar%20Nagar%2C%20Raipur");
  });
});
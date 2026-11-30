import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { WHATSAPP_REGISTRATION_URL, WORKSHOP_EVENT } from "@/lib/workshop-config";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the approved WhatsApp destination on the home page registration flow", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
    expect(WORKSHOP_EVENT.contactNumber).toBe("+917471168310");
    expect(WHATSAPP_REGISTRATION_URL).toBe(
      "https://wa.me/917471168310?text=Hi%2C%20I%20want%20you%20to%20register%20for%20the%20upcoming%20AI%20workshop.",
    );
  });
});

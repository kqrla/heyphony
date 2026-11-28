import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/philosophy", "/features", "/branches", "/coverage", "/capabilities", "/capabilities/allowlist", "/capabilities/lookup", "/capabilities/forwarding", "/capabilities/callheavy", "/capabilities/cloudmobile", "/capabilities/concurrent", "/cloud", "/pick", "/get", "/compare"])(
    "matches a content page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      const expectedRouteId = path === "/capabilities" || path === "/features" ? `${path}/` : path;
      expect(matches.at(-1)?.routeId).toBe(expectedRouteId);
    },
  );

  it("does not expose the former Prixy suite as a content route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/suite").at(-1)?.routeId).toBe(rootRouteId);
  });
});

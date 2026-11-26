import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "./router";
import { startInstance } from "./start";

// Client entry for the Cloudflare Pages shell. The HTML document is served by
// the worker; the router resolves the current path and renders it here.
const container = document.getElementById("root");

if (container) {
  const render = () => createRoot(container).render(<RouterProvider router={getRouter()} />);

  // This hand-written entry replaces Start's generated one, so the start options
  // have to be published here. createServerFn reads this global to run its client
  // middleware — without it the Supabase bearer token is never attached and every
  // authenticated server function is sent as a guest.
  Promise.resolve(startInstance.getOptions())
    .then((options) => {
      window.__TSS_START_OPTIONS__ = options;
    })
    .catch((error) => {
      console.error("[start] could not read start options", error);
    })
    .finally(render);
}

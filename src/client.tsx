import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "./router";

// Client entry for the Cloudflare Pages shell. The HTML document is served by
// the worker; the router resolves the current path and renders it here.
const container = document.getElementById("root");

if (container) {
  createRoot(container).render(<RouterProvider router={getRouter()} />);
}

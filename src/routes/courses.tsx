import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/courses")({
  head: () => ({ meta: [{ title: "Past papers and notes — Grade Explorer" }] }),
  component: () => <Outlet />,
});

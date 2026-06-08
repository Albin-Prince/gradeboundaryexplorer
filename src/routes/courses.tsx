import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/courses")({
  head: () => ({ meta: [{ title: "Courses — Grade Explorer" }] }),
  component: () => <Outlet />,
});

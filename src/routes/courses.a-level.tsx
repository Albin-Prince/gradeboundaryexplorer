import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/courses/a-level")({
  component: ALevelLayout,
});

function ALevelLayout() {
  return <Outlet />;
}

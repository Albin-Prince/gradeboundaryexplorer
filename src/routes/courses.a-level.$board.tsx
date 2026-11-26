import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/courses/a-level/$board")({
  component: ALevelBoardLayout,
});

function ALevelBoardLayout() {
  return <Outlet />;
}

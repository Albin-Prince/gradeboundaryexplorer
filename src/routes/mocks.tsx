import { createFileRoute, redirect } from "@tanstack/react-router";

/** Legacy /mocks URL: keep old links working by sending them to the study-tools tracker. */
export const Route = createFileRoute("/mocks")({
  beforeLoad: () => {
    throw redirect({ to: "/study-tools/mock-tracker/", replace: true });
  },
  component: MocksRedirectPage,
});

function MocksRedirectPage() {
  return null;
}

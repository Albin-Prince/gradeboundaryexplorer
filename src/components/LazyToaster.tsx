import { Toaster } from "sonner";

/** Loaded only on routes that can show toasts (the admin screens). */
export default function LazyToaster() {
  return <Toaster richColors position="top-right" />;
}

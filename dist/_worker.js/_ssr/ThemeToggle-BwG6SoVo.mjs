import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
const KEY = "theme";
function getInitial() {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function ThemeToggle() {
  const [theme, setTheme] = reactExports.useState("light");
  reactExports.useEffect(() => {
    const t = getInitial();
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem(KEY, next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick: toggle,
      className: "inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--sidebar-border)] bg-[var(--sidebar-hover)] text-[var(--sidebar-fg)] transition hover:opacity-80",
      title: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      "aria-label": "Toggle theme",
      children: theme === "dark" ? "☀️" : "🌙"
    }
  );
}
export {
  ThemeToggle as T
};

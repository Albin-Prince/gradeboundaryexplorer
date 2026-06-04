export type PageFile = { name: string; type: string; dataUrl: string };
export type PageImage = { name: string; dataUrl: string };
export type CustomPage = {
  slug: string;
  title: string;
  text: string;
  images: PageImage[];
  files: PageFile[];
  createdAt: number;
};

const KEY = "custom_pages_v1";

export function loadPages(): CustomPage[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function savePages(pages: CustomPage[]) {
  localStorage.setItem(KEY, JSON.stringify(pages));
}

export function getPage(slug: string): CustomPage | undefined {
  return loadPages().find((p) => p.slug === slug);
}

export function upsertPage(page: CustomPage) {
  const pages = loadPages();
  const i = pages.findIndex((p) => p.slug === page.slug);
  if (i >= 0) pages[i] = page;
  else pages.unshift(page);
  savePages(pages);
}

export function deletePage(slug: string) {
  savePages(loadPages().filter((p) => p.slug !== slug));
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || `page-${Date.now()}`;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

const AUTH_KEY = "admin_auth_v1";
export const isAdmin = () =>
  typeof window !== "undefined" && sessionStorage.getItem(AUTH_KEY) === "1";
export const setAdmin = (v: boolean) =>
  v ? sessionStorage.setItem(AUTH_KEY, "1") : sessionStorage.removeItem(AUTH_KEY);

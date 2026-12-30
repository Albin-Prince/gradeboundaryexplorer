/**
 * The app stylesheet is inlined into the static HTML (and loaded asynchronously
 * on study-note pages). Vite's runtime preload helper would otherwise inject a
 * second <link rel="stylesheet"> for that same app stylesheet whenever a lazy
 * route chunk loads, adding a duplicate request and a flash of unstyled content.
 * Point only the inlined app stylesheet entries in the generated dynamic-import
 * dependency lists at the entry script instead (a harmless already-loaded
 * modulepreload). Lazy-only CSS such as the KaTeX stylesheet imported by
 * NoteReader stays in the list so Vite loads it with that chunk.
 */
import fs from "node:fs";
import path from "node:path";

const assetsDir = path.resolve("dist/assets");
if (!fs.existsSync(assetsDir)) {
  console.warn("[css-preload-fix] no dist/assets directory; skipping");
  process.exit(0);
}

// This runs before emit-static-html writes dist/index.html, so read the app
// stylesheet name from the TanStack Start manifest (it lists only the entry
// app stylesheet, not lazy-chunk CSS such as KaTeX).
const workerDir = path.resolve("dist/_worker.js");
const manifestName = fs.existsSync(workerDir)
  ? fs.readdirSync(workerDir).find((name) => /^_tanstack-start-manifest.*\.mjs$/.test(name))
  : undefined;
const manifestCode = manifestName
  ? fs.readFileSync(path.join(workerDir, manifestName), "utf8")
  : "";
const appCss = new Set(
  [...manifestCode.matchAll(/assets\/[A-Za-z0-9_.-]+\.css/g)].map((match) => match[0]),
);
if (appCss.size === 0) {
  for (const file of fs.readdirSync(assetsDir)) {
    if (/^index-[A-Za-z0-9_-]+\.css$/.test(file)) appCss.add(`assets/${file}`);
  }
}
if (appCss.size === 0) {
  console.warn("[css-preload-fix] no app stylesheet found; skipping");
  process.exit(0);
}

let changed = 0;
let cssRefs = 0;
let keptRefs = 0;
for (const file of fs.readdirSync(assetsDir).filter((name) => name.endsWith(".js"))) {
  const full = path.join(assetsDir, file);
  const code = fs.readFileSync(full, "utf8");
  if (!code.includes("__vite__mapDeps") || !code.includes(".css")) continue;
  const next = code.replace(/m\.f=\[([^\]]*)\]/g, (match, list) => {
    const jsFallback = (list.match(/"assets\/[^"]+\.js"/) ?? [])[0];
    if (!jsFallback) return match;
    const replaced = list.replace(/"assets\/[^"]+\.css"/g, (cssLiteral) => {
      const asset = cssLiteral.slice(1, -1);
      if (!appCss.has(asset)) {
        keptRefs += 1;
        return cssLiteral;
      }
      cssRefs += 1;
      return jsFallback;
    });
    return `m.f=[${replaced}]`;
  });
  if (next !== code) {
    fs.writeFileSync(full, next);
    changed += 1;
  }
}
console.log(
  `[css-preload-fix] replaced ${cssRefs} app CSS preload refs in ${changed} chunks (kept ${keptRefs} lazy CSS refs)`,
);

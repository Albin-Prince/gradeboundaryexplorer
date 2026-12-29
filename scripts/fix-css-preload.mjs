/**
 * The app stylesheet is inlined into the static HTML (and linked normally on
 * study-note pages). Vite's runtime preload helper would otherwise inject a
 * second <link rel="stylesheet"> whenever a lazy route chunk loads, adding a
 * render-blocking request and a flash of unstyled content. Point every CSS
 * entry in the generated dynamic-import dependency lists at the entry script
 * instead (a harmless already-loaded modulepreload).
 */
import fs from "node:fs";
import path from "node:path";

const assetsDir = path.resolve("dist/assets");
if (!fs.existsSync(assetsDir)) {
  console.warn("[css-preload-fix] no dist/assets directory; skipping");
  process.exit(0);
}

let changed = 0;
let cssRefs = 0;
for (const file of fs.readdirSync(assetsDir).filter((name) => name.endsWith(".js"))) {
  const full = path.join(assetsDir, file);
  const code = fs.readFileSync(full, "utf8");
  if (!code.includes("__vite__mapDeps") || !code.includes(".css")) continue;
  const next = code.replace(/m\.f=\[([^\]]*)\]/g, (match, list) => {
    const jsFallback = (list.match(/"assets\/[^"]+\.js"/) ?? [])[0];
    if (!jsFallback) return match;
    const replaced = list.replace(/"assets\/[^"]+\.css"/g, () => {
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
console.log(`[css-preload-fix] replaced ${cssRefs} CSS preload refs in ${changed} chunks`);

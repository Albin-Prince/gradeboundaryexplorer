/**
 * Syncs src/data/notes-course-map.json from Supabase (courses.notes_repo_path
 * and each course's notes section) so the static note build uses the same
 * admin-edited data as the live site. Run automatically at the start of
 * `npm run build`.
 *
 * When no Supabase env vars are available (for example an offline docs build),
 * the checked-in map is left as-is.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "src/data/notes-course-map.json");

function readEnvFile() {
  const values = {};
  try {
    const text = fs.readFileSync(path.join(ROOT, ".env"), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (!match) continue;
      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      values[match[1]] = value;
    }
  } catch {
    // No .env file.
  }
  return values;
}

const fileEnv = readEnvFile();
const env = (name) => process.env[name] || fileEnv[name] || "";

function safeRepoPath(value) {
  const s = String(value ?? "")
    .trim()
    .replace(/^\.\//, "")
    .replace(/^\/+/, "");
  if (!s || s.includes("..") || s.includes("\\") || /[?#\s]/.test(s)) return "";
  const parts = s.split("/");
  if (!parts.every((p) => /^[A-Za-z0-9][A-Za-z0-9._~-]*$/.test(p))) return "";
  return parts.join("/");
}

const supabaseUrl = (env("SUPABASE_URL") || env("VITE_SUPABASE_URL")).replace(/\/+$/, "");
const supabaseKey =
  env("SUPABASE_SERVICE_ROLE_KEY") ||
  env("SUPABASE_PUBLISHABLE_KEY") ||
  env("VITE_SUPABASE_PUBLISHABLE_KEY");

if (!supabaseUrl || !supabaseKey) {
  console.log(
    "[notes-map] Supabase env not configured; using checked-in src/data/notes-course-map.json",
  );
  process.exit(0);
}

const endpoint =
  `${supabaseUrl}/rest/v1/courses` +
  "?select=slug,title,notes_repo_path,sort_order,course_sections(slug,title,kind,sort_order)" +
  "&notes_repo_path=neq.&order=sort_order.asc";

const response = await fetch(endpoint, {
  headers: {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    Accept: "application/json",
  },
});
if (!response.ok) {
  const detail = (await response.text()).slice(0, 200);
  console.error(`[notes-map] Supabase query failed (${response.status}): ${detail}`);
  process.exit(1);
}

const rows = await response.json();
const entries = [];
for (const course of Array.isArray(rows) ? rows : []) {
  const repoPath = safeRepoPath(course?.notes_repo_path);
  const courseSlug = String(course?.slug ?? "");
  if (!repoPath || !/^[a-z0-9-]+$/.test(courseSlug)) continue;
  const sections = Array.isArray(course.course_sections) ? [...course.course_sections] : [];
  sections.sort((a, b) => (a?.sort_order ?? 0) - (b?.sort_order ?? 0));
  for (const section of sections) {
    const sectionSlug = String(section?.slug ?? "");
    if (section?.kind !== "notes" || !/^[a-z0-9-]+$/.test(sectionSlug)) continue;
    entries.push({
      courseSlug,
      sectionSlug,
      courseTitle: String(course?.title || courseSlug),
      sectionTitle: String(section?.title || sectionSlug),
      repoPath,
    });
  }
}
entries.sort((a, b) => a.courseSlug.localeCompare(b.courseSlug));

const next = `${JSON.stringify({ courses: entries }, null, 2)}\n`;
let previous = "";
try {
  previous = fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n");
} catch {
  // First run.
}
if (previous === next) {
  console.log(`[notes-map] up to date (${entries.length} notes course section(s))`);
} else {
  fs.writeFileSync(OUT, next);
  console.log(`[notes-map] synced ${entries.length} notes course section(s) from Supabase`);
}

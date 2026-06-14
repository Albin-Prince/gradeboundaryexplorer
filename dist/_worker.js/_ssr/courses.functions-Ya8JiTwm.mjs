import { c as createServerRpc } from "./createServerRpc-CJG4wGYs.mjs";
import { c as createServerFn } from "./server-CFVwFO8f.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBrLbDPb.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";
import { supabaseAdmin } from "./client.server-D5ro3rAQ.mjs";
import { f as fetchGDriveContent } from "./gdrive-client-4CWa5pev.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/googleapis__drive.mjs";
import "../_libs/google-auth-library.mjs";
import { o as objectType, s as stringType, n as numberType, e as enumType } from "../_libs/zod.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";




import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/googleapis-common.mjs";


import "../_libs/gaxios.mjs";
import "../_libs/extend.mjs";
import "../_libs/qs.mjs";
import "../_libs/side-channel.mjs";
import "../_libs/es-errors.mjs";
import "../_libs/object-inspect.mjs";

import "../_libs/side-channel-list.mjs";
import "../_libs/side-channel-map.mjs";
import "../_libs/get-intrinsic.mjs";
import "../_libs/es-object-atoms.mjs";
import "../_libs/math-intrinsics.mjs";
import "../_libs/gopd.mjs";
import "../_libs/es-define-property.mjs";
import "../_libs/has-symbols.mjs";
import "../_libs/get-proto.mjs";
import "../_libs/dunder-proto.mjs";
import "../_libs/call-bind-apply-helpers.mjs";
import "../_libs/function-bind.mjs";
import "../_libs/hasown.mjs";
import "../_libs/call-bound.mjs";
import "../_libs/side-channel-weakmap.mjs";
import "../_libs/url-template.mjs";




import "../_libs/gcp-metadata.mjs";

import "../_libs/json-bigint.mjs";
import "../_libs/bignumber.js.mjs";
import "../_libs/google-logging-utils.mjs";
import "../_libs/base64-js.mjs";
import "../_libs/ecdsa-sig-formatter.mjs";
import "../_libs/safe-buffer.mjs";
import "../_libs/gtoken.mjs";
import "../_libs/jws.mjs";
import "../_libs/jwa.mjs";
import "../_libs/buffer-equal-constant-time.mjs";
const ERR = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";
function resolveFileId(input) {
  const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : input.trim();
}
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "item";
}
async function assertAdmin(supabaseClient, userId) {
  const {
    data,
    error
  } = await supabaseClient.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error) throw new Error(ERR);
  if (!data) throw new Error("Unauthorized");
}
async function signButton(supabaseClient, b) {
  if (!b.storage_path) return b;
  const {
    data
  } = await supabaseClient.storage.from("page-assets").createSignedUrl(b.storage_path, 60 * 60);
  return {
    ...b,
    signed_url: data?.signedUrl
  };
}
const listCoursesPublic_createServerFn_handler = createServerRpc({
  id: "38762218c1fe641662300a018072bfec0896ac29c7a009ff20644dceb111b199",
  name: "listCoursesPublic",
  filename: "src/lib/courses.functions.ts"
}, (opts) => listCoursesPublic.__executeServer(opts));
const listCoursesPublic = createServerFn({
  method: "GET"
}).handler(listCoursesPublic_createServerFn_handler, async () => {
  const {
    data,
    error
  } = await supabase.from("courses").select("id, slug, title, exam_board, qualification, sort_order").order("sort_order", {
    ascending: true
  }).order("title", {
    ascending: true
  });
  if (error) throw new Error(ERR);
  return data || [];
});
const getCoursePublic_createServerFn_handler = createServerRpc({
  id: "5dc5da09ce242c18c56db3d407a66bb3c1abde401c58b23e7aa12be74cb1f09a",
  name: "getCoursePublic",
  filename: "src/lib/courses.functions.ts"
}, (opts) => getCoursePublic.__executeServer(opts));
const getCoursePublic = createServerFn({
  method: "POST"
}).validator(objectType({
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(getCoursePublic_createServerFn_handler, async ({
  data
}) => {
  const {
    data: c,
    error
  } = await supabase.from("courses").select("id, slug, title, exam_board, qualification, sections:course_sections(id, slug, title, kind, sort_order, classification)").eq("slug", data.slug).maybeSingle();
  if (error) throw new Error(ERR);
  if (!c) throw new Error(ERR_NOT_FOUND);
  c.sections = (c.sections || []).sort((a, b) => a.sort_order - b.sort_order);
  return c;
});
const getSectionPublic_createServerFn_handler = createServerRpc({
  id: "5822760b7be200a2fe9133d650d3ced845f0d9aa3cd7374b43aae3dba36b4745",
  name: "getSectionPublic",
  filename: "src/lib/courses.functions.ts"
}, (opts) => getSectionPublic.__executeServer(opts));
const getSectionPublic = createServerFn({
  method: "POST"
}).validator(objectType({
  courseSlug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/),
  sectionSlug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(getSectionPublic_createServerFn_handler, async ({
  data
}) => {
  const {
    data: course,
    error: ec
  } = await supabase.from("courses").select("id, slug, title, exam_board").eq("slug", data.courseSlug).maybeSingle();
  if (ec) throw new Error(ERR);
  if (!course) throw new Error(ERR_NOT_FOUND);
  const {
    data: section,
    error: es
  } = await supabase.from("course_sections").select("id, slug, title, kind").eq("course_id", course.id).eq("slug", data.sectionSlug).maybeSingle();
  if (es) throw new Error(ERR);
  if (!section) throw new Error(ERR_NOT_FOUND);
  if (section.kind === "papers") {
    const {
      data: groups
    } = await supabase.from("paper_groups").select("id, title, sort_order, subgroups:paper_subgroups(id, title, sort_order, rows:paper_rows(id, title, sort_order, buttons:paper_buttons(id, label, url, storage_path, sort_order)))").eq("section_id", section.id).order("sort_order", {
      ascending: true
    });
    const sorted = (groups || []).map((g) => ({
      ...g,
      subgroups: (g.subgroups || []).sort((a, b) => a.sort_order - b.sort_order).map((s) => ({
        ...s,
        rows: (s.rows || []).sort((a, b) => a.sort_order - b.sort_order).map((r) => ({
          ...r,
          buttons: (r.buttons || []).sort((a, b) => a.sort_order - b.sort_order)
        }))
      }))
    }));
    for (const g of sorted) for (const s of g.subgroups) for (const r of s.rows) r.buttons = await Promise.all(r.buttons.map((b) => signButton(supabase, b)));
    return {
      course,
      section,
      groups: sorted
    };
  } else {
    const {
      data: nodes
    } = await supabase.from("note_nodes").select("id, parent_id, title, content, sort_order, gdrive_file_id").eq("section_id", section.id).order("sort_order", {
      ascending: true
    });
    const enriched = await Promise.all((nodes || []).map(async (node) => {
      if (node.gdrive_file_id) {
        try {
          node.content = await fetchGDriveContent(node.gdrive_file_id);
        } catch (e) {
          console.error(`[getSectionPublic] GDrive fetch failed for node ${node.id}:`, e);
        }
      }
      return node;
    }));
    return {
      course,
      section,
      nodes: enriched
    };
  }
});
const upsertCourse_createServerFn_handler = createServerRpc({
  id: "0070ad9c0bb7c09cf177e7ba20703bd920735dbacb21838fcdc70d416ab2bb4b",
  name: "upsertCourse",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertCourse.__executeServer(opts));
const upsertCourse = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  title: stringType().min(1).max(200),
  exam_board: stringType().max(100).optional().default(""),
  qualification: enumType(["GCSE", "A-Level", "Other"]).optional().default("GCSE"),
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  sort_order: numberType().int().min(0).max(1e4).optional()
})).handler(upsertCourse_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const row = {
    title: data.title,
    exam_board: data.exam_board ?? "",
    qualification: data.qualification ?? "GCSE",
    slug: data.slug || slugify(data.title),
    created_by: context.userId,
    sort_order: data.sort_order ?? 0
  };
  if (data.id) row.id = data.id;
  const {
    data: saved,
    error
  } = await supabaseAdmin.from("courses").upsert(row).select().single();
  if (error) throw new Error(ERR);
  return saved;
});
const deleteCourse_createServerFn_handler = createServerRpc({
  id: "398a5874789098e47ced66f8e6b8370109c861aefb975c8725f6a6aa92e62ea2",
  name: "deleteCourse",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deleteCourse.__executeServer(opts));
const deleteCourse = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(deleteCourse_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("courses").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const upsertSection_createServerFn_handler = createServerRpc({
  id: "2305d4cb465c3749547f1d101d7ebc0c5c1596943b9a09ec84948aa2c95d1393",
  name: "upsertSection",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertSection.__executeServer(opts));
const upsertSection = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  course_id: stringType().uuid(),
  title: stringType().min(1).max(200),
  kind: enumType(["papers", "notes"]),
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  sort_order: numberType().int().min(0).max(1e4).optional(),
  classification: stringType().max(100).optional().default("")
})).handler(upsertSection_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const row = {
    course_id: data.course_id,
    title: data.title,
    kind: data.kind,
    slug: data.slug || slugify(data.title),
    sort_order: data.sort_order ?? 0,
    classification: data.classification ?? ""
  };
  if (data.id) row.id = data.id;
  const {
    data: saved,
    error
  } = await supabaseAdmin.from("course_sections").upsert(row).select().single();
  if (error) throw new Error(ERR);
  return saved;
});
const deleteSection_createServerFn_handler = createServerRpc({
  id: "ebbffab84e1e1bda3b48c244d7995414bfa24ca5b4742d02c871f55204b3d735",
  name: "deleteSection",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deleteSection.__executeServer(opts));
const deleteSection = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(deleteSection_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("course_sections").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const uuid = stringType().uuid();
const order = numberType().int().min(0).max(1e5).optional();
const titleStr = stringType().min(1).max(300);
async function adminUpsert(context, table, row) {
  await assertAdmin(context.supabase, context.userId);
  const {
    data: saved,
    error
  } = await supabaseAdmin.from(table).upsert(row).select().single();
  if (error) throw new Error(ERR);
  return saved;
}
const upsertPaperGroup_createServerFn_handler = createServerRpc({
  id: "f0d3dba1feb136de7d7f15c5481cdf9f88844b8b82c7fcf989f7cb4ca2710dd7",
  name: "upsertPaperGroup",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertPaperGroup.__executeServer(opts));
const upsertPaperGroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  section_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(upsertPaperGroup_createServerFn_handler, ({
  context,
  data
}) => adminUpsert(context, "paper_groups", data));
const deletePaperGroup_createServerFn_handler = createServerRpc({
  id: "b685abf6abef7ad304dbb69e343cdf73bbd0976a7f8c7444cec8418a54a7a3cc",
  name: "deletePaperGroup",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deletePaperGroup.__executeServer(opts));
const deletePaperGroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(deletePaperGroup_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("paper_groups").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const upsertPaperSubgroup_createServerFn_handler = createServerRpc({
  id: "9e4b8af731464492afe075fec73a5064b9b56e58c45b9bc868ee28f37f15d61c",
  name: "upsertPaperSubgroup",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertPaperSubgroup.__executeServer(opts));
const upsertPaperSubgroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  group_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(upsertPaperSubgroup_createServerFn_handler, ({
  context,
  data
}) => adminUpsert(context, "paper_subgroups", data));
const deletePaperSubgroup_createServerFn_handler = createServerRpc({
  id: "a7aae503ee371b1d1efaa99939f4e042853270d17e9ae04d4d4c62449cfa7de3",
  name: "deletePaperSubgroup",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deletePaperSubgroup.__executeServer(opts));
const deletePaperSubgroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(deletePaperSubgroup_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("paper_subgroups").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const upsertPaperRow_createServerFn_handler = createServerRpc({
  id: "9ba92437d9273de87802862cf37c2060eb9b67cad62643fb6e3c5dca7fe92dd0",
  name: "upsertPaperRow",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertPaperRow.__executeServer(opts));
const upsertPaperRow = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  subgroup_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(upsertPaperRow_createServerFn_handler, ({
  context,
  data
}) => adminUpsert(context, "paper_rows", data));
const deletePaperRow_createServerFn_handler = createServerRpc({
  id: "4d38b08949c64e014e98042acdcdd1002696894b89be8c4c68f534cb86b48b76",
  name: "deletePaperRow",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deletePaperRow.__executeServer(opts));
const deletePaperRow = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(deletePaperRow_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("paper_rows").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const upsertPaperButton_createServerFn_handler = createServerRpc({
  id: "13a1379cdb7eff6fd374b93f7f318803d7d6f468a1da00519a01383e8ee63d3f",
  name: "upsertPaperButton",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertPaperButton.__executeServer(opts));
const upsertPaperButton = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  row_id: uuid,
  label: stringType().min(1).max(100),
  url: stringType().url().max(2e3).nullable().optional(),
  storage_path: stringType().max(500).nullable().optional(),
  sort_order: order
})).handler(upsertPaperButton_createServerFn_handler, ({
  context,
  data
}) => adminUpsert(context, "paper_buttons", data));
const deletePaperButton_createServerFn_handler = createServerRpc({
  id: "687935a4d2ceced7610235c2ec48e5b6d75ef8318fea0e58b083e01996824181",
  name: "deletePaperButton",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deletePaperButton.__executeServer(opts));
const deletePaperButton = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(deletePaperButton_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("paper_buttons").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const upsertNoteNode_createServerFn_handler = createServerRpc({
  id: "560fed68d040805a8afff8e39a205ae45ef25fb2ee2e6bd5ac8cfa76f75b6464",
  name: "upsertNoteNode",
  filename: "src/lib/courses.functions.ts"
}, (opts) => upsertNoteNode.__executeServer(opts));
const upsertNoteNode = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  section_id: stringType().uuid(),
  parent_id: stringType().uuid().nullable().optional(),
  title: stringType().min(1).max(200),
  content: stringType().max(2e5).optional().default(""),
  sort_order: numberType().int().min(0).max(1e4).optional(),
  source_url: stringType().max(500).nullable().optional(),
  source_type: stringType().max(50).nullable().optional(),
  gdrive_file_id: stringType().max(500).nullable().optional()
})).handler(upsertNoteNode_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const row = {
    section_id: data.section_id,
    parent_id: data.parent_id ?? null,
    title: data.title,
    content: data.content ?? "",
    sort_order: data.sort_order ?? 0
  };
  if (data.id) row.id = data.id;
  if (data.source_url !== void 0) row.source_url = data.source_url;
  if (data.source_type !== void 0) row.source_type = data.source_type;
  if (data.gdrive_file_id !== void 0) {
    row.gdrive_file_id = data.gdrive_file_id ? resolveFileId(data.gdrive_file_id) : null;
  }
  const {
    data: saved,
    error
  } = await supabaseAdmin.from("note_nodes").upsert(row).select().single();
  if (error) {
    console.error("[upsertNoteNode] Supabase error:", JSON.stringify(error));
    throw new Error(`Database error: ${error.message} (code: ${error.code})`);
  }
  return saved;
});
const deleteNoteNode_createServerFn_handler = createServerRpc({
  id: "cfc3039b2425572c7d87465a571bc113fd957fc412f5ffb61d2f8a6170474733",
  name: "deleteNoteNode",
  filename: "src/lib/courses.functions.ts"
}, (opts) => deleteNoteNode.__executeServer(opts));
const deleteNoteNode = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(deleteNoteNode_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await supabaseAdmin.from("note_nodes").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return {
    ok: true
  };
});
const syncGoogleDoc_createServerFn_handler = createServerRpc({
  id: "221d5d959433573367f741b510f9248696ff8bb7cac1b8f801b775b706953810",
  name: "syncGoogleDoc",
  filename: "src/lib/courses.functions.ts"
}, (opts) => syncGoogleDoc.__executeServer(opts));
const syncGoogleDoc = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid(),
  source_url: stringType().url().startsWith("https://docs.google.com/document/")
})).handler(syncGoogleDoc_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const docId = extractGoogleDocId(data.source_url);
  if (!docId) throw new Error("Could not extract Google Doc ID from URL.");
  const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=html`;
  const response = await fetch(exportUrl, {
    redirect: "follow"
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch Google Doc: ${response.status} ${response.statusText}`);
  }
  const html = await response.text();
  const cleaned = cleanGoogleDocHtml(html);
  const {
    data: updated,
    error
  } = await supabaseAdmin.from("note_nodes").update({
    source_url: data.source_url,
    source_type: "google_doc",
    content: cleaned
  }).eq("id", data.id).select().single();
  if (error) throw new Error(ERR);
  return updated;
});
function extractGoogleDocId(url) {
  const match = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}
function cleanGoogleDocHtml(raw) {
  let html = raw;
  html = html.replace(/<head>.*?<\/head>/s, "");
  html = html.replace(/<script[^>]*>.*?<\/script>/gs, "");
  html = html.replace(/<style[^>]*>.*?<\/style>/gs, "");
  html = html.replace(/<!--\[if.*?\[endif\]-->/gs, "");
  html = html.replace(/\s*class="c\d+"/g, "");
  html = html.replace(/\s*id="id\.[^"]*"/g, "");
  html = html.replace(/\s*id="h\.[^"]*"/g, "");
  html = html.replace(/\s*style="\s*"/g, "");
  html = html.replace(/\s*class="\s*"/g, "");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
  if (bodyMatch) html = bodyMatch[1].trim();
  html = html.replace(/<hr[^>]*>/g, "");
  html = html.replace(/\n\s*\n/g, "\n");
  return html;
}
const getCourseAdmin_createServerFn_handler = createServerRpc({
  id: "4bc88f7c37ff70e956680603814de1f3be525c184250bbf0881600a7058a26c7",
  name: "getCourseAdmin",
  filename: "src/lib/courses.functions.ts"
}, (opts) => getCourseAdmin.__executeServer(opts));
const getCourseAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(getCourseAdmin_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    data: c,
    error
  } = await supabaseAdmin.from("courses").select("id, slug, title, exam_board, qualification, sort_order, sections:course_sections(id, slug, title, kind, sort_order, classification)").eq("id", data.id).maybeSingle();
  if (error || !c) throw new Error(ERR);
  c.sections = (c.sections || []).sort((a, b) => a.sort_order - b.sort_order);
  return c;
});
const getSectionAdmin_createServerFn_handler = createServerRpc({
  id: "9fb589bbf98f15fef27588c2bd931775aa7e1bf53f190ffd6f97724cf54eebd5",
  name: "getSectionAdmin",
  filename: "src/lib/courses.functions.ts"
}, (opts) => getSectionAdmin.__executeServer(opts));
const getSectionAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(getSectionAdmin_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    data: section,
    error
  } = await supabaseAdmin.from("course_sections").select("id, slug, title, kind, course_id").eq("id", data.id).maybeSingle();
  if (error || !section) throw new Error(ERR);
  if (section.kind === "papers") {
    const {
      data: groups
    } = await supabaseAdmin.from("paper_groups").select("id, title, sort_order, subgroups:paper_subgroups(id, title, sort_order, rows:paper_rows(id, title, sort_order, buttons:paper_buttons(id, label, url, storage_path, sort_order)))").eq("section_id", section.id).order("sort_order", {
      ascending: true
    });
    const sorted = (groups || []).map((g) => ({
      ...g,
      subgroups: (g.subgroups || []).sort((a, b) => a.sort_order - b.sort_order).map((s) => ({
        ...s,
        rows: (s.rows || []).sort((a, b) => a.sort_order - b.sort_order).map((r) => ({
          ...r,
          buttons: (r.buttons || []).sort((a, b) => a.sort_order - b.sort_order)
        }))
      }))
    }));
    for (const g of sorted) for (const s of g.subgroups) for (const r of s.rows) r.buttons = await Promise.all(r.buttons.map((b) => signButton(context.supabase, b)));
    return {
      section,
      groups: sorted
    };
  } else {
    const {
      data: nodes
    } = await supabaseAdmin.from("note_nodes").select("id, parent_id, title, content, sort_order, gdrive_file_id, source_url").eq("section_id", section.id).order("sort_order", {
      ascending: true
    });
    return {
      section,
      nodes: nodes || []
    };
  }
});
const signFilePath_createServerFn_handler = createServerRpc({
  id: "7548887570cdc2c4a5c07ce3a9f9d0a37a7945a46c18f48eab5a068e0bede529",
  name: "signFilePath",
  filename: "src/lib/courses.functions.ts"
}, (opts) => signFilePath.__executeServer(opts));
const signFilePath = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  path: stringType().min(1).max(500)
})).handler(signFilePath_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    data: signed
  } = await context.supabase.storage.from("page-assets").createSignedUrl(data.path, 60 * 60);
  return {
    url: signed?.signedUrl
  };
});
export {
  deleteCourse_createServerFn_handler,
  deleteNoteNode_createServerFn_handler,
  deletePaperButton_createServerFn_handler,
  deletePaperGroup_createServerFn_handler,
  deletePaperRow_createServerFn_handler,
  deletePaperSubgroup_createServerFn_handler,
  deleteSection_createServerFn_handler,
  getCourseAdmin_createServerFn_handler,
  getCoursePublic_createServerFn_handler,
  getSectionAdmin_createServerFn_handler,
  getSectionPublic_createServerFn_handler,
  listCoursesPublic_createServerFn_handler,
  signFilePath_createServerFn_handler,
  syncGoogleDoc_createServerFn_handler,
  upsertCourse_createServerFn_handler,
  upsertNoteNode_createServerFn_handler,
  upsertPaperButton_createServerFn_handler,
  upsertPaperGroup_createServerFn_handler,
  upsertPaperRow_createServerFn_handler,
  upsertPaperSubgroup_createServerFn_handler,
  upsertSection_createServerFn_handler
};

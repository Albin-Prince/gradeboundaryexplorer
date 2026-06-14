import { c as createServerRpc } from "./createServerRpc-CJG4wGYs.mjs";
import { c as createServerFn } from "./server-CFVwFO8f.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBrLbDPb.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { e as enumType, o as objectType, n as numberType, s as stringType, a as arrayType, b as booleanType } from "../_libs/zod.mjs";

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
const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";
const ERR_UNAUTHORIZED = "Unauthorized";
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "page";
}
async function assertAdmin(supabase2, userId) {
  const {
    data,
    error
  } = await supabase2.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error) {
    console.error("[pages] role check failed", error);
    throw new Error(ERR_GENERIC);
  }
  if (!data) throw new Error(ERR_UNAUTHORIZED);
}
async function attachUrls(supabase2, files) {
  if (!files || files.length === 0) return files || [];
  return Promise.all(files.map(async (f) => {
    const {
      data
    } = await supabase2.storage.from("page-assets").createSignedUrl(f.storage_path, 60 * 60);
    return {
      ...f,
      url: data?.signedUrl
    };
  }));
}
const isAdmin_createServerFn_handler = createServerRpc({
  id: "0b6de3899a6722d997f108373103c67018c778950603db3dff0b22884416978a",
  name: "isAdmin",
  filename: "src/lib/pages.functions.ts"
}, (opts) => isAdmin.__executeServer(opts));
const isAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(isAdmin_createServerFn_handler, async ({
  context
}) => {
  try {
    await assertAdmin(context.supabase, context.userId);
    return {
      isAdmin: true
    };
  } catch {
    return {
      isAdmin: false
    };
  }
});
const listPagesAdmin_createServerFn_handler = createServerRpc({
  id: "f59aa9eab4864278ecb3544c019675763b0fc7e3d367dc25499f39416bae0910",
  name: "listPagesAdmin",
  filename: "src/lib/pages.functions.ts"
}, (opts) => listPagesAdmin.__executeServer(opts));
const listPagesAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(listPagesAdmin_createServerFn_handler, async ({
  context
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    data,
    error
  } = await context.supabase.from("pages").select(`*, files:page_files(*)`).order("placement", {
    ascending: true
  }).order("footer_column", {
    ascending: true,
    nullsFirst: true
  }).order("sort_order", {
    ascending: true
  });
  if (error) {
    console.error("[pages] list failed", error);
    throw new Error(ERR_GENERIC);
  }
  const pages = data || [];
  for (const p of pages) {
    p.files = await attachUrls(context.supabase, p.files || []);
  }
  return pages;
});
const PlacementSchema = enumType(["sidebar", "footer"]);
const FooterColumnSchema = enumType(["Resources", "Dashboard", "Company", "Subjects"]).nullable().optional();
const upsertPage_createServerFn_handler = createServerRpc({
  id: "d22eafee403ef344986a9e0e31c562cf8fe75135d365c0f3569b680894d72842",
  name: "upsertPage",
  filename: "src/lib/pages.functions.ts"
}, (opts) => upsertPage.__executeServer(opts));
const upsertPage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  title: stringType().min(1).max(200),
  text: stringType().max(2e4).optional().default(""),
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  placement: PlacementSchema.optional(),
  footer_column: FooterColumnSchema,
  sort_order: numberType().int().min(0).max(1e4).optional()
})).handler(upsertPage_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const row = {
    title: data.title,
    text: data.text ?? "",
    slug: data.slug || slugify(data.title),
    created_by: context.userId,
    placement: data.placement ?? "footer",
    footer_column: data.placement === "footer" ? data.footer_column ?? "Resources" : null,
    sort_order: data.sort_order ?? 0
  };
  if (data.id) row.id = data.id;
  const {
    data: saved,
    error
  } = await context.supabase.from("pages").upsert(row).select().single();
  if (error) {
    console.error("[pages] upsert failed", error);
    throw new Error(ERR_GENERIC);
  }
  return saved;
});
const reorderPages_createServerFn_handler = createServerRpc({
  id: "c5090e03c35157830dbf4b67c75eab1b61c1146addca9903133d91e05fb3430d",
  name: "reorderPages",
  filename: "src/lib/pages.functions.ts"
}, (opts) => reorderPages.__executeServer(opts));
const reorderPages = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  items: arrayType(objectType({
    id: stringType().uuid(),
    placement: PlacementSchema,
    footer_column: stringType().max(50).nullable(),
    sort_order: numberType().int().min(0).max(1e4)
  })).max(500)
})).handler(reorderPages_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  for (const it of data.items) {
    const {
      error
    } = await context.supabase.from("pages").update({
      placement: it.placement,
      footer_column: it.placement === "footer" ? it.footer_column : null,
      sort_order: it.sort_order
    }).eq("id", it.id);
    if (error) {
      console.error("[pages] reorder failed", error);
      throw new Error(ERR_GENERIC);
    }
  }
  return {
    ok: true
  };
});
const deletePage_createServerFn_handler = createServerRpc({
  id: "37e9f52955488aecb3b31d15d5353ac51576cb55a5ea4b804be2f16203dea37a",
  name: "deletePage",
  filename: "src/lib/pages.functions.ts"
}, (opts) => deletePage.__executeServer(opts));
const deletePage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(deletePage_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await context.supabase.from("pages").delete().eq("id", data.id);
  if (error) {
    console.error("[pages] delete failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    success: true
  };
});
const registerPageFile_createServerFn_handler = createServerRpc({
  id: "9b3571acb7c9623fe10b6a5af8e7a2cce1b78a1da96f2a015ffc0986ce3627cc",
  name: "registerPageFile",
  filename: "src/lib/pages.functions.ts"
}, (opts) => registerPageFile.__executeServer(opts));
const registerPageFile = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  page_id: stringType().uuid(),
  name: stringType().min(1).max(255),
  mime: stringType().min(1).max(100),
  storage_path: stringType().min(1).max(500),
  is_image: booleanType()
})).handler(registerPageFile_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    data: row,
    error
  } = await context.supabase.from("page_files").insert(data).select().single();
  if (error) {
    console.error("[pages] register file failed", error);
    throw new Error(ERR_GENERIC);
  }
  return row;
});
const deletePageFile_createServerFn_handler = createServerRpc({
  id: "34f9fa72d0a0565565ddd9ed8ded62e37f2f939b547ffc7e9df573090a91b117",
  name: "deletePageFile",
  filename: "src/lib/pages.functions.ts"
}, (opts) => deletePageFile.__executeServer(opts));
const deletePageFile = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(deletePageFile_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    error
  } = await context.supabase.from("page_files").delete().eq("id", data.id);
  if (error) {
    console.error("[pages] delete file failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    success: true
  };
});
const listPagesPublic_createServerFn_handler = createServerRpc({
  id: "7a1c08c3655eaa9455b41f4b0d4ece192f79e40d312a29ad7c49da4d0cb5c5f8",
  name: "listPagesPublic",
  filename: "src/lib/pages.functions.ts"
}, (opts) => listPagesPublic.__executeServer(opts));
const listPagesPublic = createServerFn({
  method: "GET"
}).handler(listPagesPublic_createServerFn_handler, async () => {
  const {
    data,
    error
  } = await supabase.from("pages").select("id, slug, title, placement, footer_column, sort_order").order("sort_order", {
    ascending: true
  }).order("created_at", {
    ascending: false
  });
  if (error) {
    console.error("[pages] public list failed", error);
    throw new Error(ERR_GENERIC);
  }
  return data || [];
});
const getPagePublic_createServerFn_handler = createServerRpc({
  id: "5f8eacaf319e0a873ef759c0a0abb4d3496c0bbcd41265ad34a76b1945cac701",
  name: "getPagePublic",
  filename: "src/lib/pages.functions.ts"
}, (opts) => getPagePublic.__executeServer(opts));
const getPagePublic = createServerFn({
  method: "POST"
}).validator(objectType({
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(getPagePublic_createServerFn_handler, async ({
  data
}) => {
  const {
    data: page,
    error
  } = await supabase.from("pages").select(`id, slug, title, text, files:page_files(id, name, mime, storage_path, is_image)`).eq("slug", data.slug).maybeSingle();
  if (error) {
    console.error("[pages] public get failed", error);
    throw new Error(ERR_GENERIC);
  }
  if (!page) throw new Error(ERR_NOT_FOUND);
  page.files = await attachUrls(supabase, page.files || []);
  return page;
});
export {
  deletePageFile_createServerFn_handler,
  deletePage_createServerFn_handler,
  getPagePublic_createServerFn_handler,
  isAdmin_createServerFn_handler,
  listPagesAdmin_createServerFn_handler,
  listPagesPublic_createServerFn_handler,
  registerPageFile_createServerFn_handler,
  reorderPages_createServerFn_handler,
  upsertPage_createServerFn_handler
};

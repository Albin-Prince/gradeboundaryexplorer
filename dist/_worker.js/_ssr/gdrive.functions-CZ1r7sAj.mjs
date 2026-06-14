import process from "node:process";
import { c as createServerRpc } from "./createServerRpc-CT_jAgzC.mjs";
import { c as createServerFn } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";
import { g as getGDriveClient, a as getGDriveAccessToken } from "./gdrive-client-4CWa5pev.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/googleapis__drive.mjs";
import "../_libs/google-auth-library.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
async function assertAdmin(supabaseClient, userId) {
  const {
    data,
    error
  } = await supabaseClient.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error) throw new Error(ERR);
  if (!data) throw new Error("Unauthorized");
}
function resolveFileId(input) {
  const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : input.trim();
}
const fetchNoteContentFromServer_createServerFn_handler = createServerRpc({
  id: "b83dd4735af4aad81155fb0667a891f3d73286f4af5eb23806386fa48bd54dcf",
  name: "fetchNoteContentFromServer",
  filename: "src/lib/gdrive.functions.ts"
}, (opts) => fetchNoteContentFromServer.__executeServer(opts));
const fetchNoteContentFromServer = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  gdrive_file_id: stringType().min(1).max(500)
})).handler(fetchNoteContentFromServer_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const fileId = resolveFileId(data.gdrive_file_id);
  const client = getGDriveClient();
  const response = await client.files.get({
    fileId,
    alt: "media"
  }, {
    responseType: "text"
  });
  return {
    content: response.data || ""
  };
});
const updateNoteContentOnServer_createServerFn_handler = createServerRpc({
  id: "918b18affdd913f49ff18486a27fbc897aa36283cba6a3b2b9464bcffb6e42da",
  name: "updateNoteContentOnServer",
  filename: "src/lib/gdrive.functions.ts"
}, (opts) => updateNoteContentOnServer.__executeServer(opts));
const updateNoteContentOnServer = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  gdrive_file_id: stringType().min(1).max(500),
  content: stringType().max(2e6)
})).handler(updateNoteContentOnServer_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertAdmin(context.supabase, context.userId);
  const fileId = resolveFileId(data.gdrive_file_id);
  const token = await getGDriveAccessToken();
  const res = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "text/plain; charset=utf-8"
    },
    body: data.content
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`Drive upload failed (${res.status}): ${msg}`);
  }
  return {
    ok: true
  };
});
const triggerCloudflarePublish_createServerFn_handler = createServerRpc({
  id: "16b8a63c1f26ecabcad7bd5c57466607fd220a9326f14789fa18ba299fe6b72c",
  name: "triggerCloudflarePublish",
  filename: "src/lib/gdrive.functions.ts"
}, (opts) => triggerCloudflarePublish.__executeServer(opts));
const triggerCloudflarePublish = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(triggerCloudflarePublish_createServerFn_handler, async ({
  context
}) => {
  await assertAdmin(context.supabase, context.userId);
  const webhookUrl = process.env.CLOUDFLARE_DEPLOY_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("CLOUDFLARE_DEPLOY_WEBHOOK_URL is not configured.");
  }
  const res = await fetch(webhookUrl, {
    method: "POST"
  });
  if (!res.ok) {
    throw new Error(`Cloudflare deploy webhook returned ${res.status}: ${res.statusText}`);
  }
  return {
    ok: true
  };
});
export {
  fetchNoteContentFromServer_createServerFn_handler,
  triggerCloudflarePublish_createServerFn_handler,
  updateNoteContentOnServer_createServerFn_handler
};

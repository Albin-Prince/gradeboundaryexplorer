import { c as createServerRpc } from "./createServerRpc-CJG4wGYs.mjs";
import { c as createServerFn } from "./server-CFVwFO8f.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBrLbDPb.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType, r as recordType, n as numberType } from "../_libs/zod.mjs";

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
const listPinned_createServerFn_handler = createServerRpc({
  id: "c2bbc09bc3354308d3aea42b4724db75b8bcfc01415551c02a9141a4a5ecea01",
  name: "listPinned",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => listPinned.__executeServer(opts));
const listPinned = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(listPinned_createServerFn_handler, async ({
  context
}) => {
  const {
    supabase
  } = context;
  const {
    data,
    error
  } = await supabase.from("pinned_subjects").select("*").order("created_at", {
    ascending: true
  });
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return data || [];
});
const addPinned_createServerFn_handler = createServerRpc({
  id: "99df5f878776743f568b0ac7d06d86107c411bd20522a945ca76285552c51f54",
  name: "addPinned",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => addPinned.__executeServer(opts));
const addPinned = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  qual: stringType().min(1).max(50),
  board: stringType().min(1).max(50),
  subject: stringType().min(1).max(200),
  tier: stringType().min(1).max(50)
})).handler(addPinned_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    supabase,
    userId
  } = context;
  const {
    data: row,
    error
  } = await supabase.from("pinned_subjects").insert({
    ...data,
    user_id: userId
  }).select().single();
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return row;
});
const removePinned_createServerFn_handler = createServerRpc({
  id: "a180123ccadc5dc5cfc039de7cf29405da53c8d780ab24a70881e1c735487d48",
  name: "removePinned",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => removePinned.__executeServer(opts));
const removePinned = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(removePinned_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    supabase
  } = context;
  const {
    error
  } = await supabase.from("pinned_subjects").delete().eq("id", data.id);
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return {
    ok: true
  };
});
const listMocks_createServerFn_handler = createServerRpc({
  id: "1a6fee1f513c794dff14d5546320ee394efa6fe36108dc1f6353ab3546accbfe",
  name: "listMocks",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => listMocks.__executeServer(opts));
const listMocks = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(listMocks_createServerFn_handler, async ({
  context
}) => {
  const {
    supabase
  } = context;
  const {
    data,
    error
  } = await supabase.from("mock_scores").select("*").order("mock_date", {
    ascending: true
  });
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return data || [];
});
const addMock_createServerFn_handler = createServerRpc({
  id: "eeb5ee8a12fe1bdd9aa8e6128a7cad8bd2d48c58e8988a9319bf893ac042c81c",
  name: "addMock",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => addMock.__executeServer(opts));
const addMock = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  qual: stringType().min(1).max(50),
  board: stringType().min(1).max(50),
  subject: stringType().min(1).max(200),
  tier: stringType().min(1).max(50),
  mock_label: stringType().min(1).max(50),
  mock_color: stringType().regex(/^#[0-9a-fA-F]{6}$/),
  mock_date: stringType().regex(/^\d{4}-\d{2}-\d{2}$/),
  marks: recordType(stringType(), numberType().min(0).max(1e3)),
  max_marks: recordType(stringType(), numberType().min(1).max(1e3)),
  notes: stringType().max(500).optional()
})).handler(addMock_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    supabase,
    userId
  } = context;
  const {
    data: row,
    error
  } = await supabase.from("mock_scores").insert({
    ...data,
    user_id: userId
  }).select().single();
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return row;
});
const deleteMock_createServerFn_handler = createServerRpc({
  id: "d31ca9d5f5c82b6b9190e00bd83a399dad181f07817eab7aa8e020166a4a4133",
  name: "deleteMock",
  filename: "src/lib/mocks.functions.ts"
}, (opts) => deleteMock.__executeServer(opts));
const deleteMock = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(deleteMock_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    supabase
  } = context;
  const {
    error
  } = await supabase.from("mock_scores").delete().eq("id", data.id);
  if (error) {
    console.error("[mocks] op failed", error);
    throw new Error("Operation failed. Please try again.");
  }
  return {
    ok: true
  };
});
export {
  addMock_createServerFn_handler,
  addPinned_createServerFn_handler,
  deleteMock_createServerFn_handler,
  listMocks_createServerFn_handler,
  listPinned_createServerFn_handler,
  removePinned_createServerFn_handler
};

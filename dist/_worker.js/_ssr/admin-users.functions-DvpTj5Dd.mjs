import { c as createServerRpc } from "./createServerRpc-CJG4wGYs.mjs";
import { c as createServerFn } from "./server-CFVwFO8f.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBrLbDPb.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType, n as numberType } from "../_libs/zod.mjs";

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
const ERR_UNAUTHORIZED = "Unauthorized";
async function checkOwner(supabase, userId) {
  const {
    data,
    error
  } = await supabase.rpc("is_owner", {
    _user_id: userId
  });
  if (error) {
    console.error("[admin-users] is_owner check failed", error);
    return false;
  }
  return Boolean(data);
}
async function assertOwner(supabase, userId) {
  const ok = await checkOwner(supabase, userId);
  if (!ok) throw new Error(ERR_UNAUTHORIZED);
}
const isOwner_createServerFn_handler = createServerRpc({
  id: "ee80e9cccea306228603e93ccaed1b271e87884066063040fc503c0fb8bec754",
  name: "isOwner",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => isOwner.__executeServer(opts));
const isOwner = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(isOwner_createServerFn_handler, async ({
  context
}) => {
  const ok = await checkOwner(context.supabase, context.userId);
  return {
    isOwner: ok
  };
});
const listUsersWithRoles_createServerFn_handler = createServerRpc({
  id: "c8bce056c4058e2437e7cff8c66ed47a718b995c993780b7a569a122494bf466",
  name: "listUsersWithRoles",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => listUsersWithRoles.__executeServer(opts));
const listUsersWithRoles = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(listUsersWithRoles_createServerFn_handler, async ({
  context
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data: usersData,
    error: usersErr
  } = await supabaseAdmin.auth.admin.listUsers({
    page: 1,
    perPage: 200
  });
  if (usersErr) {
    console.error("[admin-users] listUsers failed", usersErr);
    throw new Error(ERR_GENERIC);
  }
  const {
    data: roles,
    error: rolesErr
  } = await supabaseAdmin.from("user_roles").select("user_id, role");
  if (rolesErr) {
    console.error("[admin-users] roles fetch failed", rolesErr);
    throw new Error(ERR_GENERIC);
  }
  const {
    data: owners,
    error: ownersErr
  } = await supabaseAdmin.from("app_owners").select("user_id");
  if (ownersErr) {
    console.error("[admin-users] owners fetch failed", ownersErr);
    throw new Error(ERR_GENERIC);
  }
  const {
    data: profiles,
    error: profilesErr
  } = await supabaseAdmin.from("profiles").select("id, suspended_until");
  if (profilesErr) {
    console.error("[admin-users] profiles fetch failed", profilesErr);
    throw new Error(ERR_GENERIC);
  }
  const suspensionMap = new Map((profiles || []).map((p) => [p.id, p.suspended_until]));
  const adminSet = new Set((roles || []).filter((r) => r.role === "admin").map((r) => r.user_id));
  const ownerSet = new Set((owners || []).map((o) => o.user_id));
  return usersData.users.map((u) => ({
    id: u.id,
    email: u.email || "",
    created_at: u.created_at,
    is_admin: adminSet.has(u.id),
    is_owner: ownerSet.has(u.id),
    suspended_until: suspensionMap.get(u.id) || null
  }));
});
const grantAdmin_createServerFn_handler = createServerRpc({
  id: "926f1955b5009cc18127ccc4680b2dba1cbdf251e3f45451c02f443a1b8fc4eb",
  name: "grantAdmin",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => grantAdmin.__executeServer(opts));
const grantAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(grantAdmin_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    error
  } = await supabaseAdmin.from("user_roles").insert({
    user_id: data.userId,
    role: "admin"
  });
  if (error && !String(error.message).includes("duplicate")) {
    console.error("[admin-users] grantAdmin failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    ok: true
  };
});
const suspendUser_createServerFn_handler = createServerRpc({
  id: "d4e7b2a01d72ac2584305d9eb478f1022a675a080fa0e8e0940aa98e956aed7e",
  name: "suspendUser",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => suspendUser.__executeServer(opts));
const suspendUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid(),
  durationHours: numberType().min(1).max(87600)
})).handler(suspendUser_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const suspendedUntil = new Date(Date.now() + data.durationHours * 36e5).toISOString();
  const {
    error
  } = await supabaseAdmin.from("profiles").update({
    suspended_until: suspendedUntil
  }).eq("id", data.userId);
  if (error) {
    console.error("[admin-users] suspendUser failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    ok: true,
    suspendedUntil
  };
});
const unsuspendUser_createServerFn_handler = createServerRpc({
  id: "30a76f3293eba43737e48935fa9c9a42d7b95b57d32225bf752c42adbddc7f79",
  name: "unsuspendUser",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => unsuspendUser.__executeServer(opts));
const unsuspendUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(unsuspendUser_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    error
  } = await supabaseAdmin.from("profiles").update({
    suspended_until: null
  }).eq("id", data.userId);
  if (error) {
    console.error("[admin-users] unsuspendUser failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    ok: true
  };
});
const deleteUser_createServerFn_handler = createServerRpc({
  id: "6825df580faeca88f7d9ef3e1218c16ef32fd7ee1ff3bd0b96717bcccd44ccfb",
  name: "deleteUser",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => deleteUser.__executeServer(opts));
const deleteUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(deleteUser_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    error
  } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
  if (error) {
    console.error("[admin-users] deleteUser failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    ok: true
  };
});
const checkSuspended_createServerFn_handler = createServerRpc({
  id: "d1e38daa57bd29e0ceac30bd688d76f532934ad9d949e285afda64247b1b5a8a",
  name: "checkSuspended",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => checkSuspended.__executeServer(opts));
const checkSuspended = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(checkSuspended_createServerFn_handler, async ({
  context
}) => {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data,
    error
  } = await supabaseAdmin.from("profiles").select("suspended_until").eq("id", context.userId).maybeSingle();
  if (error) {
    console.error("[admin-users] checkSuspended failed", error);
    return {
      suspended: false
    };
  }
  if (data?.suspended_until) {
    const until = new Date(data.suspended_until);
    if (until > /* @__PURE__ */ new Date()) {
      return {
        suspended: true,
        suspendedUntil: data.suspended_until
      };
    }
    await supabaseAdmin.from("profiles").update({
      suspended_until: null
    }).eq("id", context.userId);
  }
  return {
    suspended: false
  };
});
const autoGrantAdmin_createServerFn_handler = createServerRpc({
  id: "0cfd95c1c8f2a63822e1c7fe1f9efe1ab3f5bee7eebf2dbf874eaac368d98e2c",
  name: "autoGrantAdmin",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => autoGrantAdmin.__executeServer(opts));
const autoGrantAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(autoGrantAdmin_createServerFn_handler, async ({
  context
}) => {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data: userData,
    error: userErr
  } = await supabaseAdmin.auth.admin.getUserById(context.userId);
  if (userErr || !userData?.user?.email) {
    console.error("[admin-users] autoGrantAdmin user lookup failed", userErr);
    return {
      ok: false
    };
  }
  const email = userData.user.email;
  if (email !== "albinprinceashok@gmail.com") return {
    ok: false
  };
  const {
    error
  } = await supabaseAdmin.from("user_roles").insert({
    user_id: context.userId,
    role: "admin"
  });
  if (error && !String(error.message).includes("duplicate")) {
    console.error("[admin-users] autoGrantAdmin failed", error);
    return {
      ok: false
    };
  }
  return {
    ok: true
  };
});
const revokeAdmin_createServerFn_handler = createServerRpc({
  id: "7c7aebea926d11b77e9b30de610c6f7cfd186c824e84f26ff09bf36a015f7df4",
  name: "revokeAdmin",
  filename: "src/lib/admin-users.functions.ts"
}, (opts) => revokeAdmin.__executeServer(opts));
const revokeAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(revokeAdmin_createServerFn_handler, async ({
  context,
  data
}) => {
  await assertOwner(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data: ownerRow,
    error: ownerErr
  } = await supabaseAdmin.from("app_owners").select("user_id").eq("user_id", data.userId).maybeSingle();
  if (ownerErr) {
    console.error("[admin-users] owner check failed", ownerErr);
    throw new Error(ERR_GENERIC);
  }
  if (ownerRow) {
    throw new Error("Owner accounts cannot be demoted.");
  }
  const {
    error
  } = await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId).eq("role", "admin");
  if (error) {
    console.error("[admin-users] revokeAdmin failed", error);
    throw new Error(ERR_GENERIC);
  }
  return {
    ok: true
  };
});
export {
  autoGrantAdmin_createServerFn_handler,
  checkSuspended_createServerFn_handler,
  deleteUser_createServerFn_handler,
  grantAdmin_createServerFn_handler,
  isOwner_createServerFn_handler,
  listUsersWithRoles_createServerFn_handler,
  revokeAdmin_createServerFn_handler,
  suspendUser_createServerFn_handler,
  unsuspendUser_createServerFn_handler
};

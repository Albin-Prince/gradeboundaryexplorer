import { t as createSsrRpc } from "./router--_lUVR2x.mjs";
import { c as createServerFn } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";
import { o as objectType, s as stringType, n as numberType, e as enumType } from "../_libs/zod.mjs";
const listCoursesPublic = createServerFn({
  method: "GET"
}).handler(createSsrRpc("38762218c1fe641662300a018072bfec0896ac29c7a009ff20644dceb111b199"));
const getCoursePublic = createServerFn({
  method: "POST"
}).validator(objectType({
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(createSsrRpc("5dc5da09ce242c18c56db3d407a66bb3c1abde401c58b23e7aa12be74cb1f09a"));
const getSectionPublic = createServerFn({
  method: "POST"
}).validator(objectType({
  courseSlug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/),
  sectionSlug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(createSsrRpc("5822760b7be200a2fe9133d650d3ced845f0d9aa3cd7374b43aae3dba36b4745"));
const upsertCourse = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  title: stringType().min(1).max(200),
  exam_board: stringType().max(100).optional().default(""),
  qualification: enumType(["GCSE", "A-Level", "Other"]).optional().default("GCSE"),
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  sort_order: numberType().int().min(0).max(1e4).optional()
})).handler(createSsrRpc("0070ad9c0bb7c09cf177e7ba20703bd920735dbacb21838fcdc70d416ab2bb4b"));
const deleteCourse = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("398a5874789098e47ced66f8e6b8370109c861aefb975c8725f6a6aa92e62ea2"));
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
})).handler(createSsrRpc("2305d4cb465c3749547f1d101d7ebc0c5c1596943b9a09ec84948aa2c95d1393"));
const deleteSection = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("ebbffab84e1e1bda3b48c244d7995414bfa24ca5b4742d02c871f55204b3d735"));
const uuid = stringType().uuid();
const order = numberType().int().min(0).max(1e5).optional();
const titleStr = stringType().min(1).max(300);
const upsertPaperGroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  section_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(createSsrRpc("f0d3dba1feb136de7d7f15c5481cdf9f88844b8b82c7fcf989f7cb4ca2710dd7"));
const deletePaperGroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(createSsrRpc("b685abf6abef7ad304dbb69e343cdf73bbd0976a7f8c7444cec8418a54a7a3cc"));
const upsertPaperSubgroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  group_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(createSsrRpc("9e4b8af731464492afe075fec73a5064b9b56e58c45b9bc868ee28f37f15d61c"));
const deletePaperSubgroup = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(createSsrRpc("a7aae503ee371b1d1efaa99939f4e042853270d17e9ae04d4d4c62449cfa7de3"));
const upsertPaperRow = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  subgroup_id: uuid,
  title: titleStr,
  sort_order: order
})).handler(createSsrRpc("9ba92437d9273de87802862cf37c2060eb9b67cad62643fb6e3c5dca7fe92dd0"));
const deletePaperRow = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(createSsrRpc("4d38b08949c64e014e98042acdcdd1002696894b89be8c4c68f534cb86b48b76"));
const upsertPaperButton = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid.optional(),
  row_id: uuid,
  label: stringType().min(1).max(100),
  url: stringType().url().max(2e3).nullable().optional(),
  storage_path: stringType().max(500).nullable().optional(),
  sort_order: order
})).handler(createSsrRpc("13a1379cdb7eff6fd374b93f7f318803d7d6f468a1da00519a01383e8ee63d3f"));
const deletePaperButton = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(createSsrRpc("687935a4d2ceced7610235c2ec48e5b6d75ef8318fea0e58b083e01996824181"));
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
})).handler(createSsrRpc("560fed68d040805a8afff8e39a205ae45ef25fb2ee2e6bd5ac8cfa76f75b6464"));
const deleteNoteNode = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: uuid
})).handler(createSsrRpc("cfc3039b2425572c7d87465a571bc113fd957fc412f5ffb61d2f8a6170474733"));
const syncGoogleDoc = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid(),
  source_url: stringType().url().startsWith("https://docs.google.com/document/")
})).handler(createSsrRpc("221d5d959433573367f741b510f9248696ff8bb7cac1b8f801b775b706953810"));
const getCourseAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("4bc88f7c37ff70e956680603814de1f3be525c184250bbf0881600a7058a26c7"));
const getSectionAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("9fb589bbf98f15fef27588c2bd931775aa7e1bf53f190ffd6f97724cf54eebd5"));
createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  path: stringType().min(1).max(500)
})).handler(createSsrRpc("7548887570cdc2c4a5c07ce3a9f9d0a37a7945a46c18f48eab5a068e0bede529"));
export {
  upsertSection as a,
  deleteSection as b,
  getSectionAdmin as c,
  deleteCourse as d,
  upsertPaperGroup as e,
  deletePaperGroup as f,
  getCourseAdmin as g,
  upsertPaperSubgroup as h,
  deletePaperSubgroup as i,
  upsertPaperRow as j,
  deletePaperRow as k,
  listCoursesPublic as l,
  upsertPaperButton as m,
  deletePaperButton as n,
  upsertNoteNode as o,
  deleteNoteNode as p,
  getCoursePublic as q,
  getSectionPublic as r,
  syncGoogleDoc as s,
  upsertCourse as u
};

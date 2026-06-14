import { b as getRequest, S as StartServer } from "./server-CLXwMKL-.mjs";
import { H, d, e, f, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F, G } from "./server-CLXwMKL-.mjs";
import { y as defineHandlerCallback } from "../_libs/tanstack__router-core.mjs";
import { E as E2, T, x as x2, v as v2 } from "../_libs/tanstack__router-core.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as renderRouterToString } from "../_libs/tanstack__react-router.mjs";

import "../_libs/seroval.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";




import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
var defaultRenderHandler = defineHandlerCallback(({ router, responseHeaders }) => renderRouterToString({
  router,
  responseHeaders,
  children: /* @__PURE__ */ jsxRuntimeExports.jsx(StartServer, { router })
}));
var VIRTUAL_MODULES = {
  startManifest: "tanstack-start-manifest:v",
  serverFnResolver: "#tanstack-start-server-fn-resolver",
  pluginAdapters: "#tanstack-start-plugin-adapters"
};
export {
  H as HEADERS,
  StartServer,
  VIRTUAL_MODULES,
  E2 as attachRouterServerSsrUtils,
  d as clearResponseHeaders,
  e as clearSession,
  T as createRequestHandler,
  f as createStartHandler,
  defaultRenderHandler,
  h as defaultStreamHandler,
  defineHandlerCallback,
  i as deleteCookie,
  j as getCookie,
  k as getCookies,
  getRequest,
  l as getRequestHeader,
  m as getRequestHeaders,
  n as getRequestHost,
  o as getRequestIP,
  p as getRequestProtocol,
  q as getRequestUrl,
  r as getResponse,
  s as getResponseHeader,
  t as getResponseHeaders,
  u as getResponseStatus,
  v as getSession,
  w as getValidatedQuery,
  x as removeResponseHeader,
  y as requestHandler,
  z as sealSession,
  A as setCookie,
  B as setResponseHeader,
  C as setResponseHeaders,
  D as setResponseStatus,
  x2 as transformPipeableStreamWithRouter,
  v2 as transformReadableStreamWithRouter,
  E as unsealSession,
  F as updateSession,
  G as useSession
};

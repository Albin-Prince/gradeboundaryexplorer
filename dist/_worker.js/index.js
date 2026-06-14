globalThis.__nitro_main__ = import.meta.url;
import "./_libs/unenv.mjs";
import { d as defineLazyEventHandler, H as HTTPError, a as H3Core } from "./_libs/h3.mjs";
import { a as FastResponse } from "./_libs/srvx.mjs";



import "./_libs/react.mjs";


import "./_libs/rou3.mjs";




function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs"))
};
globalThis.__nitro_vite_envs__ = services;
const headers = ((m) => function headersRouteRule(event) {
  for (const [key, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key, value);
  }
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "assets") {
        r.unshift({ data: $0, params: { "_": s.slice(2).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_JShPQo = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_JShPQo };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
      };
    }
  }
  const headers2 = new Headers(unhandled ? {} : error.headers);
  headers2.set("content-type", "application/json; charset=utf-8");
  const jsonBody = unhandled ? {
    status,
    unhandled: true
  } : typeof error.toJSON === "function" ? error.toJSON() : {
    status,
    statusText,
    message: error.message
  };
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...jsonBody
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({ error, context: errorCtx });
      }
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return errorHandler(error, event);
    }
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~getMiddleware"] = (event, route) => {
    const pathname = event.url.pathname;
    const method = event.req.method;
    const middleware = [];
    const routeRules = getRouteRules(method, pathname);
    event.context.routeRules = routeRules?.routeRules;
    if (routeRules?.routeRuleMiddleware.length) {
      middleware.push(...routeRules.routeRuleMiddleware);
    }
    if (route?.data?.middleware?.length) {
      middleware.push(...route.data.middleware);
    }
    return middleware;
  };
  return h3App;
}
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
const assets = {
  "/nitro.json": {
    "type": "application/json",
    "etag": '"16d-Em/0OVcWXoi6Yngsj0pYCe/Mkvg"',
    "mtime": "2026-06-14T16:06:50.507Z",
    "size": 365,
    "path": "../nitro.json"
  },
  "/assets/ThemeToggle-TQPRKrzf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"382-AkcvQDDQO32jdDPflRIL5FUNwkQ"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 898,
    "path": "../assets/ThemeToggle-TQPRKrzf.js"
  },
  "/assets/admin.courses-DmeyzvQm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"762ed-uTIDDBNiocKYV4PVyTTg7Qf4CjU"',
    "mtime": "2026-06-14T16:06:46.145Z",
    "size": 484077,
    "path": "../assets/admin.courses-DmeyzvQm.js"
  },
  "/assets/admin.index-DkpMykck.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4511-SsJxY6XJN72J4PgL9EoIKRgYgsY"',
    "mtime": "2026-06-14T16:06:46.143Z",
    "size": 17681,
    "path": "../assets/admin.index-DkpMykck.js"
  },
  "/assets/LineChart-DgwBWq8m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2b7b-9chAGMZM9QLAc2YZf5dTEyM8dWE"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 11131,
    "path": "../assets/LineChart-DgwBWq8m.js"
  },
  "/assets/chevron-down-BOHJ8oZt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"81-oIP5ywMHx5uuABLND9yBw7q2wLY"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 129,
    "path": "../assets/chevron-down-BOHJ8oZt.js"
  },
  "/assets/auth-Cmh561iD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"169c-ZBGlKZi58muSgeG7CBTjcqrOu2g"',
    "mtime": "2026-06-14T16:06:46.143Z",
    "size": 5788,
    "path": "../assets/auth-Cmh561iD.js"
  },
  "/assets/courses-CIQkYepF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5f-dgWaWt1J/dMXJUOnKNuotIqvTfA"',
    "mtime": "2026-06-14T16:06:46.143Z",
    "size": 95,
    "path": "../assets/courses-CIQkYepF.js"
  },
  "/assets/courses._slug._section-DTt3iGLb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1517-1/prBHoaKQyNOAVt9I2ylNfyhJ8"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 5399,
    "path": "../assets/courses._slug._section-DTt3iGLb.js"
  },
  "/assets/courses.functions-B3LmNfvW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a18-rFEKF0CG3cNe5Y9uMOR/gh8FGW0"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 2584,
    "path": "../assets/courses.functions-B3LmNfvW.js"
  },
  "/assets/courses._slug.index-DUpvotw7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"bb2-AHw3WuXfuiXDcldMdqgMwMc8oaE"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 2994,
    "path": "../assets/courses._slug.index-DUpvotw7.js"
  },
  "/assets/courses.index-CARrBI5y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"7e9-MYEHAPa/WmAZiglfy27IY4bbXcU"',
    "mtime": "2026-06-14T16:06:46.145Z",
    "size": 2025,
    "path": "../assets/courses.index-CARrBI5y.js"
  },
  "/assets/courses._slug-Dy7v9kCM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5f-dgWaWt1J/dMXJUOnKNuotIqvTfA"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 95,
    "path": "../assets/courses._slug-Dy7v9kCM.js"
  },
  "/assets/generateCategoricalChart-CLlpM27c.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5bc43-aHqt0tYRQYfYruya+MYTZDWQDOA"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 375875,
    "path": "../assets/generateCategoricalChart-CLlpM27c.js"
  },
  "/assets/explorer-uzCu5awP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"17e4-sN7qtG9ZWgNaV+ygd57KZ8gCXsI"',
    "mtime": "2026-06-14T16:06:46.144Z",
    "size": 6116,
    "path": "../assets/explorer-uzCu5awP.js"
  },
  "/assets/index-C7yKKq-w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"182c-2nd84valRxfTgtoo+uWpOfRRwJs"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 6188,
    "path": "../assets/index-C7yKKq-w.js"
  },
  "/assets/p._slug-BaLepMTf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"22a6-sL0NVaQPOnR3kloQJXlBTCCwK9E"',
    "mtime": "2026-06-14T16:06:46.144Z",
    "size": 8870,
    "path": "../assets/p._slug-BaLepMTf.js"
  },
  "/assets/notebook-pen-iTn4iBwW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1dd-OCKloRpmBa767pq60ywdrRuUokA"',
    "mtime": "2026-06-14T16:06:46.147Z",
    "size": 477,
    "path": "../assets/notebook-pen-iTn4iBwW.js"
  },
  "/assets/mocks--a8L9Sxu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2c59-0uyqGhuX5E8cBnioGrqfb5XPTx4"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 11353,
    "path": "../assets/mocks--a8L9Sxu.js"
  },
  "/assets/index-BFT6tZI9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"bb3-mXIxMNVElO/fJJrjPZNheznQEg4"',
    "mtime": "2026-06-14T16:06:46.148Z",
    "size": 2995,
    "path": "../assets/index-BFT6tZI9.js"
  },
  "/assets/profile-BBaqUrCb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e31-x0519hUwNs08i7d1okGac3igwQY"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 3633,
    "path": "../assets/profile-BBaqUrCb.js"
  },
  "/assets/route-KRshNhh_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5f-dgWaWt1J/dMXJUOnKNuotIqvTfA"',
    "mtime": "2026-06-14T16:06:46.145Z",
    "size": 95,
    "path": "../assets/route-KRshNhh_.js"
  },
  "/assets/predictor-CODmz6fI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1244-4dyEE1g6/I5tFQTzdP/izMyQi0c"',
    "mtime": "2026-06-14T16:06:46.142Z",
    "size": 4676,
    "path": "../assets/predictor-CODmz6fI.js"
  },
  "/assets/grade-utils-ayQzOOT-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2285f-LPCuOkfeP6pLnBvWsA067mmxBeM"',
    "mtime": "2026-06-14T16:06:46.146Z",
    "size": 141407,
    "path": "../assets/grade-utils-ayQzOOT-.js"
  },
  "/assets/index-D3sgd9eT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"994c6-r8RgrQGFKD8oppcAQ86k3xCq9KM"',
    "mtime": "2026-06-14T16:06:46.148Z",
    "size": 627910,
    "path": "../assets/index-D3sgd9eT.js"
  },
  "/assets/styles-Cect6_x1.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"14b30-R/pt5znQS1RZ82m19Nns5HJ09Oo"',
    "mtime": "2026-06-14T16:06:46.126Z",
    "size": 84784,
    "path": "../assets/styles-Cect6_x1.css"
  }
};
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function augmentReq(cfReq, ctx) {
  const req = cfReq;
  req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare = {
    ...req.runtime.cloudflare,
    ...ctx
  };
  req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
const nitroApp = useNitroApp();
const cloudflarePages = {
  async fetch(cfReq, env, context) {
    augmentReq(cfReq, {
      env,
      context
    });
    const url = new URL(cfReq.url);
    if (env.ASSETS && isPublicAssetURL(url.pathname)) {
      return env.ASSETS.fetch(cfReq);
    }
    return nitroApp.fetch(cfReq);
  },
  scheduled(event, env, context) {
  }
};
export {
  cloudflarePages as default
};

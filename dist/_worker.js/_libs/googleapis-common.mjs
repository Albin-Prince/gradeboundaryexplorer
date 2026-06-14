import nodeHTTP2 from "node:http2";
import zlib from "node:zlib";
import require$$2 from "node:url";
import { r as requireSrc$2 } from "./google-auth-library.mjs";
import { r as requireSrc$1 } from "./gaxios.mjs";
import process from "node:process";
import { r as requireLib } from "./qs.mjs";
import Stream from "node:stream";
import { r as requireUrlTemplate } from "./url-template.mjs";
import { r as requireExtend } from "./extend.mjs";
import { Buffer } from "node:buffer";
import require$$2$1 from "node:util";
import require$$0 from "node:crypto";
import require$$1 from "node:fs";
var src = {};
var apiIndex = {};
var hasRequiredApiIndex;
function requireApiIndex() {
  if (hasRequiredApiIndex) return apiIndex;
  hasRequiredApiIndex = 1;
  Object.defineProperty(apiIndex, "__esModule", { value: true });
  apiIndex.getAPI = getAPI;
  function getAPI(api, options, versions, context) {
    let version2;
    if (typeof options === "string") {
      version2 = options;
      options = {};
    } else if (typeof options === "object") {
      version2 = options.version;
      delete options.version;
    } else {
      throw new Error("Argument error: Accepts only string or object");
    }
    try {
      const ctr = versions[version2];
      const ep = new ctr(options, context);
      return Object.freeze(ep);
    } catch (e) {
      throw new Error(`Unable to load endpoint ${api}("${version2}"): ${e.message}`);
    }
  }
  return apiIndex;
}
var apirequest = {};
var isbrowser = {};
var hasRequiredIsbrowser;
function requireIsbrowser() {
  if (hasRequiredIsbrowser) return isbrowser;
  hasRequiredIsbrowser = 1;
  Object.defineProperty(isbrowser, "__esModule", { value: true });
  isbrowser.isBrowser = isBrowser;
  function isBrowser() {
    return typeof window !== "undefined";
  }
  return isbrowser;
}
var http2 = {};
var util = {};
var hasRequiredUtil;
function requireUtil() {
  if (hasRequiredUtil) return util;
  hasRequiredUtil = 1;
  Object.defineProperty(util, "__esModule", { value: true });
  util.headersToClassicHeaders = headersToClassicHeaders;
  util.marshallGaxiosResponse = marshallGaxiosResponse;
  function headersToClassicHeaders(headers) {
    let classicHeaders = {};
    if (headers instanceof Headers) {
      headers.forEach((value, key) => {
        classicHeaders[key] = value;
      });
    } else if (Array.isArray(headers)) {
      for (const [key, value] of headers) {
        classicHeaders[key] = value;
      }
    } else {
      classicHeaders = headers || {};
    }
    return classicHeaders;
  }
  function marshallGaxiosResponse(res) {
    return Object.defineProperties(res || {}, {
      headers: {
        configurable: true,
        writable: true,
        enumerable: true,
        value: headersToClassicHeaders(res?.headers)
      }
    });
  }
  return util;
}
var hasRequiredHttp2;
function requireHttp2() {
  if (hasRequiredHttp2) return http2;
  hasRequiredHttp2 = 1;
  (function(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sessions = void 0;
    exports.request = request;
    exports.closeSession = closeSession;
    const http22 = nodeHTTP2;
    const zlib$1 = zlib;
    const url_1 = require$$2;
    const qs = /* @__PURE__ */ requireLib();
    const extend = requireExtend();
    const stream_1 = Stream;
    const util2 = require$$2$1;
    const process$1 = process;
    const util_1 = requireUtil();
    const { HTTP2_HEADER_CONTENT_ENCODING, HTTP2_HEADER_CONTENT_TYPE, HTTP2_HEADER_METHOD, HTTP2_HEADER_PATH, HTTP2_HEADER_STATUS } = http22.constants;
    const DEBUG = !!process$1.env.HTTP2_DEBUG;
    exports.sessions = {};
    async function request(config) {
      const opts = extend(true, {}, config);
      opts.validateStatus = opts.validateStatus || validateStatus;
      opts.responseType = opts.responseType || "json";
      const url = new url_1.URL(opts.url);
      const sessionData = _getClient(url.host);
      if (sessionData.timeoutHandle !== void 0) {
        clearTimeout(sessionData.timeoutHandle);
      }
      let pathWithQs = url.pathname;
      if (config.params && Object.keys(config.params).length > 0) {
        const serializer = config.paramsSerializer || qs.stringify;
        const q = serializer(opts.params);
        pathWithQs += `?${q}`;
      }
      const headers = (0, util_1.headersToClassicHeaders)(opts.headers);
      headers[HTTP2_HEADER_PATH] = pathWithQs;
      headers[HTTP2_HEADER_METHOD] = config.method || "GET";
      opts.headers = headers;
      if (!headers[HTTP2_HEADER_CONTENT_TYPE]) {
        if (opts.responseType !== "text") {
          headers[HTTP2_HEADER_CONTENT_TYPE] = "application/json";
        }
      }
      const res = {
        config,
        headers: {},
        status: 0,
        data: {},
        statusText: ""
      };
      const chunks = [];
      const session = sessionData.session;
      let req;
      return new Promise((resolve, reject) => {
        try {
          req = session.request(headers).on("response", (responseHeaders) => {
            Object.assign(res, {
              headers: responseHeaders,
              status: responseHeaders[HTTP2_HEADER_STATUS]
            });
            let stream = req;
            if (responseHeaders[HTTP2_HEADER_CONTENT_ENCODING] === "gzip") {
              stream = req.pipe(zlib$1.createGunzip());
            }
            if (opts.responseType === "stream") {
              res.data = stream;
              resolve(res);
              return;
            }
            stream.on("data", (d) => {
              chunks.push(d);
            }).on("error", (err) => {
              reject(err);
              return;
            }).on("end", () => {
              const buf = Buffer.concat(chunks);
              let data = buf;
              if (buf) {
                if (opts.responseType === "json") {
                  try {
                    data = JSON.parse(buf.toString("utf8"));
                  } catch {
                    data = buf.toString("utf8");
                  }
                } else if (opts.responseType === "text") {
                  data = buf.toString("utf8");
                } else if (opts.responseType === "arraybuffer") {
                  data = buf.buffer;
                }
                res.data = data;
              }
              if (!opts.validateStatus(res.status)) {
                let message = `Request failed with status code ${res.status}. `;
                if (res.data && typeof res.data === "object") {
                  const body = util2.inspect(res.data, { depth: 5 });
                  message = `${message}
'${body}`;
                }
                reject(new Error(message, { cause: res }));
              }
              resolve(res);
              return;
            });
          }).on("error", (e) => {
            reject(e);
            return;
          });
        } catch (e) {
          closeSession(url).then(() => reject(e)).catch(reject);
          return;
        }
        res.request = req;
        if (config.data) {
          if (config.data instanceof stream_1.Stream) {
            config.data.pipe(req);
          } else if (typeof config.data === "string") {
            const data = Buffer.from(config.data);
            req.end(data);
          } else if (typeof config.data === "object") {
            const data = JSON.stringify(config.data);
            req.end(data);
          }
        }
        sessionData.timeoutHandle = setTimeout(() => closeSession(url), 500);
      });
    }
    function validateStatus(status) {
      return status >= 200 && status < 300;
    }
    function _getClient(host) {
      if (!exports.sessions[host]) {
        if (DEBUG) {
          console.log(`Creating client for ${host}`);
        }
        const session = http22.connect(`https://${host}`);
        session.on("error", (e) => {
          console.error(`*ERROR*: ${e}`);
          delete exports.sessions[host];
        }).on("goaway", (errorCode, lastStreamId) => {
          console.error(`*GOAWAY*: ${errorCode} : ${lastStreamId}`);
          delete exports.sessions[host];
        });
        exports.sessions[host] = { session };
      } else {
        if (DEBUG) {
          console.log(`Used cached client for ${host}`);
        }
      }
      return exports.sessions[host];
    }
    async function closeSession(url) {
      const sessionData = exports.sessions[url.host];
      if (!sessionData) {
        return;
      }
      const { session } = sessionData;
      delete exports.sessions[url.host];
      if (DEBUG) {
        console.error(`Closing ${url.host}`);
      }
      session.close(() => {
        if (DEBUG) {
          console.error(`Closed ${url.host}`);
        }
      });
      setTimeout(() => {
        if (session && !session.destroyed) {
          if (DEBUG) {
            console.log(`Forcing close ${url.host}`);
          }
          if (session) {
            session.destroy();
          }
        }
      }, 1e3);
    }
  })(http2);
  return http2;
}
const version = "8.0.2";
const require$$8 = {
  version
};
var hasRequiredApirequest;
function requireApirequest() {
  if (hasRequiredApirequest) return apirequest;
  hasRequiredApirequest = 1;
  Object.defineProperty(apirequest, "__esModule", { value: true });
  apirequest.createAPIRequest = createAPIRequest;
  const gaxios_1 = requireSrc$1();
  const qs = /* @__PURE__ */ requireLib();
  const stream = Stream;
  const urlTemplate = requireUrlTemplate();
  const extend = requireExtend();
  const isbrowser_1 = requireIsbrowser();
  const h2 = requireHttp2();
  const util_1 = requireUtil();
  const pkg = require$$8;
  const randomUUID = () => globalThis.crypto?.randomUUID() || require$$0.randomUUID();
  function isReadableStream(obj) {
    return obj !== null && typeof obj === "object" && typeof obj.pipe === "function" && obj.readable !== false && typeof obj._read === "function" && typeof obj._readableState === "object";
  }
  function getMissingParams(params, required) {
    const missing = new Array();
    required.forEach((param) => {
      if (params[param] === void 0) {
        missing.push(param);
      }
    });
    return missing.length > 0 ? missing : null;
  }
  function createAPIRequest(parameters, callback) {
    if (callback) {
      createAPIRequestAsync(parameters).then((r) => callback(null, r), callback);
    } else {
      return createAPIRequestAsync(parameters);
    }
  }
  async function createAPIRequestAsync(parameters) {
    const options = extend(
      true,
      {},
      // Ensure we don't leak settings upstream
      parameters.context.google?._options || {},
      // Google level options
      parameters.context._options || {},
      // Per-API options
      parameters.options
    );
    const params = extend(
      true,
      {},
      // New base object
      options.params,
      // Combined global/per-api params
      parameters.params
    );
    options.userAgentDirectives = options.userAgentDirectives || [];
    const media = params.media || {};
    let resource = params.requestBody;
    if (!params.requestBody && params.resource && (!parameters.requiredParams.includes("resource") || typeof params.resource !== "string")) {
      resource = params.resource;
      delete params.resource;
    }
    delete params.requestBody;
    let authClient = params.auth || options.auth;
    const defaultMime = typeof media.body === "string" ? "text/plain" : "application/octet-stream";
    delete params.media;
    delete params.auth;
    const headers = (0, util_1.headersToClassicHeaders)(params.headers || {});
    populateAPIHeader(headers, options.apiVersion);
    delete params.headers;
    Object.keys(params).forEach((key) => {
      if (key.slice(-1) === "_") {
        const newKey = key.slice(0, -1);
        params[newKey] = params[key];
        delete params[key];
      }
    });
    const missingParams = getMissingParams(params, parameters.requiredParams);
    if (missingParams) {
      throw new Error("Missing required parameters: " + missingParams.join(", "));
    }
    if (options.url) {
      let url = options.url;
      if (typeof url === "object") {
        url = url.toString();
      }
      options.url = urlTemplate.parse(url).expand(params);
    }
    if (parameters.mediaUrl) {
      parameters.mediaUrl = urlTemplate.parse(parameters.mediaUrl).expand(params);
    }
    if (parameters.context._options.rootUrl !== void 0 && options.url !== void 0) {
      const originalUrl = new URL(options.url);
      const path = originalUrl.href.substr(originalUrl.origin.length);
      options.url = new URL(path, parameters.context._options.rootUrl).href;
    }
    options.paramsSerializer = (params2) => {
      return qs.stringify(params2, { arrayFormat: "repeat" });
    };
    parameters.pathParams.forEach((param) => delete params[param]);
    if (typeof authClient === "string") {
      params.key = params.key || authClient;
      authClient = void 0;
    }
    function multipartUpload(multipart) {
      const boundary = randomUUID();
      const finale = `--${boundary}--`;
      const rStream = new stream.PassThrough({
        flush(callback) {
          this.push("\r\n");
          this.push(finale);
          callback();
        }
      });
      const pStream = new ProgressStream();
      const isStream = isReadableStream(multipart[1].body);
      headers["content-type"] = `multipart/related; boundary=${boundary}`;
      for (const part of multipart) {
        const preamble = `--${boundary}\r
content-type: ${part["content-type"]}\r
\r
`;
        rStream.push(preamble);
        if (typeof part.body === "string") {
          rStream.push(part.body);
          rStream.push("\r\n");
        } else {
          pStream.on("progress", (bytesRead) => {
            if (options.onUploadProgress) {
              options.onUploadProgress({ bytesRead });
            }
          });
          part.body.pipe(pStream).pipe(rStream);
        }
      }
      if (!isStream) {
        rStream.push(finale);
        rStream.push(null);
      }
      options.data = rStream;
    }
    function browserMultipartUpload(multipart) {
      const boundary = randomUUID();
      const finale = `--${boundary}--`;
      headers["content-type"] = `multipart/related; boundary=${boundary}`;
      let content = "";
      for (const part of multipart) {
        const preamble = `--${boundary}\r
content-type: ${part["content-type"]}\r
\r
`;
        content += preamble;
        if (typeof part.body === "string") {
          content += part.body;
          content += "\r\n";
        }
      }
      content += finale;
      options.data = content;
    }
    if (parameters.mediaUrl && media.body) {
      options.url = parameters.mediaUrl;
      if (resource) {
        params.uploadType = "multipart";
        const multipart = [
          { "content-type": "application/json", body: JSON.stringify(resource) },
          {
            "content-type": media.mimeType || resource && resource.mimeType || defaultMime,
            body: media.body
          }
        ];
        if (!(0, isbrowser_1.isBrowser)()) {
          multipartUpload(multipart);
        } else {
          browserMultipartUpload(multipart);
        }
      } else {
        params.uploadType = "media";
        Object.assign(headers, { "content-type": media.mimeType || defaultMime });
        options.data = media.body;
      }
    } else {
      options.data = resource || void 0;
    }
    options.headers = gaxios_1.Gaxios.mergeHeaders(options.headers || {}, headers);
    options.params = params;
    if (!(0, isbrowser_1.isBrowser)()) {
      options.headers.set("Accept-Encoding", "gzip");
      options.userAgentDirectives.push({
        product: "google-api-nodejs-client",
        version: pkg.version,
        comment: "gzip"
      });
      const userAgent = options.userAgentDirectives.map((d) => {
        let line = `${d.product}/${d.version}`;
        if (d.comment) {
          line += ` (${d.comment})`;
        }
        return line;
      }).join(" ");
      options.headers.set("User-Agent", userAgent);
    }
    if (!options.validateStatus) {
      options.validateStatus = (status) => {
        return status >= 200 && status < 300 || status === 304;
      };
    }
    options.retry = options.retry === void 0 ? true : options.retry;
    delete options.auth;
    if (options.universeDomain && options.universe_domain && options.universeDomain !== options.universe_domain) {
      throw new Error("Please set either universe_domain or universeDomain, but not both.");
    }
    const universeDomainEnvVar = typeof process === "object" && typeof process.env === "object" ? process.env["GOOGLE_CLOUD_UNIVERSE_DOMAIN"] : void 0;
    const universeDomain = options.universeDomain ?? options.universe_domain ?? universeDomainEnvVar ?? "googleapis.com";
    if (universeDomain !== "googleapis.com" && options.url) {
      const url = new URL(options.url);
      if (url.hostname.endsWith(".googleapis.com")) {
        url.hostname = url.hostname.replace(/googleapis\.com$/, universeDomain);
        options.url = url.toString();
      }
    }
    if (!Object.keys(options.params).length) {
      delete options.params;
      delete options.paramsSerializer;
    }
    if (authClient && typeof authClient === "object") {
      const universeFromAuth = typeof authClient.getUniverseDomain === "function" ? await authClient.getUniverseDomain() : void 0;
      if (universeFromAuth && universeDomain !== universeFromAuth) {
        throw new Error(`The configured universe domain (${universeDomain}) does not match the universe domain found in the credentials (${universeFromAuth}). If you haven't configured the universe domain explicitly, googleapis.com is the default.`);
      }
      if (options.http2) {
        const authHeaders = await authClient.getRequestHeaders(options.url);
        const mooOpts = Object.assign({}, options);
        mooOpts.headers = gaxios_1.Gaxios.mergeHeaders(mooOpts.headers, authHeaders);
        return h2.request(mooOpts);
      } else {
        const res = await authClient.request(options);
        return (0, util_1.marshallGaxiosResponse)(res);
      }
    } else {
      return new gaxios_1.Gaxios().request(options).then((res) => (0, util_1.marshallGaxiosResponse)(res));
    }
  }
  class ProgressStream extends stream.Transform {
    bytesRead = 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _transform(chunk, encoding, callback) {
      this.bytesRead += chunk.length;
      this.emit("progress", this.bytesRead);
      this.push(chunk);
      callback();
    }
  }
  function populateAPIHeader(headers, apiVersion) {
    if (!(0, isbrowser_1.isBrowser)()) {
      headers["x-goog-api-client"] = `gdcl/${pkg.version} gl-node/${process.versions.node}`;
    }
    if (apiVersion) {
      headers["x-goog-api-version"] = apiVersion;
    }
  }
  return apirequest;
}
var authplus = {};
var hasRequiredAuthplus;
function requireAuthplus() {
  if (hasRequiredAuthplus) return authplus;
  hasRequiredAuthplus = 1;
  Object.defineProperty(authplus, "__esModule", { value: true });
  authplus.AuthPlus = void 0;
  const google_auth_library_1 = requireSrc$2();
  class AuthPlus extends google_auth_library_1.GoogleAuth {
    JWT = google_auth_library_1.JWT;
    Compute = google_auth_library_1.Compute;
    OAuth2 = google_auth_library_1.OAuth2Client;
    GoogleAuth = google_auth_library_1.GoogleAuth;
    AwsClient = google_auth_library_1.AwsClient;
    IdentityPoolClient = google_auth_library_1.IdentityPoolClient;
    ExternalAccountClient = google_auth_library_1.ExternalAccountClient;
    _cachedAuth;
    /**
     * Override getClient(), memoizing an instance of auth for
     * subsequent calls to getProjectId().
     */
    async getClient(options) {
      this._cachedAuth = new google_auth_library_1.GoogleAuth(options);
      return this._cachedAuth.getClient();
    }
    getProjectId(callback) {
      if (callback) {
        return this._cachedAuth ? this._cachedAuth.getProjectId(callback) : super.getProjectId(callback);
      } else {
        return this._cachedAuth ? this._cachedAuth.getProjectId() : super.getProjectId();
      }
    }
  }
  authplus.AuthPlus = AuthPlus;
  return authplus;
}
var discovery = {};
var endpoint = {};
var hasRequiredEndpoint;
function requireEndpoint() {
  if (hasRequiredEndpoint) return endpoint;
  hasRequiredEndpoint = 1;
  Object.defineProperty(endpoint, "__esModule", { value: true });
  endpoint.Endpoint = void 0;
  const apirequest_1 = requireApirequest();
  class Endpoint {
    _options;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    google;
    constructor(options) {
      this._options = options || {};
    }
    /**
     * Given a schema, add methods and resources to a target.
     *
     * @param {object} target The target to which to apply the schema.
     * @param {object} rootSchema The top-level schema, so we don't lose track of it
     * during recursion.
     * @param {object} schema The current schema from which to extract methods and
     * resources.
     * @param {object} context The context to add to each method.
     */
    applySchema(target, rootSchema, schema, context) {
      this.applyMethodsFromSchema(target, rootSchema, schema, context);
      if (schema.resources) {
        for (const resourceName in schema.resources) {
          if (Object.prototype.hasOwnProperty.call(schema.resources, resourceName)) {
            const resource = schema.resources[resourceName];
            if (!target[resourceName]) {
              target[resourceName] = {};
            }
            this.applySchema(target[resourceName], rootSchema, resource, context);
          }
        }
      }
    }
    /**
     * Given a schema, add methods to a target.
     *
     * @param {object} target The target to which to apply the methods.
     * @param {object} rootSchema The top-level schema, so we don't lose track of it
     * during recursion.
     * @param {object} schema The current schema from which to extract methods.
     * @param {object} context The context to add to each method.
     */
    applyMethodsFromSchema(target, rootSchema, schema, context) {
      if (schema.methods) {
        for (const name in schema.methods) {
          if (Object.prototype.hasOwnProperty.call(schema.methods, name)) {
            const method = schema.methods[name];
            target[name] = this.makeMethod(rootSchema, method, context);
          }
        }
      }
    }
    /**
     * Given a method schema, add a method to a target.
     *
     * @param target The target to which to add the method.
     * @param schema The top-level schema that contains the rootUrl, etc.
     * @param method The method schema from which to generate the method.
     * @param context The context to add to the method.
     */
    makeMethod(schema, method, context) {
      return (paramsOrCallback, callback) => {
        const params = typeof paramsOrCallback === "function" ? {} : paramsOrCallback;
        callback = typeof paramsOrCallback === "function" ? paramsOrCallback : callback;
        const schemaUrl = buildurl(schema.rootUrl + schema.servicePath + method.path);
        const parameters = {
          options: {
            url: schemaUrl.substring(1, schemaUrl.length - 1),
            method: method.httpMethod,
            apiVersion: method.apiVersion
          },
          params,
          requiredParams: method.parameterOrder || [],
          pathParams: this.getPathParams(method.parameters),
          context
        };
        if (method.mediaUpload && method.mediaUpload.protocols && method.mediaUpload.protocols.simple && method.mediaUpload.protocols.simple.path) {
          const mediaUrl = buildurl(schema.rootUrl + method.mediaUpload.protocols.simple.path);
          parameters.mediaUrl = mediaUrl.substring(1, mediaUrl.length - 1);
        }
        if (!callback) {
          return (0, apirequest_1.createAPIRequest)(parameters);
        }
        (0, apirequest_1.createAPIRequest)(parameters, callback);
        return;
      };
    }
    getPathParams(params) {
      const pathParams = new Array();
      if (typeof params !== "object") {
        params = {};
      }
      Object.keys(params).forEach((key) => {
        if (params[key].location === "path") {
          pathParams.push(key);
        }
      });
      return pathParams;
    }
  }
  endpoint.Endpoint = Endpoint;
  function buildurl(input) {
    return input ? `'${input}'`.replace(/([^:]\/)\/+/g, "$1") : "";
  }
  return endpoint;
}
var hasRequiredDiscovery;
function requireDiscovery() {
  if (hasRequiredDiscovery) return discovery;
  hasRequiredDiscovery = 1;
  Object.defineProperty(discovery, "__esModule", { value: true });
  discovery.Discovery = void 0;
  const fs = require$$1;
  const gaxios_1 = requireSrc$1();
  const resolve = require$$2;
  const util2 = require$$2$1;
  const apirequest_1 = requireApirequest();
  const endpoint_1 = requireEndpoint();
  const readFile = util2.promisify(fs.readFile);
  class Discovery {
    transporter = new gaxios_1.Gaxios();
    options;
    /**
     * Discovery for discovering API endpoints
     *
     * @param options Options for discovery
     */
    constructor(options) {
      this.options = options || {};
    }
    /**
     * Generate and Endpoint from an endpoint schema object.
     *
     * @param schema The schema from which to generate the Endpoint.
     * @return A function that creates an endpoint.
     */
    makeEndpoint(schema) {
      return (options) => {
        const ep = new endpoint_1.Endpoint(options);
        ep.applySchema(ep, schema, schema, ep);
        return ep;
      };
    }
    /**
     * Log output of generator. Works just like console.log
     */
    log(...args) {
      if (this.options && this.options.debug) {
        console.log(...args);
      }
    }
    /**
     * Generate all APIs and return as in-memory object.
     * @param discoveryUrl
     */
    async discoverAllAPIs(discoveryUrl) {
      const headers = new Headers(this.options.includePrivate ? {} : { "X-User-Ip": "0.0.0.0" });
      const res = await this.transporter.request({
        url: discoveryUrl,
        headers
      });
      const items = res.data.items;
      const apis = await Promise.all(items.map(async (api) => {
        const endpointCreator = await this.discoverAPI(api.discoveryRestUrl);
        return { api, endpointCreator };
      }));
      const versionIndex = {};
      const apisIndex = {};
      for (const set of apis) {
        if (!apisIndex[set.api.name]) {
          versionIndex[set.api.name] = {};
          apisIndex[set.api.name] = (options) => {
            const type = typeof options;
            let version2;
            if (type === "string") {
              version2 = options;
              options = {};
            } else if (type === "object") {
              version2 = options.version;
              delete options.version;
            } else {
              throw new Error("Argument error: Accepts only string or object");
            }
            try {
              const ep = set.endpointCreator(options, this);
              return Object.freeze(ep);
            } catch (e) {
              throw new Error(util2.format('Unable to load endpoint %s("%s"): %s', set.api.name, version2, e.message));
            }
          };
        }
        versionIndex[set.api.name][set.api.version] = set.endpointCreator;
      }
      return apisIndex;
    }
    /**
     * Generate API file given discovery URL
     *
     * @param apiDiscoveryUrl URL or filename of discovery doc for API
     * @returns A promise that resolves with a function that creates the endpoint
     */
    async discoverAPI(apiDiscoveryUrl) {
      if (typeof apiDiscoveryUrl === "string") {
        const parts = resolve.parse(apiDiscoveryUrl);
        if (apiDiscoveryUrl && !parts.protocol) {
          this.log("Reading from file " + apiDiscoveryUrl);
          const file = await readFile(apiDiscoveryUrl, { encoding: "utf8" });
          return this.makeEndpoint(JSON.parse(file));
        } else {
          this.log("Requesting " + apiDiscoveryUrl);
          const res = await this.transporter.request({
            url: apiDiscoveryUrl
          });
          return this.makeEndpoint(res.data);
        }
      } else {
        const options = apiDiscoveryUrl;
        this.log("Requesting " + options.url);
        const url = options.url;
        delete options.url;
        const parameters = {
          options: { url, method: "GET" },
          requiredParams: [],
          pathParams: [],
          params: options,
          context: { google: { _options: {} }, _options: {} }
        };
        const res = await (0, apirequest_1.createAPIRequest)(parameters);
        return this.makeEndpoint(res.data);
      }
    }
  }
  discovery.Discovery = Discovery;
  return discovery;
}
var hasRequiredSrc;
function requireSrc() {
  if (hasRequiredSrc) return src;
  hasRequiredSrc = 1;
  (function(exports) {
    var __createBinding = src && src.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = src && src.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Endpoint = exports.Discovery = exports.AuthPlus = exports.createAPIRequest = exports.getAPI = exports.GaxiosError = exports.Gaxios = exports.AwsClient = exports.IdentityPoolClient = exports.BaseExternalAccountClient = exports.ExternalAccountClient = exports.GoogleAuth = exports.UserRefreshClient = exports.Compute = exports.JWT = exports.OAuth2Client = exports.gaxios = exports.googleAuthLibrary = void 0;
    exports.googleAuthLibrary = requireSrc$2();
    exports.gaxios = requireSrc$1();
    var google_auth_library_1 = requireSrc$2();
    Object.defineProperty(exports, "OAuth2Client", { enumerable: true, get: function() {
      return google_auth_library_1.OAuth2Client;
    } });
    Object.defineProperty(exports, "JWT", { enumerable: true, get: function() {
      return google_auth_library_1.JWT;
    } });
    Object.defineProperty(exports, "Compute", { enumerable: true, get: function() {
      return google_auth_library_1.Compute;
    } });
    Object.defineProperty(exports, "UserRefreshClient", { enumerable: true, get: function() {
      return google_auth_library_1.UserRefreshClient;
    } });
    Object.defineProperty(exports, "GoogleAuth", { enumerable: true, get: function() {
      return google_auth_library_1.GoogleAuth;
    } });
    Object.defineProperty(exports, "ExternalAccountClient", { enumerable: true, get: function() {
      return google_auth_library_1.ExternalAccountClient;
    } });
    Object.defineProperty(exports, "BaseExternalAccountClient", { enumerable: true, get: function() {
      return google_auth_library_1.BaseExternalAccountClient;
    } });
    Object.defineProperty(exports, "IdentityPoolClient", { enumerable: true, get: function() {
      return google_auth_library_1.IdentityPoolClient;
    } });
    Object.defineProperty(exports, "AwsClient", { enumerable: true, get: function() {
      return google_auth_library_1.AwsClient;
    } });
    var gaxios_1 = requireSrc$1();
    Object.defineProperty(exports, "Gaxios", { enumerable: true, get: function() {
      return gaxios_1.Gaxios;
    } });
    Object.defineProperty(exports, "GaxiosError", { enumerable: true, get: function() {
      return gaxios_1.GaxiosError;
    } });
    var apiIndex_1 = requireApiIndex();
    Object.defineProperty(exports, "getAPI", { enumerable: true, get: function() {
      return apiIndex_1.getAPI;
    } });
    var apirequest_1 = requireApirequest();
    Object.defineProperty(exports, "createAPIRequest", { enumerable: true, get: function() {
      return apirequest_1.createAPIRequest;
    } });
    var authplus_1 = requireAuthplus();
    Object.defineProperty(exports, "AuthPlus", { enumerable: true, get: function() {
      return authplus_1.AuthPlus;
    } });
    var discovery_1 = requireDiscovery();
    Object.defineProperty(exports, "Discovery", { enumerable: true, get: function() {
      return discovery_1.Discovery;
    } });
    var endpoint_1 = requireEndpoint();
    Object.defineProperty(exports, "Endpoint", { enumerable: true, get: function() {
      return endpoint_1.Endpoint;
    } });
    __exportStar(requireUtil(), exports);
  })(src);
  return src;
}
export {
  requireSrc as r
};

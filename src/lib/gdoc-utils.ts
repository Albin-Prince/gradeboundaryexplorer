/**
 * Google Doc shared utilities — usable on both client and server.
 */

export function extractGoogleDocId(url: string): string | null {
  const match = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

/**
 * Allowed tags in Google Docs exports. Everything else is unwrapped (the tag
 * is dropped, its text stays) except active/dangerous elements, whose content
 * is removed when a closing tag exists.
 */
const ALLOWED_TAGS = new Set([
  "a",
  "b",
  "blockquote",
  "br",
  "code",
  "div",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "i",
  "img",
  "li",
  "ol",
  "p",
  "pre",
  "s",
  "span",
  "strike",
  "strong",
  "sub",
  "sup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
]);
const VOID_TAGS = new Set(["br", "img"]);
const DROP_CONTENT_TAGS = new Set([
  "script",
  "style",
  "head",
  "title",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "template",
  "textarea",
  "noscript",
  "xmp",
  "plaintext",
  "noembed",
  "noframes",
]);
const SAFE_STYLE_PROPS = new Set([
  "background-color",
  "border",
  "border-collapse",
  "border-color",
  "border-style",
  "border-width",
  "color",
  "font-size",
  "font-style",
  "font-weight",
  "line-height",
  "list-style-type",
  "margin-left",
  "padding-left",
  "text-align",
  "text-decoration",
  "vertical-align",
  "white-space",
  "width",
  "height",
]);

type ParsedTag = {
  name: string;
  attrs: [string, string | null][];
  selfClosing: boolean;
  end: number;
};

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (match, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&#(\d+);/g, (match, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseTag(html: string, start: number): ParsedTag | null {
  const nameMatch = /^[a-zA-Z][a-zA-Z0-9:-]*/.exec(html.slice(start));
  if (!nameMatch) return null;
  const rawName = nameMatch[0];
  const name = rawName.toLowerCase();
  let i = start + rawName.length;
  const attrs: [string, string | null][] = [];

  while (i < html.length) {
    const wsStart = i;
    while (i < html.length && /\s/.test(html[i])) i += 1;
    if (i >= html.length) return null;
    if (html[i] === ">") return { name, attrs, selfClosing: false, end: i + 1 };
    if (html[i] === "/") {
      if (html[i + 1] === ">") {
        return { name, attrs, selfClosing: true, end: i + 2 };
      }
      return null;
    }
    if (i === wsStart && attrs.length > 0) {
      // Attributes must be separated by whitespace.
      return null;
    }
    const attrStart = i;
    while (i < html.length && !/[\s=/>]/.test(html[i])) i += 1;
    if (i === attrStart) return null;
    const attrName = html.slice(attrStart, i).toLowerCase();
    if (!/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/.test(attrName)) return null;
    while (i < html.length && /\s/.test(html[i])) i += 1;
    let value: string | null = null;
    if (html[i] === "=") {
      i += 1;
      while (i < html.length && /\s/.test(html[i])) i += 1;
      if (i >= html.length) return null;
      const quote = html[i];
      if (quote === '"' || quote === "'") {
        i += 1;
        const valueStart = i;
        while (i < html.length && html[i] !== quote) i += 1;
        if (i >= html.length) return null;
        value = html.slice(valueStart, i);
        i += 1;
      } else {
        const valueStart = i;
        while (i < html.length && !/[\s>]/.test(html[i])) i += 1;
        if (i === valueStart) return null;
        value = html.slice(valueStart, i);
      }
    } else if (i === attrStart) {
      return null;
    }
    attrs.push([attrName, value]);
  }
  return null;
}

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

function safeHttpUrl(raw: string, allowMailto: boolean): string | null {
  const decoded = decodeEntities(raw).trim();
  if (!decoded || hasControlChars(decoded)) return null;
  if (decoded.length > 2000) return null;
  const lower = decoded.toLowerCase();
  const allowedProtocol = /^https?:\/\//.test(lower) || (allowMailto && /^mailto:/.test(lower));
  if (!allowedProtocol) return null;
  try {
    const parsed = new URL(decoded);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.href;
    if (allowMailto && parsed.protocol === "mailto:") return parsed.href;
    return null;
  } catch {
    return null;
  }
}

function safeImageSrc(raw: string): string | null {
  const decoded = decodeEntities(raw).trim();
  if (!decoded || hasControlChars(decoded)) return null;
  if (/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i.test(decoded)) {
    return decoded;
  }
  return safeHttpUrl(decoded, false);
}

function safeStyle(raw: string): string | null {
  const decoded = decodeEntities(raw).replace(/\/\*[\s\S]*?\*\//g, "");
  if (/url\s*\(|expression|javascript:|@import|behavior|-moz-binding|\\/i.test(decoded)) {
    return null;
  }
  const safe: string[] = [];
  for (const declaration of decoded.split(";")) {
    const trimmed = declaration.trim();
    if (!trimmed) continue;
    const colon = trimmed.indexOf(":");
    if (colon < 1) continue;
    const prop = trimmed.slice(0, colon).trim().toLowerCase();
    const value = trimmed.slice(colon + 1).trim();
    if (!SAFE_STYLE_PROPS.has(prop) || !value || value.length > 100) continue;
    if (!/^[#(),.%\w\s+-]+$/.test(value)) continue;
    safe.push(`${prop}:${value}`);
  }
  return safe.length > 0 ? safe.join(";") : null;
}

function sanitizeAttributes(tag: string, attrs: [string, string | null][]): string | null {
  const allowed = new Map<string, string>();
  for (const [name, raw] of attrs) {
    if (raw == null) continue;
    if (name === "style") {
      const style = safeStyle(raw);
      if (style) allowed.set("style", style);
      continue;
    }
    if (name === "title") {
      allowed.set("title", decodeEntities(raw).slice(0, 300));
      continue;
    }
    if (tag === "a" && name === "href") {
      const href = safeHttpUrl(raw, true);
      if (href) allowed.set("href", href);
      continue;
    }
    if (tag === "img" && name === "src") {
      const src = safeImageSrc(raw);
      if (src) allowed.set("src", src);
      continue;
    }
    if (tag === "img" && (name === "alt" || name === "width" || name === "height")) {
      const value = decodeEntities(raw)
        .trim()
        .slice(0, name === "alt" ? 500 : 20);
      if (name === "alt" || /^\d{1,4}%?$/.test(value)) allowed.set(name, value);
      continue;
    }
    if ((tag === "td" || tag === "th") && (name === "colspan" || name === "rowspan")) {
      const value = decodeEntities(raw).trim();
      if (/^\d{1,3}$/.test(value) && Number(value) >= 1 && Number(value) <= 100) {
        allowed.set(name, value);
      }
    }
  }

  if (tag === "a") {
    if (!allowed.has("href")) return null;
    const href = allowed.get("href") ?? "";
    if (/^https?:/i.test(href)) {
      allowed.set("target", "_blank");
      allowed.set("rel", "noopener noreferrer");
    }
  }
  if (tag === "img" && !allowed.has("src")) return null;

  let out = "";
  for (const [name, value] of allowed) {
    out += ` ${name}="${escapeAttr(value)}"`;
  }
  return out;
}

function skipTagContent(html: string, start: number, tag: string): number | null {
  const pattern = new RegExp(`</${tag}\\s*>`, "i");
  const match = pattern.exec(html.slice(start));
  return match ? start + match.index + match[0].length : null;
}

/**
 * Conservative allowlist sanitiser for Google Docs' exported HTML. It runs in
 * both the browser and the Worker (no DOM required), rebuilding only allowed
 * tags and attributes. Scripts, embeds, event handlers and unsafe URLs are
 * removed before the content is stored or rendered.
 */
export function cleanGoogleDocHtml(raw: string): string {
  if (typeof raw !== "string" || raw.length === 0) return "";
  const html = raw;
  let out = "";
  const openCounts: Record<string, number> = {};
  let i = 0;

  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      out += html.slice(i);
      break;
    }
    if (lt > i) out += html.slice(i, lt);

    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      i = end === -1 ? html.length : end + 3;
      continue;
    }
    if (html.startsWith("<![CDATA[", lt)) {
      const end = html.indexOf("]]>", lt + 9);
      i = end === -1 ? html.length : end + 3;
      continue;
    }
    const next = html[lt + 1];
    if (next === "!" || next === "?") {
      const end = html.indexOf(">", lt + 2);
      i = end === -1 ? html.length : end + 1;
      continue;
    }
    if (next === "/") {
      const close = /^<\/([a-zA-Z][a-zA-Z0-9:-]*)\s*>/.exec(html.slice(lt));
      if (!close) {
        out += "&lt;";
        i = lt + 1;
        continue;
      }
      const name = close[1].toLowerCase();
      if (ALLOWED_TAGS.has(name) && !VOID_TAGS.has(name) && (openCounts[name] ?? 0) > 0) {
        out += `</${name}>`;
        openCounts[name] = (openCounts[name] ?? 1) - 1;
      }
      i = lt + close[0].length;
      continue;
    }

    const parsed = parseTag(html, lt + 1);
    if (!parsed) {
      out += "&lt;";
      i = lt + 1;
      continue;
    }
    i = parsed.end;
    const name = parsed.name;

    if (DROP_CONTENT_TAGS.has(name)) {
      const resume = parsed.selfClosing ? null : skipTagContent(html, i, name);
      if (resume != null) i = resume;
      continue;
    }
    if (!ALLOWED_TAGS.has(name)) continue;
    if (VOID_TAGS.has(name)) {
      const attrs = sanitizeAttributes(name, parsed.attrs);
      if (attrs == null) continue;
      out += `<${name}${attrs}>`;
      continue;
    }
    const attrs = sanitizeAttributes(name, parsed.attrs);
    if (attrs == null) continue;
    out += `<${name}${attrs}>`;
    openCounts[name] = (openCounts[name] ?? 0) + 1;
  }

  return out.replace(/\n\s*\n/g, "\n").trim();
}

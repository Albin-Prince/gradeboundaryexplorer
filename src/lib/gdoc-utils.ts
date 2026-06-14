/**
 * Google Doc shared utilities — usable on both client and server.
 */

export function extractGoogleDocId(url: string): string | null {
  const match = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export function cleanGoogleDocHtml(raw: string): string {
  let html = raw;

  // Remove <head> content entirely
  html = html.replace(/<head>.*?<\/head>/s, "");

  // Remove script tags
  html = html.replace(/<script[^>]*>.*?<\/script>/gs, "");

  // Remove style tags
  html = html.replace(/<style[^>]*>.*?<\/style>/gs, "");

  // Remove conditional comments for IE
  html = html.replace(/<!--\[if.*?\[endif\]-->/gs, "");

  // Remove class="cN" (Google Doc internal numbering classes)
  html = html.replace(/\s*class="c\d+"/g, "");

  // Remove id attributes that are Google Doc internal (start with id. or h.)
  html = html.replace(/\s*id="id\.[^"]*"/g, "");
  html = html.replace(/\s*id="h\.[^"]*"/g, "");

  // Remove empty style attributes
  html = html.replace(/\s*style="\s*"/g, "");

  // Remove empty class attributes
  html = html.replace(/\s*class="\s*"/g, "");

  // Unwrap <body> to just its content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
  if (bodyMatch) html = bodyMatch[1].trim();

  // Remove <hr> that Google Docs adds at top
  html = html.replace(/<hr[^>]*>/g, "");

  // Trim extra whitespace
  html = html.replace(/\n\s*\n/g, "\n");

  return html;
}

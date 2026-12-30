/**
 * Standalone 404 document for the worker's Nitro catch-all middleware.
 * Static builds also write dist/404.html from scripts/static-content.mjs.
 */
export function renderNotFoundPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="robots" content="noindex" />
    <title>Page not found — Grade Explorer</title>
    <meta name="description" content="The page you are looking for does not exist or has been moved." />
    <style>
      :root { --blue: #1e40af; --ink: #0f172a; --muted: #475569; --line: #e2e8f0; --soft: #f8fafc; }
      * { box-sizing: border-box; }
      html { scrollbar-gutter: stable; }
      body { margin: 0; background: #f8fafc; color: var(--ink); font: 15px/1.6 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
      a { color: inherit; }
      a:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
      .bar { border-bottom: 1px solid var(--line); background: #fff; }
      .bar-inner { max-width: 960px; margin: 0 auto; padding: 14px 20px; display: flex; align-items: center; gap: 10px; font-weight: 700; }
      .mark { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: var(--blue); color: #fff; font-size: 14px; }
      .wrap { max-width: 720px; width: 100%; margin: 0 auto; padding: 72px 20px 64px; }
      .eyebrow { color: var(--muted); font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
      h1 { font-family: 'Newsreader', Georgia, serif; font-size: clamp(32px, 5vw, 44px); line-height: 1.1; letter-spacing: -.025em; margin: 12px 0 0; }
      p.lede { color: #475569; font-size: 16px; line-height: 1.7; margin: 16px 0 0; max-width: 560px; }
      .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
      .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; border: 1px solid var(--line); border-radius: 6px; padding: 10px 16px; font-size: 14px; font-weight: 600; text-decoration: none; background: #fff; color: var(--ink); }
      .btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }
      .btn:hover { text-decoration: underline; }
      .btn.primary:focus-visible { outline-color: var(--ink); }
    </style>
  </head>
  <body>
    <header class="bar">
      <div class="bar-inner"><span class="mark" aria-hidden="true">G</span>Grade Explorer</div>
    </header>
    <main class="wrap" id="main-content" tabindex="-1">
      <p class="eyebrow">404</p>
      <h1>Page not found</h1>
      <p class="lede">The page you are looking for does not exist or has been moved. Try one of the links below.</p>
      <div class="actions">
        <a class="btn primary" href="/">Go home</a>
        <a class="btn" href="/courses/">Courses</a>
        <a class="btn" href="/study-tools/">Study tools</a>
        <a class="btn" href="/gcse/">GCSE boundaries</a>
        <a class="btn" href="/explorer/?qual=A-Level">A-Level boundaries</a>
      </div>
    </main>
  </body>
</html>`;
}

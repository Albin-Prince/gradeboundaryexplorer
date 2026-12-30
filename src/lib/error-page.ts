export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Something broke — Grade Explorer</title>
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="robots" content="noindex" />
    <style>
      html { scrollbar-gutter: stable; }
      body { font: 15px/1.6 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; background: #f8fafc; color: #0f172a; display: grid; place-items: center; min-height: 100vh; min-height: 100dvh; margin: 0; padding: calc(1.5rem + env(safe-area-inset-top, 0px)) calc(1.5rem + env(safe-area-inset-right, 0px)) calc(1.5rem + env(safe-area-inset-bottom, 0px)) calc(1.5rem + env(safe-area-inset-left, 0px)); -webkit-font-smoothing: antialiased; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; }
      .eyebrow { margin: 0; color: #b91c1c; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
      h1 { font-family: 'Newsreader', Georgia, serif; font-size: 1.75rem; line-height: 1.15; margin: .5rem 0 .5rem; letter-spacing: -.02em; }
      p { color: #475569; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0.5rem 1rem; border-radius: 6px; font: inherit; font-weight: 600; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      a:hover { text-decoration: underline; }
      a:focus-visible { outline: 2px solid #1e40af; outline-offset: 2px; }
      .primary { background: #1e40af; color: #fff; }
      .secondary { background: #fff; color: #0f172a; border-color: #cbd5e1; }
    </style>
  </head>
  <body>
    <main class="card" id="main-content">
      <p class="eyebrow">Error</p>
      <h1>Something broke</h1>
      <p>Something broke on this page. Reload to try again. Your saved data on this device is not affected.</p>
      <div class="actions">
        <a class="primary" href="">Reload</a>
        <a class="secondary" href="/">Go home</a>
      </div>
    </main>
  </body>
</html>`;
}

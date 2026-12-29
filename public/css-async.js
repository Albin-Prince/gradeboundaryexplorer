/* Applies the preloaded app stylesheet without blocking first paint. */
(function () {
  var preloads = document.querySelectorAll("link[data-app-css-async]");
  for (var i = 0; i < preloads.length; i += 1) {
    var preload = preloads[i];
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = preload.href;
    if (preload.crossOrigin !== null) link.crossOrigin = preload.crossOrigin;
    document.head.appendChild(link);
  }
})();

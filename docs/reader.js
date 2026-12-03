/* Let the original GitBook controls work when opening a local copy. */
if (location.protocol === "file:") {
  jQuery.ajaxTransport("+json", (options) => {
    if (!new URL(options.url, location.href).pathname.endsWith("/search_index.json")) {
      return undefined;
    }
    return {
      send(_headers, complete) {
        complete(200, "success", { json: window.oscaSearchIndex });
      },
      abort() {}
    };
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || link.target) return;
    const url = new URL(link.href, location.href);
    if (url.protocol === "file:" && url.pathname !== location.pathname) {
      // Leave cross-page navigation to the browser instead of file:// XHR.
      event.stopPropagation();
    }
  }, true);
}

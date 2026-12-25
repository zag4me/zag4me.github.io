(function () {
  const raw = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (raw && !raw.startsWith("app") && !raw.startsWith("sign") && !raw.startsWith("assets")) {
    const clean = raw.replace(/[^a-zA-Z0-9-]/g, "").toUpperCase();
    if (clean) {
      window.location.replace("/app/?c=" + encodeURIComponent(clean));
      return;
    }
  }
  window.location.replace("/");
})();

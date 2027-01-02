// Dedicated, network-only CRM worker. No Cache Storage, offline lead data,
// background syncing, API interception, or authentication overrides.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    request.mode !== "navigate" ||
    url.origin !== self.location.origin ||
    !(url.pathname === "/admin" || url.pathname.startsWith("/admin/"))
  ) return;

  event.respondWith(
    fetch(request, { cache: "no-store" }).catch(() => new Response(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Supraja CRM | Offline</title></head><body style="font:16px system-ui,sans-serif;padding:24px;color:#0B1633;background:#f8fafc"><h1>Supraja CRM</h1><p>You are offline. Connect to the internet and reopen the CRM to access your leads securely.</p><p><a href="/admin">Try again</a></p></body></html>',
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } }
    ))
  );
});

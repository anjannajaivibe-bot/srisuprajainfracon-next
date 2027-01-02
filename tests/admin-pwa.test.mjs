import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { test } from "node:test";
import sharp from "sharp";

const manifest = JSON.parse(readFileSync("public/crm-app/manifest.webmanifest", "utf8"));
const worker = readFileSync("public/crm-admin-sw.js", "utf8");

test("CRM app is separate from public site, with correctly sized icons", async () => {
  assert.equal(manifest.id, "/admin");
  assert.equal(manifest.start_url, "/admin");
  assert.equal(manifest.scope, "/admin");
  assert.equal(manifest.display, "standalone");
  for (const icon of manifest.icons) {
    const meta = await sharp("public" + icon.src).metadata();
    assert.equal(`${meta.width}x${meta.height}`, icon.sizes);
  }
  assert.ok(manifest.icons.some((icon) => icon.purpose === "maskable"));
});

function listener(fetch) {
  const handlers = {};
  vm.runInNewContext(worker, { URL, Response, fetch, self: {
    location: { origin: "https://example.test" },
    addEventListener: (type, fn) => { handlers[type] = fn; },
  }});
  return handlers.fetch;
}

test("worker forwards only CRM document requests and never caches them", async () => {
  let called = 0;
  const handler = listener((request, options) => {
    called++;
    assert.equal(options.cache, "no-store");
    return Promise.resolve(new Response("server login or dashboard"));
  });
  for (const path of ["/", "/api/admin-login", "/administrator", "/crm-app/manifest.webmanifest"]) {
    handler({request:{url:"https://example.test"+path,method:"GET",mode:"navigate"},respondWith(){assert.fail("unexpected interception");}});
  }
  handler({request:{url:"https://example.test/admin",method:"POST",mode:"navigate"},respondWith(){assert.fail("unexpected interception");}});
  let result;
  handler({request:{url:"https://example.test/admin",method:"GET",mode:"navigate"},respondWith(p){result=p;}});
  assert.equal(await (await result).text(), "server login or dashboard");
  assert.equal(called, 1);
});

test("offline navigation shows only a generic no-store retry page", async () => {
  let result;
  listener(() => Promise.reject(new Error("offline")))({
    request:{url:"https://example.test/admin/login",method:"GET",mode:"navigate"},
    respondWith(p){result=p;},
  });
  const response = await result;
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.match(await response.text(), /You are offline/);
});

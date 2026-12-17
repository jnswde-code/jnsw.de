import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { resolveAdminHostAction, resolveSuperadminTarget } from "../worker/admin-host.ts";

test("routes admin.jnsw.de root to /admin with noindex and serves robots disallow", () => {
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/")), {
    type: "rewrite",
    pathname: "/admin",
    noindex: true,
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/robots.txt")), {
    type: "robots",
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/admin")), {
    type: "redirect",
    location: "https://admin.jnsw.de/",
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/community")), {
    type: "redirect",
    location: "https://admin.jnsw.de/",
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/api/admin/documents")), {
    type: "pass",
    noindex: true,
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://admin.jnsw.de/_vinext/client.js")), {
    type: "pass",
    noindex: true,
  });
});

test("redirects public jnsw.de/admin requests to admin.jnsw.de while keeping local dev working", () => {
  assert.deepEqual(resolveAdminHostAction(new URL("https://jnsw.de/admin")), {
    type: "redirect",
    location: "https://admin.jnsw.de/",
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://www.jnsw.de/admin/dokumente")), {
    type: "redirect",
    location: "https://admin.jnsw.de/",
  });
  assert.deepEqual(resolveAdminHostAction(new URL("https://jnsw.de/")), {
    type: "pass",
    noindex: false,
  });
  assert.deepEqual(resolveAdminHostAction(new URL("http://localhost:3000/admin")), {
    type: "pass",
    noindex: false,
  });
});

test("resolves post-login superadmin target per hostname", () => {
  assert.equal(resolveSuperadminTarget("jnsw.de"), "https://admin.jnsw.de/");
  assert.equal(resolveSuperadminTarget("www.jnsw.de"), "https://admin.jnsw.de/");
  assert.equal(resolveSuperadminTarget("admin.jnsw.de"), "/");
  assert.equal(resolveSuperadminTarget("localhost"), "/admin");
});

test("declares admin.jnsw.de custom domain in wrangler.production.jsonc", async () => {
  const raw = await readFile(new URL("../wrangler.production.jsonc", import.meta.url), "utf8");
  assert.match(raw, /"pattern":\s*"admin\.jnsw\.de"/);
});

test("wrangler.production.jsonc: workers.dev und Preview-URLs sind abgeschaltet", async () => {
  const raw = await readFile(new URL("../wrangler.production.jsonc", import.meta.url), "utf8");
  const code = raw
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
  assert.match(code, /"workers_dev":\s*false/);
  assert.match(code, /"preview_urls":\s*false/);
  assert.doesNotMatch(code, /"workers_dev":\s*true/);
  for (const host of ["jnsw.de", "www.jnsw.de", "admin.jnsw.de"]) {
    assert.match(code, new RegExp(`"pattern":\\s*"${host.replace(/\./g, "\\.")}"`));
  }
});

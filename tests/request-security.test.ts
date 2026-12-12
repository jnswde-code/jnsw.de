import assert from "node:assert/strict";
import test from "node:test";
import { buildVerificationUrl, canonicalOrigin, isSameOrigin } from "../app/request-security.ts";

test("accepts a same-origin browser request", () => {
  assert.equal(
    isSameOrigin(
      new Request("https://jnsw.de/api/account", { headers: { origin: "https://jnsw.de" } }),
    ),
    true,
  );
});

test("rejects a request without Origin", () => {
  assert.equal(isSameOrigin(new Request("https://jnsw.de/api/account")), false);
});

test("rejects a cross-origin browser request", () => {
  assert.equal(
    isSameOrigin(
      new Request("https://jnsw.de/api/account", {
        headers: { origin: "https://attacker.example" },
      }),
    ),
    false,
  );
});

test("prefers a valid configured APP_ORIGIN over the incoming request host", () => {
  const req = new Request("https://preview.workers.dev/api/auth/login");
  assert.equal(canonicalOrigin(req, "https://jnsw.de/some-path"), "https://jnsw.de");
  assert.equal(
    buildVerificationUrl(req, "tok-123", "https://jnsw.de"),
    "https://jnsw.de/verify-email?token=tok-123",
  );
});

test("falls back to request origin when APP_ORIGIN is empty or invalid", () => {
  const req = new Request("http://localhost:3000/api/auth/register");
  assert.equal(canonicalOrigin(req, ""), "http://localhost:3000");
  assert.equal(canonicalOrigin(req, "javascript:alert(1)"), "http://localhost:3000");
});

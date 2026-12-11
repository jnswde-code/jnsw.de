import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  computeSha256Hex,
  decodeDocumentChunks,
  detectVaultAssetType,
  encodeDocumentChunks,
  isMp4MagicHeader,
  isPdfMagicHeader,
  parseByteRange,
  sanitizeAssetFileName,
  sanitizePdfFileName,
} from "../db/admin-documents-codec.ts";
import { CommunityAccount } from "../app/community/CommunityAccount.tsx";
import { AdminDocumentsVault } from "../app/admin/AdminDocumentsVault.tsx";
import { AdminPortal } from "../app/admin/AdminPortal.tsx";

function installDom() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://jnsw.de" });
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: dom.window.navigator,
  });
  Object.assign(globalThis, {
    window: dom.window,
    self: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Event: dom.window.Event,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
  return dom;
}

test("chunks and decodes binary payloads across multiple D1 chunks", () => {
  const payload = new Uint8Array(400_005);
  for (let i = 0; i < payload.length; i += 1) {
    payload[i] = (i * 31) & 0xff;
  }
  const chunks = encodeDocumentChunks(payload, 180 * 1024);
  assert.equal(chunks.length, 3);
  const restored = decodeDocumentChunks(chunks, payload.length);
  assert.deepEqual(restored, payload);
  assert.throws(() => decodeDocumentChunks(chunks, payload.length - 1), /Corrupted/);
});

test("validates PDF and MP4 magic bytes, filenames, and HTTP byte ranges", () => {
  assert.equal(isPdfMagicHeader(new TextEncoder().encode("%PDF-1.7\n")), true);
  assert.equal(isPdfMagicHeader(new TextEncoder().encode("<html>nope</html>")), false);
  assert.equal(isPdfMagicHeader(new Uint8Array([0x25, 0x50])), false);

  const mp4Header = new Uint8Array([
    0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32,
  ]);
  assert.equal(isMp4MagicHeader(mp4Header), true);
  assert.equal(isMp4MagicHeader(new TextEncoder().encode("%PDF-1.7")), false);
  assert.equal(detectVaultAssetType("demo.mp4", "video/mp4", mp4Header), "video/mp4");
  assert.equal(
    detectVaultAssetType("plan.pdf", "application/pdf", new TextEncoder().encode("%PDF-1.4")),
    "application/pdf",
  );
  assert.equal(
    detectVaultAssetType("fake.mp4", "video/mp4", new TextEncoder().encode("nope")),
    null,
  );

  assert.equal(
    sanitizePdfFileName("../geheim/Businessplan 2026:Start?.PDF"),
    ".._geheim_Businessplan-2026_Start_.PDF",
  );
  assert.equal(sanitizePdfFileName("notiz"), "notiz.pdf");
  assert.equal(sanitizePdfFileName("   "), "dokument.pdf");
  assert.equal(sanitizeAssetFileName("demo clip", "video/mp4"), "demo-clip.mp4");

  assert.deepEqual(parseByteRange("bytes=0-1", 1000), { start: 0, end: 1 });
  assert.deepEqual(parseByteRange("bytes=500-", 1000), { start: 500, end: 999 });
  assert.deepEqual(parseByteRange("bytes=-200", 1000), { start: 800, end: 999 });
  assert.equal(parseByteRange("bytes=1200-1500", 1000), "unsatisfiable");
  assert.equal(parseByteRange("items=0-5", 1000), null);
});

test("computes deterministic sha256 digests", async () => {
  const digest = await computeSha256Hex(new TextEncoder().encode("jnsw-test"));
  assert.match(digest, /^[0-9a-f]{64}$/);
  assert.equal(digest, await computeSha256Hex(new TextEncoder().encode("jnsw-test")));
});

test("keeps superadmin vault separated from community account view", async () => {
  const dom = installDom();
  const container = document.createElement("div");
  document.body.append(container);
  const root: Root = createRoot(container);
  try {
    await act(async () => {
      root.render(
        createElement(CommunityAccount, {
          initialUser: {
            displayName: "Jonas",
            status: "active",
            emailVerifiedAt: "2026-12-11T09:00:00.000Z",
          },
        }),
      );
    });
    assert.equal(container.querySelector('a[href="/community/dokumente"]'), null);
    assert.equal(container.querySelector('a[href="/admin"]'), null);
  } finally {
    await act(async () => {
      root.unmount();
    });
    dom.window.close();
  }
});

test("renders dedicated /admin login without registration and blocks non-superadmin accounts", async () => {
  const dom = installDom();
  const container = document.createElement("div");
  document.body.append(container);
  const root: Root = createRoot(container);
  try {
    await act(async () => {
      root.render(createElement(AdminPortal, { currentUser: null }));
    });
    assert.ok(container.querySelector('input[name="email"]'));
    assert.ok(container.querySelector('input[name="password"]'));
    assert.doesNotMatch(container.textContent ?? "", /Konto erstellen/);

    await act(async () => {
      root.render(
        createElement(AdminPortal, {
          currentUser: { displayName: "Max", role: "member", status: "active" },
        }),
      );
    });
    assert.match(container.textContent ?? "", /Keine Superadmin-Berechtigung/);
    assert.equal(container.querySelector('input[name="password"]'), null);
  } finally {
    await act(async () => {
      root.unmount();
    });
    dom.window.close();
  }
});

test("renders AdminDocumentsVault with document entries and upload form", async () => {
  const dom = installDom();
  const container = document.createElement("div");
  document.body.append(container);
  const root: Root = createRoot(container);
  try {
    await act(async () => {
      root.render(
        createElement(AdminDocumentsVault, {
          userDisplayName: "Jonas",
          initialDocuments: [
            {
              id: "doc-1",
              title: "Businessplan A",
              category: "businessplan",
              summary: "Phase 1 M1-M12",
              fileName: "businessplan-a.pdf",
              contentType: "application/pdf",
              size: 975462,
              sha256: "abc",
              createdAt: "2026-12-11T10:00:00.000Z",
            },
            {
              id: "vid-1",
              title: "Demo-Clip 1",
              category: "marketing",
              summary: "Silent MP4",
              fileName: "clip-1.mp4",
              contentType: "video/mp4",
              size: 4200000,
              sha256: "def",
              createdAt: "2026-12-11T12:00:00.000Z",
            },
          ],
        }),
      );
    });
    assert.match(container.textContent ?? "", /Businessplan A/);
    assert.match(container.textContent ?? "", /Demo-Clip 1/);
    assert.match(container.textContent ?? "", /Abspielen/);
    assert.ok(container.querySelector('a[href="/api/admin/documents/doc-1"]'));
    assert.ok(container.querySelector('a[href="/api/admin/documents/doc-1?download=1"]'));
    assert.ok(container.querySelector('a[href="/api/admin/documents/vid-1?download=1"]'));
    assert.ok(container.querySelector('input[type="file"][name="file"]'));
  } finally {
    await act(async () => {
      root.unmount();
    });
    dom.window.close();
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { argumente, empfaenger, envDatei, main } from "../scripts/core-team-mail.mjs";
import {
  coreTeamWelcomeEmail,
  emailServiceApiBody,
  LEADS_APP_URL,
  verificationEmail,
} from "../app/mail-message";

test("Begrüßungsmail enthält Pflichtteile in Text und HTML", () => {
  const mail = coreTeamWelcomeEmail("a@example.org", { name: "Ibo" });
  assert.equal(mail.subject, "Willkommen im Core-Team von JNSW.DE");
  for (const teil of ["Hallo Ibo,", LEADS_APP_URL, "30 Tage", "Home-Bildschirm"]) {
    assert.ok(mail.text.includes(teil), `Text: ${teil}`);
    assert.ok(mail.html.includes(teil), `HTML: ${teil}`);
  }
  assert.ok(mail.html.includes("ZUR LEADS-APP →"));
  assert.ok(mail.html.includes("JNSW.DE / CORE-TEAM"));
  assert.ok(mail.html.includes("#b8ff62"));
  assert.equal(LEADS_APP_URL, "https://leads.jnsw.de/leads/app");
});

test("Anrede ist ohne Namen neutral", () => {
  const mail = coreTeamWelcomeEmail("a@example.org");
  assert.ok(mail.text.startsWith("Hallo,\n"));
  assert.ok(mail.html.includes("Hallo,<br />"));
});

test("Name und URL werden im HTML escaped", () => {
  const mail = coreTeamWelcomeEmail("a@example.org", {
    name: `<script>alert("x")</script> & Co`,
    appUrl: `https://x.example/a?b=1&c="2"<3>`,
  });
  assert.ok(!mail.html.includes("<script>"));
  assert.ok(mail.html.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; Co"));
  assert.ok(mail.html.includes(`href="https://x.example/a?b=1&amp;c=&quot;2&quot;&lt;3&gt;"`));
});

test("Bestätigungsmail bleibt unverändert", () => {
  const mail = verificationEmail("a@b.de", `https://x.de/v?a=1&b="2"<3>`);
  const hash = (s: string) => createHash("sha256").update(s).digest("hex");
  assert.equal(hash(mail.html), "5b3cc204eba4d8ac5f0c8eae1df3889cb03d6293f351f41898e98364dd43b621");
  assert.equal(hash(mail.text), "2b2bf1bd3a1d65eaaf02fb26f1d75f1f7e82336d0274595f2240fc9dc502baa4");
});

test("REST-Body trägt Absender service@jnsw.de", () => {
  const body = emailServiceApiBody(coreTeamWelcomeEmail("a@example.org"), "service@jnsw.de");
  assert.equal(body.from.address, "service@jnsw.de");
  assert.equal(body.to, "a@example.org");
});

test("Skript: Empfänger und Argumente", () => {
  assert.deepEqual(empfaenger("a@example.org:Anna Berta"), {
    to: "a@example.org",
    name: "Anna Berta",
  });
  assert.deepEqual(empfaenger("a@example.org"), { to: "a@example.org", name: undefined });
  assert.throws(() => empfaenger("kein-empfaenger"), /Ungültige Empfängeradresse/);
  const opt = argumente(["--an", "a@example.org:A", "--an", "b@example.org", "--senden"]);
  assert.equal(opt.an.length, 2);
  assert.equal(opt.senden, true);
  assert.equal(argumente(["--an", "a@example.org"]).senden, false);
  assert.throws(() => argumente(["--unbekannt"]), /Unbekanntes Argument/);
});

test("Skript: Fehlermeldungen nennen keine Adresse", () => {
  assert.throws(
    () => empfaenger("geheim@@example.org"),
    (e: Error) => !e.message.includes("geheim"),
  );
});

test("Skript liest .env-Zeilen", () => {
  const w = envDatei(
    `# Kommentar\nCLOUDFLARE_ACCOUNT_ID=abc\nexport CLOUDFLARE_EMAIL_API_TOKEN="tok en"\n`,
  );
  assert.equal(w.CLOUDFLARE_ACCOUNT_ID, "abc");
  assert.equal(w.CLOUDFLARE_EMAIL_API_TOKEN, "tok en");
});

async function mitFetch(
  antworten: Array<Response | Error>,
  lauf: (aufrufe: RequestInit[]) => Promise<void>,
) {
  const original = globalThis.fetch;
  const aufrufe: RequestInit[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    aufrufe.push(init ?? {});
    const a = antworten[aufrufe.length - 1];
    if (a instanceof Error) throw a;
    return a;
  }) as typeof fetch;
  const fehlerAusgabe = console.error;
  const ausgabe = console.log;
  console.error = () => {};
  console.log = () => {};
  try {
    await lauf(aufrufe);
  } finally {
    globalThis.fetch = original;
    console.error = fehlerAusgabe;
    console.log = ausgabe;
  }
}

async function envPfad() {
  const dir = await mkdtemp(path.join(os.tmpdir(), "ctm-"));
  const datei = path.join(dir, "mail.env");
  await writeFile(datei, "CLOUDFLARE_ACCOUNT_ID=acc\nCLOUDFLARE_EMAIL_API_TOKEN=tok\n");
  return datei;
}

const ok = () => Response.json({ success: true });

test("Skript: Versand hat eine Frist, Netzfehler brechen nicht ab", async () => {
  const env = await envPfad();
  const args = ["--senden", "--env", env, "--an", "a@example.org", "--an", "b@example.org"];
  await mitFetch([new Error("ECONNRESET"), ok()], async (aufrufe) => {
    assert.equal(await main(args), 1);
    assert.equal(aufrufe.length, 2, "zweiter Empfänger wird trotz Netzfehler versucht");
    for (const a of aufrufe) assert.ok(a.signal, "fetch bekommt ein Abbruchsignal");
  });
});

test("Skript: Ausnahme bei einem Empfänger lässt die übrigen nicht ungesendet", async () => {
  const env = await envPfad();
  const args = [
    "--senden",
    "--env",
    env,
    "--an",
    "a@example.org",
    "--an",
    "b@example.org",
    "--an",
    "c@example.org",
  ];
  await mitFetch([ok(), new TypeError("fetch failed"), ok()], async (aufrufe) => {
    assert.equal(await main(args), 1);
    assert.equal(aufrufe.length, 3);
  });
  await mitFetch([ok(), ok(), ok()], async () => {
    assert.equal(await main(args), 0);
  });
});

test("Skript: Fehlermeldung nennt den Empfängerindex, nicht die Zahl der Erfolge", async () => {
  const env = await envPfad();
  const args = ["--senden", "--env", env, "--an", "a@example.org", "--an", "b@example.org"];
  const original = globalThis.fetch;
  const meldungen: string[] = [];
  const fehlerAusgabe = console.error;
  const ausgabe = console.log;
  console.error = (m: string) => meldungen.push(String(m));
  console.log = () => {};
  globalThis.fetch = (async () =>
    Response.json({ success: false }, { status: 500 })) as typeof fetch;
  try {
    assert.equal(await main(args), 1);
  } finally {
    globalThis.fetch = original;
    console.error = fehlerAusgabe;
    console.log = ausgabe;
  }
  assert.deepEqual(meldungen, [
    "Empfänger 1: abgelehnt (HTTP 500)",
    "Empfänger 2: abgelehnt (HTTP 500)",
  ]);
  assert.ok(meldungen.every((m) => !m.includes("@")));
});

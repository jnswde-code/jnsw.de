import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { argumente, empfaenger, envDatei } from "../scripts/core-team-mail.mjs";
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
  assert.equal(hash(mail.html), "a7131c8ad6d87158c490c8e78fedac01801619ca76a85111a0ec5d56e4decdf0");
  assert.equal(hash(mail.text), "3d4ec3eeec31af3c9ebe1b1dc53248243198ebd46fa88df21617c93278646373");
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

// Begrüßungsmail ans Core-Team (docs/email-versand.md), einmaliger Versand über die REST-API
// von Cloudflare Email Service. Empfänger stehen nur im Aufruf, nie im Repo und nie im Log.
//
//   node scripts/core-team-mail.mjs --an a@example.org:Anna --an b@example.org [--vorschau-name Ibo]
//       schreibt nur die HTML-Vorschau (Standard /tmp/core-team-mail.html), sendet nichts
//   node scripts/core-team-mail.mjs --an a@example.org:Anna --senden
//       sendet je Empfänger eine Mail von service@jnsw.de
//
// Secrets CLOUDFLARE_ACCOUNT_ID und CLOUDFLARE_EMAIL_API_TOKEN aus der Umgebung, sonst aus der
// Datei --env <pfad> (Standard ~/.config/jnsw.de/mail.env, Zeilen NAME=wert). Braucht Node 24
// (lädt app/mail-message.ts direkt).
import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { coreTeamWelcomeEmail, DEFAULT_SENDER, emailServiceApiBody } from "../app/mail-message.ts";

const API = "https://api.cloudflare.com/client/v4";
const STANDARD_ENV = path.join(os.homedir(), ".config", "jnsw.de", "mail.env");
const STANDARD_VORSCHAU = path.join(os.tmpdir(), "core-team-mail.html");

/** `mail[:Name]` → { to, name }. Der Name darf Doppelpunkte enthalten. */
export function empfaenger(wert) {
  const text = String(wert ?? "").trim();
  const i = text.indexOf(":");
  const to = (i < 0 ? text : text.slice(0, i)).trim();
  const name = i < 0 ? "" : text.slice(i + 1).trim();
  if (!/^[^\s@:]+@[^\s@:]+\.[^\s@:]+$/.test(to)) throw new Error("Ungültige Empfängeradresse");
  return { to, name: name || undefined };
}

export function argumente(argv) {
  const opt = { an: [], senden: false, env: STANDARD_ENV, vorschau: STANDARD_VORSCHAU };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const wert = () => {
      if (i + 1 >= argv.length) throw new Error(`${a} braucht einen Wert`);
      return argv[++i];
    };
    if (a === "--an") opt.an.push(empfaenger(wert()));
    else if (a === "--senden") opt.senden = true;
    else if (a === "--env") opt.env = wert();
    else if (a === "--vorschau") opt.vorschau = wert();
    else if (a === "--vorschau-name") opt.vorschauName = wert();
    else throw new Error(`Unbekanntes Argument: ${a}`);
  }
  return opt;
}

/** NAME=wert-Zeilen einer .env; Kommentare und Anführungszeichen werden entfernt. */
export function envDatei(inhalt) {
  const werte = {};
  for (const zeile of String(inhalt).split(/\r?\n/)) {
    const m = /^\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(zeile);
    if (m) werte[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
  }
  return werte;
}

async function geheimnisse(opt) {
  let datei = {};
  try {
    datei = envDatei(await readFile(opt.env, "utf8"));
  } catch {
    // Datei fehlt: nur die Umgebung zählt.
  }
  const hole = (n) => process.env[n] || datei[n] || "";
  return { accountId: hole("CLOUDFLARE_ACCOUNT_ID"), token: hole("CLOUDFLARE_EMAIL_API_TOKEN") };
}

const FRIST_MS = 15_000;

/** null bei Erfolg, sonst HTTP-Status oder "Netzfehler"/"Zeitüberschreitung" (nie die Adresse). */
export async function senden(nachricht, { accountId, token }, frist = FRIST_MS) {
  try {
    const antwort = await fetch(
      `${API}/accounts/${encodeURIComponent(accountId)}/email/sending/send`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(emailServiceApiBody(nachricht, DEFAULT_SENDER)),
        signal: AbortSignal.timeout(frist),
      },
    );
    const ergebnis = await antwort.json().catch(() => null);
    return antwort.ok && ergebnis?.success === true ? null : antwort.status;
  } catch (error) {
    return error instanceof Error && error.name === "TimeoutError"
      ? "Zeitüberschreitung"
      : "Netzfehler";
  }
}

export async function main(argv) {
  const opt = argumente(argv);
  const vorlage = (to, name) => coreTeamWelcomeEmail(to, { name });

  if (!opt.senden) {
    const name = opt.vorschauName ?? opt.an[0]?.name;
    await writeFile(opt.vorschau, vorlage("vorschau@example.invalid", name).html, "utf8");
    console.log(`Vorschau geschrieben: ${opt.vorschau} (nichts gesendet)`);
    return 0;
  }
  if (!opt.an.length) throw new Error("--senden braucht mindestens ein --an");
  const geheim = await geheimnisse(opt);
  const fehlend = [
    !geheim.accountId && "CLOUDFLARE_ACCOUNT_ID",
    !geheim.token && "CLOUDFLARE_EMAIL_API_TOKEN",
  ].filter(Boolean);
  if (fehlend.length) throw new Error(`Fehlt in Umgebung oder ${opt.env}: ${fehlend.join(", ")}`);

  let ok = 0;
  for (const [index, { to, name }] of opt.an.entries()) {
    const fehler = await senden(vorlage(to, name), geheim);
    if (fehler === null) ok++;
    else
      console.error(
        `Empfänger ${index + 1}: ${typeof fehler === "number" ? `abgelehnt (HTTP ${fehler})` : fehler}`,
      );
  }
  console.log(`gesendet an ${ok}/${opt.an.length}`);
  return ok === opt.an.length ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (error) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    },
  );
}

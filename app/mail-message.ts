export const DEFAULT_SENDER = "service@jnsw.de";
export const SENDER_NAME = "JNSW.DE";

export type OutgoingEmail = { to: string; subject: string; text: string; html: string };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

type EmailShell = {
  title: string;
  label: string;
  eyebrow: string;
  /** HTML der Überschrift (bereits escaped). */
  headingHtml: string;
  /** HTML des Einleitungstexts (bereits escaped). */
  introHtml: string;
  buttonUrl: string;
  buttonLabel: string;
  /** HTML des Hinweises unter dem Knopf (bereits escaped). */
  noteHtml: string;
};

/** Gemeinsames dunkles Gerüst aller Mails: Kopf, Überschrift, Text, Knopf, Hinweis, Fußzeile. */
function emailShellHtml(shell: EmailShell) {
  const safeUrl = escapeHtml(shell.buttonUrl);
  return `<!doctype html><html lang="de"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="color-scheme" content="dark" /><meta name="supported-color-schemes" content="dark" /><title>${shell.title}</title></head><body style="margin:0;padding:0;background:#08080a;color:#f4f0e7;font-family:Manrope,Arial,sans-serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#08080a;"><tr><td style="padding:32px 20px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;margin:0 auto;background:#0d0d10;border:1px solid #2a2a30;"><tr><td style="padding:32px 32px 24px;border-bottom:1px solid #2a2a30;font-family:'DM Mono',Consolas,monospace;font-size:12px;letter-spacing:.08em;line-height:1.4;color:#b8ff62;">${shell.label}</td></tr><tr><td style="padding:40px 32px 32px;"><p style="margin:0 0 16px;font-family:'DM Mono',Consolas,monospace;font-size:12px;letter-spacing:.08em;line-height:1.4;color:#aaa8a2;">${shell.eyebrow}</p><h1 style="margin:0 0 20px;color:#f4f0e7;font-family:Manrope,Arial,sans-serif;font-size:36px;font-weight:700;letter-spacing:-.04em;line-height:1.05;">${shell.headingHtml}</h1><p style="margin:0 0 28px;color:#d0cec8;font-size:16px;line-height:1.6;">${shell.introHtml}</p><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td style="background:#b8ff62;"><a href="${safeUrl}" style="display:inline-block;padding:14px 20px;color:#08080a;font-family:'DM Mono',Consolas,monospace;font-size:13px;font-weight:700;letter-spacing:.02em;line-height:1.2;text-decoration:none;">${shell.buttonLabel}</a></td></tr></table><p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #2a2a30;color:#aaa8a2;font-size:13px;line-height:1.6;">${shell.noteHtml}</p></td></tr><tr><td style="padding:24px 32px;background:#15151a;border-top:1px solid #2a2a30;color:#aaa8a2;font-family:'DM Mono',Consolas,monospace;font-size:11px;letter-spacing:.03em;line-height:1.6;">JNSW.DE · Niederrhein / NRW<br /><a href="mailto:hello@jnsw.de" style="color:#f4f0e7;text-decoration:underline;">hello@jnsw.de</a></td></tr></table></td></tr></table></body></html>`;
}

function verificationEmailHtml(verificationUrl: string) {
  return emailShellHtml({
    title: "E-Mail-Adresse bestätigen · JNSW.DE",
    label: "JNSW.DE / KONTO",
    eyebrow: "REGISTRIERUNG",
    headingHtml: `Bestätige deine<br />E-Mail-Adresse<span style="color:#b8ff62;">.</span>`,
    introHtml:
      "Willkommen bei JNSW.DE. Dieser Klick bestätigt deine E-Mail-Adresse, schaltet dein Konto frei und führt dich zur Community.",
    buttonUrl: verificationUrl,
    buttonLabel: "E-MAIL-ADRESSE BESTÄTIGEN →",
    noteHtml:
      "Der Link ist 24 Stunden gültig und kann nur einmal verwendet werden. Falls du kein Konto erstellt hast, kannst du diese E-Mail ignorieren.",
  });
}

export function verificationEmail(to: string, verificationUrl: string): OutgoingEmail {
  return {
    to,
    subject: "Bestätige deine E-Mail-Adresse für JNSW.DE",
    text: `Willkommen bei JNSW.DE.

Bestätige deine E-Mail-Adresse, schalte dein Konto frei und gelange zur Community:
${verificationUrl}

Der Link ist 24 Stunden gültig und kann nur einmal verwendet werden. Falls du kein Konto erstellt hast, kannst du diese E-Mail ignorieren.

JNSW.DE · Niederrhein / NRW
hello@jnsw.de`,
    html: verificationEmailHtml(verificationUrl),
  };
}

export const LEADS_APP_URL = "https://leads.jnsw.de/leads/app";

/** Begrüßung für das Core-Team: Knopf zur Leads-App und Erklärung der Anmeldung per Code. */
export function coreTeamWelcomeEmail(
  to: string,
  { name, appUrl = LEADS_APP_URL }: { name?: string; appUrl?: string } = {},
): OutgoingEmail {
  const cleanName = name?.trim() ?? "";
  const greeting = cleanName ? `Hallo ${cleanName},` : "Hallo,";
  const intro =
    "schön, dass du dabei bist: Du gehörst ab jetzt zum Core-Team von JNSW.DE und hast Zugang zur Leads-App.";
  const how =
    "So meldest du dich an: Gib in der Leads-App deine eigene E-Mail-Adresse ein. Cloudflare schickt dir einen Code per E-Mail. Trage ihn ein, danach bleibst du 30 Tage angemeldet.";
  const phone =
    "Auf dem iPhone kannst du die App zum Home-Bildschirm hinzufügen (Teilen-Symbol, „Zum Home-Bildschirm“).";
  return {
    to,
    subject: "Willkommen im Core-Team von JNSW.DE",
    text: `${greeting}

${intro}

Zur Leads-App:
${appUrl}

${how}

${phone}

JNSW.DE · Niederrhein / NRW
hello@jnsw.de`,
    html: emailShellHtml({
      title: "Willkommen im Core-Team · JNSW.DE",
      label: "JNSW.DE / CORE-TEAM",
      eyebrow: "WILLKOMMEN",
      headingHtml: `Willkommen im<br />Core-Team<span style="color:#b8ff62;">.</span>`,
      introHtml: `${escapeHtml(greeting)}<br /><br />${escapeHtml(intro)}`,
      buttonUrl: appUrl,
      buttonLabel: "ZUR LEADS-APP →",
      noteHtml: `${escapeHtml(how)}<br /><br />${escapeHtml(phone)}`,
    }),
  };
}

/** Body for POST /accounts/{account_id}/email/sending/send (Cloudflare Email Service REST API). */
export function emailServiceApiBody(message: OutgoingEmail, from: string) {
  return {
    from: { address: from, name: SENDER_NAME },
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  };
}

/** Message for the Workers `send_email` binding (`env.EMAIL.send(...)`). */
export function emailBindingMessage(message: OutgoingEmail, from: string) {
  return {
    from: { email: from, name: SENDER_NAME },
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  };
}

import type { Metadata } from "next";
import { LegalPage } from "../LegalPage";

export const metadata: Metadata = {
  title: "Datenschutz | JNSW.DE",
  description: "Datenschutzhinweise gemäß DSGVO für den Besuch und die Nutzung von JNSW.DE.",
};

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz">
      <h2>1. Verantwortlicher und Kontakt</h2>
      <p>
        Jonas Wrede, Bozener Straße 5, 41063 Mönchengladbach, Deutschland, E-Mail:{" "}
        <a href="mailto:jnswde@icloud.com">jnswde@icloud.com</a> (Projektkontakt:{" "}
        <a href="mailto:hello@jnsw.de">hello@jnsw.de</a>).
      </p>

      <h2>2. Hosting und Serverprotokolle</h2>
      <p>
        Diese Website wird über Cloudflare Workers (Cloudflare Germany GmbH / Cloudflare, Inc.)
        ausgeliefert. Bei jedem Aufruf werden technisch erforderliche Verbindungsdaten (z. B.
        IP-Adresse, Zeitpunkt, aufgerufene URL) zur sicheren Bereitstellung verarbeitet (Art. 6 Abs.
        1 lit. f DSGVO).
      </p>

      <h2>3. Kontaktaufnahme per E-Mail</h2>
      <p>
        Wenn Sie uns per E-Mail (<a href="mailto:jnswde@icloud.com">jnswde@icloud.com</a> oder{" "}
        <a href="mailto:hello@jnsw.de">hello@jnsw.de</a>) eine Anfrage senden, verarbeiten wir Ihre
        Angaben zur Bearbeitung der Anfrage und möglicher Rückfragen (Art. 6 Abs. 1 lit. b bzw. f
        DSGVO).
      </p>

      <h2>4. Lokale Werkzeuge &amp; Darstellung</h2>
      <p>
        Auf der Startseite wird auf Tracking- und Marketing-Cookies verzichtet. Eine gewählte
        Farbschema-Einstellung (Hell / Dunkel / System) wird ausschließlich lokal im Browser
        (`localStorage`) gespeichert. Die unter <code>/tools</code> bereitgestellte PDF-Werkbank
        verarbeitet PDF-Dateien lokal im Browser ohne Server-Upload.
      </p>

      <h2>5. Konten &amp; E-Mail-Versand (sofern genutzt)</h2>
      <p>
        Soweit geschützte Kontofunktionen aktiviert sind, werden Bestätigungs-E-Mails über
        Cloudflare Email Service (ohne Öffnungs-/Klick-Tracking) versendet und Sitzungen über das
        technisch notwendige Cookie <code>jnsw_session</code> verwaltet.
      </p>

      <h2>6. Ihre Rechte</h2>
      <p>
        Ihnen stehen die Rechte auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung
        (Art. 17 DSGVO), Einschränkung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO),
        Widerspruch (Art. 21 DSGVO) sowie Beschwerde bei der zuständigen
        Datenschutz-Aufsichtsbehörde (z. B. LDI NRW) zu.
      </p>
    </LegalPage>
  );
}

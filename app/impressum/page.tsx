import type { Metadata } from "next";
import { LegalPage } from "../LegalPage";

export const metadata: Metadata = {
  title: "Impressum | JNSW.DE",
  description: "Anbieterkennzeichnung und rechtliche Pflichtangaben gemäß § 5 DDG für JNSW.DE.",
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>Jonas Wrede (JNSW.DE)</p>

      <h2>Ladungsfähige Anschrift</h2>
      <p>
        Bozener Straße 5
        <br />
        41063 Mönchengladbach
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:jnswde@icloud.com">jnswde@icloud.com</a>
        <br />
        Projektkontakt: <a href="mailto:hello@jnsw.de">hello@jnsw.de</a>
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Das Angebot richtet sich ausschließlich an Unternehmer (§ 14 BGB). Zur Teilnahme an einem
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir nicht
        verpflichtet und nicht bereit.
      </p>
    </LegalPage>
  );
}

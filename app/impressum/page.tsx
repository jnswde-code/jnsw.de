import type { Metadata } from "next";
import { LegalPage } from "../LegalPage";

export const metadata: Metadata = {
  title: "Impressum | JNSW.DE",
  robots: { index: false, follow: false },
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Verantwortlicher Betreiber / Inhaber: [Vollständiger Name bzw. nach Eintragung korrekte
        Firmierung mit Rechtsformzusatz ergänzen – vor Abschluss der Gründung keine
        Kapitalgesellschaft nennen].
      </p>

      <h2>Ladungsfähige Anschrift</h2>
      <p>[Straße, Hausnummer, PLZ, Ort ergänzen].</p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:hello@jnsw.de">hello@jnsw.de</a>
        <br />
        Telefon: [Bestätigte Telefonnummer ergänzen].
      </p>

      <h2>Umsatzsteuer-ID &amp; Registerangaben</h2>
      <p>[Soweit vorhanden: USt-IdNr. gemäß § 27a UStG sowie etwaige Registerangaben ergänzen].</p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Das Angebot richtet sich ausschließlich an Unternehmer (§ 14 BGB). Zur Teilnahme an einem
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir nicht
        verpflichtet und nicht bereit.
      </p>
    </LegalPage>
  );
}

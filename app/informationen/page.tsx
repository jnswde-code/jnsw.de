import type { Metadata } from "next";
import Link from "next/link";
import { SectionPage } from "../SectionPage";

export const metadata: Metadata = {
  title: "Informationen & Arbeitsweise | JNSW.DE",
  description:
    "Wie JNSW.DE digitale Anfrage-, Termin- und Kundenprozesse für kleine und mittlere Betriebe umsetzt.",
};

export default function InformationenPage() {
  return (
    <SectionPage
      label="Informationen"
      title={
        <>
          Schlank gestartet.
          <br />
          <em>Klar</em> strukturiert
        </>
      }
      intro={
        <>
          Alle Informationen zu unserer Arbeitsweise, den vier festen Leistungspaketen und dem
          unverbindlichen 20-Min-Prozesscheck stehen direkt auf der{" "}
          <Link href="/#ueber-uns">Startseite</Link>.
        </>
      }
    />
  );
}

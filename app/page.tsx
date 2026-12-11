import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "./SiteNav";

export const metadata: Metadata = {
  title: "JNSW.DE — Digitale Anfrage-, Termin- & Kundenprozesse für KMU",
  description:
    "Wir bauen strukturierte Websites, digitale Terminstrecken und klickbare Konzept-Prototypen für kleine und mittlere Betriebe am Niederrhein und in NRW.",
};

const problemCards = [
  {
    index: "01",
    title: "Anfragen gehen im Alltag unter",
    text: "Kunden rufen während der Arbeit an oder schreiben unstrukturierte Mails. Rückrufe verzögern sich – gute Aufträge wandern zur Konkurrenz.",
  },
  {
    index: "02",
    title: "Unklare Angebote kosten Monate",
    text: "Bei individuellen Wünschen wird oft wochenlang geredet, bevor überhaupt sichtbar ist, was gebaut werden soll und was es am Ende kostet.",
  },
  {
    index: "03",
    title: "Zu viel Overhead für einfache Lösungen",
    text: "Wer eine klare Website oder eine saubere Termin- und Vorqualifizierungsstrecke braucht, möchte kein IT-Großprojekt, sondern eine Lösung für den Alltag.",
  },
];

const workPrinciples = [
  {
    index: "01",
    title: "Analyse statt Bauchgefühl",
    text: "Für unsere Vorbereitung nutzen wir ein eigens entwickeltes, KI-gestütztes Analyse- und Strukturierungssystem im Hintergrund. Damit erfassen wir Anforderungen und offene Rückfragen in Minuten statt in tagelangen Workshops – die fachliche Prüfung bleibt dabei immer persönlich.",
  },
  {
    index: "02",
    title: "Klickbares Konzept vor blindem Festpreis",
    text: "Sobald es über eine Standard-Website hinausgeht (z. B. eigenes Kundenportal oder internes CRM), verkaufen wir keine Katze im Sack. Sie erhalten zuerst in 5 bis 7 Tagen ein konkretes Scope- und Klick-Konzept zum Anfassen.",
  },
  {
    index: "03",
    title: "Umsetzung in Tagen statt Monaten",
    text: "Klare Bausteine, feste Korrekturrunden und definierte Grenzen sorgen dafür, dass Ihre Lösung zügig live geht – statt monatelang im Entwurfsstatus zu hängen.",
  },
];

const packages = [
  {
    tag: "Paket A",
    name: "Web-Visitenkarte / Onepager",
    price: "950 € netto",
    meta: "7 Tage · 50 % Start / 50 % Livegang",
    audience:
      "Lokale Betriebe und Dienstleister ohne Website oder mit stark veralteter Seite, die schnell seriös gefunden werden wollen.",
    deliverables:
      "Strukturierter Onepager (Leistungen, Profil, Standort, Kontakt), mobiloptimiertes Design, saubere Anfrage-Möglichkeit, 1 definierte Korrekturrunde, technische Grundeinrichtung.",
    accent: false,
  },
  {
    tag: "Paket B",
    name: "KMU- / Praxis-Website",
    price: "2.400 € netto",
    meta: "18 Tage · 50 % Start / 50 % Abnahme",
    audience:
      "Betriebe und Praxen mit mehreren Leistungsbereichen, Team-Vorstellung und Bedarf an klarer Kundenführung.",
    deliverables:
      "Mehrseitige Unternehmens- oder Praxis-Website (Startseite, Leistungen, Team/Über uns, Kontakt), klare Nutzerführung zur Anfrage, 2 definierte Vorlagen- und Korrekturrunden, Übergabe & Einweisung.",
    accent: false,
  },
  {
    tag: "Paket C",
    name: "Relaunch + Anfrage- & Terminstrecke",
    price: "3.900 € netto",
    meta: "28 Tage · 40 % Start / 30 % Entwurf / 30 % Live",
    audience:
      "Betriebe mit hohem Telefonaufkommen, die Anfragen digital vorqualifizieren und Termine strukturiert vergeben möchten.",
    deliverables:
      "Kompletter Website-Relaunch inkl. geführter Anfrage- und Termin-Vorqualifizierung, strukturierte Übergabe der Anfragen (z. B. E-Mail/Kalenderexport), 2 Korrekturrunden, Livegang-Begleitung.",
    accent: false,
  },
  {
    tag: "Paket D · Einstieg für Individual-Tools",
    name: "Bezahlter Scope & Klick-Konzept",
    price: "950 € – 1.400 € netto",
    meta: "5–7 Tage · 50 % Start / 50 % Übergabe (500 € bei Phase 2 anrechenbar)",
    audience:
      "Unternehmen mit individuellen Anforderungen – z. B. eigene CRM-Oberflächen, interne Tools oder spezielle Kundenabläufe.",
    deliverables:
      "Strukturierte Prozessanalyse, klickbarer Funktions-Prototyp zum Testen im Browser, klare Abgrenzung der Ausbaustufen und ein belastbarer Festpreis für Phase 2.",
    accent: true,
  },
];

const processSteps = [
  {
    step: "01",
    title: "20-Min-Prozesscheck (unverbindlich)",
    text: "Wir schauen gemeinsam auf Ihre aktuelle Anfrage-, Termin- oder Kundensituation und ordnen ein, ob ein Standardpaket (A–C) passt oder ein Klick-Konzept (D) sinnvoll ist.",
  },
  {
    step: "02",
    title: "Klares Angebot & Projektstart",
    text: "Sie erhalten ein schriftliches Angebot mit festem Leistungsumfang, Ausschlussliste und klarem Liefertermin. Mit Eingang der Anzahlung reservieren wir Ihren Umsetzungsblock.",
  },
  {
    step: "03",
    title: "Zuarbeit & schneller Entwurf",
    text: "Sie liefern Logo, Basisinfos und Freigaben binnen 5 Werktagen zu. Auf Basis unserer strukturierten Vorarbeit sehen Sie innerhalb weniger Tage den ersten Entwurf oder Klick-Prototypen.",
  },
  {
    step: "04",
    title: "Feinschliff, Abnahme & Livegang",
    text: "Nach den vereinbarten Korrekturrunden nehmen Sie die fertige Lösung ab. Wir begleiten den Livegang – und betreuen den Betrieb auf Wunsch dauerhaft weiter.",
  },
];

const faqs = [
  {
    q: "Warum sollten wir mit einem jungen Startup arbeiten statt mit einer etablierten Agentur?",
    a: "Bei uns landen Sie nicht bei wechselnden Junior-Betreuern oder in langen Ticket-Warteschleifen. Sie arbeiten direkt mit dem Entwickler und Konzeptioner zusammen. Sie bekommen schlanke Entscheidungen, feste Pakete ohne Agentur-Zuschlag und ein System im Hintergrund, mit dem wir Ergebnisse zügig umsetzen.",
  },
  {
    q: "Wie schaffen Sie die Umsetzung in Tagen statt Monaten?",
    a: "Weil wir keine unklaren „Wir bauen alles“-Projekte annehmen. Jede Aufgabe startet in einem festen Paket oder mit einem 7-Tage-Klick-Konzept. Unser eigenes Analyse- und Strukturierungssystem hilft uns zudem, Anforderungen sofort sauber aufzubereiten, statt Wochen in Abstimmungsdokumenten zu verlieren.",
  },
  {
    q: "Gibt es versteckte Kosten oder Pflicht-Abos?",
    a: "Nein. Die Pakete A bis D sind klare Einmalpreise. Domains oder Drittlizenzen laufen auf Ihren Namen, damit Sie jederzeit die volle Kontrolle behalten. Eine laufende Betreuung ab 79 € netto im Monat ist optional – sinnvoll, wenn Sie Updates und Kleinänderungen nicht selbst übernehmen möchten.",
  },
  {
    q: "Wie gehen Sie mit Datenschutz, DSGVO und KI um?",
    a: "Pragmatisch und sauber: Auf dieser Website verzichten wir auf unnötiges Tracking. Wenn wir für Sie produktive Systeme einrichten, arbeiten wir mit klar dokumentierten Auftragsverarbeitern und den erforderlichen Verträgen (AVV). Vertrauliche Kundenunterlagen werden nicht zum Training öffentlicher KI-Modelle verwendet. Rechtstexte (Impressum/Datenschutz/Branchenvorgaben) werden grundsätzlich durch Sie bzw. Ihren Rechtsbeistand freigegeben.",
  },
  {
    q: "Was passiert, wenn wir ein individuelles Tool oder CRM brauchen?",
    a: "Dafür gibt es Paket D („Scope & Klick-Konzept“ für 950 € – 1.400 € netto). Statt blind einen fünfstelligen Preis zu schätzen, entwickeln wir in 5 bis 7 Tagen einen klickbaren Prototypen und einen verbindlichen Umsetzungsplan. Beauftragen Sie danach die Umsetzung, rechnen wir 500 € davon voll an.",
  },
];

export default function Home() {
  return (
    <main className="scroll-platform">
      <header className="site-header">
        <SiteNav />
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <p className="eyebrow">
            JNSW.DE · NIEDERRHEIN / NRW
            <br />
            DIGITALE ANFRAGE-, TERMIN- &amp; KUNDENPROZESSE FÜR KMU
          </p>
          <h1>
            Digitale Prozesse.
            <br />
            Klar <em>umgesetzt.</em>
            <span>.</span>
          </h1>
          <div className="hero-note">
            <p>
              Wir bauen strukturierte Websites, digitale Terminstrecken und klickbare
              Konzept-Prototypen für kleine und mittlere Betriebe – direkt, mit festen Preisen und
              in Tagen statt Monaten.
            </p>
            <div className="hero-actions">
              <a className="cta-primary" href="#kontakt">
                20-Min-Prozesscheck anfragen →
              </a>
              <a className="cta-secondary" href="#ueber-uns">
                Wie wir arbeiten
              </a>
            </div>
          </div>
        </div>
        <div className="hero-footer">
          <span>© 2026 JNSW.DE</span>
          <span>Niederrhein / NRW</span>
          <a href="mailto:hello@jnsw.de?subject=Anfrage%2020-Min-Prozesscheck">hello@jnsw.de</a>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
      </section>

      <section
        className="platform-section platform-tools"
        id="problem"
        aria-labelledby="problem-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">01 / Ausgangslage</p>
          <div>
            <h2 id="problem-title">
              Zwischen Großagentur und <em>Zettelwirtschaft.</em>
            </h2>
            <p>
              Viele inhabergeführte Betriebe und Praxen kennen das Dilemma: lange Vorlaufzeiten und
              hohe Budgets bei klassischen Agenturen – oder Anfragen, die zwischen Telefonaten auf
              Notizzetteln liegen bleiben. Genau deshalb starten wir JNSW.DE: schlank, direkt und
              mit klarer Struktur vom ersten Gespräch an.
            </p>
          </div>
        </div>
        <div className="startup-grid problem-grid">
          {problemCards.map((item) => (
            <article className="startup-card" key={item.index}>
              <span className="startup-card-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="platform-section platform-tools"
        id="ueber-uns"
        aria-labelledby="about-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">02 / Über uns &amp; Arbeitsweise</p>
          <div>
            <h2 id="about-title">
              Schlank gestartet. <em>Klar</em> strukturiert.
            </h2>
            <p>
              JNSW.DE ist ein junges Digital-Startup vom Niederrhein. Sie sprechen direkt mit dem
              Menschen, der Ihr Projekt analysiert, konzipiert und umsetzt. Statt fertige
              Hochglanz-Referenzen vorzugaukeln, überzeugen wir durch nachvollziehbare
              Arbeitsschritte, feste Lieferzeiten und klickbare Zwischenstände.
            </p>
          </div>
        </div>
        <div className="startup-grid problem-grid">
          {workPrinciples.map((item) => (
            <article className="startup-card" key={item.index}>
              <span className="startup-card-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="platform-section platform-tools"
        id="leistungen"
        aria-labelledby="services-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">03 / Leistungen &amp; Pakete</p>
          <div>
            <h2 id="services-title">
              Feste Module. <em>Klare</em> Grenzen.
            </h2>
            <p>
              Jede Anfrage ordnen wir sauber in eines von vier festen Modulen ein. So wissen Sie vor
              Projektstart exakt, was enthalten ist, wie lange es dauert und was es kostet. Alle
              Preise verstehen sich netto.
            </p>
          </div>
        </div>

        <div className="startup-grid packages-grid">
          {packages.map((pkg) => (
            <article
              className={`startup-card package-card${pkg.accent ? " package-card-accent" : ""}`}
              key={pkg.tag}
            >
              <div className="package-head">
                <span className="startup-card-index">{pkg.tag}</span>
                <strong className="package-price">{pkg.price}</strong>
              </div>
              <h3>{pkg.name}</h3>
              <p className="package-meta">{pkg.meta}</p>
              <p className="package-block">
                <strong>Für wen:</strong> {pkg.audience}
              </p>
              <p className="package-block">
                <strong>Enthalten:</strong> {pkg.deliverables}
              </p>
            </article>
          ))}
        </div>

        <div className="startup-grid scope-stack">
          <article className="startup-card">
            <div className="package-head">
              <span className="startup-card-index">Zusatzmodul (optional)</span>
              <strong className="package-price">ab 79 € / Monat netto</strong>
            </div>
            <h3>Betrieb, Updates &amp; Kleinänderungen</h3>
            <p>
              Technischer Betrieb, Sicherheits- und Systemupdates sowie kleinere Text- oder
              Inhaltsanpassungen ohne ständiges Einzelangebot – laufend, monatlich im Voraus.
            </p>
          </article>

          <article className="startup-card scope-box">
            <span className="startup-card-index">Scope-Schutz · Transparenz</span>
            <h3>Was bewusst nicht enthalten ist</h3>
            <ul>
              <li>
                <strong>Rechtstexte &amp; Fachfreigaben:</strong> Impressum, Datenschutzerklärung
                sowie berufs- oder heilmittelwerberechtliche Prüfungen stellt der Kunde bzw. ein
                spezialisierter Rechtsdienstleister bereit.
              </li>
              <li>
                <strong>Komplexe Drittsystem-Schnittstellen:</strong> Direkte Anbindungen an ERP-,
                Warenwirtschafts- oder Praxissoftware erfolgen nur nach gesonderter Prüfung.
              </li>
              <li>
                <strong>Unbegrenzte Änderungsschleifen:</strong> Zusatzwünsche über die vereinbarten
                Runden hinaus werden gesondert beauftragt (95 €/h netto) oder für Phase 2
                vorgemerkt.
              </li>
              <li>
                <strong>Drittkosten:</strong> Domains, externe Lizenzen und kostenpflichtiges
                Bildmaterial liegen direkt beim Kunden.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section
        className="platform-section platform-tools"
        id="ablauf"
        aria-labelledby="process-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">04 / Projektablauf</p>
          <div>
            <h2 id="process-title">
              In vier Schritten zum <em>fertigen</em> Ergebnis.
            </h2>
            <p>
              Klare Meilensteine, kurze Rückmeldefristen und ein verbindlicher Fahrplan vom
              Erstgespräch bis zur Übergabe.
            </p>
          </div>
        </div>
        <div className="startup-grid process-grid">
          {processSteps.map((item) => (
            <article className="startup-card" key={item.step}>
              <span className="startup-card-index">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="platform-section platform-tools" id="faq" aria-labelledby="faq-title">
        <div className="platform-heading">
          <p className="eyebrow">05 / Häufige Fragen</p>
          <div>
            <h2 id="faq-title">
              Klare Antworten vor dem <em>ersten</em> Gespräch.
            </h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        className="platform-section platform-information"
        id="kontakt"
        aria-labelledby="contact-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">06 / Kontakt</p>
          <div>
            <h2 id="contact-title">
              20 Minuten für Ihren <em>nächsten</em> Schritt.
            </h2>
            <p>
              Schreiben Sie uns kurz per E-Mail, worum es bei Ihnen geht (z. B. neue Website,
              digitale Terminstrecke oder eigenes Kunden-Tool). Wir melden uns mit zwei konkreten
              Terminvorschlägen für ein 20-minütiges Erstgespräch – ohne Verkaufsdruck und ohne
              Agentur-Folien.
            </p>
            <div className="contact-box">
              <a
                className="cta-primary"
                href="mailto:hello@jnsw.de?subject=Anfrage%2020-Min-Prozesscheck"
              >
                hello@jnsw.de · Prozesscheck anfragen →
              </a>
              <p className="contact-meta">
                Dauer: ca. 20 Minuten · Format: Video-Call oder Telefon · Region: Niederrhein / NRW
                &amp; deutschlandweit
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer platform-footer">
        <span>© 2026 JNSW.DE</span>
        <span>Niederrhein / NRW</span>
        <a href="mailto:hello@jnsw.de?subject=Anfrage%2020-Min-Prozesscheck">hello@jnsw.de</a>
        <Link href="/impressum">Impressum</Link>
        <Link href="/datenschutz">Datenschutz</Link>
        <Link href="/tools">PDF-Werkbank</Link>
      </footer>
    </main>
  );
}

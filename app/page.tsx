import type { Metadata } from "next";
import Link from "next/link";
import { requireAppUser } from "./auth";
import { CommunityAccount } from "./community/CommunityAccount";
import { SiteNav } from "./SiteNav";
import { ToolsExperience } from "./tools/ToolsExperience";

export const metadata: Metadata = {
  title: "Digitale Anfrage-, Termin- & Kundenprozesse | JNSW.DE",
  description:
    "Strukturierte Websites, Terminstrecken und maßgeschneiderte Klick-Konzepte für KMU am Niederrhein und in NRW.",
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requireAppUser();

  return (
    <main className="scroll-platform">
      <header className="site-header">
        <SiteNav />
      </header>
      <section className="hero" id="top">
        <div className="hero-grid">
          <p className="eyebrow">
            JNSW.DE / Digitale Lösungen · Niederrhein / NRW
            <br />
            Anfrage-, Termin- &amp; Kundenprozesse für KMU
          </p>
          <h1>
            Digitale Prozesse.
            <br />
            Klar <em>umgesetzt.</em>
            <span>.</span>
          </h1>
          <div className="hero-note">
            <p>
              Ich entwickle strukturierte Websites, Terminstrecken und maßgeschneiderte
              Klick-Konzepte für kleine und mittlere Betriebe – in Tagen statt Monaten.
            </p>
            <a href="#informationen">Leistungen &amp; Prozesscheck →</a>
          </div>
        </div>
        <div className="hero-footer">
          <span>© 2026 JNSW.DE</span>
          <span>Niederrhein / NRW</span>
          <a href="mailto:hello@jnsw.de?subject=20-Min-Prozesscheck">hello@jnsw.de</a>
          <a href="https://github.com/jnswde-code" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </section>

      <section
        className="platform-section platform-tools"
        id="projekte"
        aria-labelledby="projects-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">01 / Projekte</p>
          <div>
            <h2 id="projects-title">
              Projekte, die ich <em>baue.</em>
            </h2>
            <p>
              Werkzeuge und Fallstudien mit Problem, Nutzen und belegtem Stand –{" "}
              <Link href="/projekte">alle Projekte ansehen →</Link>
            </p>
          </div>
        </div>
        <div className="projects">
          <Link className="project green" href="/projekte/pdf-tool">
            <span className="project-meta">
              <span>Case Study 01</span>
              <span>2026</span>
            </span>
            <span className="project-name">
              <h2>PDF-Werkbank</h2>
              <span aria-hidden="true">→</span>
            </span>
            <p>PDFs verbinden, umbenennen und als ZIP bündeln, lokal im Browser und ohne Konto.</p>
          </Link>
          <Link className="project blue" href="/projekte/jw-dev">
            <span className="project-meta">
              <span>Case Study 02</span>
            </span>
            <span className="project-name">
              <h2>jw-dev</h2>
              <span aria-hidden="true">→</span>
            </span>
            <p>
              Dienst und Dashboard für parallele Claude-Sessions: wie ich KI-gestützte Entwicklung
              organisiere.
            </p>
          </Link>
        </div>
      </section>

      <section className="platform-section platform-tools" id="tools" aria-labelledby="tools-title">
        <div className="platform-heading">
          <p className="eyebrow">02 / Tools</p>
          <div>
            <h2 id="tools-title">
              Werkzeuge für <em>klare</em> Aufgaben.
            </h2>
            <p>Die PDF-Werkbank läuft vollständig lokal im Browser – ohne Upload und ohne Konto.</p>
          </div>
        </div>
        <ToolsExperience />
      </section>

      <section
        className="platform-section platform-information"
        id="informationen"
        aria-labelledby="information-title"
      >
        <div className="platform-heading">
          <p className="eyebrow">03 / Informationen &amp; Pakete</p>
          <div>
            <h2 id="information-title">
              Klarer Scope, <em>feste</em> Stufen.
            </h2>
            <p>
              Ablauf in 3 Schritten: 1. 20-Min-Prozesscheck → 2. Klares Paket oder bezahltes
              7-Tage-Klick-Konzept → 3. Umsetzung mit festem Termin und optionaler Pflege.
            </p>
            <div className="services">
              <span>Web-Visitenkarte / Onepager · ab 950 € netto</span>
              <span>KMU- / Praxis-Website · ab 2.400 € netto</span>
              <span>Relaunch + Terminstrecke · ab 3.900 € netto</span>
              <span>Klick-Konzept &amp; Scope · 950–1.400 € netto</span>
              <span>Pflege &amp; Betrieb · ab 79 € / Monat</span>
              <span>
                <a href="mailto:hello@jnsw.de?subject=20-Min-Prozesscheck">
                  20-Min-Prozesscheck anfragen →
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="platform-section community-section" id="community" aria-label="Community">
        <p className="eyebrow">04 / Community</p>
        <CommunityAccount
          initialUser={user ? { displayName: user.displayName, status: user.status } : null}
        />
      </section>
      <footer className="site-footer platform-footer">
        <span>© 2026 JNSW.DE</span>
        <span>Niederrhein / NRW</span>
        <a href="mailto:hello@jnsw.de?subject=20-Min-Prozesscheck">hello@jnsw.de</a>
        <a href="https://github.com/jnswde-code" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </main>
  );
}

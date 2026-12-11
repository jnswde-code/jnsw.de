import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../SiteNav";
import { PdfToolLauncher } from "../tools/PdfToolLauncher";

export const metadata: Metadata = {
  title: "Projekte und Lösungen | JNSW.DE",
  description:
    "Einblicke in digitale Werkzeuge und den Aufbau der ersten KMU-Lösungen von JNSW.DE.",
};

export default function ProjectsPage() {
  return (
    <main className="case-study">
      <section className="case-study-hero">
        <SiteNav />
        <div className="case-study-grid">
          <p className="eyebrow">JNSW.DE / PROJEKTE</p>
          <h1>
            Projekte,
            <br />
            <em>klar erklärt.</em>
          </h1>
          <div className="case-study-intro">
            <p>
              Wir starten gerade mit JNSW.DE und bauen diese Übersicht mit den ersten
              abgeschlossenen Kundenprojekten nach Freigabe Schritt für Schritt aus.
            </p>
            <a
              className="button button-primary"
              href="mailto:hello@jnsw.de?subject=Anfrage%2020-Min-Prozesscheck"
            >
              20-Min-Prozesscheck anfragen →
            </a>
          </div>
        </div>
      </section>
      <section className="case-study-body">
        <p className="eyebrow">01 / ÖFFENTLICHES BEISPIELWERKZEUG</p>
        <div className="projects">
          <Link className="project green" href="/projekte/pdf-tool">
            <span className="project-art" aria-hidden="true">
              <i className="shape-a" />
              <i className="shape-b" />
            </span>
            <span className="project-meta">
              <span>Utility 01</span>
              <span>2026</span>
            </span>
            <span className="project-name">
              <h2>PDF-Werkbank</h2>
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
        <div className="project-tool-cta">
          <p className="eyebrow">DIREKT TESTEN</p>
          <h2>PDF-Werkbank ausprobieren.</h2>
          <p>PDFs verbinden, umbenennen und als ZIP bündeln – lokal im Browser und ohne Konto.</p>
          <PdfToolLauncher className="button button-primary" />
        </div>
      </section>
    </main>
  );
}

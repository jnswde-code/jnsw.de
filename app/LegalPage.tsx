import type { ReactNode } from "react";
import Link from "next/link";
import { SiteNav } from "./SiteNav";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <SiteNav />
        <div className="subpage-grid">
          <p className="eyebrow">JNSW.DE / Rechtliches</p>
          <h1>
            {title}
            <span>.</span>
          </h1>
          <p className="legal-banner">
            Entwurf – Pflichtangaben vor aktiver Vermarktung noch vollständig zu ergänzen und
            rechtlich zu prüfen.
          </p>
          <article className="legal-layout">{children}</article>
        </div>
        <footer className="subpage-footer">
          <span>© 2026 JNSW.DE</span>
          <span>Niederrhein / NRW</span>
          <a href="mailto:hello@jnsw.de">hello@jnsw.de</a>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </footer>
      </section>
    </main>
  );
}

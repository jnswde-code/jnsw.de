import type { Metadata } from "next";
import { SiteNav } from "../SiteNav";
import { ToolsExperience } from "./ToolsExperience";

export const metadata: Metadata = {
  title: "Tools für konkrete Aufgaben | JNSW.DE",
  description: "Digitale Werkzeuge von JNSW.DE: PDF-Werkbank lokal im Browser und ohne Konto.",
};

export default function ToolsPage() {
  return (
    <main className="tools-page">
      <SiteNav />
      <div className="tools-intro">
        <p className="eyebrow">
          JNSW.DE / Tools
          <br />
          Werkzeuge für konkrete Aufgaben.
        </p>
        <h1>
          Werkzeuge
          <br />
          für <em>klare Aufgaben.</em>
          <span>.</span>
        </h1>
        <p className="tools-lead">
          Die PDF-Werkbank arbeitet vollständig lokal im Browser – ohne Upload und ohne Konto.
        </p>
      </div>
      <ToolsExperience />
    </main>
  );
}

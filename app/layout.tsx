import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./tools/tools.css";
import { CursorGlow } from "./CursorGlow";
import { themeInitScript } from "./theme";

export const metadata: Metadata = {
  metadataBase: new URL("https://jnsw.de"),
  title: "JNSW.DE — Digitale Anfrage-, Termin- & Kundenprozesse für KMU",
  description:
    "Schlanke Websites, digitale Terminstrecken und klickbare Tool-Konzepte für kleine und mittlere Betriebe am Niederrhein und in NRW – in Tagen statt Monaten.",
  openGraph: {
    title: "JNSW.DE — Digitale Anfrage-, Termin- & Kundenprozesse für KMU",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // `data-theme` wird vom Inline-Skript vor der Hydration gesetzt; React soll das nicht als Fehler melden.
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <CursorGlow />
      </body>
    </html>
  );
}

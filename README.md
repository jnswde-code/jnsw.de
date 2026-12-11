# JNSW.DE

JNSW.DE ist meine persönliche Projektplattform für praktische digitale Werkzeuge und nachvollziehbare KI-gestützte Entwicklung. Im Vordergrund steht der Nutzen für konkrete Aufgaben, nicht die Technik dahinter.

Die Website ist deutschsprachig und verbindet Portfolio, Werkzeuge, Informationen und Community. Routen: `/` (mit dem Abschnitt `/#projekte`), `/tools`, `/tools/pdf-zusammenfuegen`, `/projekte`, `/projekte/pdf-tool`, `/projekte/jw-dev` (im Code angelegt, noch nicht veröffentlicht), `/informationen` und `/community`.

Die Anwendung ist zugleich ein öffentliches Praxisprojekt für moderne Webentwicklung: eine TypeScript-/Next.js-Anwendung auf Cloudflare Workers mit D1-Datenbank, versionierten Migrationen, automatisierten Prüfungen und dokumentierten Sicherheitsentscheidungen.

Website: [jnsw.de](https://jnsw.de) · GitHub: [jnswde-ctrl](https://github.com/jnswde-ctrl)

## Voraussetzungen

- Node.js `>=22.13.0`
- Eine aktuelle npm-Installation

## Entwicklung

```bash
npm run dev
npm run format
npm run format:check
npm run lint
npm run build
npm test
```

`npm run dev` startet die lokale vinext-Entwicklung. `npm run build` erzeugt den Produktions-Build. `npm test` führt die verlässlichen Node-Unit-Tests aus; Worker-Render-Integrationstests werden erst mit einer Cloudflare-kompatiblen Testlaufzeit ergänzt.

## Erste Welle

Die erste Welle erhält die bestehende Next.js-/vinext-Struktur unverändert; es kommt kein zweites Framework und keine zusätzliche Toolchain hinzu. Die öffentliche Präsentation bleibt vom bestehenden Backend getrennt, das Backend wird in dieser Welle nicht umgebaut.

Rechtsseiten (etwa Impressum und Datenschutz) werden in dieser Welle als Entwürfe ergänzt. Vor einer Veröffentlichung brauchen sie bestätigte Betreiber- und Verarbeitungsangaben; Entwürfe gelten nicht als veröffentlichungsfertig.

## Qualitätsworkflow

Jede Änderung an `main` und jeder Pull Request wird automatisch geprüft. Die CI installiert die Abhängigkeiten reproduzierbar und führt Lint, Produktions-Build sowie die Test-Suite aus.

`npm run format` formatiert den handgeschriebenen Quellcode mit Prettier. `npm run format:check` prüft die Formatierung in der CI. Die Produktionsoptimierung bleibt getrennt: vinext/Vite erzeugt beim Build die auslieferungsoptimierten Dateien; Quellcode wird nicht beim Speichern minifiziert.

Für Änderungen wird der Ablauf **Issue → Branch → Pull Request → CI → Review → Merge** verwendet. KI-gestützte Vorschläge sind dabei Ausgangspunkt, nicht Freigabe: Änderungen werden gegen Anforderungen, Sicherheitsregeln, Tests und den tatsächlichen Diff geprüft.

## Projektstruktur

- `app/` – Next.js App Router, Oberflächen und API-Route-Handler
- `db/` – Drizzle-Schema sowie Benutzer- und Sitzungszugriffe
- `drizzle/` – versionierte D1-Migrationen
- `worker/` – Cloudflare-Worker-Einstiegspunkt
- `tests/` – Unit-Tests
- `docs/` – technische und fachliche Dokumentation

## Datenbank und Migrationen

Das Cloudflare-D1-Binding heißt `DB`. Nach Änderungen an `db/schema.ts` wird eine Migration erzeugt und geprüft:

```bash
npm run db:generate
npm exec wrangler -- d1 migrations apply DB --local --persist-to .wrangler/state
npm exec wrangler -- d1 migrations list DB --local --persist-to .wrangler/state
```

Lokale D1-Daten liegen unter `.wrangler/state` und sind nicht versioniert. Produktionsmigrationen laufen vor dem Push auf den Branch `deploy` und sind nicht Teil des Build-Triggers ([Abschnitt Veröffentlichung](#veröffentlichung), [`docs/cloudflare-self-hosting.md`](docs/cloudflare-self-hosting.md)); Secrets gehören nicht in dieses Repository.

`wrangler.jsonc` beschreibt ausschließlich die lokale D1-Simulation. Die Produktion erhält die
Binding `DB` über `wrangler.production.jsonc`; der Build für den Branch `deploy` läuft mit
`JNSW_WRANGLER_CONFIG=wrangler.production.jsonc`. Produktionsmigrationen gehen deshalb nur mit
`--config wrangler.production.jsonc` (so auch in `deploy-production.yml`), nie mit der lokalen
`wrangler.jsonc`. `.openai/hosting.json` stammt aus dem früheren Sites-Hosting und wird für die
Produktion nicht mehr gelesen.

## Veröffentlichung

Veröffentlicht wird über den Branch `deploy`. Jeder Push auf diesen Branch startet den Cloudflare-Build-Trigger des Workers `jnsw-de`. D1-Migrationen sind nicht Teil des Triggers und laufen vor dem Push. Der Workflow [`.github/workflows/deploy-production.yml`](.github/workflows/deploy-production.yml) ist der manuelle Ersatzweg und wird über `workflow_dispatch` gestartet. Einzelheiten stehen in [`docs/cloudflare-self-hosting.md`](docs/cloudflare-self-hosting.md). Ob der Build-Trigger im Cloudflare-Dashboard aktiv ist, ist im Repo nicht belegt.

## Sicherheitsregeln

- Passwortverarbeitung erfolgt ausschließlich über `app/passwords.ts`.
- Sitzungstokens werden ausschließlich gehasht gespeichert.
- Schreibende API-Routen prüfen dieselbe Origin zentral über `app/request-security.ts`.
- Nutzerobjekte in API-Antworten werden mit `publicUser()` reduziert.

Weitere Architektur- und Risikoentscheidungen stehen in [`docs/technical-baseline.md`](docs/technical-baseline.md).

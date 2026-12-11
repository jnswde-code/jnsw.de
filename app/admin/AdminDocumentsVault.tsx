"use client";

import { FormEvent, useState } from "react";
import type { AdminDocumentCategory } from "../../db/admin-documents-codec";
import { resolveSuperadminTarget } from "../../worker/admin-host";

export type VaultDocument = {
  id: string;
  title: string;
  category: AdminDocumentCategory;
  summary: string;
  fileName: string;
  size: number;
  sha256: string;
  createdAt: string;
};

const categoryLabels: Record<AdminDocumentCategory, string> = {
  businessplan: "Businessplan",
  recht: "Recht & InsO",
  finanzen: "Finanzen",
  sonstiges: "Sonstiges",
};

function formatBytes(size: number): string {
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

function formatDate(iso: string): string {
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime())
    ? iso
    : parsed.toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
}

export function AdminDocumentsVault({
  initialDocuments,
  userDisplayName,
}: {
  initialDocuments: VaultDocument[];
  userDisplayName: string;
}) {
  const [documents, setDocuments] = useState<VaultDocument[]>(initialDocuments);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("/api/admin/documents", {
      method: "POST",
      body: formData,
    });
    const result = (await response.json().catch(() => null)) as {
      document?: VaultDocument;
      error?: string;
    } | null;
    setBusy(false);
    if (!response.ok || !result?.document) {
      setError(result?.error ?? "Upload fehlgeschlagen.");
      return;
    }
    setDocuments((prev) => [result.document!, ...prev]);
    form.reset();
    setMessage(`Dokument „${result.document.title}“ gespeichert.`);
  }

  async function handleDelete(id: string) {
    setBusy(true);
    setMessage("");
    setError("");
    const response = await fetch(`/api/admin/documents/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const result = (await response.json().catch(() => null)) as {
      deleted?: boolean;
      error?: string;
    } | null;
    setBusy(false);
    if (!response.ok || !result?.deleted) {
      setError(result?.error ?? "Dokument konnte nicht gelöscht werden.");
      return;
    }
    setConfirmDeleteId(null);
    setDocuments((prev) => prev.filter((item) => item.id !== id));
    setMessage("Dokument entfernt.");
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.assign(resolveSuperadminTarget(window.location.hostname));
  }

  return (
    <main className="workbench">
      <header className="workbench-head">
        <div style={{ display: "grid", gap: "12px", alignContent: "start" }}>
          <a className="workbench-back" href="https://jnsw.de/">
            ← Zurück zu JNSW.DE
          </a>
          <button
            className="community-button secondary"
            type="button"
            onClick={handleLogout}
            style={{ justifySelf: "start" }}
          >
            Abmelden
          </button>
        </div>
        <div>
          <p className="eyebrow">JNSW.DE / Superadmin-Bereich</p>
          <h1>
            Vertrauliche
            <br />
            Dokumente<span>.</span>
          </h1>
        </div>
        <p>
          Angemeldet als <strong>{userDisplayName}</strong>. Alle PDFs liegen ausschließlich
          serverseitig in D1 und sind nicht Teil des öffentlichen Repositories.
        </p>
      </header>

      {message && (
        <p className="workbench-message" role="status" aria-live="polite">
          {message}
        </p>
      )}
      {error && (
        <p className="community-error workbench-message" role="alert">
          {error}
        </p>
      )}

      <section className="workbench-grid" aria-label="Gespeicherte Dokumente">
        <div>
          <p className="eyebrow">Ablage</p>
          <h2>{documents.length} PDFs im Tresor</h2>
          <div className="application-list">
            {documents.length === 0 ? (
              <p className="workbench-intro">
                Noch keine vertraulichen Dokumente hochgeladen. Lade unten Businesspläne oder
                interne Unterlagen als PDF hoch.
              </p>
            ) : (
              documents.map((doc) => (
                <article key={doc.id}>
                  <div>
                    <b>{doc.title}</b>
                    <span>
                      {categoryLabels[doc.category] ?? doc.category} · {formatBytes(doc.size)} ·{" "}
                      {formatDate(doc.createdAt)} · {doc.fileName}
                    </span>
                    {doc.summary && <small>{doc.summary}</small>}
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <a
                      className="community-button"
                      href={`/api/admin/documents/${encodeURIComponent(doc.id)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ansehen
                    </a>
                    <a
                      className="community-button secondary"
                      href={`/api/admin/documents/${encodeURIComponent(doc.id)}?download=1`}
                    >
                      Laden
                    </a>
                    {confirmDeleteId === doc.id ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDelete(doc.id)}
                        style={{ borderColor: "var(--acid-text)", color: "var(--acid-text)" }}
                      >
                        Endgültig löschen
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setConfirmDeleteId(doc.id)}
                      >
                        Löschen
                      </button>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        <aside>
          <p className="eyebrow">Zugriffsschutz</p>
          <p>
            Download- und Vorschau-Routen prüfen bei jedem Aufruf eine aktive Sitzung mit Rolle{" "}
            <code>superadmin</code> und setzen <code>Cache-Control: private, no-store</code> sowie{" "}
            <code>X-Robots-Tag: noindex</code>.
          </p>
        </aside>
      </section>

      <section className="workbench-form" aria-label="Neues Dokument hochladen">
        <p className="eyebrow">Neues PDF hinterlegen</p>
        <h2>Dokument hochladen</h2>
        <form onSubmit={handleUpload}>
          <label>
            Titel
            <input
              name="title"
              type="text"
              maxLength={160}
              placeholder="z. B. Businessplan A (Monate 1–12)"
            />
          </label>
          <label>
            Kategorie
            <select name="category" defaultValue="businessplan">
              <option value="businessplan">Businessplan</option>
              <option value="recht">Recht &amp; InsO</option>
              <option value="finanzen">Finanzen</option>
              <option value="sonstiges">Sonstiges</option>
            </select>
          </label>
          <label className="workbench-wide">
            PDF-Datei (max. 10 MB)
            <input name="file" type="file" accept="application/pdf,.pdf" required />
          </label>
          <label className="workbench-wide">
            Kurznotiz (optional)
            <input
              name="summary"
              type="text"
              maxLength={500}
              placeholder="z. B. Stand 11.12.2026 – Vorlage Insolvenzverwalter / Steuerberater"
            />
          </label>
          <div className="workbench-wide">
            <button className="community-button" type="submit" disabled={busy}>
              {busy ? "Wird hochgeladen …" : "PDF im Tresor speichern"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

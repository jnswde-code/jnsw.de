"use client";

import { FormEvent, useState } from "react";
import { resolveSuperadminTarget } from "../../worker/admin-host";

type CurrentActor = {
  displayName: string;
  role: "superadmin" | "admin" | "member";
  status: "active" | "suspended";
};

export function AdminPortal({ currentUser }: { currentUser: CurrentActor | null }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = (await response.json().catch(() => null)) as {
      user?: CurrentActor;
      message?: string;
      error?: string;
    } | null;
    setBusy(false);

    if (!response.ok) {
      setError(result?.error ?? "Anmeldung fehlgeschlagen.");
      return;
    }
    if (!result?.user) {
      setMessage(result?.message ?? "Bitte prüfe dein Postfach zur Bestätigung.");
      return;
    }
    window.location.assign(resolveSuperadminTarget(window.location.hostname));
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.assign(resolveSuperadminTarget(window.location.hostname));
  }

  return (
    <main className="workbench">
      <header className="workbench-head">
        <a className="workbench-back" href="https://jnsw.de/">
          ← Zurück zu JNSW.DE
        </a>
        <div>
          <p className="eyebrow">JNSW.DE / Geschützter Zugang</p>
          <h1>
            Superadmin
            <br />
            Login<span>.</span>
          </h1>
        </div>
        <p>
          Interner Verwaltungs- und Dokumentenbereich für JNSW.DE. Zugang ausschließlich für
          verifizierte Konten mit Rolle <code>superadmin</code>.
        </p>
      </header>

      <section
        style={{ maxWidth: "1280px", margin: "55px auto 0" }}
        aria-label="Superadmin Anmeldung"
      >
        {currentUser ? (
          <div className="community-account">
            <p className="eyebrow">Zugriff verweigert</p>
            <h2>Keine Superadmin-Berechtigung.</h2>
            <p>
              Du bist aktuell als <strong>{currentUser.displayName}</strong> (Rolle:{" "}
              <code>{currentUser.role}</code>) angemeldet. Dieser Bereich ist ausschließlich für das
              Superadmin-Konto freigegeben.
            </p>
            <button className="community-button secondary" type="button" onClick={handleLogout}>
              Abmelden und anderes Konto nutzen
            </button>
          </div>
        ) : (
          <div className="community-account">
            <p className="eyebrow">Anmeldung</p>
            <h2>Als Superadmin anmelden.</h2>
            <form onSubmit={handleLogin}>
              <label>
                E-Mail-Adresse
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Passwort
                <input
                  name="password"
                  type="password"
                  required
                  minLength={12}
                  maxLength={256}
                  autoComplete="current-password"
                />
              </label>
              {message && (
                <p role="status" aria-live="polite" className="workbench-message">
                  {message}
                </p>
              )}
              {error && (
                <p role="alert" className="community-error">
                  {error}
                </p>
              )}
              <button className="community-button" type="submit" disabled={busy}>
                {busy ? "Wird geprüft …" : "Anmelden"}
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}

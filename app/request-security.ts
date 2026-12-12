/** Security checks shared by every state-changing HTTP route. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin === new URL(request.url).origin;
}

/** Resolves a canonical HTTP(S) origin from configuration, falling back to the request URL origin. */
export function canonicalOrigin(request: Request, configuredOrigin?: string | null) {
  const candidate = (configuredOrigin ?? "").trim();
  if (candidate) {
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.origin;
    } catch {
      // Ignore malformed configured origin and fall back safely to request origin.
    }
  }
  return new URL(request.url).origin;
}

export function buildVerificationUrl(
  request: Request,
  token: string,
  configuredOrigin?: string | null,
) {
  const url = new URL("/verify-email", canonicalOrigin(request, configuredOrigin));
  url.searchParams.set("token", token);
  return url.toString();
}

export const ADMIN_HOST = "admin.jnsw.de";
const PUBLIC_JNSW_HOSTS = new Set(["jnsw.de", "www.jnsw.de"]);

export type AdminHostAction =
  | { type: "robots" }
  | { type: "redirect"; location: string }
  | { type: "rewrite"; pathname: string; noindex: true }
  | { type: "pass"; noindex: boolean };

function isPassthroughPath(pathname: string): boolean {
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_vinext/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/assets/")
  ) {
    return true;
  }
  return /\.[a-z0-9]{1,8}$/i.test(pathname);
}

export function resolveAdminHostAction(url: URL): AdminHostAction {
  const host = url.hostname.toLowerCase();

  if (host === ADMIN_HOST) {
    if (url.pathname === "/robots.txt") {
      return { type: "robots" };
    }
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      return { type: "redirect", location: `${url.origin}/` };
    }
    if (isPassthroughPath(url.pathname)) {
      return { type: "pass", noindex: true };
    }
    if (url.pathname !== "/") {
      return { type: "redirect", location: `${url.origin}/` };
    }
    return { type: "rewrite", pathname: "/admin", noindex: true };
  }

  if (PUBLIC_JNSW_HOSTS.has(host)) {
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      return { type: "redirect", location: `https://${ADMIN_HOST}/` };
    }
  }

  return { type: "pass", noindex: false };
}

export function resolveSuperadminTarget(hostname: string): string {
  const host = hostname.toLowerCase();
  if (PUBLIC_JNSW_HOSTS.has(host)) return `https://${ADMIN_HOST}/`;
  if (host === ADMIN_HOST) return "/";
  return "/admin";
}

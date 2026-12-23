import { NextResponse, type NextRequest } from "next/server";

// Redirects set up in the CMS. The list is kept in memory and refreshed every minute,
// so pages that are not redirected are never slowed down by a CMS lookup.
const API = process.env.CMS_API_URL || "http://127.0.0.1:3005/api";
const REFRESH_MS = 60_000;

type Redirect = { to: string; permanent: boolean };
let redirects = new Map<string, Redirect>();
let services: Set<string> | null = null;
let lastTry = 0;
let loading: Promise<void> | null = null;

const key = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path).toLowerCase();

async function load() {
  try {
    const res = await fetch(`${API}/redirects?limit=1000&depth=0`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { docs?: { from?: string; to?: string; permanent?: boolean }[] };
    const next = new Map<string, Redirect>();
    for (const d of data.docs ?? []) {
      if (d.from && d.to) next.set(key(d.from), { to: d.to, permanent: d.permanent !== false });
    }
    redirects = next;
    const sres = await fetch(`${API}/services?limit=500&depth=0&select%5Bslug%5D=true`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (sres.ok) {
      const sdata = (await sres.json()) as { docs?: { slug?: string }[] };
      services = new Set((sdata.docs ?? []).map((d) => d.slug).filter((x): x is string => !!x));
    }
  } catch {
    // CMS unreachable: keep the last list we had.
  } finally {
    loading = null;
  }
}

export async function middleware(req: NextRequest) {
  if (process.env.CMS_SOURCE === "seed") return NextResponse.next();
  if (Date.now() - lastTry > REFRESH_MS) {
    const first = lastTry === 0;
    lastTry = Date.now();
    loading ??= load();
    if (first) await loading;
  }
  const r = redirects.get(key(req.nextUrl.pathname));
  if (!r) {
    // A service address that doesn't exist gets the normal 404 page.
    const m = /^\/services\/([^/]+)\/?$/.exec(req.nextUrl.pathname);
    if (m && services && !services.has(decodeURIComponent(m[1]))) {
      return NextResponse.rewrite(new URL("/_404", req.url));
    }
    return NextResponse.next();
  }
  let dest = r.to;
  if (!/^https?:\/\//i.test(dest)) {
    const proto = req.headers.get("x-forwarded-proto")?.split(",")[0].trim() || req.nextUrl.protocol.replace(":", "");
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
    dest = `${proto}://${host}${dest.startsWith("/") ? "" : "/"}${dest}`;
  }
  return NextResponse.redirect(dest, r.permanent ? 308 : 307);
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|favicon|icon|robots.txt|sitemap.xml).*)"],
};

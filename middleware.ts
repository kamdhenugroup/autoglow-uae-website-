import { NextResponse, type NextRequest } from "next/server";
import { legacyTarget } from "@/lib/legacy-redirects";

// Redirects set up in the CMS. The list is kept in memory and refreshed every minute,
// so pages that are not redirected are never slowed down by a CMS lookup.
const API = process.env.CMS_API_URL || "http://127.0.0.1:3005/api";
const REFRESH_MS = 60_000;

type Redirect = { to: string; permanent: boolean };
let redirects = new Map<string, Redirect>();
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
  } catch {
    // CMS unreachable: keep the last list we had.
  } finally {
    loading = null;
  }
}

export async function middleware(req: NextRequest) {
  if (process.env.CMS_SOURCE !== "seed" && Date.now() - lastTry > REFRESH_MS) {
    const first = lastTry === 0;
    lastTry = Date.now();
    loading ??= load();
    if (first) await loading;
  }

  // One address per page: old address, extra slash and www are all settled in a single redirect.
  const { pathname, search } = req.nextUrl;
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0].trim() || req.nextUrl.protocol.replace(":", "");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
  const bareHost = host.replace(/^www\./i, "");
  const path = key(pathname);
  const rule = redirects.get(path);
  const target = rule?.to ?? legacyTarget(path);
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;

  if (!target && clean === pathname && bareHost === host) return NextResponse.next();
  const dest = target ?? clean + search;
  const url = /^https?:\/\//i.test(dest) ? dest : `${proto}://${bareHost}${dest.startsWith("/") ? "" : "/"}${dest}`;
  return NextResponse.redirect(url, rule && !rule.permanent ? 307 : 308);
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|icons/|favicon|icon|robots.txt|sitemap.xml).*)"],
};

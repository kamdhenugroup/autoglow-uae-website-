import "server-only";
import type { CmsPage, CmsService } from "@/lib/cms-types";
import { dropLastGood, readLastGood, saveLastGood } from "@/lib/cms-last-good";

// The CMS runs on the same server; the site reads it over localhost and caches each answer until the CMS says it changed.
const CMS_API = process.env.CMS_API_URL || "http://127.0.0.1:3005/api";
const REVALIDATE = 3600;

/**
 * Reads from the CMS. The last good answer to every request is also kept on disk (written during the
 * build and after every edit), so the site stays up with that copy while the CMS restarts or is down.
 */
export async function cmsFetch<T>(path: string, tags: string[]): Promise<T | null> {
  let body: string;
  try {
    const res = await fetch(`${CMS_API}${path}`, { next: { revalidate: REVALIDATE, tags: ["cms", ...tags] } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`CMS answered ${res.status} for ${path}`);
    body = await res.text();
  } catch (err) {
    const saved = await readLastGood(path);
    if (saved === null) throw err;
    console.warn(`CMS unavailable, using the saved copy of ${path}`);
    return JSON.parse(saved) as T;
  }
  const data = JSON.parse(body) as T;
  // Addresses that match nothing (typos, bots, deleted pages) are not worth keeping.
  const found = (data as { docs?: unknown[] } | null)?.docs;
  if (found && found.length === 0 && path.includes("where[")) await dropLastGood(path);
  else await saveLastGood(path, body);
  return data;
}

/** Local copy of the content, used only to compare builds before the CMS is filled. */
export async function seed(name: "services" | "pages" | "posts" | "locations" | "translations"): Promise<unknown[]> {
  const mods = {
    services: () => import("@/cms-seed/services.json"),
    pages: () => import("@/cms-seed/pages.json"),
    posts: () => import("@/cms-seed/posts.json"),
    locations: () => import("@/cms-seed/locations.json"),
    translations: () => import("@/cms-seed/translations.json"),
  };
  return (await mods[name]()).default as unknown[];
}

const useSeed = () => process.env.CMS_SOURCE === "seed";

export async function getServices(): Promise<CmsService[]> {
  if (useSeed()) return (await seed("services")) as CmsService[];
  const data = await cmsFetch<{ docs: CmsService[] }>("/services?limit=100&depth=1&sort=order", ["services"]);
  return data?.docs ?? [];
}

export async function getService(slug: string): Promise<CmsService | null> {
  if (useSeed()) return ((await seed("services")) as CmsService[]).find((s) => s.slug === slug) ?? null;
  const data = await cmsFetch<{ docs: CmsService[] }>(
    `/services?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=1`,
    ["services", `services:${slug}`],
  );
  return data?.docs?.[0] ?? null;
}

export async function getPage(slug: string): Promise<CmsPage | null> {
  if (useSeed()) return ((await seed("pages")) as CmsPage[]).find((s) => s.slug === slug) ?? null;
  const data = await cmsFetch<{ docs: CmsPage[] }>(
    `/pages?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=1`,
    ["pages", `pages:${slug}`],
  );
  return data?.docs?.[0] ?? null;
}

export type CmsLocation = {
  slug: "dubai" | "abu-dhabi";
  name: string;
  title?: string;
  area?: string;
  areaShort?: string;
  address: string;
  addressShort?: string;
  phone: string;
  phoneHref: string;
  mapUrl?: string;
  mapEmbedUrl?: string;
  intro?: string;
  routeNote?: string;
  reviewsName?: string;
  reviewsUrl?: string;
  seo?: { title?: string; description?: string; canonical?: string; noindex?: boolean };
};

export async function getLocations(): Promise<CmsLocation[]> {
  if (useSeed()) return (await seed("locations")) as CmsLocation[];
  const data = await cmsFetch<{ docs: CmsLocation[] }>("/locations?limit=20&sort=order", ["locations"]);
  return data?.docs ?? [];
}

export async function getLocation(slug: string): Promise<CmsLocation | null> {
  return (await getLocations()).find((l) => l.slug === slug) ?? null;
}

export async function getTranslations(): Promise<Record<string, { en: string; ar: string }>> {
  const items = useSeed()
    ? ((await seed("translations")) as { key: string; en: string; ar: string }[])
    : ((await cmsFetch<{ items?: { key: string; en: string; ar: string }[] }>("/globals/translations", ["translations"]))?.items ?? []);
  return Object.fromEntries(items.map((i) => [i.key, { en: i.en, ar: i.ar }]));
}

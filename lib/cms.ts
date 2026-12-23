import "server-only";
import type { CmsPage, CmsService } from "@/lib/cms-types";

// The CMS runs on the same server; the site reads it over localhost and caches each answer until the CMS says it changed.
const CMS_API = process.env.CMS_API_URL || "http://127.0.0.1:3005/api";
const REVALIDATE = 3600;

export async function cmsFetch<T>(path: string, tags: string[]): Promise<T | null> {
  try {
    const res = await fetch(`${CMS_API}${path}`, { next: { revalidate: REVALIDATE, tags: ["cms", ...tags] } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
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

export async function getRedirect(path: string): Promise<{ to: string; permanent: boolean } | null> {
  if (useSeed()) return null;
  const data = await cmsFetch<{ docs: { to: string; permanent?: boolean }[] }>(
    `/redirects?where[from][equals]=${encodeURIComponent(path)}&limit=1`,
    ["redirects"],
  );
  const r = data?.docs?.[0];
  return r ? { to: r.to, permanent: r.permanent !== false } : null;
}

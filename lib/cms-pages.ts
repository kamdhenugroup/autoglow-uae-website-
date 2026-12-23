import "server-only";
import type { Metadata } from "next";
import { cmsFetch } from "@/lib/cms";
import type { CmsMedia, CmsSeo } from "@/lib/cms-types";
import type { GalleryItem, HomeContent, PageTexts } from "@/lib/page-content";

type Upload = CmsMedia | number | string;
type Base = { wording?: PageTexts; seo?: CmsSeo };
type HomeDoc = Base & Partial<Omit<HomeContent, "texts" | "trustImage">> & { trustImageUrl?: string; trustImageUpload?: Upload };
type GalleryDoc = Base & {
  items?: { kind: "photo" | "youtube" | "instagram"; videoId?: string | null; title: string; tag?: string | null; category: GalleryItem["category"]; imageUrl?: string | null; image?: Upload }[];
};
type ServicesDoc = Base & { cards?: { title: string; description?: string | null; href: string }[] };

const uploadUrl = (u?: Upload) => (u && typeof u === "object" ? u.url : undefined) || undefined;

async function load<T>(slug: string, seedKey: "home" | "gallery" | "contact" | "servicesPage"): Promise<T> {
  if (process.env.CMS_SOURCE === "seed") {
    return (await import("@/cms-seed/page-content.json")).default[seedKey] as unknown as T;
  }
  const doc = await cmsFetch<T>(`/globals/${slug}?depth=1`, [slug]);
  if (!doc) throw new Error(`CMS has no "${slug}" content`);
  return doc;
}

export async function getHomePage(): Promise<HomeContent & { seo?: CmsSeo }> {
  const d = await load<HomeDoc>("home-page", "home");
  return {
    texts: d.wording ?? [],
    heroVideo: d.heroVideo ?? "",
    trustImage: uploadUrl(d.trustImageUpload) || d.trustImageUrl || "",
    brands: d.brands ?? [],
    services: d.services ?? [],
    testimonials: d.testimonials ?? [],
    seo: d.seo,
  };
}

export async function getGalleryPage(): Promise<{ texts: PageTexts; items: GalleryItem[]; seo?: CmsSeo }> {
  const d = await load<GalleryDoc>("gallery-page", "gallery");
  const items: GalleryItem[] = [];
  (d.items ?? []).forEach((x, i) => {
    const image = uploadUrl(x.image) || x.imageUrl || undefined;
    const base = { title: x.title, tag: x.tag ?? "", category: x.category };
    if (x.kind === "photo") {
      if (image) items.push({ ...base, id: `photo-${i}`, type: "photo", src: image });
    } else if (x.videoId && (x.kind === "youtube" || image)) {
      items.push({ ...base, id: x.videoId, type: "video", ...(x.kind === "instagram" ? { platform: "instagram" as const, thumbnailSrc: image } : {}) });
    }
  });
  return { texts: d.wording ?? [], items, seo: d.seo };
}

export async function getContactPage(): Promise<{ texts: PageTexts; seo?: CmsSeo }> {
  const d = await load<Base>("contact-page", "contact");
  return { texts: d.wording ?? [], seo: d.seo };
}

export async function getServicesPage() {
  const d = await load<ServicesDoc>("services-page", "servicesPage");
  return { texts: d.wording ?? [], cards: d.cards ?? [], seo: d.seo };
}

/** Only what is filled in; anything left empty keeps the site-wide default. */
export function pageSeo(seo: CmsSeo | undefined, path: string): Metadata {
  const image = uploadUrl(seo?.image);
  return {
    ...(seo?.title ? { title: seo.title } : {}),
    ...(seo?.description ? { description: seo.description } : {}),
    alternates: { canonical: seo?.canonical || path },
    ...(seo?.noindex ? { robots: { index: false, follow: true } } : {}),
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  };
}

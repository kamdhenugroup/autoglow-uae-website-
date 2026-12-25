import type { Metadata } from "next";
import { ARABIC, englishPath, isArabicPath } from "@/lib/arabic";
import { SEO_COPY } from "@/lib/seo-copy";

export const SITE_URL = "https://autoglow.ae";
const SITE_NAME = "AutoGlow Car Care";
const SHARE_IMAGE = { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "AutoGlow studio, UAE" };
const TITLE_MAX = 60;

export const absolute = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path === "/" ? "" : path.startsWith("/") ? path : `/${path}`}`;

/** One brand name at the end of the title, and only when it fits. */
export function pageTitle(raw: string): string {
  let t = raw.trim();
  const brand = /\s*[|—–-]\s*AutoGlow(\s+(Blog|UAE))?\s*$/i;
  while (brand.test(t)) t = t.replace(brand, "");
  const branded = `${t} | AutoGlow`;
  return /AutoGlow/i.test(t) || branded.length > TITLE_MAX ? t : branded;
}

type Input = {
  path: string;
  title?: string | null;
  description?: string | null;
  canonical?: string | null;
  noindex?: boolean | null;
  image?: string | { url: string; width?: number; height?: number; alt?: string } | null;
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
  keywords?: string[];
};

/**
 * Every page's search and share tags. Next replaces (does not merge) the layout's openGraph and twitter blocks,
 * so each page gets the full set here: its own title, address and picture.
 */
export function buildMetadata({ path, title, description, canonical, noindex, image, article, keywords }: Input): Metadata {
  const copy = SEO_COPY[path];
  const edited = !!title && title.trim() !== copy?.was;
  const useCopy = !!copy && !edited;
  const t = useCopy ? copy.title : pageTitle(title || copy?.title || "AutoGlow UAE");
  const d = (useCopy ? copy.description : description || copy?.description) || undefined;
  const url = absolute(canonical || path);
  const img = image ? (typeof image === "string" ? { url: image, alt: t } : { alt: t, ...image }) : SHARE_IMAGE;
  const en = englishPath(path);
  const languages = ARABIC[en] ? { "en-AE": absolute(en), "ar-AE": absolute(ARABIC[en]), "x-default": absolute(en) } : undefined;
  return {
    title: { absolute: t },
    description: d,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: article ? "article" : "website",
      locale: isArabicPath(path) ? "ar_AE" : "en_AE",
      siteName: SITE_NAME,
      url,
      title: t,
      description: d,
      images: [img],
      ...(article ?? {}),
    },
    twitter: { card: "summary_large_image", title: t, description: d, images: [img.url] },
  };
}

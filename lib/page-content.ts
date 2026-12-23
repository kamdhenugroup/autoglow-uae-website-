// Content of the home, gallery, contact and services overview pages, as edited in the CMS.
export type PageTexts = { key: string; en?: string | null; ar?: string | null }[];

export type HomeContent = {
  texts: PageTexts;
  heroVideo: string;
  trustImage: string;
  brands: { name: string; icon: string; badge?: string | null }[];
  services: { title: string; titleAr?: string | null; description: string; descriptionAr?: string | null; href: string }[];
  testimonials: { quote: string; quoteAr?: string | null; name: string; nameAr?: string | null; vehicle: string; vehicleAr?: string | null }[];
};

export type GalleryItem = {
  id: string;
  type: "video" | "photo";
  title: string;
  tag: string;
  category: "ppf" | "supercar" | "suv";
  platform?: "youtube" | "instagram";
  src?: string;
  thumbnailSrc?: string;
};

/** Returns a lookup for a page's texts. The built-in text is used when the CMS field is empty. */
export function pageText(texts: PageTexts, language: "en" | "ar" = "en") {
  const map = new Map(texts.map((x) => [x.key, x]));
  return (key: string, en: string, ar?: string): string =>
    (language === "ar" ? map.get(key)?.ar || ar || map.get(key)?.en : map.get(key)?.en) || en;
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

import type { CmsLocation } from "@/lib/cms";
import type { CmsSection } from "@/lib/cms-types";
import { hoursOf } from "@/lib/hours";
import { absolute, SITE_URL } from "@/lib/seo";

// Structured data. Everything here repeats what visitors can read on the site: the same names, addresses, phone
// numbers and hours as the footer and studio pages.
export const ORG_ID = `${SITE_URL}/#organization`;
const LOGO = `${SITE_URL}/images/autoglow-logo.png`;

/** Studios with no hours on file get none, rather than a guess. */
function hours(slug: string) {
  const h = hoursOf(slug);
  return h ? { openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes } } : {};
}

const CITY: Record<string, string> = { dubai: "Dubai", "abu-dhabi": "Abu Dhabi" };

/** The pin position sits in the Google Maps address stored for each studio (…!3d<lat>!4d<lng>…). */
function geo(mapsUrl?: string) {
  const m = mapsUrl?.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/);
  return m ? { geo: { "@type": "GeoCoordinates", latitude: Number(m[1]), longitude: Number(m[2]) } } : {};
}

export function siteSchema(studios: CmsLocation[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "AutoGlow",
        alternateName: "AutoGlow UAE",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: LOGO, width: 1670, height: 532 },
        email: "info@autoglow.ae",
        parentOrganization: { "@type": "Organization", name: "Kamdhenu Group" },
        sameAs: ["https://www.instagram.com/autoglow.uae", "https://www.snapchat.com/add/autoglow_uae"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "AutoGlow",
        inLanguage: "en-AE",
        publisher: { "@id": ORG_ID },
      },
      ...studios.map((s) => ({
        "@type": "AutoRepair",
        "@id": `${SITE_URL}/locations/${s.slug}#studio`,
        name: s.name,
        url: `${SITE_URL}/locations/${s.slug}`,
        image: `${SITE_URL}/images/og-default.jpg`,
        telephone: s.phoneHref.replace("tel:", ""),
        priceRange: "$$$",
        parentOrganization: { "@id": ORG_ID },
        address: {
          "@type": "PostalAddress",
          streetAddress: s.address.replace(/,\s*(Dubai|Abu Dhabi),\s*UAE\s*$/i, ""),
          addressLocality: CITY[s.slug] ?? s.areaShort,
          addressCountry: "AE",
        },
        ...geo(s.reviewsUrl),
        ...(s.mapUrl ? { hasMap: s.mapUrl } : {}),
        ...hours(s.slug),
      })),
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[], home = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: home === "/ar" ? "الرئيسية" : "Home", path: home }, ...items].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

export type Faq = { question: string; answer: string };

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

const plain = (t: string) => t.replace(/\*\*?([^*]+)\*\*?/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();

/** The questions and answers already shown on a CMS page. */
export function faqsFrom(sections: CmsSection[]): Faq[] {
  return sections.flatMap((s) =>
    (s.lists ?? []).flatMap((l) =>
      l.items.flatMap((item) => {
        const text = (label: string) => item.slots.find((x) => x.label === label)?.value?.trim();
        const question = text("Question");
        const answer = text("Answer");
        return question?.endsWith("?") && answer ? [{ question, answer: plain(answer) }] : [];
      }),
    ),
  );
}

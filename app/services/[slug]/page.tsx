import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsSections } from "@/components/cms/layout-renderer";
import { getService, getServices } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";
import { getAllPosts } from "@/lib/blogs";
import { absolute } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, faqsFrom, ORG_ID } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { RelatedLinks } from "@/components/related-links";

/** Ready-made packages that include each service. */
const PACKAGES: Record<string, { title: string; href: string; text: string }[]> = {
  "paint-protection-film": [
    { title: "Full Car PPF Package", href: "/packages/full-car-ppf", text: "Full-body film with window tint, interior protection and wheel-face coating." },
    { title: "PPF Front Impact Package", href: "/packages/front-impact-ppf", text: "Film on the parts that take the most stone chips, plus tint and screen PPF." },
  ],
  "ceramic-coating": [
    { title: "Paint Protection Coating Package", href: "/packages/paint-protection-coating", text: "Ceramic coating with window tint and clear PPF on headlights and door edges." },
  ],
  "window-tinting": [
    { title: "Window Tint Package", href: "/packages/window-tint", text: "Ceramic Pro tint, one sunroof, and clear PPF on headlights and door edges." },
  ],
  "paint-correction": [
    { title: "PDR and Full Car Polishing Package", href: "/packages/pdr-full-polish", text: "One small dent removed, then a full polish, interior detail and engine wash." },
  ],
  "body-shop": [
    { title: "PDR and Full Car Polishing Package", href: "/packages/pdr-full-polish", text: "Paintless repair of one small dent, with a full exterior polish." },
  ],
};

/** Articles that answer the questions people have before booking each service. */
const GUIDES: Record<string, string[]> = {
  "paint-protection-film": [
    "ppf-cost-dubai-quote-guide",
    "front-package-vs-full-body-ppf-dubai",
    "how-to-choose-ppf-installer-dubai",
    "ppf-installation-al-quoz-dubai",
    "ppf-installation-abu-dhabi",
    "the-ultimate-guide-to-ppf-in-dubai",
  ],
  "ceramic-coating": ["ppf-vs-ceramic-coating-uae"],
  "window-tinting": ["uae-window-tint-law-2026-what-is-actually-legal"],
  wash: ["how-to-wash-car-after-ppf-uae"],
  "vinyl-wrapping": ["front-package-vs-full-body-ppf-dubai", "ppf-vs-ceramic-coating-uae"],
};

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return pageSeo({ ...s.seo, title: s.seo?.title || s.title }, `/services/${s.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.schemaName || s.title,
    serviceType: s.schemaName || s.title,
    url: absolute(path),
    description: s.schemaDescription || s.seo?.description || "",
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Abu Dhabi" },
    ],
  };
  const faqs = faqsFrom(s.sections);
  const guides = (await getAllPosts()).filter((p) => !p.noindex && (GUIDES[s.slug] ?? []).includes(p.slug));
  return (
    <div className="flex flex-col w-full">
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.schemaName || s.title.replace(/\.$/, ""), path }])} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      <CmsSections sections={s.sections} />
      <RelatedLinks heading="Packages with starting prices" links={PACKAGES[s.slug] ?? []} />
      <RelatedLinks
        heading="Guides for this service"
        links={guides.map((g) => ({ title: g.title, href: `/blog/${g.slug}`, text: g.excerpt }))}
      />
    </div>
  );
}

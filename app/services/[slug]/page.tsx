import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsSections } from "@/components/cms/layout-renderer";
import { getService, getServices } from "@/lib/cms";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  const image = s.seo?.image && typeof s.seo.image === "object" ? s.seo.image.url : undefined;
  return {
    title: s.seo?.title || s.title,
    description: s.seo?.description || undefined,
    ...(s.seo?.canonical ? { alternates: { canonical: s.seo.canonical } } : {}),
    ...(s.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.schemaName || s.title,
    description: s.schemaDescription || s.seo?.description || "",
    provider: { "@type": "LocalBusiness", name: "AutoGlow" },
    areaServed: [
      { "@type": "Place", name: "Dubai" },
      { "@type": "Place", name: "Abu Dhabi" },
    ],
  };
  return (
    <div className="flex flex-col w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <CmsSections sections={s.sections} />
    </div>
  );
}

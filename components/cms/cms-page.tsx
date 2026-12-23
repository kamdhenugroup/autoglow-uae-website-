import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsSections } from "@/components/cms/layout-renderer";
import { getPage } from "@/lib/cms";

/** Metadata for a page kept in the CMS, falling back to what the page had in code. */
export async function cmsPageMetadata(slug: string, fallback: Metadata = {}): Promise<Metadata> {
  const p = await getPage(slug);
  if (!p) return fallback;
  const image = p.seo?.image && typeof p.seo.image === "object" ? p.seo.image.url : undefined;
  return {
    ...fallback,
    ...(p.seo?.title || fallback.title ? { title: p.seo?.title || fallback.title } : {}),
    ...(p.seo?.description || fallback.description ? { description: p.seo?.description || fallback.description } : {}),
    ...(p.seo?.canonical ? { alternates: { canonical: p.seo.canonical } } : {}),
    ...(p.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  };
}

export async function CmsPageBody({ slug }: { slug: string }) {
  const p = await getPage(slug);
  if (!p) notFound();
  return (
    <div className={p.rootClass || "flex flex-col w-full"}>
      <CmsSections sections={p.sections} />
    </div>
  );
}

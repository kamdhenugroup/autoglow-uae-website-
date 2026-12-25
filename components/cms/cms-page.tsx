import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsSections } from "@/components/cms/layout-renderer";
import { getPage } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";

/** Search and share tags for a page kept in the CMS. */
export async function cmsPageMetadata(slug: string): Promise<Metadata> {
  return pageSeo((await getPage(slug))?.seo, `/${slug}`);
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

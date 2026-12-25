import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/gallery";
import { getGalleryPage, pageSeo } from "@/lib/cms-pages";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getGalleryPage()).seo, "/gallery");
}

export default async function Page() {
  const { texts, items } = await getGalleryPage();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />
      <GalleryPage texts={texts} items={items} />
    </>
  );
}

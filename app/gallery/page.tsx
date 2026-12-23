import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/gallery";
import { getGalleryPage, pageSeo } from "@/lib/cms-pages";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getGalleryPage()).seo, "/gallery");
}

export default async function Page() {
  const { texts, items } = await getGalleryPage();
  return <GalleryPage texts={texts} items={items} />;
}

import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home";
import { getHomePage, pageSeo } from "@/lib/cms-pages";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getHomePage()).seo, "/");
}

export default async function Page() {
  const { seo: _seo, ...content } = await getHomePage();
  return <HomePage content={content} />;
}

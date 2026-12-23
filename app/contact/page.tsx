import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact";
import { getContactPage, pageSeo } from "@/lib/cms-pages";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getContactPage()).seo, "/contact");
}

export default async function Page() {
  const { texts } = await getContactPage();
  return <ContactPage texts={texts} />;
}

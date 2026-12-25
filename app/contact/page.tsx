import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact";
import { getContactPage, pageSeo } from "@/lib/cms-pages";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getContactPage()).seo, "/contact");
}

export default async function Page() {
  const { texts } = await getContactPage();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <ContactPage texts={texts} />
    </>
  );
}

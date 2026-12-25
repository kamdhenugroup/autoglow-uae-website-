import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalBody } from "@/components/cms/legal-body";
import { cmsPageMetadata } from "@/components/cms/cms-page";
import { getPage } from "@/lib/cms";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("privacy");
}

export default async function Page() {
  const p = await getPage("privacy");
  if (!p?.legal) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy" }])} />
      <LegalBody legal={p.legal} />
    </>
  );
}

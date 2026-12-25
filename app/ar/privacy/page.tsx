import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalBody } from "@/components/cms/legal-body";
import { JsonLd } from "@/components/json-ld";
import { getPage } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo(undefined, "/ar/privacy");
}

export default async function Page() {
  const p = await getPage("privacy");
  if (!p?.legal?.bodyAr) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "سياسة الخصوصية", path: "/ar/privacy" }], "/ar")} />
      <LegalBody legal={p.legal} />
    </>
  );
}

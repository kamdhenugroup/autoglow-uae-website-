import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalBody } from "@/components/cms/legal-body";
import { JsonLd } from "@/components/json-ld";
import { getPage } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo(undefined, "/ar/terms");
}

export default async function Page() {
  const p = await getPage("terms");
  if (!p?.legal?.bodyAr) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "شروط الخدمة", path: "/ar/terms" }], "/ar")} />
      <LegalBody legal={p.legal} />
    </>
  );
}

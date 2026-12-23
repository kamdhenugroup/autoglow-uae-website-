import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalBody } from "@/components/cms/legal-body";
import { cmsPageMetadata } from "@/components/cms/cms-page";
import { getPage } from "@/lib/cms";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("terms");
}

export default async function Page() {
  const p = await getPage("terms");
  if (!p?.legal) notFound();
  return <LegalBody legal={p.legal} />;
}

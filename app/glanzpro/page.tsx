import type { Metadata } from "next";
import { CmsPageBody, cmsPageMetadata } from "@/components/cms/cms-page";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("glanzpro");
}

export default function Page() {
  return <CmsPageBody slug="glanzpro" />;
}

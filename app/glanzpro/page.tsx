import type { Metadata } from "next";
import { CmsPageBody, cmsPageMetadata } from "@/components/cms/cms-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { RelatedLinks } from "@/components/related-links";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("glanzpro");
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "GlanzPro", path: "/glanzpro" }])} />
      <CmsPageBody slug="glanzpro" />
      <RelatedLinks
        heading="Where GlanzPro is used"
        intro="GlanzPro is AutoGlow's own coating line. See the services it belongs to, compare a coating with film, or find the studio nearest to you."
        links={[
          { title: "Ceramic and graphene coating", href: "/services/ceramic-coating", text: "How we inspect, correct and coat a car." },
          { title: "Commercial and residential protection", href: "/services/commercial-residential", text: "Glass and surface protection for property." },
          { title: "PPF or ceramic coating?", href: "/blog/ppf-vs-ceramic-coating-uae", text: "What each one does, and when to combine them." },
        ]}
      />
    </>
  );
}

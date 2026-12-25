import type { Metadata } from "next";
import { CmsPageBody, cmsPageMetadata } from "@/components/cms/cms-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { RelatedLinks } from "@/components/related-links";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("about");
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <CmsPageBody slug="about" />
      <RelatedLinks
        heading="Where to go next"
        intro="AutoGlow is a Kamdhenu Group company with two UAE studios, in Al Quoz Industrial 2, Dubai and Musaffah M4, Abu Dhabi. Both offer the same services. Dubai is open every day from 9:00 AM to 7:00 PM, Abu Dhabi from Monday to Saturday, 10:00 AM to 7:00 PM."
        links={[
          { title: "All services", href: "/services", text: "Protection, restyling, repair and detailing in one list." },
          { title: "Our studios", href: "/locations", text: "Addresses, phone numbers, hours and directions." },
          { title: "Finished cars", href: "/gallery", text: "Photos and videos of cars we have worked on." },
        ]}
      />
    </>
  );
}

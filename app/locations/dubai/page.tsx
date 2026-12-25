import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/location-page";
import { getLocation } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const l = await getLocation("dubai");
  return pageSeo(l?.seo, "/locations/dubai");
}

export default async function DubaiStudioPage() {
  const l = await getLocation("dubai");
  if (!l) notFound();
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Studios", path: "/locations" }, { name: "Dubai", path: "/locations/dubai" }])} />
    <LocationPage
      studio={{
        title: l.title || l.name,
        area: l.area || "",
        address: l.address,
        phone: l.phone,
        phoneHref: l.phoneHref,
        mapUrl: l.mapUrl || "",
        mapEmbedUrl: l.mapEmbedUrl || "",
        intro: l.intro || "",
        routeNote: l.routeNote || "",
        locationSlug: l.slug,
      }}
    />
    </>
  );
}

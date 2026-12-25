import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/location-page";
import { getLocation } from "@/lib/cms";
import { pageSeo } from "@/lib/cms-pages";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const l = await getLocation("abu-dhabi");
  return pageSeo(l?.seo, "/locations/abu-dhabi");
}

export default async function AbuDhabiStudioPage() {
  const l = await getLocation("abu-dhabi");
  if (!l) notFound();
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Studios", path: "/locations" }, { name: "Abu Dhabi", path: "/locations/abu-dhabi" }])} />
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

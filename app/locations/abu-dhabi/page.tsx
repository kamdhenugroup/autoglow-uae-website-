import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/location-page";
import { getLocation } from "@/lib/cms";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const l = await getLocation("abu-dhabi");
  if (!l) return {};
  return {
    title: l.seo?.title,
    description: l.seo?.description,
    ...(l.seo?.canonical ? { alternates: { canonical: l.seo.canonical } } : {}),
    ...(l.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function AbuDhabiStudioPage() {
  const l = await getLocation("abu-dhabi");
  if (!l) notFound();
  return (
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
  );
}

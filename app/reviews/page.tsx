import type { Metadata } from "next";
import Link from "next/link";
import { getLocations } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { RelatedLinks } from "@/components/related-links";
import { Icon } from "@/components/icon";
import { GoogleReviews } from "@/components/google-reviews";

export const metadata: Metadata = buildMetadata({ path: "/reviews" });


export const revalidate = 3600;

export default async function ReviewsPage() {
  const studios = (await getLocations()).map((l) => ({
    name: l.reviewsName || l.name,
    area: l.areaShort || "",
    address: l.addressShort || l.address,
    mapsUrl: l.reviewsUrl || l.mapUrl || "",
    location: l.slug,
    detailsUrl: `/locations/${l.slug}`,
  }));
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Reviews", path: "/reviews" }])} />
    <div className="min-h-[70vh] px-4 py-20 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-10 flex items-center gap-2 text-xs font-mono text-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
          <Icon icon="solar:alt-arrow-right-linear" className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-foreground">Reviews</span>
        </nav>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-accent">
          <Icon icon="solar:chat-round-like-bold-duotone" className="h-4 w-4" aria-hidden="true" />
          Customer feedback
        </div>

        <h1 className="mb-5 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Reviews from our Dubai and Abu Dhabi studios
        </h1>
        <p className="mb-12 max-w-2xl text-base leading-relaxed text-foreground/65 sm:text-lg">
          Browse customer feedback for each studio on Google Maps. Each link opens the original listing with its latest reviews and ratings.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {studios.map((studio) => (
            <section key={studio.name} id={studio.location} className="flex flex-col rounded-2xl border border-border bg-surface p-7 sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-mono uppercase tracking-widest text-accent">{studio.area}</p>
                  <h2 className="font-display text-2xl font-bold">{studio.name}</h2>
                </div>
                <Icon icon="logos:google-maps" className="h-8 w-8 shrink-0" aria-label="Google Maps" />
              </div>
              <p className="mb-7 flex-1 text-sm leading-relaxed text-foreground/65">{studio.address}</p>
              <Link href={studio.detailsUrl} className="mb-1 text-sm font-medium text-accent underline underline-offset-4">Studio details and services</Link>
              <GoogleReviews mapsUrl={studio.mapsUrl} />
            </section>
          ))}
        </div>

        <p className="mt-7 text-xs leading-relaxed text-foreground/70">
          Review content, ratings and author details are shown on Google Maps at the original source.
        </p>
      </div>
    </div>
    <RelatedLinks
      heading="Reading reviews before you book"
      intro="Look for reviews that name the service you want and a car like yours. A good review of a wash says little about a full-body PPF installation. Check how recent it is, and whether the owner mentions the finish after a few months. If something you read raises a question, ask the studio directly before you book. Read a few reviews from both studios, not only the newest one, because a pattern tells you more than a single opinion does. Recent photos posted by customers are worth a look too. If AutoGlow has already worked on your car, you can leave your own review from the Google Maps listing above."
      links={[
        { title: "See finished cars", href: "/gallery", text: "Photos and videos from both studios." },
        { title: "Compare services", href: "/services", text: "All 14 services, with what each one covers." },
        { title: "Questions to ask an installer", href: "/blog/how-to-choose-ppf-installer-dubai", text: "Nine checks before you hand over the keys." },
      ]}
    />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getLocations } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { RelatedLinks } from "@/components/related-links";
import { Icon } from "@/components/icon";

export const metadata: Metadata = buildMetadata({ path: "/locations" });


export const revalidate = 3600;

export default async function LocationsPage() {
  const studios = (await getLocations()).map((l) => ({
    title: l.name,
    area: l.areaShort || "",
    address: l.addressShort || l.address,
    phone: l.phone,
    href: `/locations/${l.slug}`,
    map: l.mapUrl || "",
  }));
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Studios", path: "/locations" }])} />
    <div className="px-4 pb-20 pt-28 text-foreground sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">AutoGlow UAE</p>
        <h1 className="mb-5 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">Visit an AutoGlow studio</h1>
        <p className="mb-12 max-w-2xl text-base leading-relaxed text-foreground/65 sm:text-lg">
          AutoGlow serves customers from two UAE studios: Al Quoz Industrial 2 in Dubai and Musaffah M4 in Abu Dhabi. Choose a location for its address, services, contact details and directions.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {studios.map((studio) => (
            <article key={studio.href} className="rounded-2xl border border-border bg-surface p-7 sm:p-8">
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">{studio.area}</p>
              <h2 className="mb-3 font-display text-2xl font-bold">{studio.title}</h2>
              <p className="text-sm leading-relaxed text-foreground/65">{studio.address}</p>
              <a href={`tel:${studio.phone.replaceAll(" ", "")}`} className="mt-3 inline-flex text-sm font-medium text-foreground/75 underline decoration-border underline-offset-4">{studio.phone}</a>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={studio.href} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90">
                  Studio details <Icon icon="solar:arrow-right-linear" className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={studio.map} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent">
                  Directions <Icon icon="solar:routing-bold-duotone" className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-foreground/70">Both studios share the same service menu. Dubai is open every day, 9:00 AM–7:00 PM. Abu Dhabi is open Monday to Saturday, 10:00 AM–7:00 PM. The combined project gallery is available on the <Link href="/gallery" className="text-accent underline underline-offset-4">AutoGlow gallery</Link>.</p>
      </div>
    </div>
    <RelatedLinks
      heading="Popular services at both studios"
      intro="Every service on the AutoGlow menu can be booked in Dubai or Abu Dhabi. Choose the studio that is easier for you to reach, call ahead to agree a time, and bring any previous film, coating or repair paperwork so the team can plan the work properly. Al Quoz Industrial 2 suits drivers coming from central Dubai and Sheikh Zayed Road, while Musaffah M4 serves Abu Dhabi city and the mainland areas around it. For large jobs such as full-body film or a color change, ask how long the car will stay before you set the date, so you can arrange another way to get around. Both studios are closed on Sunday. If you are not sure which service fits, send the team your car model and a few photos and they will point you to the right one."
      links={[
        { title: "Paint protection film", href: "/services/paint-protection-film", text: "Self-healing film against stone chips and sand." },
        { title: "Ceramic coating", href: "/services/ceramic-coating", text: "Gloss, water beading and easier cleaning." },
        { title: "Window tinting", href: "/services/window-tinting", text: "Less cabin heat, within the legal limit." },
        { title: "Car wrapping", href: "/services/vinyl-wrapping", text: "A reversible color change in cast vinyl." },
        { title: "Full detailing", href: "/services/full-detailing", text: "A deep clean, inside and out." },
        { title: "Body shop", href: "/services/body-shop", text: "Dents, paint and collision repair." },
      ]}
    />
    </>
  );
}

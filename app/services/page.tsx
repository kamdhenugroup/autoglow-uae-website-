import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getServicesPage, pageSeo } from "@/lib/cms-pages";
import { pageText } from "@/lib/page-content";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { RelatedLinks } from "@/components/related-links";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getServicesPage()).seo, "/services");
}

export default async function ServicesIndexPage() {
  const page = await getServicesPage();
  const tx = pageText(page.texts);
  return (
    <div className="flex flex-col w-full">
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <ScrollReveal as="section" className="scroll-mt-24 pt-32 pb-20 md:pt-48 md:pb-32 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">{tx("tag", "Our Disciplines")}</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
              {tx("title", "Engineered to Protect.")}
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed font-light">
              {tx("intro", "We offer a comprehensive suite of surface protection, restyling, and restoration services for those who demand absolute perfection.")}
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" className="scroll-mt-24 py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {page.cards.map((service, index) => (
              <Link 
                key={index} 
                href={service.href}
                className="group bg-background p-8 hover:bg-surface transition-colors flex flex-col h-full lg:last:col-span-1 md:last:col-span-2"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                    <span className="text-muted group-hover:text-accent font-mono text-sm transition-colors">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-foreground/20 group-hover:text-accent transition-colors" />
                </div>
                <h2 className="font-display font-medium text-xl mb-3 group-hover:text-foreground text-foreground/90">
                  {service.title}
                </h2>
                <p className="text-sm text-foreground/70 leading-relaxed mt-auto">
                  {service.description}
                </p>
              </Link>
            ))}
            {/* Fill empty cells to prevent grey background from showing through */}
            <div className="hidden lg:block bg-background" />
          </div>
        </div>
      </ScrollReveal>
      <RelatedLinks
        heading="Not sure which service you need?"
        intro="Start with what worries you most. Stone chips and sand point to paint protection film. Fading, water marks and hard cleaning point to ceramic coating. Swirl marks need paint correction first, because film and coating both seal in whatever is underneath. Heat in the cabin is a job for window tinting. If you want a new color you can reverse later, compare vinyl wrapping with peelable paint. The team inspects the car before recommending anything, and both studios offer the same services."
        links={[
          { title: "PPF or ceramic coating?", href: "/blog/ppf-vs-ceramic-coating-uae", text: "What each one protects against, side by side." },
          { title: "What decides a PPF quote", href: "/blog/ppf-cost-dubai-quote-guide", text: "Film, coverage, car size and paint condition." },
          { title: "UAE window tint law", href: "/blog/uae-window-tint-law-2026-what-is-actually-legal", text: "What is legal before you book a tint." },
          { title: "Dubai studio", href: "/locations/dubai", text: "Al Quoz Industrial 2: address, hours and directions." },
          { title: "Abu Dhabi studio", href: "/locations/abu-dhabi", text: "Musaffah M4: address, hours and directions." },
          { title: "Book a consultation", href: "/contact", text: "Send your car and the service you have in mind." },
        ]}
      />
    </div>
  );
}

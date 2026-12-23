import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getServicesPage, pageSeo } from "@/lib/cms-pages";
import { pageText } from "@/lib/page-content";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return pageSeo((await getServicesPage()).seo, "/services");
}

export default async function ServicesIndexPage() {
  const page = await getServicesPage();
  const tx = pageText(page.texts);
  return (
    <div className="flex flex-col w-full">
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
                <h3 className="font-display font-medium text-xl mb-3 group-hover:text-foreground text-foreground/90">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/50 leading-relaxed mt-auto">
                  {service.description}
                </p>
              </Link>
            ))}
            {/* Fill empty cells to prevent grey background from showing through */}
            <div className="hidden lg:block bg-background" />
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

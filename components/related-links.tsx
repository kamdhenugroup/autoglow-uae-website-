import type { ReactNode } from "react";
import Link from "next/link";

export type RelatedLink = { title: string; href: string; text?: string };

/** The package pages are served outside this app, so they need a full page load. */
function Card({ href, children }: { href: string; children: ReactNode }) {
  const className = "block h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/60";
  return href.startsWith("/packages") ? <a href={href} className={className}>{children}</a> : <Link href={href} className={className}>{children}</Link>;
}

/** Closing block that points to the pages a visitor is likely to need next. */
export function RelatedLinks({ heading, intro, links }: { heading: string; intro?: string; links: RelatedLink[] }) {
  if (!links.length) return null;
  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
        {intro && <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/70">{intro}</p>}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Card href={l.href}>
                <span className="font-display text-lg font-semibold">{l.title}</span>
                {l.text && <span className="mt-2 block text-sm leading-relaxed text-foreground/65">{l.text}</span>}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

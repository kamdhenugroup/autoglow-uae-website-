import { getPostBySlug, getAllPosts, type BlogPost } from "@/lib/blogs";
import { absolute, buildMetadata } from "@/lib/seo";
import { SEO_COPY } from "@/lib/seo-copy";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { RelatedLinks } from "@/components/related-links";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Metadata } from "next";
import { Avatar } from "@usespaceui/avatars/react";
import { FAQAccordion, FAQItem } from "@/components/faq-accordion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) return {};

  return buildMetadata({
    path: `/blog/${post.slug}`,
    title: post.metaTitle || (SEO_COPY[`/blog/${post.slug}`] ? undefined : post.title),
    description: post.metaDescription || post.excerpt,
    canonical: post.canonical,
    noindex: post.noindex,
    keywords: post.keywords,
    image: { url: post.ogImage || post.coverImage, alt: post.ogImageAlt || post.title },
    article: { publishedTime: post.date, modifiedTime: post.updatedAt, authors: [post.author] },
  });
}


const markdownComponents = {
  table: ({ node, ...props }: any) => (
    <div className="overflow-x-auto my-6 border border-border rounded-xl shadow-sm">
      <table className="w-full text-left border-collapse text-sm sm:text-base" {...props} />
    </div>
  ),
  thead: ({ node, ...props }: any) => (
    <thead className="bg-surface/80 text-foreground font-mono uppercase tracking-wider text-xs border-b border-border" {...props} />
  ),
  th: ({ node, ...props }: any) => (
    <th className="px-4 py-3 font-semibold text-foreground/90 border-r border-border last:border-r-0" {...props} />
  ),
  td: ({ node, ...props }: any) => (
    <td className="px-4 py-3 border-t border-border border-r border-border last:border-r-0 text-foreground/80" {...props} />
  ),
  tr: ({ node, ...props }: any) => (
    <tr className="hover:bg-surface/40 transition-colors" {...props} />
  ),
  h1: ({ node, ...props }: any) => (
    <h1 className="font-display text-3xl sm:text-4xl font-bold mt-10 mb-6 text-foreground tracking-tight" {...props} />
  ),
  h2: ({ node, ...props }: any) => (
    <h2 className="font-display text-2xl sm:text-3xl font-bold mt-10 mb-4 text-foreground tracking-tight border-b border-border/50 pb-2" {...props} />
  ),
  h3: ({ node, ...props }: any) => (
    <h3 className="font-display text-xl sm:text-2xl font-semibold mt-8 mb-3 text-foreground" {...props} />
  ),
  h4: ({ node, ...props }: any) => (
    <h4 className="font-display text-lg font-semibold mt-6 mb-2 text-foreground" {...props} />
  ),
  p: ({ node, ...props }: any) => (
    <p className="my-4 text-foreground/90 leading-relaxed text-base sm:text-lg" {...props} />
  ),
  ul: ({ node, ...props }: any) => (
    <ul className="list-disc list-inside my-4 space-y-2 text-foreground/90 pl-4" {...props} />
  ),
  ol: ({ node, ...props }: any) => (
    <ol className="list-decimal list-inside my-4 space-y-2 text-foreground/90 pl-4" {...props} />
  ),
  li: ({ node, ...props }: any) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: ({ node, ...props }: any) => (
    <blockquote className="border-l-4 border-accent pl-5 my-6 italic text-foreground/90 bg-surface/50 py-3 pr-4 rounded-r-xl" {...props} />
  ),
  a: ({ node, href, children, ...props }: any) => (
    <a
      href={href}
      className="text-accent underline hover:text-accent-hover font-medium transition-colors"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  ),
};

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absolute(path)}#article`,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: absolute(post.ogImage || post.coverImage),
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    inLanguage: "en-AE",
    author: { "@type": "Person", name: post.author, url: absolute("/about") },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": absolute(path) },
  };

  // Articles on the same subject first, then the newest ones.
  const shared = (p: BlogPost) => p.tags.filter((t) => post.tags.includes(t)).length;
  const related = (await getAllPosts())
    .filter((p) => p.slug !== post.slug && !p.noindex)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 3);

  const ppfFaqs: FAQItem[] = resolvedParams.slug === 'how-to-choose-ppf-installer-dubai' ? [
    {
      question: "How much should PPF cost in Dubai?",
      answer: "Pricing depends on vehicle size, coverage package, film product line, and whether paint correction is required first. The material cost of premium film is broadly fixed across the market, so unusually low quotes generally reflect reduced preparation, less disassembly, or a lower tier film rather than a better deal."
    },
    {
      question: "Does PPF have to be installed by an authorised dealer?",
      answer: "For the manufacturer warranty to be valid, yes. XPEL requires certified installation and registration of the vehicle for warranty claims to be honoured."
    },
    {
      question: "Is computer cut PPF better than hand cut?",
      answer: "Computer cut patterns remove the need to run a blade on your paint and give repeatable fitment. Skilled hand trimming can produce a better edge on complex panels. The best installers use pattern cutting as the base and hand trim selectively, and will tell you exactly where."
    },
    {
      question: "How long does a PPF installation take?",
      answer: "A full front package is typically a full day, and full body coverage runs across several days including disassembly, preparation, installation, and cure time. A shop offering full body in a single day is compressing something."
    },
    {
      question: "Can PPF be removed later?",
      answer: "Yes. Quality film is designed to be removed without damaging factory paint, which is one reason it is favoured on vehicles where resale value matters."
    },
    {
      question: "Does the PPF warranty transfer if I sell the car?",
      answer: "On XPEL Ultimate Plus and Stealth, the limited warranty transfers to a subsequent owner, which is why the registration record matters."
    },
    {
      question: "What happens if my installer closes down?",
      answer: "Manufacturer coverage sits with the manufacturer, not the shop, provided the installation was registered. Workmanship coverage does not survive the shop. This is the practical reason to prioritise registration."
    }
  ] : [];

  // Split content before FAQ if applicable
  const faqHeadingLower = "## frequently asked questions";
  const contentLower = post.content.toLowerCase();
  const faqIndex = contentLower.indexOf(faqHeadingLower);

  let mainContent = post.content;
  let closingContent = "";

  if (faqIndex !== -1 && resolvedParams.slug === 'how-to-choose-ppf-installer-dubai') {
    mainContent = post.content.substring(0, faqIndex);
    // Find where FAQ section ends (e.g. before "---")
    const closingDividerIndex = post.content.indexOf("---", faqIndex);
    if (closingDividerIndex !== -1) {
      closingContent = post.content.substring(closingDividerIndex);
    }
  }

  return (
    <article className="min-h-screen bg-background text-foreground pt-28 pb-24">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Guides", path: "/blog" }, { name: post.title, path }])} />
      {ppfFaqs.length > 0 && <JsonLd data={faqSchema(ppfFaqs)} />}

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Link */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/70 hover:text-accent transition-colors mb-8"
        >
          <Icon icon="solar:arrow-left-linear" className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>

        {/* Header Details */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-foreground/70 mb-4">
            <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium uppercase tracking-wider">
              {post.category}
            </span>
            <span>•</span>
            <time dateTime={post.date}>{post.date}</time>
            <span>•</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-foreground/70 leading-relaxed mb-8">
            {post.excerpt}
          </p>

          {/* Author Box */}
          <div className="flex items-center justify-between py-4 border-y border-border mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full relative overflow-hidden border border-border flex items-center justify-center bg-surface">
                <Avatar name={post.author} variant="glitch" size={48} circle={true} />
              </div>
              <div>
                <div className="font-semibold text-sm">{post.author}</div>
                <div className="text-xs text-foreground/70 font-mono">{post.authorRole}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-foreground/70 hover:text-accent hover:border-accent/40 transition-colors"
                aria-label="Share on X"
              >
                <Icon icon="ri:twitter-x-fill" className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} - https://autoglow.ae/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-foreground/70 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Share on WhatsApp"
              >
                <Icon icon="ri:whatsapp-fill" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden mb-12 border border-border shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.ogImageAlt || post.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 860px"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Markdown Content */}
        <div className="markdown-body prose prose-invert max-w-none text-foreground/90 space-y-6 text-base sm:text-lg leading-relaxed">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {mainContent}
          </Markdown>

          {/* Interactive FAQ Section */}
          {ppfFaqs.length > 0 && (
            <div className="my-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-foreground tracking-tight border-b border-border/50 pb-2">
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={ppfFaqs} />
            </div>
          )}

          {/* Closing Content if any */}
          {closingContent && (
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {closingContent}
            </Markdown>
          )}
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-12 pt-8 border-t border-border">
            <span className="text-xs font-mono text-foreground/70 uppercase tracking-widest mr-2">Tags:</span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-surface border border-border text-xs font-mono text-foreground/80"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA Box */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-surface/80 border border-border/80 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <h2 className="font-display text-2xl font-bold mb-3">Ready to Protect Your Vehicle?</h2>
          <p className="text-foreground/70 text-sm max-w-xl mx-auto mb-6">
            Experience industry-leading XPEL paint protection film and ceramic coatings at AutoGlow Dubai & Abu Dhabi studios.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:+971504670081"
              className="px-6 py-3 rounded-xl bg-surface border border-border text-foreground font-semibold text-sm hover:border-accent/50 transition-all flex items-center gap-2"
            >
              <Icon icon="solar:phone-bold-duotone" className="w-4 h-4 text-accent" />
              <span>+971 50 467 0081</span>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <RelatedLinks
          heading="Related guides"
          links={related.map((r) => ({ title: r.title, href: `/blog/${r.slug}`, text: r.excerpt }))}
        />
      </div>
    </article>
  );
}

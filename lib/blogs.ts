import "server-only";
import { cmsFetch, seed } from "@/lib/cms";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  updatedAt?: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  excerpt: string;
  coverImage: string;
  category: string;
  tags: string[];
  readingTime: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  canonical?: string;
  keywords?: string[];
  noindex?: boolean;
}

// Articles as stored in the CMS (blog posts used to be Markdown files with the same fields).
type CmsPost = {
  slug: string;
  title: string;
  date: string;
  updatedOn?: string | null;
  author?: string | null;
  authorRole?: string | null;
  authorAvatar?: string | null;
  excerpt?: string | null;
  coverImage?: string | null;
  coverUpload?: { url?: string } | null;
  category?: string | null;
  tags?: { value: string }[] | string[] | null;
  readingTime?: string | null;
  content: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: string | null;
  ogImageAlt?: string | null;
  canonical?: string | null;
  keywords?: { value: string }[] | string[] | null;
  noindex?: boolean | null;
};

const values = (a?: { value: string }[] | string[] | null) =>
  a?.length ? a.map((x) => (typeof x === "string" ? x : x.value)) : undefined;

const computedReadingTime = (content: string) => `${Math.ceil(content.split(/\s+/).length / 200)} min read`;

function toPost(p: CmsPost, readingTime: string): BlogPost {
  return {
    slug: p.slug,
    title: p.title || "Untitled Post",
    date: p.date || new Date().toISOString().split("T")[0],
    updatedAt: p.updatedOn || undefined,
    author: p.author || "AutoGlow Editorial Team",
    authorRole: p.authorRole || "Autoglow Team",
    authorAvatar:
      p.authorAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    excerpt: p.excerpt || "",
    coverImage:
      p.coverUpload?.url ||
      p.coverImage ||
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop",
    category: p.category || "Automotive Care",
    tags: values(p.tags) || ["PPF", "Dubai", "Detailing"],
    readingTime,
    content: p.content,
    metaTitle: p.metaTitle || undefined,
    metaDescription: p.metaDescription || undefined,
    ogImage: p.ogImage || undefined,
    ogImageAlt: p.ogImageAlt || undefined,
    canonical: p.canonical || undefined,
    keywords: values(p.keywords),
    noindex: !!p.noindex,
  };
}

async function cmsPosts(): Promise<CmsPost[]> {
  if (process.env.CMS_SOURCE === "seed") return (await seed("posts")) as CmsPost[];
  const data = await cmsFetch<{ docs: CmsPost[] }>("/posts?limit=500&depth=1&sort=-date", ["posts"]);
  return data?.docs ?? [];
}

/** All articles, newest first (the list shows the reading time an editor set, or an estimate). */
export async function getAllPosts(): Promise<BlogPost[]> {
  // Same order as when posts were files: by file name, then newest first.
  const posts = (await cmsPosts())
    .slice()
    .sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .map((p) => toPost(p, p.readingTime || computedReadingTime(p.content)));
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** One article; its page shows the estimated reading time, as before. */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const realSlug = slug.replace(/\.(md|mdx)$/, "");
  const p = (await cmsPosts()).find((x) => x.slug === realSlug);
  return p ? toPost(p, computedReadingTime(p.content)) : null;
}

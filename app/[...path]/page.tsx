import { notFound, permanentRedirect, redirect } from "next/navigation";
import { getRedirect } from "@/lib/cms";

// Any address the site has no page for: follow a redirect set up in the CMS, otherwise show the 404 page.
export default async function Unmatched({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const from = `/${path.join("/")}`;
  const r = await getRedirect(from);
  if (r) (r.permanent ? permanentRedirect : redirect)(r.to);
  notFound();
}

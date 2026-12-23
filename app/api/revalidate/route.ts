import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

// The CMS calls this after an edit so the changed pages are rebuilt on the next visit.
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let tags: string[] = [];
  try {
    const body = (await req.json()) as { tags?: unknown };
    if (Array.isArray(body.tags)) tags = body.tags.filter((t): t is string => typeof t === "string").slice(0, 50);
  } catch {
    /* empty body */
  }
  if (!tags.length) tags = ["cms"];
  for (const t of tags) revalidateTag(t);
  return NextResponse.json({ revalidated: tags });
}

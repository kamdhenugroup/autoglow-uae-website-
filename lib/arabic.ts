// Pages whose whole text exists in Arabic, and the address each Arabic version has.
// Add a page here once its Arabic text is complete and app/ar has a route for it.
export const ARABIC: Record<string, string> = {
  "/": "/ar",
  "/privacy": "/ar/privacy",
  "/terms": "/ar/terms",
};

export const isArabicPath = (path: string) => path === "/ar" || path.startsWith("/ar/");

/** The same page in the other language, or null when there is none. */
export function otherLanguage(path: string): string | null {
  if (!isArabicPath(path)) return ARABIC[path] ?? null;
  return Object.keys(ARABIC).find((en) => ARABIC[en] === path) ?? "/";
}

/** The English address behind a page in either language. */
export const englishPath = (path: string) => (isArabicPath(path) ? otherLanguage(path)! : path);

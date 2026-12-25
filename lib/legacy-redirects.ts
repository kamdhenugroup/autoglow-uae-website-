// Addresses from the previous website that Google still shows or crawls (from Search Console, Aug 2025 to Dec 2026),
// each sent to the closest page on this site. Redirects added in the CMS are checked first.
const PPF = "/services/paint-protection-film";
const COATING = "/services/ceramic-coating";
const WRAP = "/services/vinyl-wrapping";
const TINT = "/services/window-tinting";
const LEATHER = "/services/interior-restoration";

const EXACT: Record<string, string> = {
  "/blogs": "/blog",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/privacy-policy": "/privacy",
  "/terms-and-conditions": "/terms",
  "/express-service": "/services/auto-maintenance",
  "/denting-painting": "/services/body-shop",
  "/plastic-leather-restore": LEATHER,
  "/auto-protection": "/services",
  "/auto-protection-coating": COATING,
  "/auto-protection-customization": WRAP,
  "/auto-customization": WRAP,
  "/paint-protection-film": PPF,
  "/xpel-ppf-lp": PPF,
  "/car-color-change-sitelink": WRAP,
  "/ceramic-coating-services-sitelink": COATING,
  "/complete-car-detailing-sitelink": "/services/full-detailing",
  "/auto-protection/paint-protection-coating": COATING,
  "/auto-protection-coating/deep-detailing-and-polishing": "/services/paint-correction",

  "/blog/antimicrobial-treatment": "/services/full-detailing",
  "/blog/authorized-vs-unauthorized-ppf-installers-dont-get-scammed": "/blog/how-to-choose-ppf-installer-dubai",
  "/blog/beat-the-heat-why-ceramic-window-tinting-is-essential-for-uae-drivers": TINT,
  "/blog/best-ceramic-coating-for-the-uae-heat-heres-why": COATING,
  "/blog/branding-stickering-turn-your-car-into-a-mobile-marketing-machine": WRAP,
  "/blog/car-detailing-in-the-uae-what-weve-learned-after-1000-cars": "/services/full-detailing",
  "/blog/car-wrapping": WRAP,
  "/blog/ceramic-coating-vs-wax-which-wins-in-the-uae-heat": COATING,
  "/blog/change-your-car-color-without-the-risk-of-paint-the-rise-of-colored-ppf": PPF,
  "/blog/colour-ppf": PPF,
  "/blog/does-paint-protection-film-increase-resale-value-in-dubai": PPF,
  "/blog/exploring-the-top-trends-in-automotive-paint-colors-for-a-fresh-look": WRAP,
  "/blog/full-car-paint": "/services/body-shop",
  "/blog/how-to-legally-change-your-car-color-in-dubai-2026-step-by-step": WRAP,
  "/blog/how-to-wash-a-car-with-ppf-the-ultimate-maintenance-guide": "/blog/how-to-wash-car-after-ppf-uae",
  "/blog/how-to-wash-colour-ppf-do-you-need-special-soap-the-lazy-way-to-keep-your-car-clean": "/blog/how-to-wash-car-after-ppf-uae",
  "/blog/is-a-front-end-package-enough-for-dubai-highways-full-body-vs-partial": "/blog/front-package-vs-full-body-ppf-dubai",
  "/blog/is-xpel-ppf-worth-it-the-ultimate-protection-guide-for-uae-roads": "/blog/the-ultimate-guide-to-ppf-in-dubai",
  "/blog/leather-restore": LEATHER,
  "/blog/permagard-paint-protection-coating": COATING,
  "/blog/plastic-restore": LEATHER,
  "/blog/ppf-cost-in-dubai-2025-real-prices-what-you-should-pay": "/blog/ppf-cost-dubai-quote-guide",
  "/blog/ppf-cost-in-dubai-what-are-you-actually-paying-for": "/blog/ppf-cost-dubai-quote-guide",
  "/blog/ppf-vs-ceramic-coating-dubai-whats-best-for-your-car-in-2025": "/blog/ppf-vs-ceramic-coating-uae",
  "/blog/ppf-vs-ceramic-coating-we-found-the-perfect-combo": "/blog/ppf-vs-ceramic-coating-uae",
  "/blog/ppf-vs-ceramic-coating-which-one-actually-handles-uae-sandstorms": "/blog/ppf-vs-ceramic-coating-uae",
  "/blog/ppf-vs-ceramic-coating-which-one-actually-stops-rock-chips": "/blog/ppf-vs-ceramic-coating-uae",
  "/blog/scratched-rims-or-cracked-glass-fast-repairs-in-dubai-abu-dhabi": "/services/wheel-repair",
  "/blog/steam-wash": "/services/wash",
  "/blog/the-definitive-guide-to-luxury-car-protection-in-the-uae-ppf-ceramic-coating-and-beyond": "/blog/ppf-vs-ceramic-coating-uae",
  "/blog/the-ultimate-guide-to-car-wrapping-in-dubai-a-comprehensive-overview": WRAP,
  "/blog/the-ultimate-list-of-best-ceramic-coating-for-cars-in-2025-26": COATING,
  "/blog/top-5-recommended-engine-oil-brands-for-service-providers-in-dubai": "/services/auto-maintenance",
  "/blog/vinyl-wrap-vs-colour-ppf-which-one-handles-the-uae-sun": WRAP,
  "/blog/why-your-leather-seats-crack-in-the-uae-and-how-to-stop-it": LEATHER,
  "/blog/window-tinting": TINT,
  "/blog/xpel-colour-ppf-is-it-worth-the-premium-price-tag": PPF,
  "/blog/xpel-ppf": PPF,
  "/blog/xpel-ppf-price-in-dubai-what-youre-actually-paying-for": "/blog/ppf-cost-dubai-quote-guide",
  "/blog/xpel-stealth-ppf-dubai-matte-paint-protection-film-uae-experts": PPF,
  "/blog/xpel-ultimate-vs-stealth-which-look-fits-your-ride": PPF,
};

// Tag pages of the old blog, by the subject in their name.
const TAGS: [RegExp, string][] = [
  [/ppf-(dubai-)?price|ppf-price/, "/blog/ppf-cost-dubai-quote-guide"],
  [/tint|prime-xr/, TINT],
  [/ppf|xpel|protection/, PPF],
  [/ceramic|gtechniq/, COATING],
  [/wrap|vinyl|paint-colors/, WRAP],
  [/leather/, LEATHER],
  [/steam|wash/, "/services/wash"],
  [/detailing/, "/services/full-detailing"],
];

const PREFIX: [string, string][] = [
  ["/denting-painting/", "/services/body-shop"],
  ["/auto-protection/", "/services"],
  ["/auto-protection-coating/", COATING],
  ["/auto-customization/", WRAP],
  ["/blog/category/", "/blog"],
  ["/blog/author/", "/blog"],
  ["/blogs/", "/blog"],
  ["/category/", "/services"],
];

/** Where an old address now lives, or null. `path` is lower case without a trailing slash. */
export function legacyTarget(path: string): string | null {
  if (Object.hasOwn(EXACT, path)) return EXACT[path];
  if (path.startsWith("/blog/tag/")) return TAGS.find(([re]) => re.test(path.slice(10)))?.[1] ?? "/blog";
  return PREFIX.find(([p]) => path.startsWith(p))?.[1] ?? null;
}

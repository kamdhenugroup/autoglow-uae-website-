# AutoGlow UAE Website

The AutoGlow UAE website serves customers at the Dubai studio in Al Quoz Industrial 2 and the Abu Dhabi studio in Musaffah M4. It presents AutoGlow’s services, locations, editorial guides, reviews and contact options.

## Changelog

Monthly entries are ordered by date so additions can be tracked over time. Dates below follow the repository history.

### September 2026

#### 1 September

- Added Markdown blog article styling and an editorial article.
- Added blog SEO metadata fields for meta titles and descriptions, social images, canonical URLs and keywords.
- Added FAQ content support and exported the reusable `FAQItem` interface.
- Fixed the build type error by adding the optional SEO metadata fields to the `BlogPost` interface and its mapping functions in `lib/blogs.ts`.

### October 2026

#### 30 October

- Added dedicated Dubai and Abu Dhabi studio pages with addresses, phone links, maps, directions and location details; expanded the locations directory and linked studio information through the site.
- Improved the reviews experience with separate Google Maps links for each studio and on-demand review display. Switched to direct review links to avoid Google API billing.
- Updated contact and studio calls to action, and refreshed privacy and terms pages.
- Added the [PPF cost and quote guide](/blog/ppf-cost-dubai-quote-guide) and [front-package vs full-body PPF guide](/blog/front-package-vs-full-body-ppf-dubai), with custom illustrations.
- Added Instagram Reel previews to the gallery and removed duplicate entries.
- Deferred third-party maps, YouTube and Instagram embeds until visitors choose to load them; improved image handling and delivery settings.
- Replaced the site logo and added a matching favicon. Refined the shared header, footer and loading screen to use the updated branding.
- Updated the sitemap and `public/llms.txt` with current site, service and location information.

### November 2026

#### 2 November

- Added local PPF articles for [Al Quoz, Dubai](/blog/ppf-installation-al-quoz-dubai) and [Abu Dhabi](/blog/ppf-installation-abu-dhabi).
- Added a [PPF aftercare and washing guide](/blog/how-to-wash-car-after-ppf-uae) and a [PPF vs ceramic coating comparison](/blog/ppf-vs-ceramic-coating-uae).
- Created distinct custom cover artwork for the two new guides and updated their social sharing images.
- The new guides include local studio references, service links, search metadata and practical FAQs where useful.
- Search Console snapshot: `https://autoglow.ae/sitemap.xml` showed “Couldn't fetch,” last read 1 November, 32 discovered pages and 0 videos. Follow-up live check returned HTTP 200 with valid XML, 36 URLs (9 blog URLs), and HTTP 200 from every listed page. The four additional URLs are the newer blog posts. Resubmit in Search Console to trigger a fresh fetch; the report status is controlled by Google.

## Technology

- Next.js 15 with React 19 and TypeScript
- Tailwind CSS 4
- Markdown blog content with front matter

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run build
npm run start
npm run lint
```

Blog articles are stored in `content/blogs/`. Adding a Markdown file there makes it available to the blog index and sitemap.

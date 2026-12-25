/**
 * Fills an empty CMS with the website's current content (cms-seed/*.json, taken from the code).
 * Run once: NODE_ENV=production npm run payload -- run scripts/import-seed.ts
 * Safe to re-run: existing documents (matched by slug) are left alone.
 */
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { ICON_CHOICES } from '../src/fields/sections'

const SEED = path.resolve(process.cwd(), process.env.SEED_DIR || '../cms-seed')
const read = <T>(name: string): T => JSON.parse(fs.readFileSync(path.join(SEED, `${name}.json`), 'utf8')) as T

type Slot = { key: string; label?: string; kind?: string; value?: string }
type List = { key: string; label?: string; items: { slots: Slot[]; lists?: List[] }[] }
type Section = { key: string; label?: string; layout: unknown; slots: Slot[]; lists: List[] }

const slot = (s: Slot) => ({
  key: s.key,
  label: s.label,
  kind: s.kind || 'text',
  value: s.kind === 'icon' ? null : (s.value ?? ''),
  icon: s.kind === 'icon' && ICON_CHOICES.includes(s.value || '') ? s.value : undefined,
})
const list = (l: List): unknown => ({
  key: l.key,
  label: l.label,
  items: l.items.map((i) => ({ slots: i.slots.map(slot), lists: (i.lists ?? []).map(list) })),
})
const sections = (secs: Section[] = []) =>
  secs.map((s) => ({ key: s.key, label: s.label, layout: s.layout, slots: s.slots.map(slot), lists: s.lists.map(list) }))

const ctx = { context: { skipRevalidate: true } }

async function main() {
  const payload = await getPayload({ config })
  const exists = async (collection: 'services' | 'pages' | 'posts' | 'locations', slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 })).totalDocs > 0

  for (const s of read<(Section & Record<string, unknown>)[]>('services') as unknown as {
    slug: string; title: string; order?: number; seo?: { title?: string; description?: string }; schemaName?: string; schemaDescription?: string; sections: Section[]
  }[]) {
    if (await exists('services', s.slug)) continue
    await payload.create({
      collection: 'services',
      data: { title: s.title, slug: s.slug, order: s.order, seo: s.seo, schemaName: s.schemaName, schemaDescription: s.schemaDescription, sections: sections(s.sections) } as never,
      ...ctx,
    })
    console.log('service', s.slug)
  }

  for (const p of read<{ slug: string; title: string; rootClass?: string; seo?: object; sections: Section[]; legal?: object }[]>('pages')) {
    if (await exists('pages', p.slug)) continue
    await payload.create({
      collection: 'pages',
      data: { title: p.title, slug: p.slug, rootClass: p.rootClass, seo: p.seo, sections: sections(p.sections), legal: p.legal } as never,
      ...ctx,
    })
    console.log('page', p.slug)
  }

  for (const p of read<Record<string, unknown>[]>('posts')) {
    const slug = p.slug as string
    if (await exists('posts', slug)) continue
    const arr = (a: unknown) => (Array.isArray(a) ? a.map((value) => ({ value: String(value) })) : undefined)
    await payload.create({
      collection: 'posts',
      data: {
        title: p.title, slug, date: p.date, updatedOn: p.updatedAt, excerpt: p.excerpt, content: p.content,
        coverImage: p.coverImage, category: p.category, readingTime: p.readingTime, tags: arr(p.tags),
        author: p.author, authorRole: p.authorRole, authorAvatar: p.authorAvatar,
        metaTitle: p.metaTitle, metaDescription: p.metaDescription, ogImage: p.ogImage, ogImageAlt: p.ogImageAlt,
        canonical: p.canonical, keywords: arr(p.keywords), locale: p.locale,
      } as never,
      ...ctx,
    })
    console.log('post', slug)
  }

  for (const l of read<Record<string, unknown>[]>('locations')) {
    if (await exists('locations', l.slug as string)) continue
    const { indexMap: _a, indexPhone: _b, reviewsArea: _c, reviewsAddress: _d, ...data } = l
    await payload.create({ collection: 'locations', data: data as never, ...ctx })
    console.log('studio', l.slug)
  }

  const current = (await payload.findGlobal({ slug: 'translations', depth: 0 })) as { items?: unknown[] }
  if (!current.items?.length) {
    const items = read<{ key: string; en: string; ar: string }[]>('translations').map(({ key, en, ar }) => ({ key, en, ar }))
    await payload.updateGlobal({ slug: 'translations', data: { items } as never, ...ctx })
    console.log('translations', items.length)
  }

  const content = read<Record<string, { wording: unknown[] } & Record<string, unknown>>>('page-content')
  for (const [slug, key] of [['home-page', 'home'], ['gallery-page', 'gallery'], ['contact-page', 'contact'], ['services-page', 'servicesPage']] as const) {
    const now = (await payload.findGlobal({ slug, depth: 0 })) as { wording?: unknown[] | null }
    if (now.wording?.length) continue
    await payload.updateGlobal({ slug, data: content[key] as never, ...ctx })
    console.log('page content', slug)
  }
  console.log('done')
  process.exit(0)
}

// `payload run` exits once this module finishes loading, so wait for the import here.
await main().catch((e) => {
  console.error(e)
  process.exit(1)
})

/**
 * Swaps phrases everywhere in the CMS content, e.g. a phone number that changed.
 * PAIRS='[["old","new"],["old 2","new 2"]]' NODE_ENV=production npm run payload -- run scripts/replace-text.ts
 * Add DRY=1 to only list what would change. Back up the database first.
 */
import { getPayload } from 'payload'
import config from '../src/payload.config'

const pairs = JSON.parse(process.env.PAIRS || '[]') as [string, string][]
const dry = process.env.DRY === '1'

const swap = (v: unknown): unknown => {
  if (typeof v === 'string') return pairs.reduce((s, [a, b]) => s.split(a).join(b), v)
  if (Array.isArray(v)) return v.map(swap)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)]))
  return v
}
const changed = (doc: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(doc)
      .filter(([k]) => !['id', 'createdAt', 'updatedAt'].includes(k))
      .map(([k, v]) => [k, swap(v), JSON.stringify(v)] as const)
      .filter(([, now, was]) => JSON.stringify(now) !== was)
      .map(([k, now]) => [k, now]),
  )

async function main() {
  const payload = await getPayload({ config })
  for (const collection of ['services', 'pages', 'posts', 'locations'] as const) {
    const { docs } = await payload.find({ collection, limit: 0, depth: 0 })
    for (const doc of docs as unknown as Record<string, unknown>[]) {
      const data = changed(doc)
      if (!Object.keys(data).length) continue
      console.log(collection, doc.slug, Object.keys(data).join(', '))
      if (!dry) await payload.update({ collection, id: doc.id as number, data: data as never, depth: 0 })
    }
  }
  for (const slug of ['home-page', 'services-page', 'gallery-page', 'contact-page', 'translations'] as const) {
    const data = changed((await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<string, unknown>)
    if (!Object.keys(data).length) continue
    console.log('global', slug, Object.keys(data).join(', '))
    if (!dry) await payload.updateGlobal({ slug, data: data as never, depth: 0 })
  }
  console.log(dry ? 'dry run, nothing saved' : 'saved')
  // The hooks tell the website to refresh a few seconds after each save, so stay open until that has been sent.
  if (!dry) await new Promise((r) => setTimeout(r, 8000))
  process.exit(0)
}

await main().catch((e) => {
  console.error(e)
  process.exit(1)
})

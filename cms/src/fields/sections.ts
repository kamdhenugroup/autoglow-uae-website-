import type { ArrayField, Field } from 'payload'

/**
 * Page content is stored as sections. Each section keeps its layout (the website's markup, hidden
 * here) and the words, links, pictures and lists that fill it. Editors change the words and lists;
 * the layout keeps the page looking exactly as designed.
 */

export const ICON_CHOICES = [
  'Shield', 'ShieldAlert', 'Sparkles', 'Sun', 'Droplets', 'Wrench', 'Palette', 'Building', 'Key', 'Clock', 'Eye',
  'CheckCircle2', 'ArrowRight',
]

const RowLabel = '/components/SlotLabel#SlotLabel'
const ListLabel = '/components/SlotLabel#ListLabel'
const ItemLabel = '/components/SlotLabel#ItemLabel'
const SectionLabel = '/components/SlotLabel#SectionLabel'

const slotFields: Field[] = [
  { name: 'key', type: 'text', required: true, admin: { hidden: true } },
  { name: 'label', type: 'text', admin: { hidden: true } },
  {
    name: 'kind',
    type: 'select',
    defaultValue: 'text',
    options: ['text', 'rich', 'link', 'image', 'icon', 'iconify', 'lines'],
    admin: { hidden: true },
  },
  {
    name: 'value',
    label: 'Text',
    type: 'textarea',
    admin: {
      rows: 2,
      condition: (_: unknown, s: { kind?: string }) => s?.kind !== 'icon',
      description: ({ siblingData }: { siblingData?: { kind?: string } }) =>
        siblingData?.kind === 'lines'
          ? 'One item per line.'
          : siblingData?.kind === 'rich'
          ? 'Use **bold**, *italic* and [link text](/contact) for formatting.'
          : siblingData?.kind === 'link'
            ? 'A page path such as /contact, a full web address, or tel: / mailto:.'
            : siblingData?.kind === 'image'
              ? 'Picture address. Upload a picture below to replace it.'
              : siblingData?.kind === 'iconify'
                ? 'Icon name from icon-sets.iconify.design, e.g. solar:shield-check-bold-duotone'
                : undefined,
    } as never,
  },
  {
    name: 'icon',
    label: 'Icon',
    type: 'select',
    options: ICON_CHOICES,
    admin: { condition: (_, s) => s?.kind === 'icon' },
  },
  {
    name: 'image',
    label: 'Upload a picture',
    type: 'upload',
    relationTo: 'media',
    admin: { condition: (_, s) => s?.kind === 'image' },
  },
]

const slots = (): ArrayField => ({
  name: 'slots',
  label: 'Content',
  type: 'array',
  labels: { singular: 'Text', plural: 'Texts' },
  admin: { components: { RowLabel }, initCollapsed: false },
  fields: slotFields,
})

const list = (depth: number): ArrayField => ({
  name: 'lists',
  label: 'Lists',
  type: 'array',
  labels: { singular: 'List', plural: 'Lists' },
  admin: {
    components: { RowLabel: ListLabel },
    initCollapsed: true,
    description: 'To add an item, open the ⋯ menu on an existing item and choose Duplicate, then edit it.',
  },
  fields: [
    { name: 'key', type: 'text', required: true, admin: { hidden: true } },
    { name: 'label', type: 'text', admin: { hidden: true } },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Item', plural: 'Items' },
      admin: { components: { RowLabel: ItemLabel }, initCollapsed: true },
      fields: depth > 0 ? [slots(), list(depth - 1)] : [slots()],
    },
  ],
})

export const sectionsField = (name = 'sections', label = 'Page sections'): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Section', plural: 'Sections' },
  admin: {
    components: { RowLabel: SectionLabel },
    initCollapsed: true,
    description: 'Each section is one band of the page, in order from the top.',
  },
  fields: [
    { name: 'key', type: 'text', required: true, admin: { hidden: true } },
    { name: 'label', type: 'text', admin: { hidden: true } },
    { name: 'layout', type: 'json', admin: { hidden: true } },
    slots(),
    list(0),
  ],
})

type Slot = { key: string; label?: string; kind?: string; value?: string | null; icon?: string | null; image?: unknown }
type List = { key: string; label?: string; items?: { slots?: Slot[]; lists?: List[] }[] }

/** A new list item gets the same fields as the item above it, empty, so it can be filled in. */
function fillLists(lists: List[] | undefined) {
  for (const l of lists ?? []) {
    const model = l.items?.find((i) => i.slots && i.slots.length)
    for (const item of l.items ?? []) {
      if (!model) break
      const have = new Set((item.slots ?? []).map((s) => s.key))
      item.slots = [
        ...(item.slots ?? []),
        ...(model.slots ?? [])
          .filter((s) => !have.has(s.key))
          .map((s) => ({ key: s.key, label: s.label, kind: s.kind, value: s.kind === 'icon' ? s.value : '', icon: s.icon })),
      ]
      if (!item.lists?.length && model.lists?.length)
        item.lists = model.lists.map((ml) => ({ key: ml.key, label: ml.label, items: [] }))
      fillLists(item.lists)
    }
  }
}

export function fillSections(sections: { lists?: List[] }[] | undefined) {
  for (const s of sections ?? []) fillLists(s.lists)
}

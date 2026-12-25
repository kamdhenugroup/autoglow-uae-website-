import type { ArrayField } from 'payload'

/** The fixed list of short texts on a page. Labels come from the import; people only edit the wording. */
export const pageTexts = (arabic = false): ArrayField => ({
  name: 'wording',
  label: 'Texts',
  type: 'array',
  labels: { singular: 'Text', plural: 'Texts' },
  admin: {
    initCollapsed: true,
    components: { RowLabel: '/components/SlotLabel#PageTextLabel' },
    description: 'Open a text to change its wording. Empty texts show the original wording. Do not add or remove rows.',
  },
  fields: [
    { name: 'key', type: 'text', required: true, admin: { hidden: true } },
    { name: 'label', type: 'text', admin: { hidden: true } },
    { name: 'en', label: arabic ? 'English' : 'Text', type: 'textarea', admin: { rows: 2 } },
    ...(arabic ? [{ name: 'ar', label: 'Arabic', type: 'textarea' as const, admin: { rows: 2, rtl: true } as never }] : []),
  ],
})

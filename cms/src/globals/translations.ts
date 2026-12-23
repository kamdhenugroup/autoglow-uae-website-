import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const translations: GlobalConfig = {
  slug: 'translations',
  label: 'Menu, footer and home texts',
  admin: {
    group: 'Settings',
    description: 'Short texts used in the menu, footer and home page, in English and Arabic.',
  },
  access: { read: () => true, update: isLoggedIn },
  hooks: { afterChange: [revalidateGlobal('translations')] },
  fields: [
    {
      name: 'items',
      label: 'Texts',
      type: 'array',
      labels: { singular: 'Text', plural: 'Texts' },
      admin: { components: { RowLabel: '/components/SlotLabel#TranslationLabel' }, initCollapsed: true },
      fields: [
        { name: 'key', type: 'text', required: true, admin: { readOnly: true, description: 'Where it is used' } },
        { name: 'en', label: 'English', type: 'textarea', admin: { rows: 2 } },
        { name: 'ar', label: 'Arabic', type: 'textarea', admin: { rows: 2, rtl: true } as never },
      ],
    },
  ],
}

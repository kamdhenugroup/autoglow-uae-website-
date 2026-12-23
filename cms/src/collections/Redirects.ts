import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Redirect', plural: 'Redirects' },
  admin: {
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'permanent'],
    group: 'Settings',
    description: 'Send an old address to a new one, so links and Google rankings keep working when a page moves.',
  },
  access: { read: () => true, create: isLoggedIn, delete: isLoggedIn, update: isLoggedIn },
  hooks: { afterChange: [revalidateDoc('redirects')], afterDelete: [revalidateDelete('redirects')] },
  fields: [
    {
      name: 'from',
      label: 'Old address',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'The path only, starting with /, e.g. /services/old-name' },
      validate: (v: unknown) => (typeof v === 'string' && v.startsWith('/') ? true : 'Start with /'),
    },
    { name: 'to', label: 'New address', type: 'text', required: true, admin: { description: 'A path such as /services/new-name, or a full web address.' } },
    { name: 'permanent', label: 'Permanent move', type: 'checkbox', defaultValue: true, admin: { description: 'Leave on for pages that moved for good (tells Google to move the ranking).' } },
  ],
}

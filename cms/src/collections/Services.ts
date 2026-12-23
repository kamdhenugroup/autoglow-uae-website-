import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'
import { fillSections, sectionsField } from '../fields/sections'
import { seoField } from '../fields/seo'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Pages',
    description: 'One page per service at autoglow.ae/services/…',
    preview: (doc) => `https://autoglow.ae/services/${doc.slug}`,
  },
  access: { read: () => true, create: isAdmin, delete: isAdmin, update: isLoggedIn },
  defaultSort: 'order',
  hooks: {
    beforeChange: [({ data }) => { fillSections(data?.sections); return data }],
    afterChange: [revalidateDoc('services')],
    afterDelete: [revalidateDelete('services')],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { width: '30%', description: 'The address after /services/' } },
        { name: 'order', type: 'number', admin: { width: '20%' } },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        { label: 'Page content', fields: [sectionsField()] },
        {
          label: 'Search and sharing',
          fields: [
            seoField(),
            {
              type: 'collapsible',
              label: 'Service details for Google',
              admin: { initCollapsed: true },
              fields: [
                { name: 'schemaName', label: 'Service name', type: 'text' },
                { name: 'schemaDescription', label: 'Service description', type: 'textarea', admin: { rows: 2 } },
              ],
            },
          ],
        },
      ],
    },
  ],
}

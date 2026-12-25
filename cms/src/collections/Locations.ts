import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'
import { seoField } from '../fields/seo'

export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Studio', plural: 'Studios' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'area', 'phone'], group: 'Pages' },
  access: { read: () => true, create: isAdmin, delete: isAdmin, update: isLoggedIn },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateDoc('locations')], afterDelete: [revalidateDelete('locations')] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Studio name', type: 'text', required: true, admin: { width: '50%', description: 'As shown on the Studios page, e.g. AutoGlow Dubai HQ' } },
        { name: 'slug', type: 'text', required: true, unique: true, admin: { width: '30%', readOnly: true } },
        { name: 'order', type: 'number', admin: { width: '20%' } },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact and address',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', required: true, admin: { width: '50%', description: 'As shown, e.g. +971 50 632 1408' } },
                { name: 'phoneHref', label: 'Phone link', type: 'text', required: true, admin: { width: '50%', description: 'tel: and the number without spaces' } },
              ],
            },
            { name: 'address', label: 'Full address', type: 'text', required: true, admin: { description: 'Shown on the studio page.' } },
            { name: 'addressShort', label: 'Short address', type: 'text', admin: { description: 'Shown on the Studios and Reviews pages.' } },
            {
              type: 'row',
              fields: [
                { name: 'areaShort', label: 'Area', type: 'text', admin: { width: '50%', description: 'e.g. Al Quoz Industrial 2' } },
                { name: 'area', label: 'City and area', type: 'text', admin: { width: '50%', description: 'e.g. Dubai · Al Quoz Industrial 2' } },
              ],
            },
            { name: 'mapUrl', label: 'Google Maps link', type: 'text' },
            { name: 'mapEmbedUrl', label: 'Google Maps embed link', type: 'textarea', admin: { rows: 2 } },
          ],
        },
        {
          label: 'Studio page',
          fields: [
            { name: 'title', label: 'Page heading', type: 'text' },
            { name: 'intro', type: 'textarea', admin: { rows: 3 } },
            { name: 'routeNote', label: 'Directions note', type: 'textarea', admin: { rows: 2 } },
          ],
        },
        {
          label: 'Reviews',
          fields: [
            { name: 'reviewsName', label: 'Name on the Reviews page', type: 'text' },
            { name: 'reviewsUrl', label: 'Google reviews link', type: 'textarea', admin: { rows: 2 } },
          ],
        },
        { label: 'Search and sharing', fields: [seoField()] },
      ],
    },
  ],
}

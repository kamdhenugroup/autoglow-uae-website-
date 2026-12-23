import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'
import { fillSections, sectionsField } from '../fields/sections'
import { seoField } from '../fields/seo'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'], group: 'Pages' },
  access: { read: () => true, create: isAdmin, delete: isAdmin, update: isLoggedIn },
  hooks: {
    beforeChange: [({ data }) => { fillSections(data?.sections); fillSections(data?.sectionsAr); return data }],
    afterChange: [revalidateDoc('pages')],
    afterDelete: [revalidateDelete('pages')],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '60%' } },
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { width: '40%', readOnly: true } },
      ],
    },
    { name: 'rootClass', type: 'text', admin: { hidden: true } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'English',
          admin: { condition: (data) => !data?.legal?.bodyEn },
          fields: [sectionsField()],
        },
        {
          label: 'Text',
          admin: { condition: (data) => !!data?.legal?.bodyEn },
          fields: [
            {
              name: 'legal',
              type: 'group',
              label: false,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'titleEn', label: 'Title (English)', type: 'text', admin: { width: '50%' } },
                    { name: 'titleAr', label: 'Title (Arabic)', type: 'text', admin: { width: '50%', rtl: true } as never },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'updatedEn', label: 'Last updated (English)', type: 'text', admin: { width: '50%' } },
                    { name: 'updatedAr', label: 'Last updated (Arabic)', type: 'text', admin: { width: '50%', rtl: true } as never },
                  ],
                },
                { name: 'bodyEn', label: 'Text (English)', type: 'code', admin: { language: 'markdown', description: '## heading, **bold**, [link](https://…)' } },
                { name: 'bodyAr', label: 'Text (Arabic)', type: 'code', admin: { language: 'markdown' } },
              ],
            },
          ],
        },
        {
          label: 'Arabic',
          admin: { condition: (data) => Array.isArray(data?.sectionsAr) && data.sectionsAr.length > 0 },
          fields: [sectionsField('sectionsAr', 'Arabic page sections')],
        },
        { label: 'Search and sharing', fields: [seoField()] },
      ],
    },
  ],
}

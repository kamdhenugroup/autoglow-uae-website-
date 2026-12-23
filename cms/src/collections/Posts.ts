import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', 'updatedAt'],
    group: 'Blog',
    preview: (doc) => `https://autoglow.ae/blog/${doc.slug}`,
  },
  access: { read: () => true, create: isLoggedIn, delete: isLoggedIn, update: isLoggedIn },
  defaultSort: '-date',
  hooks: { afterChange: [revalidateDoc('posts')], afterDelete: [revalidateDelete('posts')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { width: '50%', description: 'The address after /blog/' } },
        { name: 'date', label: 'Published', type: 'text', required: true, admin: { width: '25%', description: 'YYYY-MM-DD' } },
        { name: 'updatedOn', label: 'Updated', type: 'text', admin: { width: '25%', description: 'YYYY-MM-DD' } },
      ],
    },
    { name: 'excerpt', type: 'textarea', admin: { rows: 3 } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article',
          fields: [
            {
              name: 'content',
              type: 'code',
              required: true,
              admin: {
                language: 'markdown',
                description: '## heading, **bold**, *italic*, [link](/contact), - list, and | tables |.',
              },
            },
          ],
        },
        {
          label: 'Cover and author',
          fields: [
            { name: 'coverImage', label: 'Cover picture address', type: 'text' },
            { name: 'coverUpload', label: 'Or upload a cover picture', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                { name: 'category', type: 'text', admin: { width: '50%' } },
                { name: 'readingTime', label: 'Reading time', type: 'text', admin: { width: '50%', description: 'e.g. 5 min read' } },
              ],
            },
            { name: 'tags', type: 'array', labels: { singular: 'Tag', plural: 'Tags' }, fields: [{ name: 'value', label: 'Tag', type: 'text', required: true }] },
            {
              type: 'row',
              fields: [
                { name: 'author', type: 'text', admin: { width: '33%' } },
                { name: 'authorRole', label: 'Author role', type: 'text', admin: { width: '33%' } },
                { name: 'authorAvatar', label: 'Author picture address', type: 'text', admin: { width: '34%' } },
              ],
            },
          ],
        },
        {
          label: 'Search and sharing',
          fields: [
            { name: 'metaTitle', label: 'Search title', type: 'text' },
            { name: 'metaDescription', label: 'Search description', type: 'textarea', admin: { rows: 2 } },
            { name: 'ogImage', label: 'Share image address', type: 'text' },
            { name: 'ogImageAlt', label: 'Share image description', type: 'text' },
            { name: 'canonical', label: 'Canonical address', type: 'text' },
            { name: 'keywords', type: 'array', fields: [{ name: 'value', label: 'Keyword', type: 'text', required: true }] },
            { name: 'locale', type: 'text', admin: { description: 'e.g. en_AE' } },
            { name: 'noindex', label: 'Hide from Google', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
  ],
}

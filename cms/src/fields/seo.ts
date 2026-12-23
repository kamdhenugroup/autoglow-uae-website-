import type { GroupField } from 'payload'

export const seoField = (): GroupField => ({
  name: 'seo',
  label: 'Search and sharing',
  type: 'group',
  admin: { description: 'What Google shows, and the preview when the page is shared on WhatsApp or social media.' },
  fields: [
    { name: 'title', label: 'Search title', type: 'text', admin: { description: 'About 50–60 characters.' } },
    { name: 'description', label: 'Search description', type: 'textarea', admin: { rows: 2, description: 'About 140–160 characters.' } },
    { name: 'image', label: 'Share image', type: 'upload', relationTo: 'media', admin: { description: '1200 × 630 works best.' } },
    { name: 'canonical', label: 'Canonical address', type: 'text', admin: { description: 'Leave empty unless this page copies another one.' } },
    { name: 'noindex', label: 'Hide from Google', type: 'checkbox', defaultValue: false },
  ],
})

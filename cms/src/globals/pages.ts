import type { Field, GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'
import { pageTexts } from '../fields/pageTexts'
import { seoField } from '../fields/seo'
import { revalidateGlobal } from '../hooks/revalidate'

const rowLabel = { components: { RowLabel: '/components/SlotLabel#TitleLabel' }, initCollapsed: true }

const pageGlobal = (slug: string, label: string, description: string, main: { label: string; fields: Field[] }[]): GlobalConfig => ({
  slug,
  label,
  admin: { group: 'Pages', description },
  access: { read: () => true, update: isLoggedIn },
  hooks: { afterChange: [revalidateGlobal(slug)] },
  fields: [{ type: 'tabs', tabs: [...main, { label: 'Search and sharing', fields: [seoField()] }] }],
})

const pair = (name: string, label: string, type: 'text' | 'textarea' = 'text', required = true): Field => ({
  type: 'row',
  fields: [
    { name, label: `${label} (English)`, type, required, admin: { width: '50%' } } as Field,
    { name: `${name}Ar`, label: `${label} (Arabic)`, type, admin: { width: '50%', rtl: true } } as unknown as Field,
  ],
})

const link: Field = { name: 'href', label: 'Links to', type: 'text', required: true, admin: { description: 'e.g. /services/window-tinting' } }

/** Accepts a pasted YouTube or Instagram link and keeps only the video id. */
export const videoIdFrom = (v: unknown) => {
  if (typeof v !== 'string') return v
  const s = v.trim()
  const m = /(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:.*&)?v=)|instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p)\/)([\w-]+)/.exec(s)
  return m ? m[1] : s
}

export const homePage = pageGlobal(
  'home-page',
  'Home page',
  'The large heading at the top, the experience section and the main button texts are under Settings → Menu, footer and home texts.',
  [
    { label: 'Texts', fields: [pageTexts(true)] },
    {
      label: 'Video and photo',
      fields: [
        { name: 'heroVideo', label: 'Top video address', type: 'text', required: true, admin: { description: 'Full link to a .webm video.' } },
        { name: 'trustImageUpload', label: 'Experience section photo', type: 'upload', relationTo: 'media', admin: { description: 'Upload a new photo to replace the current one.' } },
        { name: 'trustImageUrl', label: 'Current photo address', type: 'text', admin: { description: 'Used when no photo is uploaded above.' } },
      ],
    },
    {
      label: 'Services',
      fields: [
        {
          name: 'services', label: 'Service cards', type: 'array', labels: { singular: 'Card', plural: 'Cards' }, admin: rowLabel,
          fields: [pair('title', 'Title'), pair('description', 'Text', 'textarea'), link],
        },
      ],
    },
    {
      label: 'Car brands',
      fields: [
        {
          name: 'brands', label: 'Car brands', type: 'array', labels: { singular: 'Brand', plural: 'Brands' }, admin: rowLabel,
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'badge', label: 'Models', type: 'text' },
            { name: 'icon', type: 'text', required: true, admin: { description: 'Logo name from icones.js.org, e.g. simple-icons:porsche' } },
          ],
        },
      ],
    },
    {
      label: 'Testimonials',
      fields: [
        {
          name: 'testimonials', type: 'array', labels: { singular: 'Testimonial', plural: 'Testimonials' }, admin: rowLabel,
          fields: [pair('quote', 'Quote', 'textarea'), pair('name', 'Name'), pair('vehicle', 'Vehicle')],
        },
      ],
    },
  ],
)

export const galleryPage = pageGlobal('gallery-page', 'Gallery page', 'Photos, YouTube Shorts and Instagram Reels, in the order they appear.', [
  {
    label: 'Photos and videos',
    fields: [
      {
        name: 'items', label: 'Photos and videos', type: 'array', labels: { singular: 'Item', plural: 'Items' }, admin: rowLabel,
        fields: [
          {
            type: 'row',
            fields: [
              {
                name: 'kind', label: 'Type', type: 'select', required: true, defaultValue: 'photo', admin: { width: '50%' },
                options: [{ label: 'Photo', value: 'photo' }, { label: 'YouTube Short', value: 'youtube' }, { label: 'Instagram Reel', value: 'instagram' }],
              },
              {
                name: 'category', type: 'select', required: true, defaultValue: 'supercar', admin: { width: '50%' },
                options: [{ label: 'XPEL PPF & Care', value: 'ppf' }, { label: 'Supercars & Sports', value: 'supercar' }, { label: 'SUVs & Heavy Duty', value: 'suv' }],
              },
            ],
          },
          { name: 'title', type: 'text', required: true },
          { name: 'tag', label: 'Small label', type: 'text', admin: { description: 'e.g. Ferrari / XPEL PPF' } },
          {
            name: 'videoId', label: 'Video link', type: 'text',
            hooks: { beforeValidate: [({ value }) => videoIdFrom(value)] },
            admin: { condition: (_, row) => row?.kind !== 'photo', description: 'Paste the YouTube or Instagram link. Only the video code is kept.' },
            validate: (value: unknown, { siblingData }: { siblingData: { kind?: string } }) =>
              siblingData?.kind === 'photo' || (typeof value === 'string' && /^[\w-]+$/.test(value)) || 'Paste the video link.',
          } as Field,
          {
            name: 'image', label: 'Photo or cover', type: 'upload', relationTo: 'media',
            admin: { condition: (_, row) => row?.kind !== 'youtube', description: 'The photo itself, or the cover picture of an Instagram Reel.' },
            validate: (value: unknown, { siblingData }: { siblingData: { kind?: string; imageUrl?: string } }) =>
              siblingData?.kind === 'youtube' || !!value || !!siblingData?.imageUrl || 'Upload a picture.',
          } as Field,
          { name: 'imageUrl', label: 'Current picture address', type: 'text', admin: { condition: (_, row) => row?.kind !== 'youtube' && !!row?.imageUrl, readOnly: true, description: 'Used when no picture is uploaded above.' } },
        ],
      },
    ],
  },
  { label: 'Texts', fields: [pageTexts()] },
])

export const contactPage = pageGlobal(
  'contact-page',
  'Contact page',
  'Studio pages have their own details under Studios: change a phone number or address in both places. The list of services in the form is fixed.',
  [{ label: 'Texts', fields: [pageTexts()] }],
)

export const servicesPage = pageGlobal('services-page', 'Services overview page', 'The page that lists every service.', [
  {
    label: 'Service cards',
    fields: [
      {
        name: 'cards', label: 'Service cards', type: 'array', labels: { singular: 'Card', plural: 'Cards' }, admin: rowLabel,
        fields: [{ name: 'title', type: 'text', required: true }, { name: 'description', label: 'Text', type: 'textarea', admin: { rows: 2 } }, link],
      },
    ],
  },
  { label: 'Texts', fields: [pageTexts()] },
])

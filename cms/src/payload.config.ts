import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { resendAdapter } from '@payloadcms/email-resend'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Locations } from './collections/Locations'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Redirects } from './collections/Redirects'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { richTextEditor } from './fields/richText'
import { contactPage, galleryPage, homePage, servicesPage } from './globals/pages'
import { translations } from './globals/translations'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.CMS_URL || '',
  admin: {
    user: Users.slug,
    theme: 'light',
    meta: {
      titleSuffix: ' | AutoGlow CMS',
      description: 'Content editor for autoglow.ae',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/icon.svg' }],
      openGraph: { siteName: 'AutoGlow CMS', title: 'AutoGlow CMS' },
    },
    components: {
      graphics: { Logo: '/components/Logo', Icon: '/components/Icon' },
      beforeLogin: ['/components/BeforeLogin'],
      afterNavLinks: ['/components/VisitSite'],
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  // Password resets and new-account emails, sent through Resend from the verified domain.
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          defaultFromAddress: process.env.CMS_EMAIL_FROM || 'cms@autoglow.ae',
          defaultFromName: 'AutoGlow CMS',
          apiKey: process.env.RESEND_API_KEY,
        }),
      }
    : {}),
  collections: [Pages, Services, Posts, Locations, Redirects, Media, Users],
  globals: [homePage, servicesPage, galleryPage, contactPage, translations],
  editor: richTextEditor,
  secret: process.env.PAYLOAD_SECRET || '',
  // The admin and the site run on different hosts; only these may call the API with cookies.
  cors: [process.env.CMS_URL, process.env.SITE_URL].filter(Boolean) as string[],
  csrf: [process.env.CMS_URL].filter(Boolean) as string[],
  graphQL: { disable: true },
  telemetry: false,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || 'file:./cms.db' },
    // Schema changes go through migrations in production, never automatic pushes.
    push: process.env.NODE_ENV !== 'production',
    // Applied automatically when the production server starts.
    prodMigrations: migrations,
  }),
  sharp,
})

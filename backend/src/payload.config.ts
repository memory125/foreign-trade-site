import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Categories } from './collections/Categories'
import { Inquiries } from './collections/Inquiries'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Products } from './collections/Products'
import { Testimonials } from './collections/Testimonials'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Navigation } from './globals/Navigation'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ['/components/admin/BuilderDashboard#BuilderDashboard'],
      beforeLogin: ['/components/AutoFillLogin#AutoFillLogin'],
      beforeNavLinks: ['/components/admin/PageBuilderNav#PageBuilderNav'],
      views: {
        layoutLibrary: {
          Component: '/components/admin/LayoutLibraryView#LayoutLibraryView',
          exact: true,
          path: '/layout-library',
          meta: { title: 'Layout Library' },
        },
        createPage: {
          Component: '/components/admin/CreatePageView#CreatePageView',
          exact: true,
          path: '/create-page',
          meta: { title: 'Create Page' },
        },
        guide: {
          Component: '/components/admin/GuideView#GuideView',
          exact: true,
          path: '/guide',
          meta: { title: 'Build Guide' },
        },
        menuGuide: {
          Component: '/components/admin/MenuGuideView#MenuGuideView',
          exact: true,
          path: '/menu-guide',
          meta: { title: 'Menu Guide' },
        },
      },
    },
    meta: {
      titleSuffix: '· NovaTrade CMS',
    },
    // Browser extensions (Grammarly, language tools) inject attributes into
    // <html>/<body> before hydration. Payload forwards this flag to <html>;
    // scripts/patch-payload-root-layout.mjs (postinstall) adds it to <body> too.
    suppressHydrationWarning: true,
  },
  collections: [
    Users,
    Media,
    Pages,
    Categories,
    Products,
    Inquiries,
    Testimonials,
  ],
  globals: [SiteSettings, Navigation, Footer],
  editor: lexicalEditor(),
  localization: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./payload.db',
    },
  }),
  cors: [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ],
  sharp,
  plugins: [],
})

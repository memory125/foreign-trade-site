// @ts-nocheck
import 'dotenv/config'
import { getPayload } from 'payload'
import config from './src/payload.config'
import { seedSiteChrome } from './src/seed-site-chrome'

/**
 * Restores the demo header menu and footer globals only.
 * Does not touch pages, products, users, inquiries or other content.
 */
const payload = await getPayload({ config })
await seedSiteChrome(payload)
console.log('Header menu (navigation) and footer globals restored to demo content.')
process.exit(0)

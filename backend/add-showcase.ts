// @ts-nocheck
import 'dotenv/config'
import { getPayload } from 'payload'
import config from './src/payload.config'
import { createShowcasePage } from './src/seed-showcase'

const payload = await getPayload({ config })
const products = await payload.find({ collection: 'products', limit: 100, sort: 'sortOrder' })
const media = await payload.find({ collection: 'media', limit: 200 })
await createShowcasePage(
  payload,
  products.docs.map((doc) => doc.id),
  media.docs.map((doc) => doc.id),
)
console.log('Done.')
process.exit(0)

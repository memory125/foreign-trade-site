// @ts-nocheck
import 'dotenv/config'
import { getPayload } from 'payload'
import config from './src/payload.config'
import { createMoreShowcaseBlocks } from './src/showcase-more-blocks'

/**
 * Inserts or refreshes only the second batch of six interactive blocks on the
 * existing "component-showcase" page, keeping every other block (and its media
 * IDs) intact. Never run the full seed for this — it recreates the page.
 */
const payload = await getPayload({ config })

const found = await payload.find({
  collection: 'pages',
  where: { slug: { equals: 'component-showcase' } },
  limit: 1,
  depth: 0,
})

const page = found.docs[0]
if (!page) {
  console.error('Showcase page not found. Create it first, then re-run this script.')
  process.exit(1)
}

const mediaResult = await payload.find({
  collection: 'media',
  limit: 200,
  sort: 'id',
  depth: 0,
})
const productMediaIds = mediaResult.docs
  .filter((doc) => String(doc.filename || '').startsWith('nt-'))
  .map((doc) => doc.id)
if (productMediaIds.length === 0) {
  console.error('No product media found in the media collection.')
  process.exit(1)
}

const moreShowcaseBlocks = createMoreShowcaseBlocks(productMediaIds)
const MORE_TYPES = new Set(moreShowcaseBlocks.map((block) => block.blockType))

const layout = Array.isArray(page.layout) ? page.layout : []
const kept = layout.filter((block) => !MORE_TYPES.has(block.blockType))
const ctaIndex = kept.map((block) => block.blockType).lastIndexOf('cta')
const nextLayout =
  ctaIndex >= 0
    ? [...kept.slice(0, ctaIndex), ...moreShowcaseBlocks, ...kept.slice(ctaIndex)]
    : [...kept, ...moreShowcaseBlocks]

await payload.update({
  collection: 'pages',
  id: page.id,
  data: { layout: nextLayout },
})

console.log(
  `Showcase page #${page.id} updated: ${layout.length} -> ${nextLayout.length} blocks (added/refreshed ${moreShowcaseBlocks.length}, media pool ${productMediaIds.length}).`,
)
process.exit(0)

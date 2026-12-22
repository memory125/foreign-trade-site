// @ts-nocheck
import 'dotenv/config'
import { getPayload } from 'payload'
import config from './src/payload.config'
import { newShowcaseBlocks } from './src/showcase-new-blocks'

/**
 * Inserts or refreshes only the six newest interactive blocks on the existing
 * "component-showcase" page, keeping every other block (and its media IDs) intact.
 * Never run the full seed for this — it recreates the page from scratch.
 */
const NEW_TYPES = new Set(newShowcaseBlocks.map((block) => block.blockType))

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

const layout = Array.isArray(page.layout) ? page.layout : []
const kept = layout.filter((block) => !NEW_TYPES.has(block.blockType))
const ctaIndex = kept.map((block) => block.blockType).lastIndexOf('cta')
const nextLayout =
  ctaIndex >= 0
    ? [...kept.slice(0, ctaIndex), ...newShowcaseBlocks, ...kept.slice(ctaIndex)]
    : [...kept, ...newShowcaseBlocks]

await payload.update({
  collection: 'pages',
  id: page.id,
  data: { layout: nextLayout },
})

console.log(
  `Showcase page #${page.id} updated: ${layout.length} -> ${nextLayout.length} blocks (added/refreshed ${newShowcaseBlocks.length}).`,
)
process.exit(0)

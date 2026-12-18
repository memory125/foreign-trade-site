/**
 * Generates the 3:2 SVG layout thumbnails shown in the Payload block picker.
 *
 *   npm run generate:previews
 *
 * Output: public/block-previews/<slug>.svg — one file per entry in
 * src/blocks/blockPresentation.ts. Fails if the catalog and the art map drift.
 */
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

import { BLOCK_PRESENTATION } from '../src/blocks/blockPresentation'
import { BLOCK_ART } from './preview-art'
import { createCtx, svgDoc } from './preview-kit'

const catalogSlugs = Object.keys(BLOCK_PRESENTATION)
const artSlugs = Object.keys(BLOCK_ART)

const missingArt = catalogSlugs.filter((slug) => !BLOCK_ART[slug])
const unusedArt = artSlugs.filter((slug) => !BLOCK_PRESENTATION[slug])

if (missingArt.length || unusedArt.length) {
  if (missingArt.length) console.error(`Missing preview art for: ${missingArt.join(', ')}`)
  if (unusedArt.length) console.error(`Preview art without catalog entry: ${unusedArt.join(', ')}`)
  process.exit(1)
}

const outDir = fileURLToPath(new URL('../public/block-previews', import.meta.url))
fs.mkdirSync(outDir, { recursive: true })

let totalBytes = 0
const failures: string[] = []

for (const slug of catalogSlugs) {
  try {
    const ctx = createCtx()
    const result = BLOCK_ART[slug](ctx)
    const body = typeof result === 'string' ? result : result.body
    const bg = typeof result === 'string' ? '#f4f7fa' : result.bg || '#f4f7fa'
    const svg = svgDoc(ctx, body, bg)
    fs.writeFileSync(`${outDir}/${slug}.svg`, svg, 'utf8')
    totalBytes += Buffer.byteLength(svg)
  } catch (error) {
    failures.push(`${slug}: ${(error as Error).message}`)
  }
}

// Remove stale previews that no longer belong to a registered block.
const known = new Set(catalogSlugs.map((slug) => `${slug}.svg`))
let removed = 0
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith('.svg') && !known.has(file)) {
    fs.unlinkSync(`${outDir}/${file}`)
    removed++
  }
}

if (failures.length) {
  console.error(`Failed to render ${failures.length} preview(s):\n  ${failures.join('\n  ')}`)
  process.exit(1)
}

console.log(
  `Generated ${catalogSlugs.length} block previews (${(totalBytes / 1024).toFixed(1)} KB total` +
    `${removed ? `, removed ${removed} stale` : ''}) -> ${outDir}`,
)

import { commerceArt } from './art/commerce'
import { contentCoreArt } from './art/content-core'
import { contentStoryArt } from './art/content-story'
import { convertArt } from './art/convert'
import { heroesArt } from './art/heroes'
import { mediaArt } from './art/media'
import { proofArt } from './art/proof'
import type { ArtFn } from './art/types'

/** Slug -> preview art function. Keys must match `BLOCK_PRESENTATION` exactly. */
export const BLOCK_ART: Record<string, ArtFn> = {
  ...heroesArt,
  ...contentCoreArt,
  ...contentStoryArt,
  ...commerceArt,
  ...mediaArt,
  ...proofArt,
  ...convertArt,
}

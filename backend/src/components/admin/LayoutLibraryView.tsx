import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { BLOCK_CATALOG, BLOCK_CATALOG_BY_SLUG } from '../../blocks/blockCatalog'
import { PAGE_TEMPLATES } from '../../pageTemplates'
import { AdminViewShell } from './AdminViewShell'
import {
  LayoutLibraryBrowser,
  type TemplateSummary,
} from './LayoutLibraryBrowser'

export function LayoutLibraryView(props: AdminViewServerProps) {
  const templates: TemplateSummary[] = PAGE_TEMPLATES.map((template) => ({
    id: template.id,
    nameEn: template.nameEn,
    nameZh: template.nameZh,
    descriptionEn: template.descriptionEn,
    descriptionZh: template.descriptionZh,
    tagZh: template.tagZh,
    blocks: template.blocks.map((block) => {
      const catalog = BLOCK_CATALOG_BY_SLUG[block.blockType]
      return {
        slug: block.blockType,
        nameEn: catalog?.nameEn || block.blockType,
        nameZh: catalog?.nameZh || block.blockType,
        image: catalog?.image || `/block-previews/${block.blockType}.svg`,
      }
    }),
  }))

  return (
    <AdminViewShell viewProps={props}>
      <LayoutLibraryBrowser blocks={BLOCK_CATALOG} templates={templates} />
    </AdminViewShell>
  )
}
